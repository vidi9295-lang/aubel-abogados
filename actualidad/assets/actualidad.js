/* Actualidad juridica: filtros del listado. Sin dependencias. Si falla, todas las tarjetas siguen visibles. */
(function(){
var lista=document.getElementById('act-grid');if(!lista)return;
var cards=[].slice.call(lista.querySelectorAll('.act-card'));
var porPag=Number(lista.getAttribute('data-por-pagina'))||9;
var q=document.getElementById('act-q'),estado=document.getElementById('act-estado'),pag=document.getElementById('act-pag'),vacio=document.getElementById('act-sin-resultados');
var cat='',texto='',pagina=1;
function norm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
function leerUrl(){var p=new URLSearchParams(location.search);texto=norm(p.get('q')||'');cat=p.get('cat')||'';pagina=Math.max(1,parseInt(p.get('p'),10)||1);if(q)q.value=p.get('q')||''}
function url(){var p=new URLSearchParams();if(texto)p.set('q',q?q.value.trim():texto);if(cat)p.set('cat',cat);if(pagina>1)p.set('p',pagina);var s=p.toString();return location.pathname+(s?'?'+s:'')}
function filtrar(){var palabras=texto?texto.split(' '):[];return cards.filter(function(c){
 if(cat&&c.getAttribute('data-cat')!==cat)return false;
 var t=c.getAttribute('data-texto')||'';return palabras.every(function(w){return t.indexOf(w)>=0})})}
function pintar(){var res=filtrar();var total=res.length,paginas=Math.max(1,Math.ceil(total/porPag));if(pagina>paginas)pagina=paginas;
 var ini=(pagina-1)*porPag,fin=ini+porPag;
 cards.forEach(function(c){c.hidden=true});res.slice(ini,fin).forEach(function(c){c.hidden=false});
 if(estado)estado.textContent=total?(total===1?'1 publicación':total+' publicaciones')+(texto||cat?' encontradas':'')+(paginas>1?' · página '+pagina+' de '+paginas:''):'';
 if(vacio)vacio.hidden=total!==0;
 if(pag){pag.innerHTML='';if(paginas>1){
  var mk=function(t,n,dis,cur,lab){var b=document.createElement('button');b.type='button';b.textContent=t;if(lab)b.setAttribute('aria-label',lab);b.disabled=!!dis;if(cur)b.setAttribute('aria-current','page');b.addEventListener('click',function(){pagina=n;pintar();history.replaceState(null,'',url());var top=document.getElementById('act-lista');if(top)top.scrollIntoView({behavior:'smooth',block:'start'})});pag.appendChild(b)};
  mk('‹',pagina-1,pagina<=1,false,'Página anterior');for(var i=1;i<=paginas;i++)mk(String(i),i,false,i===pagina,'Página '+i);mk('›',pagina+1,pagina>=paginas,false,'Página siguiente')}}
 [].forEach.call(document.querySelectorAll('[data-filtro-cat]'),function(b){var on=(b.getAttribute('data-filtro-cat')||'')===cat;b.setAttribute('aria-pressed',on?'true':'false')})}
var form=document.getElementById('act-form');
if(form)form.addEventListener('submit',function(e){e.preventDefault();texto=norm(q.value);pagina=1;pintar();history.replaceState(null,'',url())});
if(q)q.addEventListener('input',function(){texto=norm(q.value);pagina=1;pintar()});
[].forEach.call(document.querySelectorAll('[data-filtro-cat]'),function(b){b.addEventListener('click',function(){cat=b.getAttribute('data-filtro-cat')||'';pagina=1;pintar();history.replaceState(null,'',url())})});
leerUrl();pintar();
})();
