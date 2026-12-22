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
/* tabla y grafico de la UTM (dentro de mostrar) */
var act=hoy.slice(0,7),ms=Object.keys(d.utm).sort().slice(-13),tb=$('meses'),may=function(t){return t.charAt(0).toUpperCase()+t.slice(1)};
ms.slice().reverse().forEach(function(m){var tr=document.createElement('tr');if(m===act)tr.className='hoy';[may(mes(m+'-01')),V.pesos(d.utm[m]),V.pesos(d.utm[m]*12)].forEach(function(t,i){var x=document.createElement('td');x.textContent=t;if(!i&&m>=act){var n=document.createElement('small');n.textContent=m===act?'Mes actual':'Ya publicado';x.appendChild(n)}tr.appendChild(x)});tb.appendChild(tr)});
$('u-mas').addEventListener('click',function(){var t=document.querySelector('.u-panel').classList.toggle('todo');this.setAttribute('aria-expanded',t);this.textContent=t?'Ver menos meses':'Ver todos los meses'});
var ant=(act.slice(0,4)-1)+act.slice(4);
if(d.utm[act]&&d.utm[ant]){var pc=(d.utm[act]/d.utm[ant]-1)*100;$('u-var').textContent='La de '+mes(hoy)+' es '+Math.abs(pc).toLocaleString('es-CL',{maximumFractionDigits:1})+' % más '+(pc<0?'baja':'alta')+' que la de '+mes(ant+'-01')+'.'}
var caja=$('u-svg'),NS='http://www.w3.org/2000/svg';
function dibuja(){var W=caja.clientWidth,H=caja.clientHeight;if(!W||!H)return;caja.textContent='';
var vs=ms.map(function(m){return d.utm[m]}),lo=Math.floor(Math.min.apply(0,vs)/1000)*1000,hi=Math.ceil(Math.max.apply(0,vs)/1000)*1000,L=58,R=16,T=30,B=28;if(hi===lo)hi+=1000;
var X=function(i){return L+(W-L-R)*i/(ms.length-1)},Y=function(v){return T+(H-T-B)*(1-(v-lo)/(hi-lo))};
function el(n,a,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;s.appendChild(e);return e}
var s=document.createElementNS(NS,'svg');s.setAttribute('role','img');s.setAttribute('aria-label','Valor de la UTM entre '+mes(ms[0]+'-01')+' y '+mes(ms[ms.length-1]+'-01')+'. Los valores exactos están en la tabla.');caja.appendChild(s);
var paso=hi-lo>4000?2000:1000;for(var g=lo;g<=hi;g+=paso){el('line',{x1:L,x2:W-R,y1:Y(g),y2:Y(g),stroke:'#e1e4ea'});el('text',{x:L-10,y:Y(g)+4,'text-anchor':'end'},V.pesos(g))}
ms.forEach(function(m,i){if(i%(W<460?6:3)===0)el('text',{x:X(i),y:H-6,'text-anchor':i===0?'start':i===ms.length-1?'end':'middle'},MES[m.slice(5)-1].slice(0,3)+' '+m.slice(0,4))});
el('path',{d:'M'+vs.map(function(v,i){return X(i)+' '+Y(v)}).join('L'),fill:'none',stroke:'#1d2d52','stroke-width':2,'stroke-linejoin':'round'});
var k=ms.indexOf(act);if(k>=0){el('circle',{cx:X(k),cy:Y(vs[k]),r:6,fill:'#b08d57',stroke:'#fff','stroke-width':2});el('text',{x:X(k)-8,y:Y(vs[k])-12,'text-anchor':'end','class':'fu'},'Hoy '+V.pesos(vs[k]))}
var ln=el('line',{y1:T,y2:H-B,stroke:'#aab1be',visibility:'hidden'}),pt=el('circle',{r:5,fill:'#1d2d52',stroke:'#fff','stroke-width':2,visibility:'hidden'}),tip=document.createElement('div');tip.className='u-tip';tip.hidden=true;caja.appendChild(tip);
function ver(e){var r=caja.getBoundingClientRect(),i=Math.max(0,Math.min(ms.length-1,Math.round((e.clientX-r.left-L)/(W-L-R)*(ms.length-1)))),x=X(i),y=Y(vs[i]);
ln.setAttribute('x1',x);ln.setAttribute('x2',x);pt.setAttribute('cx',x);pt.setAttribute('cy',y);ln.setAttribute('visibility','visible');pt.setAttribute('visibility','visible');
tip.textContent='';var b=document.createElement('strong');b.textContent=V.pesos(vs[i]);tip.appendChild(b);tip.appendChild(document.createTextNode(may(mes(ms[i]+'-01'))));tip.hidden=false;var a=tip.offsetWidth/2;tip.style.left=Math.max(a,Math.min(W-a,x))+'px';tip.style.top=(y-14<tip.offsetHeight?y+tip.offsetHeight+14:y-14)+'px'}
function nada(){ln.setAttribute('visibility','hidden');pt.setAttribute('visibility','hidden');tip.hidden=true}
s.addEventListener('pointermove',ver);s.addEventListener('pointerdown',ver);s.addEventListener('pointerleave',nada)}
dibuja();var an=caja.clientWidth;window.addEventListener('resize',function(){if(caja.clientWidth!==an){an=caja.clientWidth;dibuja()}});
conv();sue();
}
function traer(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
var COPIA='https://raw.githubusercontent.com/vidi9295-lang/aubel-abogados/main/valores/valores.json';
function alDia(d){var h=VALORES.hoyChile();return VALORES.enPesos(d,'UF',h)&&VALORES.enPesos(d,'UTM',h)}
function falla(){['uf','utm','uta'].forEach(function(i){document.getElementById(i).textContent='No disponible'});document.getElementById('uf-p').textContent='No pudimos cargar los valores. Consúltalos en sii.cl.'}
traer('/valores/valores.json').catch(function(){return null}).then(function(d){return d&&alDia(d)?d:traer(COPIA).catch(function(){return d})}).then(function(d){d?mostrar(d):falla()});
})();
