/* Ley 18.101, art. 3: dos meses desde la notificacion, mas uno por cada año completo de ocupacion, maximo seis. Fechas AAAA-MM-DD. */
var ARRIENDO=(function(){
var F=/^(19|20)\d\d-\d\d-\d\d$/;
/* Si el mes final no tiene ese dia, usa el ultimo del mes. */
function suma(f,m){var p=f.split('-').map(Number),d=new Date(Date.UTC(p[0],p[1]-1+m,1)),u=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(p[2],u));return d.toISOString().slice(0,10)}
function anos(a,b){return Number(b.slice(0,4))-Number(a.slice(0,4))-(b.slice(5)<a.slice(5)?1:0)}
function calcula(i,n){if(!F.test(i)||!F.test(n)||n<i)return null;var m=Math.min(6,2+anos(i,n));return{meses:m,fecha:suma(n,m)}}
function largo(f){return new Intl.DateTimeFormat('es-CL',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(f+'T00:00:00Z'))}
return{calcula:calcula,largo:largo}
})();
if(typeof document!=='undefined'){(function(){
var g=function(x){return document.getElementById(x)},i=g('a-i'),n=g('a-n');
function pon(a,b){g('a-1').textContent=a;g('a-2').textContent=b}
function ver(){var r=ARRIENDO.calcula(i.value,n.value);if(r)return pon(r.meses+' meses',ARRIENDO.largo(r.fecha));if(i.value&&n.value&&n.value<i.value)return pon('Revisa las fechas','La notificación es anterior');pon('Elige las fechas','Elige las fechas')}
[i,n].forEach(function(e){e.addEventListener('input',ver);e.addEventListener('change',ver)});g('a-calc').addEventListener('submit',function(e){e.preventDefault()});ver();
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
})()}
