// Lee UF, UTM y UTA desde las tablas publicas del SII y deja valores.json. Si algo no calza, no escribe nada.
import fs from 'node:fs'
import path from 'node:path'
const BASE = 'https://www.sii.cl/valores_y_fechas/'
const num = t => Number(t.replace(/\./g, '').replace(',', '.'))
const celdas = tr => [...tr.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim())
const filas = h => [...h.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m => celdas(m[1]))
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const p2 = n => String(n).padStart(2, '0')
async function bajar(u) { const r = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (r.status === 404) return null; if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.text() }

export async function leer(anio) {
  const [hu, ht] = await Promise.all([bajar(`${BASE}uf/uf${anio}.htm`), bajar(`${BASE}utm/utm${anio}.htm`)])
  const uf = {}, utm = {}
  if (hu) for (const c of filas(hu)) if (c.length === 13 && /^\d{1,2}$/.test(c[0])) c.slice(1).forEach((v, m) => { if (/^\d{2}\.\d{3},\d{1,2}$/.test(v)) uf[`${anio}-${p2(m + 1)}-${p2(c[0])}`] = num(v) })
  if (ht) for (const c of filas(ht)) { const m = MESES.indexOf((c[0] || '').toLowerCase()); if (m >= 0 && /^\d{2,3}\.\d{3}$/.test(c[1])) { if (num(c[2]) !== num(c[1]) * 12) throw new Error('UTA no es UTM x 12 en ' + c[0]); utm[`${anio}-${p2(m + 1)}`] = num(c[1]) } }
  return { uf, utm }
}
export function revisar({ uf, utm }) {
  const d = Object.keys(uf).sort(), m = Object.keys(utm).sort()
  if (!d.length || !m.length) throw new Error('faltan datos')
  for (let i = 1; i < d.length; i++) {
    if ((Date.parse(d[i]) - Date.parse(d[i - 1])) !== 864e5) throw new Error(`salto de fechas: ${d[i - 1]} -> ${d[i]}`)
    if (Math.abs(uf[d[i]] / uf[d[i - 1]] - 1) > 0.005) throw new Error(`UF con salto raro el ${d[i]}`)
  }
  for (let i = 1; i < m.length; i++) if (Math.abs(utm[m[i]] / utm[m[i - 1]] - 1) > 0.05) throw new Error(`UTM con salto raro en ${m[i]}`)
  return { dias: d.length, desde: d[0], hasta: d.at(-1), meses: m.length }
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const y = Number(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric' }).format(new Date()))
  const destino = path.resolve(process.argv[2] || path.join(import.meta.dirname, 'valores.json'))
  const partes = await Promise.all([y - 1, y, y + 1].map(leer))
  const v = { fuente: 'Servicio de Impuestos Internos', leido: new Date().toISOString(), uf: Object.assign({}, ...partes.map(p => p.uf)), utm: Object.assign({}, ...partes.map(p => p.utm)) }
  console.log(revisar(v))
  const antes = fs.existsSync(destino) ? JSON.parse(fs.readFileSync(destino, 'utf8')) : null
  // Nunca reemplazar datos por otros que lleguen a una fecha anterior
  if (antes && Object.keys(antes.uf).sort().at(-1) > Object.keys(v.uf).sort().at(-1)) throw new Error('los datos nuevos llegan menos lejos que los guardados')
  if (antes && JSON.stringify([antes.uf, antes.utm]) === JSON.stringify([v.uf, v.utm])) console.log('sin cambios')
  else { fs.writeFileSync(destino, JSON.stringify(v)); console.log('guardado') }
}