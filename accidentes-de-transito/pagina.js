/* Plazos: SOAP, un año (Ley 18.490, art. 13); indemnizacion, cuatro años (Codigo Civil, art. 2332). Fechas AAAA-MM-DD. */
var PLAZOS=(function(){
/* 29 de febrero: usa el 28 si el año final no es bisiesto, para no mostrar un dia de mas. */
function suma(f,a){var p=f.split('-').map(Number),d=new Date(Date.UTC(p[0]+a,p[1]-1,p[2]));if(d.getUTCMonth()!==p[1]-1)d=new Date(Date.UTC(p[0]+a,p[1],0));return d.toISOString().slice(0,10)}
function hoy(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function largo(f){return new Intl.DateTimeFormat('es-CL',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(f+'T00:00:00Z'))}
function texto(f,h,a){if(!/^(19|20)\d\d-\d\d-\d\d$/.test(f))return 'Elige una fecha';if(f>h)return 'Esa fecha aún no llega';var c=suma(f,a);return c<h?'Habría vencido el '+largo(c):'Hasta el '+largo(c)}
return{hoy:hoy,soap:function(f,h){return texto(f,h,1)},danos:function(f,h){return texto(f,h,4)}}
})();
if(typeof document!=='undefined'){(function(){
var i=document.getElementById('c-f'),h=PLAZOS.hoy();i.max=h;
function ver(){document.getElementById('c-1').textContent=PLAZOS.soap(i.value,h);document.getElementById('c-4').textContent=PLAZOS.danos(i.value,h)}
i.addEventListener('input',ver);i.addEventListener('change',ver);document.getElementById('c-plazo').addEventListener('submit',function(e){e.preventDefault()});ver();
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
})()}
