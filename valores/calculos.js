/* Calculos de la pagina de valores. Sin dependencias: sirve en el navegador y en las pruebas. */
var VALORES = (function () {
  var TOPE_UF = 56 // Codigo del Trabajo, art. 57
  function hoyChile() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) }
  // "1.234.567,89" -> 1234567.89 ; "3,5" y "3.5" -> 3.5 ; "1.500" -> 1500. Devuelve null si no es un numero.
  function leerNumero(t) {
    t = String(t).replace(/[\s$]/g, '')
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '').replace(',', '.')
    else if (/^\d+([.,]\d+)?$/.test(t)) t = t.replace(',', '.')
    else return null
    var n = Number(t); return isFinite(n) && n <= 1e13 ? n : null
  }
  // Valor en pesos de cada unidad en una fecha. null = no hay dato para esa fecha (nunca se usa otro en su lugar).
  function enPesos(d, unidad, fecha) {
    if (unidad === 'CLP') return 1
    if (unidad === 'UF') return d.uf[fecha] || null
    var m = d.utm[fecha.slice(0, 7)] || null
    return m && unidad === 'UTA' ? m * 12 : m
  }
  function convertir(d, monto, de, a, fecha) { var x = enPesos(d, de, fecha), y = enPesos(d, a, fecha); return x && y ? monto * x / y : null }
  function sueldo(d, monto, caso, fecha) {
    var uf = enPesos(d, 'UF', fecha); if (!uf) return null
    var tope = Math.round(TOPE_UF * uf)
    var max = caso === 'especial' ? Math.floor(monto / 2) : Math.max(0, Math.round(monto) - tope)
    return { tope: tope, embargable: max, protegido: Math.round(monto) - max }
  }
  function pesos(n) { return '$' + Math.round(n).toLocaleString('es-CL') }
  function numero(n, dec) { return n.toLocaleString('es-CL', { maximumFractionDigits: dec }) }
  return { TOPE_UF: TOPE_UF, hoyChile: hoyChile, leerNumero: leerNumero, enPesos: enPesos, convertir: convertir, sueldo: sueldo, pesos: pesos, numero: numero }
})();
if (typeof module !== 'undefined') module.exports = VALORES
