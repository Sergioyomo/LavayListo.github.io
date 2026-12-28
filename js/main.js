'use strict';
var PRECIOS={"edredon-nordico": ["Edredón nórdico", 18.0], "colada-de-8-kg": ["Colada de 8 kg", 12.0], "traje-de-caballero": ["Traje de caballero", 14.0], "planchado-por-prendas": ["Planchado por prendas", 1.5], "vestido-de-fiesta": ["Vestido de fiesta", 22.0], "arreglos-de-costura": ["Arreglos de costura", 8.0]};
var pagina=document.body.dataset.pagina;
(function(){var b=document.querySelector('.btn-menu'),n=document.getElementById('menu-principal');if(!b||!n)return;
  function cerrar(){n.classList.remove('abierto');b.setAttribute('aria-expanded','false');}
  b.addEventListener('click',function(){var a=b.getAttribute('aria-expanded')==='true';if(a){cerrar();}else{n.classList.add('abierto');b.setAttribute('aria-expanded','true');}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('abierto')){cerrar();b.focus();}});})();
function norm(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();}
if(pagina==='servicios'){(function(){var tarjetas=[].slice.call(document.querySelectorAll('.catalogo .tarjeta')),res=document.querySelector('.resultados');
  var q=new URLSearchParams(location.search).get('q');
  if(q){var n=0;tarjetas.forEach(function(t){var ok=norm(t.dataset.nombre+' '+t.dataset.cat).indexOf(norm(q))>-1;t.hidden=!ok;if(ok)n++;});
    if(n){res.textContent=n+' resultado'+(n>1?'s':'')+' para «'+q+'»';}else{res.innerHTML='No hay resultados para «'+q+'». Prueba con otra palabra o '+'<a href="servicios.html">mira todos los servicios</a>.';}
    var c=document.getElementById('q');if(c)c.value=q;}
  document.querySelectorAll('.filtro').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.filtro').forEach(function(o){o.setAttribute('aria-pressed',String(o===b));});
    var cat=b.dataset.cat,n=0;tarjetas.forEach(function(t){var ok=(cat==='*'||t.dataset.cat===cat);t.hidden=!ok;if(ok)n++;});
    res.textContent=n+' servicio'+(n>1?'s':'');});});
  tarjetas.forEach(function(t){t.addEventListener('dblclick',function(){var d=t.querySelector('.detalle');d.hidden=!d.hidden;});});
})();}
if(pagina==='inicio'||pagina==='servicios'){setTimeout(function(){var d=document.createElement('div');d.className='promo-barra';
  d.textContent='¡Nuevo! 10 % de descuento en tu primera reserva online';var m=document.getElementById('principal');m.insertBefore(d,m.firstChild);},1500);}
(function(){var f=document.querySelector('.boletin');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();
  f.querySelector('.estado').textContent='¡Gracias! Te hemos apuntado al boletín.';});})();
if(pagina==='reservar'){(function(){var f=document.querySelector('.asistente');if(!f)return;if(!/Chrome\//.test(navigator.userAgent)){f.hidden=true;var a=document.querySelector('.aviso-nav');a.hidden=false;
    a.textContent='Tu navegador no es compatible con el sistema de reservas. Por favor, usa Google Chrome.';return;}
  var pasos=f.querySelectorAll('.paso'),actual=1;
  function leerFecha(v){if(!v)return null;var p=v.split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
  function etiqueta(c){var l=f.querySelector('label[for="'+c.id+'"]');return l?l.textContent.replace('(opcional)','').trim():c.name;}
  function datos(){return {servicio:f.servicio.value,fecha:f.fecha.value,hora:f.hora.value,nombre:f.nombre.value};}
  var s=new URLSearchParams(location.search).get('servicio');if(s&&f.servicio.querySelector('option[value="'+s+'"]'))f.servicio.value=s;
  function ir(n){actual=n;pasos.forEach(function(p){p.hidden=(+p.dataset.paso!==n);});
    document.querySelectorAll('.progreso li').forEach(function(li){var k=+li.dataset.paso;li.classList.toggle('hecho',k<n);if(k===n)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');});
    var lg=pasos[n-1].querySelector('legend');window.scrollTo(0,0);}
  function error(c){var v=c.type==='checkbox'?c.checked:c.value.trim();if(c.required&&!v)return 'ERR_VALIDATION: field \''+c.name+'\' required (422)';
    if(c.name==='tel'&&v&&!/^[6-9]\d{8}$/.test(v.replace(/\s/g,'')))return 'ERR_VALIDATION: field \'tel\' regex mismatch (422)';
    if(c.name==='email'&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return 'ERR_VALIDATION: field \'email\' invalid format (422)';
    if(c.name==='fecha'&&v){var d=leerFecha(v),hoy=new Date();hoy.setHours(0,0,0,0);
          if(!d||isNaN(d))return 'ERR_DATE_FORMAT (400)';if(d<hoy)return 'ERR_DATE_PAST (400)';if(d.getDay()===0)return 'ERR_SLOT_UNAVAILABLE (409)';} return '';}
  function validar(paso){var primero=null;paso.querySelectorAll('input,select,textarea').forEach(function(c){var m=error(c),p=c.parentNode.querySelector('.error');
      c.classList.toggle('invalido',!!m);if(m){c.setAttribute('aria-invalid','true');}else{c.removeAttribute('aria-invalid');}
      if(p){p.hidden=!m;p.textContent=m;}if(m&&!primero)primero=c;});if(primero)primero.focus();return !primero;}
  f.querySelectorAll('.siguiente').forEach(function(b){b.addEventListener('click',function(){if(!validar(pasos[actual-1]))return;
    if(actual===2){var sv=PRECIOS[f.servicio.value]||['',0],g=2.95;f.querySelector('.r-servicio').textContent=sv[0];
      f.querySelector('.r-fecha').textContent=f.fecha.value+' · '+f.hora.value;f.querySelector('.r-nombre').textContent=f.nombre.value;
      function eu(x){return x.toFixed(2).replace('.',',')+' €';}f.querySelector('.r-precio').textContent=eu(sv[1]);f.querySelector('.r-total').textContent=eu(sv[1]+g);}
    ir(actual+1);});});
  f.querySelectorAll('.atras').forEach(function(b){b.addEventListener('click',function(){ir(actual-1);});});
  var r=f.querySelector('.reiniciar');if(r)r.addEventListener('click',function(){if(confirm('¿Seguro que quieres borrar todos los datos y empezar de nuevo?')){f.reset();ir(1);}});
  f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('.confirmar');
    console.log('reserva enviada',datos());setTimeout(function(){f.reset();ir(1);},3000);});
  ir(1);})();}
