/* Plazos del art. 55 de la Ley 19.947: mas de un año (comun acuerdo) y a lo menos tres años (unilateral). Fechas AAAA-MM-DD. */
var PLAZOS=(function(){
function suma(f,a,d){var p=f.split('-').map(Number);return new Date(Date.UTC(p[0]+a,p[1]-1,p[2]+d)).toISOString().slice(0,10)}
function hoy(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function largo(f){return new Intl.DateTimeFormat('es-CL',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(f+'T00:00:00Z'))}
function texto(f,h,a,d){if(!/^(19|20)\d\d-\d\d-\d\d$/.test(f))return 'Elige una fecha';if(f>h)return 'Esa fecha aún no llega';var c=suma(f,a,d);return c<=h?'Plazo cumplido':'Desde el '+largo(c)}
return{hoy:hoy,acuerdo:function(f,h){return texto(f,h,1,1)},solo:function(f,h){return texto(f,h,3,0)}}
})();
if(typeof document!=='undefined'){(function(){
var i=document.getElementById('r-f'),h=PLAZOS.hoy();i.max=h;
function ver(){document.getElementById('r-1').textContent=PLAZOS.acuerdo(i.value,h);document.getElementById('r-3').textContent=PLAZOS.solo(i.value,h)}
i.addEventListener('input',ver);i.addEventListener('change',ver);document.getElementById('r-plazo').addEventListener('submit',function(e){e.preventDefault()});ver();
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
})()}
