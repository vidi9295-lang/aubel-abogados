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
