/* Convierte a pesos una pension en UTM con el valor del mes. Si no hay dato vigente, no muestra ninguno. */
function conUtm(d){var V=VALORES,i=document.getElementById('u-m'),o=document.getElementById('u-r'),hoy=V.hoyChile();
function pon(g,t){o.textContent='';if(g){var b=document.createElement('strong');b.textContent=g;o.appendChild(b)}o.appendChild(document.createTextNode(t))}
function ver(){if(!d||!V.enPesos(d,'UTM',hoy))return pon('','Hoy no tenemos el valor de la UTM. Consúltalo en sii.cl.');var n=V.leerNumero(i.value);if(n===null||!i.value.trim())return pon('','Escribe solo números. Por ejemplo: 3,5.');pon(V.pesos(V.convertir(d,n,'UTM','CLP',hoy)),'al valor de la UTM de este mes')}
i.addEventListener('input',ver);document.getElementById('p-utm').addEventListener('submit',function(e){e.preventDefault()});ver()}
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
(function(){
function traer(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var COPIA='https://raw.githubusercontent.com/vidi9295-lang/aubel-abogados/main/valores/valores.json';
traer('/valores/valores.json').catch(function(){return null}).then(function(d){return d&&VALORES.enPesos(d,'UTM',VALORES.hoyChile())?d:traer(COPIA).catch(function(){return d})}).then(conUtm);
})();
