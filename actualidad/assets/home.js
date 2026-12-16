/* Portada: las 3 noticias mas recientes (destacadas primero) desde /actualidad/data/home.json. Si falla, queda el texto y el enlace estaticos. */
(function(){
var cont=document.getElementById('act-home-lista');if(!cont)return;
function e(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
fetch('/actualidad/data/home.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
 if(!j||!j.items||!j.items.length)return;
 cont.innerHTML=j.items.map(function(i){return i.html}).join('');
 var vac=document.getElementById('act-home-vacio');if(vac)vac.hidden=true;cont.hidden=false;
}).catch(function(){});
})();
