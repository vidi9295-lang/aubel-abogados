/* Pagina /valores/: UF, UTM y UTA leidas del SII. Los datos los actualiza .github/workflows/valores.yml */
(function(){
function mostrar(d){
var V=VALORES,$=function(i){return document.getElementById(i)},MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
var hoy=V.hoyChile(),dias=Object.keys(d.uf).sort(),ult=dias[dias.length-1];
function fecha(f){var p=f.split('-');return Number(p[2])+' de '+MES[p[1]-1]+' de '+p[0]}
function mes(f){return MES[f.slice(5,7)-1]+' de '+f.slice(0,4)}
function tarjeta(id,u,pie){var x=V.enPesos(d,u,hoy);$(id).textContent=x?(u==='UF'?'$'+x.toLocaleString('es-CL',{minimumFractionDigits:2}):V.pesos(x)):'No disponible';$(id+'-p').textContent=x?pie:'Todavía no tenemos el valor de esta fecha. Consúltalo en sii.cl.'}
tarjeta('uf','UF','Valor del '+fecha(hoy));tarjeta('utm','UTM','Valor de '+mes(hoy));tarjeta('uta','UTA','UTM de '+mes(hoy)+' × 12');
$('leido').textContent=fecha(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago'}).format(new Date(d.leido)));
var c=$('conv'),s=$('sue');c.fecha.min=dias[0];c.fecha.max=ult;c.fecha.value=hoy<=ult?hoy:ult;
var N={CLP:'pesos',UF:'UF',UTM:'UTM',UTA:'UTA'};
function di(n,u){return u==='CLP'?V.pesos(n):V.numero(n,u==='UTA'?4:2)+' '+u}
function pinta(el,g,t){el.textContent='';if(g){var b=document.createElement('strong');b.textContent=g;el.appendChild(b)}var p=document.createElement('span');p.textContent=t;el.appendChild(p)}
function conv(){var n=V.leerNumero(c.monto.value),de=c.de.value,a=c.a.value,f=c.fecha.value,o=$('conv-r');
if(!c.monto.value.trim())return pinta(o,'','Escribe una cantidad para ver el resultado.');
if(n===null)return pinta(o,'','Escribe solo números. Por ejemplo: 3,5 o 1.500.000.');
var r=f?V.convertir(d,n,de,a,f):null;if(r===null)return pinta(o,'','No tenemos valores para esa fecha. Elige una entre el '+fecha(dias[0])+' y el '+fecha(ult)+'.');
pinta(o,di(r,a),di(n,de)+', con los valores del '+fecha(f)+'.')}
function sue(){var n=V.leerNumero(s.monto.value),o=$('sue-r'),caso=s.querySelector('input[name=caso]:checked').value;
if(!s.monto.value.trim())return pinta(o,'','Escribe la remuneración para ver el resultado.');
if(n===null)return pinta(o,'','Escribe solo números. Por ejemplo: 1.500.000.');
var r=V.sueldo(d,n,caso,hoy);if(!r)return pinta(o,'','Hoy no tenemos el valor de la UF, así que no podemos calcularlo.');
if(caso==='especial')return pinta(o,'Hasta '+V.pesos(r.embargable),'Es el 50 % de '+V.pesos(n)+', el máximo que permite la ley en estos casos. El monto concreto lo fija el tribunal.');
if(!r.embargable)return pinta(o,'No sería embargable','No supera las '+V.TOPE_UF+' UF, que hoy equivalen a '+V.pesos(r.tope)+'.');
pinta(o,'Hasta '+V.pesos(r.embargable),'Es lo que supera las '+V.TOPE_UF+' UF, que hoy equivalen a '+V.pesos(r.tope)+'. El resto está protegido.')}
[c,s].forEach(function(f,i){f.addEventListener('input',i?sue:conv);f.addEventListener('change',i?sue:conv);f.addEventListener('submit',function(e){e.preventDefault()})});
document.querySelectorAll('[data-de]').forEach(function(b){b.addEventListener('click',function(){c.de.value=b.dataset.de;c.a.value='CLP';conv();c.monto.focus()})});
var tb=$('meses');Object.keys(d.utm).sort().reverse().slice(0,13).forEach(function(m){var tr=document.createElement('tr');[mes(m+'-01').replace(/^./,function(x){return x.toUpperCase()}),V.pesos(d.utm[m]),V.pesos(d.utm[m]*12)].forEach(function(t){var x=document.createElement('td');x.textContent=t;tr.appendChild(x)});tb.appendChild(tr)});
conv();sue();
}
function traer(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var COPIA='https://raw.githubusercontent.com/vidi9295-lang/aubel-abogados/main/valores/valores.json';
function alDia(d){var h=VALORES.hoyChile();return VALORES.enPesos(d,'UF',h)&&VALORES.enPesos(d,'UTM',h)}
function falla(){['uf','utm','uta'].forEach(function(i){document.getElementById(i).textContent='No disponible'});document.getElementById('uf-p').textContent='No pudimos cargar los valores. Consúltalos en sii.cl.'}
traer('/valores/valores.json').catch(function(){return null}).then(function(d){return d&&alDia(d)?d:traer(COPIA).catch(function(){return d})}).then(function(d){d?mostrar(d):falla()});
})();
