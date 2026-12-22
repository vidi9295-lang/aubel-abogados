/* Reparto sin testamento: arts. 988 y 989 del Codigo Civil y art. 16 de la Ley 20.830. Devuelve [nombre, cantidad, parte de cada uno]. */
function reparto(conyuge,hijos,padres){
if(hijos>0){if(!conyuge)return[['Hijo',hijos,1/hijos]];
var c=hijos===1?.5:Math.max(2/(hijos+2),.25);return[['Cónyuge o conviviente civil',1,c],['Hijo',hijos,(1-c)/hijos]]}
if(conyuge)return padres?[['Cónyuge o conviviente civil',1,2/3],['Padre o madre',padres,1/3/padres]]:[['Cónyuge o conviviente civil',1,1]];
return padres?[['Padre o madre',padres,1/padres]]:[]}
if(typeof document!=='undefined'){(function(){
var g=function(i){return document.getElementById(i)},c=g('h-c'),h=g('h-h'),p=g('h-p'),b=g('h-b'),l=g('h-l'),n=g('h-n');
function pct(x){return (x*100).toLocaleString('es-CL',{maximumFractionDigits:1})+' %'}
function ver(){b.textContent='';l.textContent='';n.textContent='';var t=h.value.trim(),k=Number(t),ok=/^\d+$/.test(t)&&k<=20;
g('h-pc').hidden=!ok||k>0;if(!ok){n.textContent='Escribe un número de hijos entre 0 y 20.';return}
var r=reparto(c.value==='1',k,Number(p.value));
if(!r.length){n.textContent='Heredan los otros ascendientes, como los abuelos. Si no hay, los hermanos y después otros parientes. Este caso conviene revisarlo con más detalle.';return}
r.forEach(function(x,j){for(var i=0;i<x[1];i++){var s=document.createElement('span');s.className='h-s'+(x[0].charAt(0)==='C'?'1':'2');s.style.flexGrow=x[2];b.appendChild(s)}
var li=document.createElement('li'),a=document.createElement('span'),q=document.createElement('strong');a.className='h-s'+(x[0].charAt(0)==='C'?'1':'2');
a.textContent=x[1]===1?x[0]:(x[0]==='Hijo'?'Cada hijo ('+x[1]+')':'Cada uno de los padres');q.textContent=pct(x[2]);li.appendChild(a);li.appendChild(q);l.appendChild(li)});
if(k===0&&c.value==='1'&&p.value==='0')n.textContent='Si no hay padres vivos pero sí abuelos, ellos concurren con un tercio.'}
[c,h,p].forEach(function(e){e.addEventListener('input',ver);e.addEventListener('change',ver)});g('h-calc').addEventListener('submit',function(e){e.preventDefault()});ver();
/* Cuenta los documentos marcados. No guarda ni envia nada. */
document.querySelectorAll('.q-docs fieldset').forEach(function(f){f.addEventListener('change',function(){var t=f.querySelectorAll('input');f.querySelector('.q-cta').textContent=f.querySelectorAll('input:checked').length+' de '+t.length+' listos'})});
})()}
