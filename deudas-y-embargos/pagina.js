/* Usa VALORES.sueldo (art. 57 del Codigo del Trabajo) de /valores/calculos.js. Si no hay UF vigente, no calcula. */
function conDatos(d){var V=VALORES,g=function(i){return document.getElementById(i)},m=g('d-m'),c=g('d-c'),hoy=V.hoyChile();
function pon(a,b,n){g('d-1').textContent=a;g('d-2').textContent=b;g('d-n').textContent=n;g('d-n').hidden=!n}
function ver(){var x=V.leerNumero(m.value);if(x===null||!m.value.trim()||x<=0)return pon('Sin datos','Sin datos','Escribe solo números. Por ejemplo: 900.000.');
var r=d&&V.sueldo(d,x,c.value,hoy);if(!r)return pon('Sin datos','Sin datos','Hoy no tenemos el valor de la UF. Consúltalo en sii.cl.');
pon(V.pesos(r.protegido),V.pesos(r.embargable),c.value==='especial'?'Es el máximo de 50 % que permite la ley. El monto concreto lo fija el tribunal.':(r.embargable?'':'Tu sueldo no pasa de 56 UF, que hoy son '+V.pesos(r.tope)+'.'))}
m.addEventListener('input',ver);c.addEventListener('change',ver);g('d-calc').addEventListener('submit',function(e){e.preventDefault()});ver()}
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
(function(){
function traer(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var COPIA='https://raw.githubusercontent.com/vidi9295-lang/aubel-abogados/main/valores/valores.json';
traer('/valores/valores.json').catch(function(){return null}).then(function(d){return d&&VALORES.enPesos(d,'UF',VALORES.hoyChile())?d:traer(COPIA).catch(function(){return d})}).then(conDatos);
})();
