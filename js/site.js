const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const lerp=(a,b,t)=>a+(b-a)*t;
const PI=Math.PI,sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,abs=Math.abs,exp=Math.exp;
const BODY=new Path2D('M136 512C122 420 214 352 294 392C336 413 372 446 396 462C410 471 424 470 436 458C530 368 642 252 718 178C786 112 924 150 906 258C898 312 756 556 636 724C566 822 470 890 370 874C270 858 206 790 178 702C156 632 140 576 136 512Z');
const HEART=new Path2D('M0 46C-80 -6 -46 -70 0 -26C46 -70 80 -6 0 46Z');
const INK='#0d0c13',EYE_L=[350,676],EYE_R=[494,658],PIV=[420,890];
let pointer={x:innerWidth/2,y:innerHeight*.4};
addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY}},{passive:true});
function pose(mood,t){const p={dy:0,rot:0,sx:1,sy:1,sh:1,fL:0,fR:0,fLa:0,fRa:0};
  switch(mood){
    case'idle':{const a=sin(t*PI*2/3.2);p.dy=a*6;p.sy=1+.015*a;p.sx=1-.01*a;break}
    case'wave':{const a=sin(t*PI*2/1.6);p.rot=a*8;p.dy=-abs(a)*8;break}
    case'walk':{const a=sin(t*PI*2/.9);p.rot=a*6;p.dy=-abs(a)*16;p.fL=max(0,a)*28;p.fR=max(0,-a)*28;p.fLa=-18-a*10;p.fRa=10-a*10;break}
    case'happy':{const q=(t%1.1)/1.1,h=sin(PI*q);p.dy=-110*h;p.sy=1+.07*(h-.35);p.sx=1-.05*(h-.35);p.rot=4*sin(PI*2*q);p.sh=1-.35*h;p.fLa=24*h;p.fRa=-24*h;p.fL=10*h;p.fR=10*h;break}
    case'think':{p.rot=-5+sin(t*PI*2/3)*1.5;p.dy=sin(t*PI*2/3)*3;break}
    case'sleep':{const a=sin(t*PI*2/3.6);p.rot=7;p.dy=6;p.sy=1+.025*a;p.sx=1-.012*a;break}
    case'focus':{p.rot=-3;p.dy=sin(t*PI*2/2.4)*3;break}
    case'dance':{const a=sin(t*PI*2/.7),hop=abs(sin(t*PI*2/.35));p.rot=a*12;p.dy=-hop*34;p.sx=1+.03*hop;p.sy=1-.03*hop;p.fL=max(0,a)*22;p.fR=max(0,-a)*22;p.fLa=-20*a;p.fRa=-20*a;break}
    case'look':{const a=sin(t*PI*2/3.2);p.rot=a*3;p.dy=sin(t*PI*2/1.6)*2;break}
    case'love':{const a=sin(t*PI*2/1.2);p.rot=a*4;p.dy=-abs(a)*6;p.sx=1+.02*abs(a);break}
    case'stretch':{const q=(t%2.6)/2.6,up=max(0,min(1,sin(PI*min(1,q*1.6))));p.sy=1+.14*up;p.sx=1-.07*up;p.rot=sin(t*PI*2/2.6)*2;break}
    case'dizzy':{p.rot=sin(t*PI*2/.9)*15;p.dy=sin(t*PI*2/.45)*5;p.sx=1+.03*sin(t*PI*2/.9);p.fLa=sin(t*7)*20;p.fRa=-sin(t*7)*20;break}
    case'puff':{const a=sin(t*PI*2/.5);p.sx=1.16+.02*a;p.sy=1.1-.015*a;p.dy=-6;p.rot=sin(t*45)*1.4;p.sh=1.15;break}
  }return p}
class Tiqo{
  constructor(el){this.el=el;this.cv=document.createElement('canvas');el.prepend(this.cv);this.ctx=this.cv.getContext('2d');
    this.mood=el.dataset.mood||'idle';this.t0=performance.now()/1000;this.vis=true;this.look=[0,0];this.kickAt=-9;this.size();
    new IntersectionObserver(e=>this.vis=e[0].isIntersecting).observe(el);addEventListener('resize',()=>this.size())}
  size(){const r=this.el.getBoundingClientRect(),d=min(2,devicePixelRatio||1);this.px=r.width;this.cv.width=Math.round(r.width*d);this.cv.height=Math.round(r.height*d);this.dpr=d}
  set(m){if(m!==this.mood){this.mood=m;this.t0=performance.now()/1000}}
  kick(){this.kickAt=performance.now()/1000}
  draw(now){if(!this.vis)return;if(!this.px||this.px!==this.el.getBoundingClientRect().width)this.size();if(!this.px)return;
    const c=this.ctx,s=now/1000,t=RM?.8:s-this.t0,k=this.px*this.dpr/1100,m=this.mood,p=pose(m,t),hasF='filter' in c;
    const kt=s-this.kickAt,kk=kt<1.2?exp(-kt*6)*cos(kt*22):0;p.sx*=1+.2*kk;p.sy*=1-.2*kk;
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);c.setTransform(k,0,0,k,0,0);c.translate(0,60);
    c.save();if(hasF)c.filter=`blur(${22*k}px)`;c.fillStyle='rgba(190,180,230,.2)';c.beginPath();c.ellipse(420,935,250*p.sh,30,0,0,PI*2);c.fill();c.restore();
    c.save();c.translate(PIV[0],PIV[1]+p.dy);c.rotate(p.rot*PI/180);c.scale(p.sx,p.sy);c.translate(-PIV[0],-PIV[1]);
    c.fillStyle=INK;c.beginPath();c.ellipse(330,878-p.fL,50,30,p.fLa*PI/180,0,PI*2);c.fill();c.beginPath();c.ellipse(446,874-p.fR,50,30,p.fRa*PI/180,0,PI*2);c.fill();
    const g=c.createRadialGradient(435,365,0,435,365,700);g.addColorStop(0,m==='puff'?'#3a1f2e':'#22212e');g.addColorStop(.55,'#0d0c13');g.addColorStop(1,'#060509');
    c.save();if(hasF)c.filter=`blur(${26*k}px)`;c.lineWidth=46;c.strokeStyle=m==='puff'?'rgba(255,120,150,.45)':'rgba(164,139,255,.24)';c.stroke(BODY);c.restore();
    c.fillStyle=g;c.fill(BODY);
    c.save();c.clip(BODY);if(hasF)c.filter=`blur(${22*k}px)`;c.lineWidth=56;c.strokeStyle=m==='puff'?'rgba(255,140,170,.85)':'rgba(164,139,255,.7)';c.stroke(BODY);
    if(hasF)c.filter=`blur(${14*k}px)`;c.lineCap='round';c.lineWidth=30;c.strokeStyle='rgba(255,255,255,.14)';c.beginPath();c.moveTo(760,190);c.lineTo(520,430);c.stroke();c.restore();
    this.eyes(c,t,m);this.extras(c,t,m);c.restore()}
  eyes(c,t,m){c.save();c.translate(422,667);c.rotate(10*PI/180);c.translate(-422,-667);
    c.fillStyle='#fff';c.strokeStyle='#fff';c.lineCap='round';
    const b=t%4.3,blink=b<.16?sin(b/.16*PI):0,ry=86*(1-.92*blink);
    const r=this.el.getBoundingClientRect(),cx=r.left+r.width*.4,cy=r.top+r.height*.62;
    const dx=pointer.x-cx,dy=pointer.y-cy,L=Math.hypot(dx,dy)||1,f=min(1,L/300);
    const fl=this.el.classList.contains('flip')?-1:1;this.look[0]=lerp(this.look[0],fl*dx/L*30*f,.15);this.look[1]=lerp(this.look[1],dy/L*30*f,.15);const [lx,ly]=this.look;
    const arc=(e,up)=>{c.beginPath();if(up){c.moveTo(e[0]-44,e[1]+14);c.quadraticCurveTo(e[0],e[1]-50,e[0]+44,e[1]+14)}else{c.moveTo(e[0]-44,e[1]-6);c.quadraticCurveTo(e[0],e[1]+34,e[0]+44,e[1]-6)}c.stroke()};
    const oval=(x,y,w,h)=>{c.beginPath();c.ellipse(x,y,w/2,max(1,h/2),0,0,PI*2);c.fill()};
    switch(m){
      case'happy':case'wave':case'dance':c.lineWidth=30;arc(EYE_L,1);arc(EYE_R,1);break;
      case'sleep':c.lineWidth=22;arc(EYE_L,0);arc(EYE_R,0);break;
      case'think':for(const e of[EYE_L,EYE_R])oval(e[0]+16,e[1]-22,100,ry*1.86);break;
      case'look':{const q=(t%3.2)/3.2,x=q<.25?-28:q<.5?0:q<.75?28:0;for(const e of[EYE_L,EYE_R])oval(e[0]+x,e[1]-4,100,ry*1.9);break}
      case'love':{const s=1+.08*sin(t*PI*2/.6);c.fillStyle='#ff6b8b';for(const e of[EYE_L,EYE_R]){c.save();c.translate(e[0],e[1]);c.scale(s,s);c.fill(HEART);c.restore()}break}
      case'stretch':c.lineWidth=24;for(const e of[EYE_L,EYE_R]){c.beginPath();c.moveTo(e[0]-40,e[1]);c.lineTo(e[0]+40,e[1]);c.stroke()}break;
      case'focus':[EYE_L,EYE_R].forEach((e,i)=>{const a=(i?4:-20)*PI/180;c.save();c.translate(e[0],e[1]);c.rotate(a);c.beginPath();c.rect(-90,-30,180,200);c.clip();c.rotate(-a);oval(0,0,108,ry*2);c.restore()});break;
      case'dizzy':c.lineWidth=16;[EYE_L,EYE_R].forEach((e,i)=>{c.save();c.translate(e[0],e[1]);c.rotate((i?1:-1)*t*7);c.beginPath();for(let a=0;a<PI*4.2;a+=.25){const rr=4+a*5.2;a?c.lineTo(cos(a)*rr,sin(a)*rr):c.moveTo(rr,0)}c.stroke();c.restore()});break;
      case'puff':[EYE_L,EYE_R].forEach((e,i)=>{oval(e[0],e[1]+10,96,ry*1.3);c.save();c.lineWidth=26;c.strokeStyle=INK;c.beginPath();const sgn=i?1:-1;c.moveTo(e[0]+sgn*62,e[1]-92);c.lineTo(e[0]-sgn*40,e[1]-40);c.stroke();c.restore()});break;
      default:for(const e of[EYE_L,EYE_R])oval(e[0]+lx,e[1]+ly,108,ry*2);
    }c.restore()}
  extras(c,t,m){const soft='rgba(208,197,255,';
    if(m==='happy')[[900,120,1.1,0],[970,300,.6,.33],[800,60,.5,.66]].forEach(([x,y,s,o])=>{const k=.55+.45*sin((t/1.1+o)*PI*2);c.save();c.translate(x,y);c.scale(s*k,s*k);
      c.beginPath();c.moveTo(0,-40);c.quadraticCurveTo(6,-6,40,0);c.quadraticCurveTo(6,6,0,40);c.quadraticCurveTo(-6,6,-40,0);c.quadraticCurveTo(-6,-6,0,-40);c.fillStyle=soft+'1)';c.fill();c.restore()});
    if(m==='sleep')for(let i=0;i<3;i++){const q=(t/2.4+i/3)%1,a=sin(PI*q),s=18+22*q,ox=880+60*q,oy=170-210*q;
      c.beginPath();c.moveTo(ox-s,oy-s);c.lineTo(ox+s,oy-s);c.lineTo(ox-s,oy+s);c.lineTo(ox+s,oy+s);c.lineWidth=12;c.lineCap='round';c.lineJoin='round';c.strokeStyle=soft+a+')';c.stroke()}
    if(m==='love')for(let i=0;i<3;i++){const q=(t/1.8+i/3)%1,a=sin(PI*q);c.save();c.translate(860+70*i+20*sin(q*6),260-240*q);c.scale(.5+.15*i,.5+.15*i);c.fillStyle=`rgba(255,107,139,${a})`;c.fill(HEART);c.restore()}
    if(m==='dance')for(let i=0;i<2;i++){const q=(t/.7+i/2)%1,a=sin(PI*q),ox=i?900:120,oy=220-120*q;c.fillStyle=c.strokeStyle=soft+a+')';
      c.beginPath();c.arc(ox,oy,10+8*a,0,PI*2);c.fill();c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(ox,oy);c.lineTo(ox,oy-70);c.stroke()}
    if(m==='think')for(let i=0;i<3;i++){const q=((t*1.2)-i*.25)%1.5,a=q<1?sin(PI*q):0;c.fillStyle=soft+(.25+.75*a)+')';c.beginPath();c.arc(960+i*46,170-i*50,14+i*6,0,PI*2);c.fill()}
    if(m==='dizzy')for(let i=0;i<3;i++){const a=t*3+i*PI*2/3,x=640+cos(a)*190,y=140+sin(a)*44;c.save();c.translate(x,y);c.rotate(t*4);c.fillStyle=`rgba(255,214,102,${.6+.4*sin(a)})`;c.beginPath();for(let j=0;j<10;j++){const rr=j%2?14:34,aa=j*PI/5;c.lineTo(cos(aa)*rr,sin(aa)*rr)}c.fill();c.restore()}
    if(m==='puff')for(let i=0;i<2;i++){const q=(t/.9+i/2)%1,a=sin(PI*q),ox=i?930:300,oy=230-170*q;c.fillStyle=`rgba(255,255,255,${.5*a})`;c.beginPath();c.arc(ox,oy,24+30*q,0,PI*2);c.arc(ox+30,oy-14,18+24*q,0,PI*2);c.fill()}
  }
}
const tiqos=[...document.querySelectorAll('.tiqo')].map(el=>{const t=new Tiqo(el);el._t=t;return t});
function bubbleSay(el,text,ms=2600){if(!el)return;if(el.textContent!==text)el.textContent=text;el.classList.add('on');
  clearTimeout(el._hide);if(ms)el._hide=setTimeout(()=>el.classList.remove('on'),ms)}
class Buddy{
  constructor(el,bubble,o={}){this.el=el;this.t=el._t;this.b=bubble;this.o=o;this.hits=[];this.state='calm';this.i=0;this.last=0;this.rest=o.rest||'idle';
    if(!el.classList.contains('poke'))return;
    el.addEventListener('pointerdown',e=>{if(e.button===0)this.poke()});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();this.poke()}})}
  say(text,ms=2600,force=false){const now=performance.now();if(!force&&now-this.last<900&&this.b.classList.contains('on'))return;this.last=now;bubbleSay(this.b,text,ms)}
  poke(){const now=performance.now();this.hits=this.hits.filter(h=>now-h<2200);this.hits.push(now);const n=this.hits.length;this.t.kick();
    clearTimeout(this.calmT);
    if(n>=8||this.state==='puff'){if(this.state!=='puff'){this.state='puff';this.t.set('puff');this.say(pick(this.o.puff||PUFF),2400,true)}}
    else if(n>=4){if(this.state!=='dizzy'){this.state='dizzy';this.t.set('dizzy');this.say(pick(this.o.dizzy||DIZZY),2200,true)}}
    else{this.state='calm';this.t.set(this.o.react||'happy');const L=this.o.lines||[];if(L.length)this.say(L[this.i++%L.length])}
    this.calmT=setTimeout(()=>{const was=this.state;this.state='calm';this.hits=[];this.t.set(this.rest);
      if(was==='puff')this.say(pick(CALM_PUFF),2600,true);else if(was==='dizzy')this.say(pick(CALM_DIZZY),2200,true)},this.state==='puff'?2600:this.state==='dizzy'?1900:1500)}
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const DIZZY=tr(['Whoa… I\'m getting dizzy.','Everything\'s spinning…','Slower, please.'],['Uy… que me mareo.','Todo da vueltas…','Más despacio, porfa.']);
const PUFF=tr(['That\'s it! I\'m puffing up.','Hey! I\'m not a button.','I give up, I give up!'],['¡Vale ya! Me inflo.','¡Oye! Que no soy un botón.','¡Me rindo, me rindo!']);
const CALM_DIZZY=tr(['Phew. It stopped spinning.','Okay, I can see straight now.'],['Uf. Ya paró de girar.','Vale, ya veo bien.']);
const CALM_PUFF=tr(['Breathe, Tiqo… There.','Sorry. Shall we go on?'],['Respira, Tiqo… Ya está.','Perdona. ¿Seguimos?']);
const clamp=(v,a,b)=>min(b,max(a,v));
const ss=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const heroEl=$('#heroTiqo'),hero=heroEl._t;
const heroB=new Buddy(heroEl,$('#heroBubble'),{lines:tr([
  'I\'m Tiqo, from Tiqotiqo.',
  'I live inside the app. You\'ll see me around.',
  'When you check off a task, I jump like this.',
  'If you leave me alone for a while, I fall asleep.',
  'Scroll down and I\'ll show you what a day looks like.'],[
  'Soy Tiqo, el de Tiqotiqo.',
  'Vivo dentro de la app. Me verás por ahí.',
  'Cuando tachas una tarea, salto así.',
  'Si me dejas quieto un rato, me duermo.',
  'Baja, que te enseño cómo es un día.'])});
let lastMove=performance.now();
heroEl.addEventListener('pointerenter',()=>{if(heroB.state==='calm'&&(hero.mood==='idle'||hero.mood==='sleep')){hero.set('wave');clearTimeout(heroEl._w);heroEl._w=setTimeout(()=>{if(heroB.state==='calm')hero.set('idle')},1500)}});
addEventListener('pointermove',()=>{lastMove=performance.now();if(hero.mood==='sleep'){hero.set('look');heroB.say(tr('Oh! I dozed off.','¡Ah! Me había dormido.'),2200,true);setTimeout(()=>{if(hero.mood==='look')hero.set('idle')},1600)}},{passive:true});
setInterval(()=>{if(performance.now()-lastMove>15000&&hero.mood==='idle'&&scrollY<300)hero.set('sleep')},2000);
setTimeout(()=>{hero.set('wave');heroB.say(tr('Hi! I\'m Tiqo.','¡Hola! Soy Tiqo.'),3000,true);setTimeout(()=>{if(hero.mood==='wave')hero.set('idle')},1800)},800);
const win=$('#window'),walkerEl=$('#walker'),walker=walkerEl._t;
const walkB=new Buddy(walkerEl,$('#walkBubble'),{lines:tr(['Hop!','You can see everything from up here.','This is the Today screen.','Careful, I\'m going to fall!'],['¡Hop!','Desde aquí arriba se ve todo.','Esta es la pantalla Hoy.','¡Cuidado, que me caigo!'])});
let wx=-1,stopT,greeted=false;
function walk(){const vh=innerHeight,r=win.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const W=win.offsetWidth-walkerEl.offsetWidth-16;
  const p=min(1,max(0,(vh-r.top)/(vh*1.4))),x=8+p*W;
  if(abs(x-wx)>.5){walkerEl.style.left=x+'px';if(wx>=0)walkerEl.classList.toggle('flip',x<wx);wx=x;
    if(walkB.state==='calm'){walker.set('walk');clearTimeout(stopT);stopT=setTimeout(()=>{if(walker.mood==='walk')walker.set('idle')},180)}}
  if(!greeted&&r.top<vh*.7){greeted=true;walkB.say(tr('Look, this is the app!','¡Mira, esta es la app!'),2600,true)}
  if(r.top<vh*.3)$('#notes').classList.add('on');
  const tilt=min(1,max(0,(r.top-vh*.15)/(vh*.7)));win.style.transform=RM?'':`rotateX(${tilt*12}deg) scale(${1-tilt*.04})`}
const DAY=[
  {h:9,mood:'focus',say:tr('Shhh. Focus mode.','Shhh. Modo concentración.'),title:tr('You get to it.','Te pones a ello.'),text:tr('A Pomodoro with a dot clock. Link it to a task or a habit and it counts on its own.','Un Pomodoro con reloj de puntos. Lo enlazas a una tarea o a un hábito y cuenta solo.'),img:'focus-en',alt:tr('Focus screen with the dot clock','Pantalla Focus con el reloj de puntos'),spot:[.304,.253,.432,.234],tag:tr('The dot clock','El reloj de puntos')},
  {h:12,mood:'think',say:tr('I\'ll link this to Biology… done.','Esto lo enlazo con Biology… listo.'),title:tr('You take notes and everything links up.','Apuntas y todo se enlaza.'),text:tr('Markdown notes with a cover, tables, formulas and diagrams. Write on one side and see it on the other.','Notas en Markdown con portada, tablas, fórmulas y diagramas. Escribes a un lado y lo ves al otro.'),img:'note-en',alt:tr('Vault note in split view, with editor and preview','Nota de la bóveda en vista dividida, con editor y vista previa'),spot:[.5426,.4176,.4302,.4907],tag:tr('Formulas and tables, already rendered','Fórmulas y tablas, ya renderizadas'),l:1},
  {h:16,mood:'look',say:tr('Biology exam in 3 days. Let\'s go!','Examen de Biology en 3 días. ¡Vamos!'),title:tr('You study knowing what\'s next.','Estudias sabiendo qué toca.'),text:tr('Each subject with its cover, topics, schedule and exams. See what you\'ve mastered and what to review today.','Cada asignatura con su portada, temas, horario y exámenes. Ves qué dominas y qué repasar hoy.'),img:'study-en',alt:tr('Studies screen with six subjects','Pantalla Estudios con seis asignaturas'),spot:[.289,.247,.232,.345],tag:tr('Exam in 3 days','Examen en 3 días')},
  {h:19,mood:'dance',say:tr('Busy week, but under control.','Semana llena, pero bajo control.'),title:tr('You look at the whole week.','Miras la semana entera.'),text:tr('Your tasks by month, week, day or agenda. And the calendars you already use, right next to them.','Tus tareas en mes, semana, día o agenda. Y los calendarios que ya usas, al lado.'),img:'calendar-en',alt:tr('Calendar in month view','Calendario en vista de mes'),spot:[.581,.298,.137,.158],tag:tr('Today','Hoy')},
  {h:22,mood:'happy',say:tr('Journal is on a 25-day streak!','¡Journal lleva 25 días seguidos!'),title:tr('And you wrap up the day.','Y cierras el día.'),text:tr('Morning, afternoon or night. Check off your habits, the streak grows and the consistency map fills up.','Mañana, tarde o noche. Marcas tus hábitos, la racha crece y el mapa de constancia se va llenando.'),img:'habits-en',alt:tr('Habits screen with streaks','Pantalla Hábitos con rachas'),spot:[.1116,.6427,.580,.0731],tag:tr('25 days in a row','25 días seguidos'),r:1},
];
const N=DAY.length,hh=h=>String(h).padStart(2,'0')+':00';
const scrolly=$('#scrolly'),frame=$('#frame'),spot=$('#spot'),spotRect=spot.querySelector('rect'),texts=$('#texts'),track=$('#track'),fill=$('#fill');
scrolly.style.height=`calc(${N-1}*90svh + 100svh)`;
const words=s=>s.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ');
const shots=[],knots=[];
DAY.forEach((d,i)=>{
  const im=new Image();im.src=`shots/${d.img}.webp`;im.alt=d.alt;im.width=1362;im.height=862;im.decoding='async';frame.insertBefore(im,spot);shots.push(im);
  const t=document.createElement('div');t.className='txt';t.innerHTML=`<h3>${words(d.title)}</h3><p>${d.text}</p>`;texts.append(t);
  const b=document.createElement('button');b.textContent=hh(d.h);b.style.left=`calc(6px + (100% - 12px) * ${i/(N-1)})`;
  b.onclick=()=>{const r=scrolly.getBoundingClientRect(),span=scrolly.offsetHeight-innerHeight;scrollTo({top:scrollY+r.top+span*i/(N-1)+2,behavior:RM?'auto':'smooth'})};
  track.append(b);knots.push(b);
});
const sideEl=$('#sideTiqo'),side=sideEl._t,sideB=new Buddy(sideEl,$('#sideBubble'),{rest:'focus',lines:tr(['Hey! I\'m working.','Keep scrolling, there\'s more day left.','I like this time of day.'],['¡Eh! Estoy trabajando.','Sigue bajando, que queda día.','Me gusta esta hora.'])});
const F7={'0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],
 '2':['01110','10001','00001','00010','00100','01000','11111'],'3':['11111','00010','00100','00010','00001','10001','01110'],
 '4':['00010','00110','01010','10010','11111','00010','00010'],'5':['11111','10000','11110','00001','00001','10001','01110'],
 '6':['00110','01000','10000','11110','10001','10001','01110'],'7':['11111','00001','00010','00100','01000','01000','01000'],
 '8':['01110','10001','10001','01110','10001','10001','01110'],'9':['01110','10001','10001','01111','00001','00010','01100'],
 ':':['0','0','1','0','1','0','0']};
const ck=$('#clock'),cx=ck.getContext('2d'),P=13,R=4.1,NC=25,NR=7,dots=[];
for(let c=0;c<NC;c++)for(let r=0;r<NR;r++)dots.push({c,r,v:0,from:0,to:0,at:0});
function sizeClock(){const d=min(2,devicePixelRatio||1);ck.width=NC*P*d;ck.height=NR*P*d;cx.setTransform(d,0,0,d,0,0)}sizeClock();
let clockStr='';
function setClock(str){if(str===clockStr)return;clockStr=str;const bits=[];for(const ch of str){const m=F7[ch];for(let i=0;i<m[0].length;i++)bits.push(m.map(row=>row[i]==='1'?1:0));if(bits.length<NC)bits.push([0,0,0,0,0,0,0])}
  const now=performance.now();for(const d of dots){const on=(bits[d.c]||[])[d.r]||0;if(on!==d.to){d.from=d.v;d.to=on;d.at=now+d.c*10+d.r*6}}}
function drawClock(now){cx.clearRect(0,0,NC*P,NR*P);
  for(const d of dots){const q=min(1,max(0,(now-d.at)/300)),e=q<1?1-Math.pow(1-q,3)*(1-q*1.4):1;d.v=RM?d.to:d.from+(d.to-d.from)*min(1.15,e);
    const x=d.c*P+P/2,y=d.r*P+P/2,v=max(0,min(1.15,d.v));
    cx.fillStyle='rgba(255,255,255,.05)';cx.beginPath();cx.arc(x,y,R*.7,0,PI*2);cx.fill();
    if(v>.02){cx.fillStyle=`rgba(255,255,255,${.1*min(1,v)})`;cx.beginPath();cx.arc(x,y,R*1.45*v,0,PI*2);cx.fill();
      cx.fillStyle=`rgba(246,244,238,${min(1,v)})`;cx.beginPath();cx.arc(x,y,R*(.55+.45*v),0,PI*2);cx.fill()}}}
let chapter=-1;
let spotT,spotAt=-1;
function placeSpot(d){const [x,y,w,h]=d.spot;Object.assign(spot.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
  spot.classList.remove('up','r','l');d.up&&spot.classList.add('up');d.r&&spot.classList.add('r');d.l&&spot.classList.add('l');spot.lastChild.textContent=d.tag;spotAt=DAY.indexOf(d)}
function setChapter(i){if(i===chapter)return;chapter=i;const d=DAY[i];
  [...texts.children].forEach((t,j)=>{t.classList.toggle('on',j===i);t.classList.toggle('off',j!==i)});
  clearTimeout(spotT);spotT=setTimeout(()=>placeSpot(d),parseFloat(getComputedStyle(spot).opacity)>.05?420:0);
  side.set(d.mood);sideB.rest=d.mood;sideB.say(d.say,3000,true);}
function day(){const r=scrolly.getBoundingClientRect(),vh=innerHeight;if(!scrolly.offsetHeight)return;
  const span=scrolly.offsetHeight-vh,raw=clamp(-r.top/span,0,1)*(N-1),i=min(N-2,Math.floor(raw)),f=raw-i;
  const p=RM?Math.round(raw):i+ss((f-.32)/.42);
  const mins=Math.round((DAY[i].h*60+(DAY[i+1].h-DAY[i].h)*60*f)/5)*5;
  setClock(String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0'));
  fill.style.width=`calc((100% - 12px) * ${p/(N-1)})`;
  knots.forEach((k,j)=>{k.classList.toggle('past',j<=p+.001);k.classList.toggle('on',j===Math.round(p))});
  shots.forEach((im,j)=>{const l=p-j;
    if(l<-1){im.style.visibility='hidden';return}im.style.visibility='';
    if(l<0){im.style.transform=`translateY(${(-l)*104}%)`;im.style.filter=''}
    else{const o=min(1,l);im.style.transform=`scale(${1-.06*o})`;im.style.filter=o>0?`brightness(${1-.55*o}) blur(${o*3}px)`:''}});
  setChapter(Math.round(p));
  spotRect.setAttribute('rx',$('#screen').offsetWidth*.01);
  spot.classList.toggle('on',abs(p-Math.round(p))<.002&&spotAt===Math.round(p))}
const mani=$('#mani'),mtxt=$('#mtxt');
{const t=mtxt.textContent.trim(),last=t.lastIndexOf(tr('Just','Solo'));
  mtxt.innerHTML=t.slice(0,-1).split(' ').map((w,i,a)=>`<span${a.slice(0,i).join(' ').length+(i?1:0)>=last?' class="end"':''}>${w}</span>`).join(' ')+'<span class="dot">.</span>'}
const mw=[...mtxt.querySelectorAll('span:not(.dot)')];
function manifest(){const r=mani.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;
  const q=RM?1:clamp((vh*.55-r.top)/(mani.offsetHeight-vh*.9),0,1),n=Math.round(q*mw.length);
  mw.forEach((w,i)=>w.classList.toggle('lit',i<n));const d=n>=mw.length;
  mtxt.classList.toggle('done',d)}
const bar=$('#bar'),navLinks=[...document.querySelectorAll('#nav a')];
function onScroll(){bar.classList.toggle('small',scrollY>40);walk();day();manifest();
  const vh=innerHeight;
  let on='';for(const a of navLinks){const s=$(a.getAttribute('href')).getBoundingClientRect();if(s.top<vh*.45&&s.bottom>vh*.3)on=a.getAttribute('href')}
  navLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===on))}
let ticking=false;
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;onScroll()})}},{passive:true});
addEventListener('resize',()=>{sizeClock();onScroll()});
onScroll();
const ic={
  alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  box:'<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',
  flag:'<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
  bag:'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
  cap:'<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  hash:'<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
};
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const I=(n,s='')=>`<svg class="i" viewBox="0 0 24 24" ${s}>${ic[n]}</svg>`;
const TICK='<svg viewBox="0 0 12 12"><path d="m2.5 6.2 2.3 2.3 4.7-5"/></svg>';
const task=(t,c,m,cls='')=>`<div class="task ${cls}" style="--c:${c}"><span class="circ">${TICK}</span><div><div class="t">${t}</div><div class="m">${m}</div></div></div>`;
const tg=(t,c)=>`<span class="tg" style="--c:${c}">${t}</span>`;
const RED='#ff5a4e',AMB='#ffcf33',BLU='#3d8bff',GRN='#30d158',VIO='#a48bff',TEA='#2ed3c6',GRY='#68686f',SLA='#98a2b3';
const CURSOR='<svg viewBox="0 0 24 24"><path d="M4 2.5 19 12l-6.6 1.4L9 20z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const quad=(c,icon,t,s,n,tasks)=>`<div class="q"><div class="qh" style="--c:${c}">${I(icon)}<div><b>${t}</b><span>${s}</span></div><em>${n}</em></div>${tasks}</div>`;
const FEATS=[
 {name:tr('Matrix','Matriz'),desc:tr('Urgent and important, each thing in its box.','Lo urgente y lo importante, cada cosa en su cuadro.'),key:'Ctrl 5',
  html:`<div class="win app mxw"><header><div><h5>Matrix</h5><div class="mut">Urgent: due within 1 day · Important: medium or high priority</div></div></header><div class="mx">
   ${quad(RED,'alarm','Do it now','Urgent and important','<span class="n0">2</span>',
     task('Email professor about the deadline',RED,`<span class="tm" style="--tc:${RED}">Wed, Dec 9</span> Coursework ${tg('email',TEA)}`,'hid')+
     task('Finish lab report',RED,`<span class="tm" style="--tc:${RED}">17:00</span> Coursework ${tg('deadline',BLU)}`,'hid fin'))}
   ${quad(AMB,'cal','Plan it','Important, not urgent','2',
     task('Lab report due: Physics',RED,`Thu, Dec 17 · in 6 d ${tg('deadline',BLU)}`,'hid')+
     task('Midterm: Calculus',RED,`Sun, Dec 20 · in 9 d ${tg('exam',VIO)}`,'hid'))}
   ${quad(BLU,'send','Delegate it','Urgent, not important','2',
     task('Read chapter 4: Thermodynamics',GRY,`<span class="tm" style="--tc:${RED}">10:00</span> Coursework ${tg('reading',GRN)}`,'hid')+
     task('Do the laundry',GRY,`<span class="tm" style="--tc:${RED}">19:30</span> Home ${tg('quick',SLA)}`,'hid'))}
   ${quad(GRY,'box','Drop it','Neither urgent nor important','2',
     task('Biology quiz',GRY,`Sun, Dec 13 · in 2 d ${tg('exam',VIO)}`,'hid')+
     task('Movie night',GRY,`Sun, Dec 13 · in 2 d ${tg('fun',VIO)}`,'hid'))}</div></div>`,
  run(el,T){const ts=[...el.querySelectorAll('.task')],order=[0,2,4,6,1,3,5,7];
    order.forEach((k,i)=>T(250+i*160,()=>ts[k].classList.remove('hid')));
    T(2300,()=>el.querySelector('.fin').classList.add('done'));
    T(2900,()=>{const f=el.querySelector('.fin');f.style.maxHeight=f.offsetHeight+'px';requestAnimationFrame(()=>{f.style.cssText+='max-height:0;padding-top:0;padding-bottom:0;opacity:0';el.querySelector('.n0').textContent='1'})})}},
 {name:tr('Write like you talk','Escribe como hablas'),desc:tr('Type the task as it comes and Tiqo picks up the date, time, tag and priority.','Escribes la tarea tal cual y Tiqo entiende la fecha, la hora, la etiqueta y la prioridad.'),key:'N',
  html:`<div class="win app nl"><header><div><h5>Today</h5><div class="mut">Friday, December 11</div></div></header>
   <div class="qa"><svg class="i" viewBox="0 0 24 24">${ic.plus}</svg><div class="in"><span class="tx"></span><span class="caret"></span><span class="ph">New task: "Call Sam tomorrow 5pm #work !high"</span></div><span class="go"><svg class="i" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span></div>
   <div class="chips"></div>
   <div class="sec"><span>Tomorrow</span><span class="cnt">2</span></div>
   <div class="lst">
   ${task('Physics lecture',VIO,`<span class="tm" style="--tc:#8e8e95">11:00</span> Coursework ${tg('class',BLU)}`)}
   ${task('Call Sam',RED,`<span class="tm" style="--tc:#8e8e95">17:00</span> Inbox ${tg('work',GRN)}`,'nw hid')}
   ${task('Grocery shopping',GRY,`<span class="tm" style="--tc:#8e8e95">19:00</span> Home ${tg('errand',SLA)}`)}</div></div>`,
  run(el,T){const S='Call Sam tomorrow 5pm #work !high',tx=el.querySelector('.in .tx'),ph=el.querySelector('.ph'),chips=el.querySelector('.chips'),qa=el.querySelector('.qa'),nw=el.querySelector('.nw'),cnt=el.querySelector('.cnt');
    const TK=[[9,17,BLU],[18,21,BLU],[22,27,GRN],[28,33,RED]];
    const CH=[[17,'cal','Tomorrow',BLU],[21,'alarm','Tomorrow, 17:00',BLU],[27,'hash','work',GRN],[33,'flag','High',RED]];
    const paint=n=>{let h='',i=0;for(const [a,b,c] of TK){if(b>n)break;h+=esc(S.slice(i,a))+`<mark style="--c:${c}">${esc(S.slice(a,b))}</mark>`;i=b}
      tx.innerHTML=h+esc(S.slice(i,n));
      const want=CH.filter(c=>c[0]<=n).filter((c,j,a)=>!(c[1]==='Tomorrow'&&a.some(x=>x[1]==='Tomorrow, 17:00')));
      const key=want.map(c=>c[1]).join('|');if(chips.dataset.k!==key){chips.dataset.k=key;chips.innerHTML=want.map(([_,i,t,c])=>`<span class="chip" style="--c:${c}">${I(i==='hash'?'hash':i)}${t}</span>`).join('')}};
    T(300,()=>{qa.classList.add('foc');ph.style.display='none'});
    for(let n=1;n<=S.length;n++)T(450+n*62,()=>paint(n));
    const end=450+S.length*62;
    T(end+700,()=>qa.classList.add('send'));
    T(end+900,()=>{qa.classList.remove('send');tx.innerHTML='';chips.innerHTML='';chips.dataset.k='';ph.style.display='';nw.classList.remove('hid');nw.classList.add('back');cnt.textContent='3'})}},
 {name:tr('Countdowns','Cuentas atrás'),desc:tr('The days left until what matters to you.','Los días que faltan para lo que te importa.'),
  html:`<div class="win app"><header><div><h5>Countdowns</h5><div class="mut">3 dates</div></div></header><div class="cds">
   ${[['DEC','29',18,'Final exams',AMB,'flag',.55],['JAN','27',47,'Spring break',BLU,'bag',.3],['MAY','20',160,'Graduation',VIO,'cap',.12]].map(([m,d,n,t,c,icn,p])=>
   `<div class="cdc" style="--c:${c}"><div class="dt"><small>${m}</small><b>${d}</b></div>${I(icn)}<div class="big"><b data-n="${n}">0</b><span>days</span></div><h6>${t}</h6><div class="pb"><i data-p="${p}"></i></div></div>`).join('')}</div></div>`,
  run(el,T){el.querySelectorAll('.cdc').forEach((c,i)=>T(150+i*150,()=>{c.classList.add('in');const b=c.querySelector('b[data-n]'),n=+b.dataset.n,t0=performance.now();
      c.querySelector('.pb i').style.width=c.querySelector('.pb i').dataset.p*100+'%';
      const step=()=>{const q=min(1,(performance.now()-t0)/1300),e=1-Math.pow(1-q,3);b.textContent=Math.round(n*e);if(q<1&&b.isConnected)requestAnimationFrame(step)};step()}))}},
 {name:tr('Board','Tablero'),desc:tr('An infinite canvas with cards you move around and connect with arrows.','Un lienzo infinito con tarjetas que mueves y unes con flechas.'),
  html:`<div class="win app bdw"><header><div><h5>Calculus exam plan</h5><div class="mut">5 cards</div></div></header><div class="bd">
   <svg class="ln"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke="#a1a1a8" stroke-width="1.6"/></marker></defs><path id="l1" marker-end="url(#ah)"/><path id="l2" marker-end="url(#ah)"/></svg>
   <div class="grp"><small>Topics</small></div>
   <div class="nc" style="left:7%;top:58px;width:19%;height:104px"><b>${I('book')}Derivatives</b><p>Chain rule, product rule…</p></div>
   <div class="nc" style="left:28%;top:58px;width:19%;height:104px"><b>${I('book')}Integrals</b><p>By parts, substitution…</p></div>
   <div class="card goal" style="left:60%;top:26px;width:34%"><b>Goal</b><span>Pass the <em>midterm</em> with an 8.</span><ul><li>Review typical exercises</li><li>Do 2 mock exams</li></ul></div>
   <div class="card qs" style="left:60%;top:196px;width:34%"><b>Questions for class</b><ul><li>Chain rule with roots</li><li>Cyclic integration by parts</li></ul></div>
   <div class="cur">${CURSOR}</div></div></div>`,
  run(el,T){const bd=el.querySelector('.bd'),g=el.querySelector('.grp'),a=el.querySelector('.goal'),q=el.querySelector('.qs'),cur=el.querySelector('.cur'),L1=el.querySelector('#l1'),L2=el.querySelector('#l2');
    const link=()=>{const r=bd.getBoundingClientRect(),G=g.getBoundingClientRect(),A=a.getBoundingClientRect(),Q=q.getBoundingClientRect();
      const x1=G.right-r.left,y1=G.top+G.height/2-r.top,x2=A.left-r.left-2,y2=A.top+A.height/2-r.top,m=max(30,(x2-x1)/2);
      L1.setAttribute('d',`M${x1} ${y1}C${x1+m} ${y1},${x2-m} ${y2},${x2} ${y2}`);
      const ax=A.left+A.width/2-r.left,ay=A.bottom-r.top,qx=Q.left+Q.width/2-r.left,qy=Q.top-r.top-2;
      L2.setAttribute('d',`M${ax} ${ay}C${ax} ${ay+30},${qx} ${qy-30},${qx} ${qy}`)};
    let live=true;const loop=()=>{if(!live)return;link();requestAnimationFrame(loop)};loop();T.onstop=()=>live=false;
    T(400,()=>{cur.style.left='75%';cur.style.top='212px'});
    T(1600,()=>{cur.classList.add('press');q.classList.add('grab')});
    T(1900,()=>{q.style.left='24%';q.style.top='206px';cur.style.left='39%';cur.style.top='222px'});
    T(3200,()=>{cur.classList.remove('press');q.classList.remove('grab')})}},
 {name:tr('Your calendars','Tus calendarios'),desc:tr('Bring in the calendars you already use and see them next to your tasks.','Trae los calendarios que ya usas y míralos junto a tus tareas.'),key:'Ctrl 4',
  html:(()=>{const D=['M 7','T 8','W 9','T 10','F 11','S 12','S 13'],H0=8,PX=38;
   const E=[[0,10,'Office hours',VIO],[0,12,'Laundry',GRN],[1,11,'Physics lecture',VIO,1],[2,10,'CS assignment',VIO],[2,13,'Grocery shopping',GRN],[3,9,'Tutoring session',AMB],[3,12,'Swim',RED],
     [4,10,'Read chapter 4',VIO],[4,12.5,'Study group',VIO,1],[5,9,'Office hours',VIO,1],[5,12,'Yoga class',RED],[6,8,'Biology quiz',VIO,1],[6,10,'Cafe shift',AMB],[6,13,'Movie night',GRN],[0,8.5,'Lab session',BLU,2],[2,8,'Lecture: Calculus',BLU,2],[3,10.5,'Seminar',BLU,2],[4,8,'Office hours',BLU,2]];
   const hh=h=>String(Math.floor(h)).padStart(2,'0')+':'+(h%1?'30':'00');
   return `<div class="win app wk"><header><div><h5>December 2026</h5><div class="mut">Week 50</div></div><div style="display:flex;gap:6px"><span class="pill" style="--c:${VIO}"><i></i>Tiqotiqo</span><span class="pill new" style="--c:${BLU}"><i></i>University.ics</span></div></header>
   <div class="g"><div></div>${D.map((d,i)=>`<div class="dh ${i==4?'today':''}">${i==4?'F <b>11</b>':d}</div>`).join('')}
   <div class="hr">${[8,9,10,11,12,13].map(h=>`<span style="top:${(h-H0)*PX}px">${hh(h)}</span>`).join('')}</div>
   ${D.map((_,i)=>`<div class="tc">${i==4?'<div class="now" style="top:'+(2.6*PX)+'px"></div>':''}${E.filter(e=>e[0]==i).map(e=>`<div class="ev ${e[4]==2?'new':''}" style="--c:${e[3]};top:${(e[1]-H0)*PX+1}px;height:${PX-3}px">${e[2]}<span>${hh(e[1])}</span></div>`).join('')}</div>`).join('')}</div></div>`})(),
  run(el,T){T(500,()=>el.querySelector('.pill.new').classList.add('in'));el.querySelectorAll('.ev.new').forEach((e,i)=>T(900+i*180,()=>e.classList.add('in')));
    T(300,()=>el.querySelector('.now').style.top=(2.75*38)+'px')}},
 {name:tr('Keyboard first','Todo con teclado'),desc:tr('Jump from screen to screen without touching the mouse. And with Ctrl K, anything.','Saltas de una pantalla a otra sin tocar el ratón. Y con Ctrl K, lo que sea.'),key:'Ctrl K',dur:9000,
  html:`<div class="kbd app"><div class="scr">${[['today','Today'],['calendar','Calendar'],['habits','Habits'],['focus','Focus'],['note','Photosynthesis']].map(([n,t])=>`<img src="shots/${n}-en.webp" alt="" data-n="${n}">`).join('')}
   <div class="dim"></div>
   <div class="pal"><div class="inp">${I('search')}<span class="tx"></span><span class="caret"></span><span class="ph">Search, create a task or jump anywhere…</span></div>
   <div class="sec">Results</div><div class="lst"></div></div></div>
   <div class="kbrow"><div class="keys">${['Ctrl','4','6','7','K','↵'].map(k=>`<span class="key${k=='Ctrl'?' w':''}" data-k="${k}">${k}</span>`).join('')}</div><div class="to"><span>Today</span></div></div></div>`,
  run(el,T){const im=[...el.querySelectorAll('.scr img')],keys=[...el.querySelectorAll('.kbrow .key')],to=el.querySelector('.kbrow .to'),pal=el.querySelector('.pal'),dim=el.querySelector('.dim'),
      tx=el.querySelector('.inp .tx'),ph=el.querySelector('.ph'),lst=el.querySelector('.lst');
    const show=n=>im.forEach(x=>x.classList.toggle('on',x.dataset.n===n));
    const press=(combo,label,fn)=>{const ks=combo.split(' ').map(c=>keys.find(k=>k.dataset.k===c));
      ks.forEach((k,j)=>setTimeout(()=>k.classList.add('down','lit'),RM?0:j*110));
      setTimeout(()=>{to.innerHTML=`<span>${label}</span>`;fn&&fn()},RM?0:ks.length*110);
      setTimeout(()=>ks.forEach(k=>k.classList.remove('down')),RM?0:ks.length*110+260);
      setTimeout(()=>ks.forEach(k=>k.classList.remove('lit')),RM?0:ks.length*110+700)};
    show('today');
    [['Ctrl 4','Calendar','calendar'],['Ctrl 6','Habits','habits'],['Ctrl 7','Focus','focus']].forEach(([k,l,n],i)=>T(500+i*1250,()=>press(k,l,()=>setTimeout(()=>show(n),RM?0:120))));
    T(4400,()=>press('Ctrl K','Search',()=>{dim.classList.add('in');pal.classList.add('in')}));
    const R=[['book','<mark>Photo</mark>synthesis','Note · #biology'],['image','<mark>Photo</mark>synthesis','Sketch'],['plus','Create task "<mark>photo</mark>"','<span class="kb">↵</span>']];
    ['p','ph','pho','phot','photo'].forEach((s,i)=>T(5200+i*110,()=>{ph.style.display='none';tx.textContent=s;if(i==4)lst.innerHTML=R.map(([i,t,h],j)=>`<div class="r in ${j==0?'sel':''}" style="animation-delay:${j*60}ms">${I(i)}<span>${t}</span><span class="h">${h}</span></div>`).join('')}));
    T(6700,()=>press('↵','Open note',()=>{pal.classList.remove('in');dim.classList.remove('in');setTimeout(()=>show('note'),RM?0:150)}))}},
 {name:tr('Undo','Deshacer'),desc:tr('Deleted something by accident? Undo it and it comes back as it was.','¿Borraste algo sin querer? Lo deshaces y vuelve tal cual.'),key:'Ctrl Z',
  html:`<div class="ud app"><div class="win"><div class="sec"><span>For today</span><span>4</span></div>
   ${task('Read chapter 4: Thermodynamics',GRY,`<span class="tm" style="--tc:${RED}">10:00</span> Coursework ${tg('reading',GRN)}`)}
   ${task('Study group: History essay',AMB,`<span class="tm" style="--tc:${RED}">12:30</span> Coursework ${tg('group',VIO)}`)}
   ${task('Finish lab report',RED,`<span class="tm" style="--tc:${RED}">17:00</span> 1/3 · Coursework ${tg('deadline',BLU)}`,'vic')}
   ${task('Do the laundry',GRY,`<span class="tm" style="--tc:${RED}">19:30</span> Home ${tg('quick',SLA)}`)}</div>
   <div class="toast"><svg class="i" viewBox="0 0 24 24" style="color:#ffcf33;width:16px;height:16px"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span style="color:#f5f5f7">Moved to trash</span><span class="u"><svg class="ring" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7.5"/><text class="s" x="9" y="9.4" text-anchor="middle" dominant-baseline="middle">5</text></svg>Undo</span><i class="pr"></i></div>
   <div class="cur" style="left:88%;top:110%">${CURSOR}</div></div>`,
  run(el,T){const v=el.querySelector('.vic'),t=el.querySelector('.toast'),u=t.querySelector('.u'),c=t.querySelector('circle'),s=t.querySelector('.s'),cur=el.querySelector('.cur');
    T(900,()=>{v.style.maxHeight=v.offsetHeight+'px';requestAnimationFrame(()=>v.classList.add('gone'))});
    T(1300,()=>{t.classList.add('in');c.style.strokeDashoffset='50';let n=5;const tick=()=>{if(--n>=3&&s.isConnected){s.textContent=n;setTimeout(tick,1000)}};setTimeout(tick,1000)});
    T(1900,()=>{const r=el.querySelector('.ud').getBoundingClientRect(),U=u.getBoundingClientRect();cur.style.left=(U.left-r.left+U.width/2)+'px';cur.style.top=(U.top-r.top+U.height/2)+'px'});
    T(3700,()=>{cur.classList.add('press');u.classList.add('hov')});
    T(3900,()=>{cur.classList.remove('press');t.classList.remove('in');v.classList.remove('gone');v.classList.add('back');v.style.maxHeight='';cur.style.left='88%';cur.style.top='110%'})}},
];
const flist=$('#flist'),demo=$('#demo'),DUR=6500;let hoverT,fi=-1,timers=[],stopHook=null,autoT=null,holdUntil=0,demoVis=false;
FEATS.forEach((f,i)=>{const li=document.createElement('li');
  li.innerHTML=`<button type="button"><span class="n"><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13"/><circle class="p" cx="15" cy="15" r="13" pathLength="1"/></svg><em>${i+1}</em></span><span class="nm"><b>${f.name}</b></span><span class="d">${f.desc}</span></button>`;
  const b=li.firstChild;b.onclick=()=>{holdUntil=performance.now()+15000;showFeat(i)};  b.onmouseenter=()=>{if(!matchMedia('(hover:hover)').matches)return;clearTimeout(hoverT);hoverT=setTimeout(()=>{holdUntil=performance.now()+15000;showFeat(i)},170)};b.onmouseleave=()=>clearTimeout(hoverT);flist.append(li)});
const fbtn=[...flist.querySelectorAll('button')];
function showFeat(i,force){if(i===fi&&!force)return;fi=i;
  timers.forEach(clearTimeout);timers=[];if(stopHook)stopHook();stopHook=null;
  const T=(ms,fn)=>timers.push(setTimeout(fn,RM?0:ms));
  const f=FEATS[i];demo.innerHTML=`<div>${f.html}</div><span class="md">${f.desc}</span>`;f.run(demo,T);stopHook=T.onstop||null;
  fbtn.forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.remove('run')});
  if(matchMedia('(max-width:900px)').matches){const fl=flist,bb=fbtn[i].parentNode;fl.scrollTo({left:bb.offsetLeft-fl.clientWidth/2+bb.offsetWidth/2,behavior:'smooth'})}
  const b=fbtn[i],dur=f.dur||DUR;b.style.setProperty('--dur',dur+'ms');void b.offsetWidth;if(performance.now()>holdUntil)b.classList.add('run');
  clearTimeout(autoT);autoT=setTimeout(next,dur)}
function next(){if(!demoVis||performance.now()<holdUntil){autoT=setTimeout(next,1000);return}showFeat((fi+1)%FEATS.length,true)}
new IntersectionObserver(e=>{demoVis=e[0].isIntersecting;if(demoVis&&fi<0)showFeat(0)},{threshold:.35}).observe(demo);
const XI={
  stats:'<path class="s" d="M3.5 20.5h17"/><rect class="s" x="5" y="12.5" width="3.4" height="5" rx="1.3"/><rect class="s" x="10.3" y="8.5" width="3.4" height="9" rx="1.3"/><rect class="s" x="15.6" y="4.5" width="3.4" height="13" rx="1.3"/>',
  kanban:'<rect class="s" x="3" y="4" width="5" height="16" rx="1.6"/><rect class="s" x="9.5" y="4" width="5" height="11" rx="1.6"/><rect class="s" x="16" y="4" width="5" height="7" rx="1.6"/>',
  island:'<rect class="s" x="2.5" y="4" width="19" height="13" rx="2.2"/><path class="s" d="M8.5 21h7M12 17v4"/><rect class="f" x="9" y="6" width="6" height="2.6" rx="1.3"/>',
  ai:'<path class="s" d="M11 3.5c.6 4.3 2.7 6.4 7 7-4.3.6-6.4 2.7-7 7-.6-4.3-2.7-6.4-7-7 4.3-.6 6.4-2.7 7-7z"/><path class="s" d="M19 15.5c.2 1.6 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-.9 2.5-2.5z"/>',
  pdf:'<path class="s" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path class="s" d="M14 3v5h5"/><path class="s" d="M8.5 13h7"/><path class="s" d="M8.5 16.5h4.5"/>',
  lock:'<rect class="s" x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path class="s" d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle class="f" cx="9" cy="15.5" r="1"/><circle class="f" cx="12" cy="15.5" r="1"/><circle class="f" cx="15" cy="15.5" r="1"/>',
  widget:'<rect class="s" x="3.5" y="3.5" width="17" height="8" rx="2.6"/><circle class="s" cx="8" cy="7.5" r="1.9"/><path class="s" d="M12 6.4h5M12 8.8h3"/><rect class="s" x="3.5" y="13.5" width="7.5" height="7" rx="2.4"/><rect class="s" x="13" y="13.5" width="7.5" height="7" rx="2.4"/>',
  more:'<circle class="s" cx="12" cy="12" r="9"/><path class="s" d="M12 8v8M8 12h8"/>'};
{const xd=$('#xd'),xi=$('#xi'),xs=xd.querySelector('span'),xb=[...document.querySelectorAll('#xlist button')],def=xs.textContent;let xt,cur=null;
  const set=(t,b)=>{xb.forEach(x=>x.classList.toggle('on',x===b));if(b===cur)return;cur=b;xd.classList.add('fade');clearTimeout(xt);
    xt=setTimeout(()=>{xs.textContent=t;xi.innerHTML=b?XI[b.dataset.i]:'';xi.querySelectorAll('.s,.f').forEach((e,k)=>{e.style.setProperty('--k',k);if(e.classList.contains('s'))e.setAttribute('pathLength','1')});xd.classList.remove('fade')},140)};
  xb.forEach(b=>{b.onmouseenter=b.onfocus=b.onclick=()=>set(b.dataset.d,b)});$('#xlist').onmouseleave=()=>set(def,null)}
const io3=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const li=e.target;setTimeout(()=>li.classList.add('in'),[...li.parentNode.children].indexOf(li)*140);io3.unobserve(li)}}),{threshold:.9,rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('.nolist li').forEach(li=>io3.observe(li));
const nightEl=$('#nightTiqo');
const nightB=new Buddy(nightEl,$('#nightBubble'),{react:'look',rest:'sleep',lines:tr(['Huh? Relax, nobody gets in here.','Zzz… your stuff, at your place… zzz','Five more minutes…'],['¿Eh? Tranquilo, aquí no entra nadie.','Zzz… tus cosas, en tu casa… zzz','Cinco minutitos más…'])});
const endEl=$('#endTiqo'),endB=new Buddy(endEl,$('#endBubble'),{react:'love',rest:'wave',lines:tr(['Love you too!','I\'ll let you know when it\'s out!','See you soon!'],['¡Yo también te quiero!','¡Avísame cuando salga!','¡Hasta pronto!'])});
new IntersectionObserver(e=>{if(e[0].isIntersecting)endB.say(tr('See you soon!','¡Nos vemos pronto!'),0,true)},{threshold:.6}).observe(endEl);
const peekEl=$('#peekTiqo'),peek=peekEl._t,peekB=new Buddy(peekEl,$('#peekBubble'),{react:'happy',rest:'look',lines:tr(['He\'s a good guy, really.','I help him code. Well, I watch.','Coffee? I don\'t drink it, but InlitX does.'],['Es buena gente, de verdad.','Yo le ayudo a programar. Bueno, miro.','¿Un café? Yo no bebo, pero InlitX sí.'])});
document.querySelectorAll('.wallet').forEach(b=>b.addEventListener('click',async()=>{const t=b.dataset.copy,l=b.querySelector('.wc');
  try{await navigator.clipboard.writeText(t)}catch{const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove()}
  b.classList.add('ok');l.textContent=tr('Copied','Copiada');clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');l.textContent=tr('Copy','Copiar')},1800);
  peek.set('happy');peekB.say(tr('Thank you! Really.','¡Gracias! De verdad.'),2200,true);setTimeout(()=>{if(peekB.state==='calm')peek.set(peekB.rest)},1400)}));
const kofi=$('#kofi');
kofi.addEventListener('pointerenter',()=>{peek.set('love');peekB.rest='love';peekB.say(tr('Coffee! Coffee!','¡Un café! ¡Un café!'),2000,true)});
kofi.addEventListener('pointerleave',()=>{peekB.rest='look';if(peekB.state==='calm')peek.set('look')});
const mark=$('#mark'),footEl=$('#footTiqo'),foot=footEl._t;
const footB=new Buddy(footEl,$('#footBubble'),{react:'happy',rest:'sleep',lines:tr(['The end! Thanks for reading this far.','It\'s really calm down here.','Leaving already? Come back when it\'s out.'],['¡Fin! Gracias por leer hasta aquí.','Aquí abajo se está muy tranquilo.','¿Ya te vas? Vuelve cuando salga.'])});
let fx=20,fT;
function footGo(x){if(footB.state!=='calm'||abs(x-fx)<1.5)return;footEl.classList.toggle('flip',x<fx);fx=x;footEl.style.left=x+'%';
  foot.set('walk');footB.rest='idle';clearTimeout(fT);fT=setTimeout(()=>{if(footB.state==='calm'){foot.set('idle');fT=setTimeout(()=>{foot.set('sleep');footB.rest='sleep'},6000)}},1250)}
$('.foot').addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=mark.getBoundingClientRect(),w=footEl.offsetWidth;footGo(clamp((e.clientX-r.left-w/2)/r.width*100,4,92))},{passive:true});
if(matchMedia('(hover:none)').matches)setInterval(()=>{if(mOn&&Math.random()<.6)footGo(clamp(fx+(Math.random()<.5?-1:1)*(15+Math.random()*30),4,88))},3200);
const mc=$('#markc'),mx=mc.getContext('2d');let MD=[],mW=0,mH=0,mP=8,tops=[],mOn=false,mp={x:-999,y:-999};
function buildMark(){const W=mark.clientWidth;if(!W)return;const d=min(2,devicePixelRatio||1);mP=max(5,Math.round(W/150));
  const o=document.createElement('canvas'),ox=o.getContext('2d');let fs=W/3.6;ox.font=`900 ${fs}px Nunito`;fs*=W*.985/ox.measureText('Tiqotiqo').width;
  const asc=fs*.76,top=Math.ceil(fs*.06/mP)*mP+mP;mW=W;mH=Math.ceil((top+asc+fs*.27)/mP)*mP+mP;
  o.width=W;o.height=mH;ox.font=`900 ${fs}px Nunito`;ox.textBaseline='alphabetic';ox.fillStyle='#fff';ox.textAlign='center';ox.fillText('Tiqotiqo',W/2,top+asc);
  const px=ox.getImageData(0,0,W,mH).data;MD=[];const cols=Math.floor(W/mP);tops=new Array(cols).fill(mH);
  for(let r=0;r*mP<mH;r++)for(let c=0;c<cols;c++){const x=c*mP+mP/2,y=r*mP+mP/2;if(px[(Math.floor(y)*W+Math.floor(x))*4+3]>110){MD.push({x,y,dx:0,dy:0,g:0});tops[c]=min(tops[c],y)}}
  mc.width=W*d;mc.height=mH*d;mc.style.height=mH+'px';mx.setTransform(d,0,0,d,0,0)}
document.fonts.load('900 100px Nunito').then(()=>{buildMark();new IntersectionObserver(e=>mOn=e[0].isIntersecting).observe(mark)});
addEventListener('resize',()=>{if(mark.clientWidth!==mW)buildMark()});
mark.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=mc.getBoundingClientRect();mp={x:e.clientX-r.left,y:e.clientY-r.top}},{passive:true});
mark.addEventListener('pointerleave',()=>mp={x:-999,y:-999});
let fy=null;
function drawMark(){if(!mOn||!MD.length)return;mx.clearRect(0,0,mW,mH);const RR=mP*15,r0=mP*.36;
  for(const d of MD){const ex=d.x-mp.x,ey=d.y-mp.y,L=Math.hypot(ex,ey),f=L<RR?Math.pow(1-L/RR,2):0;
    d.dx+=((L?ex/L:0)*f*mP*1.6-d.dx)*.18;d.dy+=((L?ey/L:0)*f*mP*1.6-d.dy)*.18;d.g+=(f-d.g)*.15;
    const a=.30-.22*(d.y/mH)+.62*d.g;mx.fillStyle=`rgba(246,244,238,${a})`;mx.beginPath();mx.arc(d.x+d.dx,d.y+d.dy,r0*(1+.55*d.g),0,PI*2);mx.fill()}
  const w=footEl.offsetWidth,lx=footEl.offsetLeft,c0=max(0,Math.floor((lx+w*.3)/mP)),c1=min(tops.length-1,Math.ceil((lx+w*.7)/mP));
  let t=mH;for(let c=c0;c<=c1;c++)t=min(t,tops[c]);if(t>=mH)t=mH-mP*2;const want=t-mP*.5-w*.93;fy=fy===null?want:fy+(want-fy)*.2;footEl.style.top=fy+'px'}
let lastF=0;
(function loop(now){requestAnimationFrame(loop);if(now-lastF<30)return;lastF=now;for(const t of tiqos)t.draw(now);drawClock(now);drawMark()})(0);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.up').forEach(el=>io.observe(el));
