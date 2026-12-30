/* Cloudflare Web Analytics: estadisticas de visitas sin cookies. Solo mide en el dominio real. */
(function(){if(!/(^|\.)aubelabogados\.cl$/.test(location.hostname))return;var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token": "327be6e38bc245718b70e1e64bda3d61"}');document.head.appendChild(s)})();
(function(){
var tg=document.querySelector('.tg'),nav=document.getElementById('nav');
if(tg&&nav){tg.addEventListener('click',function(){var o=nav.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');tg.setAttribute('aria-expanded','false')}})}
var form=document.getElementById('consulta');if(!form)return;
var out=document.getElementById('resultado'),btn=form.querySelector('button[type=submit]'),t0=Date.now(),last=0;
var RULES={nombre:function(v){return v.trim().length>=3&&v.trim().length<=120||'Escribe tu nombre completo.'},
correo:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())&&v.length<=160||'Escribe un correo válido.'},
telefono:function(v){var d=v.replace(/[^\d]/g,'');return /^[+\d\s()-]+$/.test(v)&&d.length>=8&&d.length<=15||'Escribe un teléfono válido (8 a 15 dígitos).'},
area:function(v){return v!==''||'Elige un área.'},
mensaje:function(v){return v.trim().length>=20&&v.length<=2000||'Describe tu consulta en al menos 20 caracteres (máximo 2000).'},
privacidad:function(v,el){return el.checked||'Debes aceptar la política de privacidad.'}};
function check(el){var r=RULES[el.name];if(!r)return true;var res=r(el.value,el),box=el.closest('.f')||el.closest('.chk').parentNode;var e=box.querySelector('.err');
if(res===true){box.classList.remove('bad');if(e)e.textContent='';el.removeAttribute('aria-invalid');return true}
box.classList.add('bad');if(e)e.textContent=res;el.setAttribute('aria-invalid','true');return false}
form.addEventListener('input',function(e){if(e.target.closest('.bad'))check(e.target)});
form.addEventListener('submit',function(ev){ev.preventDefault();out.className='';out.textContent='';
var ok=true,first=null;[].forEach.call(form.querySelectorAll('input,select,textarea'),function(el){if(RULES[el.name]&&!check(el)){ok=false;first=first||el}});
if(!ok){first.focus();return}
if(form.website.value||Date.now()-t0<3000){return show('no','No pudimos enviar la consulta. Inténtalo nuevamente.')}
if(Date.now()-last<30000){return show('no','Espera unos segundos antes de enviar otra consulta.')}
var url=form.getAttribute('data-endpoint');
if(!url){return show('no','El envío en línea aún no está habilitado. Escríbenos a aubelabogados@gmail.com.')}
btn.disabled=true;btn.textContent='Enviando...';
var data={nombre:form.nombre.value.trim(),correo:form.correo.value.trim(),telefono:form.telefono.value.trim(),area:form.area.value,mensaje:form.mensaje.value.trim(),privacidad:true};
fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
.then(function(r){if(!r.ok)throw new Error(r.status);last=Date.now();form.reset();show('ok','Recibimos tu consulta. Nos pondremos en contacto contigo al correo o teléfono indicado.')})
.catch(function(){show('no','No pudimos enviar la consulta. Inténtalo nuevamente o escríbenos a aubelabogados@gmail.com.')})
.finally(function(){btn.disabled=false;btn.textContent='Enviar consulta'})});
function show(k,t){out.className='msg '+k;out.textContent=t;out.setAttribute('role','status')}
})();
/* Botones de redes sociales al pie de todas las paginas (la portada ya los trae escritos). */
(function(){try{var a=document.querySelector('footer .aviso');if(!a||document.querySelector('.redes'))return;
var s=document.createElement('style');s.textContent=".redes{margin-top:40px;text-align:center}.redes ul{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}.redes a{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:150px;min-height:48px;padding:0 20px;border:1px solid rgba(201,165,95,.5);border-radius:999px;background:rgba(255,255,255,.04);font-weight:600;transition:background .25s,color .25s,border-color .25s}.redes svg{width:20px;height:20px;flex:none;color:var(--gold)}.redes a:hover,.redes a:focus-visible{background:var(--gold);border-color:var(--gold);color:#0a1424;text-decoration:none}.redes a:hover svg,.redes a:focus-visible svg{color:inherit}@media(max-width:700px){.redes ul{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:380px;margin-inline:auto}.redes a{min-width:0;width:100%;padding:0 12px}}";document.head.appendChild(s);
a.insertAdjacentHTML('beforebegin',"<div class=\"redes\"><h3>Síguenos</h3><ul><li><a href=\"https://www.youtube.com/@AubelAbogados\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path fill-rule=\"evenodd\" d=\"M5 4.5h14a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4zm4.8 4v7l6-3.5z\"/></svg>YouTube</a></li><li><a href=\"https://www.instagram.com/aubel.abogados/\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"17.2\" cy=\"6.8\" r=\"1.3\"/></svg>Instagram</a></li><li><a href=\"https://www.facebook.com/profile.php?id=61598039190874\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path d=\"M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.1 15.94 2 14.64 2 11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z\"/></svg>Facebook</a></li><li><a href=\"https://www.tiktok.com/@aubel.abogados\" target=\"_blank\" rel=\"noopener\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path d=\"M16 8.245V15.5a6.5 6.5 0 1 1-5-6.326v3.163a3.5 3.5 0 1 0 2 3.163V2h3a5 5 0 0 0 5 5v3a7.966 7.966 0 0 1-5-1.755z\"/></svg>TikTok</a></li></ul></div>")}catch(e){}})();
