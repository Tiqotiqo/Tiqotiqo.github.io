const LANG=(()=>{const q=new URLSearchParams(location.search).get('lang');
  if(q==='en'||q==='es'){try{localStorage.setItem('lang',q)}catch{}return q}
  try{return localStorage.getItem('lang')==='es'?'es':'en'}catch{return 'en'}})();
const tr=(en,es)=>LANG==='es'?es:en;
const ES={
  title:'Tiqotiqo · Tu día, en orden',
  desc:'Tareas, calendario, hábitos, Focus, notas y estudios en una sola app. Funciona sin conexión, sin cuenta, sin anuncios y sin rastreadores.',
  nav1:'Un día',nav2:'Qué más hace',nav3:'Privacidad',nav4:'Quién la hace',
  h1:'Tu día,<br>en orden<span class="dot">.</span>',
  lead:'Tareas, calendario, hábitos, Focus, notas y estudios en una sola app. <b>Todo se queda en tu dispositivo</b>: sin cuenta, sin anuncios y sin rastreadores.',
  cta:'Pasa un día conmigo',plats:'beta muy pronto',
  n1:'escribe como hablas',n2:'lo que se te pasó',n3:'y lo que toca hoy',
  k_day:'Un día cualquiera',h_day:'Así es un día <span class="dim">con Tiqo al lado.</span>',
  k_more:'Y además',h_more:'Lo que no cabe <span class="dim">en un día.</span>',
  vault_t:'La bóveda de notas',vault_d:'Tus apuntes en un mapa. El grafo enseña cómo se conectan las ideas.',
  sketch_t:'Un lienzo para pensar',sketch_d:'Esquemas, flechas y notas a mano, como en papel.',
  k_x:'Y muchas más',x_stats:'Estadísticas',x_island:'Isla de escritorio',x_ai:'Asistente con IA',x_lock:'Bloqueo con PIN',x_more:'y mucho más',
  xd_stats:'Cuánto haces y a qué horas rindes más.',xd_kanban:'Tus tareas en columnas, de pendiente a hecha.',
  xd_island:'Una isla arriba de la pantalla para apuntar sin abrir la app.',xd_ai:'Opcional, con tu cuenta. Le pides cosas con tus palabras.',
  xd_pdf:'Abres tus PDF y los marcas sin salir.',xd_lock:'Ctrl L y nadie entra sin tu PIN.',xd_widget:'Tu día en la pantalla de inicio de Android.',
  xd_more:'Tareas que se repiten, recordatorios, copias de seguridad, CSV…',xd_def:'Pasa por encima de cualquiera.',
  h_priv:'Lo tuyo se queda <span class="dim">contigo.</span>',
  p1:'Cuenta',p1d:'No hace falta. <strong>Abres la app y empiezas.</strong>',
  p2:'Anuncios',p2d:'Ni ahora ni luego. Nada se mete entre tú y tu día.',
  p3:'Rastreadores',p3d:'Nadie mira lo que haces. <strong>Ni siquiera yo.</strong>',
  p4:'Suscripción',p4d:'Es gratis. Del todo, sin versión de pago.',
  y1:'En tu dispositivo',y1d:'Todo se guarda en local y funciona sin conexión.',
  y2:'Sincroniza a tu manera',y2d:'Con una carpeta tuya o por WebDAV: Nextcloud, Koofr o tu NAS.',
  y3:'Código abierto',y3d:'Bajo GPL-3.0. Puedes leer cada línea en GitHub.',
  mani:'Organizarte no debería ser un trabajo más. Abres, ves lo que toca, lo haces y cierras. Sin cuenta que crear, sin anuncios que esquivar y sin nadie mirando. Solo tu día, en orden.',
  h_soon:'Llega pronto<span class="dot">.</span>',soon_d:'La beta 0.1 sale a la vez en las tres plataformas. Gratis, sin cuenta y de código abierto.',
  badge:'<b>Beta 0.1</b> en camino',repo:'Avísame cuando salga: sigue el repo',
  hi:'Hola, soy InlitX.',on_gh:'@InlitX en GitHub',wal:'O directo a una cartera. Toca para copiar.',
  ps:'<em>P. D.</em>¿Sin café? También ayuda mucho <a href="https://github.com/Tiqotiqo/Tiqo" target="_blank" rel="noopener">darle una estrella en GitHub</a>, <a href="https://github.com/Tiqotiqo/Tiqo/issues" target="_blank" rel="noopener">contarme un fallo</a> o echar un ojo a <a href="https://inlitxapps.github.io/" target="_blank" rel="noopener">mis otras apps</a>.',
  letter:`<p>Tiqotiqo nació de una necesidad de estudiante. Entre clases, tareas, exámenes y asignaturas que preparar, me costaba muchísimo llevarlo todo. Y, la verdad, me cuesta mucho ponerme a trabajar sin más. Necesito tenerlo todo listo y a la vista para arrancar.</p>
      <p>Probé muchas apps. Casi todas eran de pago o lo mejor estaba detrás de una suscripción, y como estudiante no me lo podía permitir. Así que dejé de buscar y me puse a hacer la mía, en mis ratos libres.</p>
      <p>Si has llegado hasta aquí, seguramente te pasa algo parecido. <strong>Ojalá Tiqo te ayude a tener el día un poco más en orden.</strong> Esa es toda la idea.</p>
      <p>Detrás no hay ninguna empresa, solo yo. Por eso no tendrá anuncios ni planes de pago. Si algún día te ahorra un buen rato y te apetece devolver el favor, un café me ayuda a seguir.</p>`,
  f_tag:'Tu día, en orden. Gratis, sin cuenta y de código abierto.',f_app:'La app',f_when:'Cuándo sale',
  f_proj:'El proyecto',f_code:'Código en GitHub',f_bug:'Avisar de un fallo',f_lic:'Licencia GPL-3.0',f_sup:'Apoyar',f_made:'Hecha con calma, una tarea cada vez.',
  a_hero:'Tiqo, la mascota. Tócala.',a_walk:'Tiqo paseando',a_today:'Tiqotiqo en la pantalla Hoy: tareas del día, hábitos y tiempo de Focus',
  a_vault:'Grafo de notas de la bóveda',a_sketch:'Lienzo con un esquema de la fotosíntesis',a_sleep:'Tiqo durmiendo',a_idea:'La idea',
  a_wave:'Tiqo saludando',a_peek:'Tiqo asomándose',a_kofi:'Apóyame en Ko-fi',lang:'Idioma',
};
if(LANG==='es'){
  document.documentElement.lang='es';document.title=ES.title;
  document.querySelector('meta[name=description]').content=ES.desc;
  document.querySelectorAll('[data-t]').forEach(el=>{const v=ES[el.dataset.t];if(v!=null)el.innerHTML=v});
  document.querySelectorAll('[data-ta]').forEach(el=>el.dataset.ta.split(';').forEach(p=>{const [a,k]=p.split(':');if(ES[k]!=null)el.setAttribute(a,ES[k])}));
  document.querySelectorAll('.wallet').forEach(b=>{b.setAttribute('aria-label','Copiar la dirección de '+b.querySelector('b').textContent);b.querySelector('.wc').textContent='Copiar'});
  document.querySelector('.lang').setAttribute('aria-label',ES.lang);
}
document.querySelectorAll('.lang button').forEach(b=>{const on=b.dataset.lang===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
  b.onclick=()=>{if(b.dataset.lang===LANG)return;try{localStorage.setItem('lang',b.dataset.lang)}catch{}
    const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',b.dataset.lang);location.replace(u)}else location.reload()}});
