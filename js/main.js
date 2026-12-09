const $=s=>document.querySelector(s);
const projects=[['Hotel Nébula','Sitio web de un hotel boutique con catálogo de habitaciones y opciones de reserva.','hotel',3],['Futurismo','Galería digital sobre el movimiento futurista, sus artistas y obras.','futurismo',3],['Metal Underground','Sitio informativo sobre subgéneros y bandas de metal.','metal',2],['Metal Underground Store','Tienda de ropa con selección de tallas, carrito y simulación de pago.','store',3],['TANKS!','Videojuego de tanques con HTML5 Canvas, partidas en red y modo ARAM 3v3.','tanks',2]];
const projectInfo=[{"tech":["HTML5","CSS3","JavaScript","PHP","AJAX","XAMPP"],"role":"Investigué las características y precios de habitaciones en sitios hoteleros para adaptar una propuesta equilibrada entre comodidad, servicios y costo a las necesidades del proyecto.","result":"Catálogo de cuatro tipos de habitaciones y formulario de solicitud con validación en cliente y servidor. El envío requiere configurar correo; no confirma disponibilidad."},{"tech":["HTML5","CSS3","JavaScript","Google Fonts","IntersectionObserver"],"role":"Distribuí con un compañero la recopilación de 50 obras para cumplir el plazo de entrega. Seleccioné obras poco conocidas y atractivas para el lector; también participé en pruebas.","result":"Galería de 50 obras de cinco artistas, filtros y modales. Diseño adaptable documentado.","demo":"https://warm-griffin-9a8c54.netlify.app"},{"tech":["HTML5","CSS3","JavaScript"],"role":"Investigué bandas, integrantes y álbumes destacados, y organicé recursos gráficos para ofrecer contenido atractivo y representativo de cada subgénero.","result":"Catálogo informativo de bandas y subgéneros. Tecnologías adicionales pendientes de confirmar.","demo":"https://inquisitive-bublanina-2e9718.netlify.app/"},{"tech":["HTML5","CSS3","JavaScript","Three.js","Anime.js","Canvas API"],"role":"Seleccioné modelos 3D acordes con la identidad visual del sitio y clasifiqué las imágenes de las bandas para facilitar la organización de recursos.","result":"Prototipo frontend con 11 productos, filtros y modelos 3D. La compra es simulada; no procesa pagos reales."},{"tech":["HTML5 Canvas","CSS3","JavaScript","Node.js","WebSocket","Docker","Python","NGINX","Portainer"],"role":"Seleccioné referencias visuales para los tanques y realicé pruebas de jugabilidad para detectar fallos y contribuir a mejorar la experiencia del jugador.","result":"ARAM 3v3, combate libre de hasta 10 jugadores y práctica con IA. Simulación a 60 Hz y 14 retos técnicos documentados.","architecture":"Navegador (Canvas y JavaScript) → WebSocket → servidor Node.js en Docker → salas y comunicación con anfitrión autoritativo.","challenges":"El equipo resolvió la reversión de compras mediante mensajes al anfitrión, la desconexión por inactividad mediante latidos periódicos y las salas fantasma mediante limpieza automática."}];
const detail=$('#detail');const gallery=document.createElement('div');gallery.className='project-gallery';gallery.innerHTML='<button class="gallery-expand" aria-label="Ampliar captura"><img alt=""></button><div class="gallery-controls"><button class="gallery-prev" aria-label="Anterior">←</button><span aria-live="polite"></span><button class="gallery-next" aria-label="Siguiente">→</button></div>';detail.lastElementChild.replaceWith(gallery);
const info=document.createElement('section');info.className='project-extra';gallery.after(info);
const metrics=[[['4','Tipos de habitaciones'],['6','Tecnologías y herramientas'],['3','Integrantes']],[['50','Obras'],['5','Artistas'],['3','Integrantes']],[['4','Subgéneros'],['32','Bandas documentadas']],[['11','Productos'],['20','Casos de prueba documentados']],[['60 Hz','Simulación'],['10','Jugadores en combate libre'],['14','Retos documentados']]];
function showInfo(i){const p=projectInfo[i];info.replaceChildren();const stats=document.createElement('div');stats.className='project-metrics';for(const [value,label] of metrics[i]){const cell=document.createElement('div'),n=document.createElement('strong'),t=document.createElement('span');n.textContent=value;t.textContent=label;cell.append(n,t);stats.append(cell);}info.append(stats);const heading=document.createElement('h3');heading.textContent='Tecnologías utilizadas';const tags=document.createElement('div');tags.className='project-tags';for(const tech of p.tech){const t=document.createElement('span');t.textContent=tech;tags.append(t);}info.append(heading,tags);for(const [heading,value] of [['Mi participación',p.role],['Resultados del proyecto',p.result],['Arquitectura',p.architecture],['Retos técnicos del equipo',p.challenges]]){if(!value)continue;const section=document.createElement('section');section.className='project-info-panel';const h=document.createElement('h3'),t=document.createElement('p');h.textContent=heading;t.textContent=value;section.append(h,t);info.append(section);}const links=document.createElement('div');links.className='project-resources';if(p.demo){const a=document.createElement('a');a.href=p.demo;a.target='_blank';a.rel='noopener';a.textContent='Ver demo publicada ↗';links.append(a);info.append(links);}}
let activeProject=0,activeImage=1;const imagePath=(key,n)=>'assets/projects/'+key+'-'+n+'.webp';const photo=gallery.querySelector('img');function showImage(){const [name,desc,key,count]=projects[activeProject];photo.src=imagePath(key,activeImage);photo.alt=name+' — captura '+activeImage;gallery.querySelector('span').textContent=activeImage+' / '+count;}
function moveImage(step){const count=projects[activeProject][3];activeImage=(activeImage-1+step+count)%count+1;showImage();}
gallery.querySelector('.gallery-prev').onclick=()=>moveImage(-1);gallery.querySelector('.gallery-next').onclick=()=>moveImage(1);gallery.querySelector('.gallery-expand').onclick=()=>{if(document.fullscreenElement){document.exitFullscreen();}else if(photo.requestFullscreen){photo.requestFullscreen().catch(()=>window.open(photo.src,'_blank','noopener'));}else window.open(photo.src,'_blank','noopener');};detail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveImage(e.key==='ArrowLeft'?-1:1);}});
projects.forEach(([name,desc,key,count],i)=>{const num=String(i+1).padStart(2,'0'),b=document.createElement('button');b.className='project'+(key==='tanks'?' project-featured':'');b.innerHTML='<div class="project-art project-photo"><img loading="lazy" decoding="async" src="'+imagePath(key,1)+'" alt=""><span class="art-index">'+num+'</span></div><div class="project-copy"><small>PROYECTO '+num+(key==='tanks'?' · PROYECTO DESTACADO':' · ACADÉMICO')+'</small><h3>'+name+'</h3><p>'+desc+'</p><p><span class="detail-link">Ver detalles <span class="detail-arrow">↗</span></span></p></div>';const tags=document.createElement('div');tags.className='project-tags';for(const t of projectInfo[i].tech){const tag=document.createElement('span');tag.textContent=t;tags.append(tag);}const copy=b.querySelector('.project-copy');copy.insertBefore(tags,copy.lastElementChild);b.querySelector('img').alt='Captura de '+name;b.onclick=()=>{activeProject=i;showInfo(i);activeImage=1;$('#project-title').textContent=name;$('#project-desc').textContent=desc;showImage();detail.showModal();detail.scrollTop=0};$('#projects').append(b)});
$('#close').onclick=()=>$('#detail').close();$('#menu').onclick=()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',open)};document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')});$('#contact').onsubmit=async e=>{
 e.preventDefault();
 const form=e.currentTarget,button=form.querySelector('button'),status=$('#status');
 if(button.disabled)return;
 button.disabled=true;button.textContent='Enviando…';status.textContent='Enviando mensaje…';
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch('https://script.google.com/macros/s/AKfycbyQe2QMOYByuTQts0TcFjblZ7HwJlXmbExzrTMsWw_2YORapYfDg1ZjuLaqHIjm7EtaYw/exec',{method:'POST',body:new URLSearchParams(new FormData(form)),credentials:'omit',signal:controller.signal});
  if(!response.ok)throw new Error('HTTP');
  const result=await response.json();
  if(result.success===true){status.textContent='¡Mensaje enviado correctamente! Gracias por contactarme.';form.reset();}
  else status.textContent=result.message||'No se pudo enviar el mensaje.';
 }catch(error){status.textContent='No se pudo confirmar el envío. Es posible que el mensaje haya llegado; espera antes de reintentar.';}
 finally{clearTimeout(timeout);button.disabled=false;button.textContent='Enviar mensaje ↗';}
};const preference=matchMedia('(prefers-reduced-motion: reduce)');let paused=false;function sync(){paused=false;document.body.classList.toggle('paused',paused);if(paused)document.querySelectorAll('.pending').forEach(el=>el.classList.remove('pending'));document.documentElement.classList.toggle('motion-off',paused)}sync();preference.addEventListener('change',sync);
// Motion choreography: progressive enhancement, no external dependencies.
const hero=$('.hero'), canvas=$('#energy'), ctx=canvas.getContext('2d');
const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');document.querySelector('header').append(progress);
const targets=document.querySelectorAll('.section-label,.section h2,.editorial > div,.skills article,.project,.timeline article,form');
const reveal=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('arrived');reveal.unobserve(e.target);e.target.addEventListener('animationend',()=>e.target.classList.remove('arrived'),{once:true})}}},{threshold:.12,rootMargin:'0px 0px -24px 0px'});
if(!paused)targets.forEach((el,i)=>{el.style.setProperty('--delay',`${(i%3)*85}ms`);if(el.getBoundingClientRect().top>innerHeight-30)el.classList.add('pending');reveal.observe(el)});
const navLinks=[...document.querySelectorAll('nav a')];
let navLock=false,navTimer;function setActiveNav(hash){navLinks.forEach(a=>{const on=a.hash===hash;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}navLinks.forEach(a=>a.addEventListener('click',()=>{navLock=true;setActiveNav(a.hash);clearTimeout(navTimer);navTimer=setTimeout(()=>{navLock=false;scrollUpdate();},1100);}));for(const ev of ['wheel','touchstart'])window.addEventListener(ev,()=>{if(navLock){navLock=false;clearTimeout(navTimer);scrollUpdate();}},{passive:true});
let scrollQueued=false;function scrollUpdate(){scrollQueued=false;const max=document.documentElement.scrollHeight-innerHeight;const ratio=Math.max(0,Math.min(1,max>0?scrollY/max:0));progress.style.width=`${ratio*100}%`;progress.style.setProperty("--glow",`${5+ratio*28}px`);progress.style.setProperty("--power",`${.3+ratio*.65}`);progress.style.setProperty("--height",`${2+ratio*2}px`);const tl=$('.timeline');const r=tl.getBoundingClientRect();tl.style.setProperty('--fill',`${Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height))*100}%`);let active='';document.querySelectorAll('main section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.38)active=s.id});if(max>0&&scrollY>=max-4)active='contacto';if(!navLock)setActiveNav('#'+active);}
addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(scrollUpdate)}},{passive:true});scrollUpdate();
// Interactive cards: independent motion after entrance.
for(const el of document.querySelectorAll('.skills article,.project,.primary,.outline')){
 el.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));for(const [k,v] of Object.entries({mx:x*100+'%',my:y*100+'%',rx:(.5-y)*13+'deg',ry:(x-.5)*13+'deg',dx:(x-.5)*14+'px',dy:(y-.5)*14+'px'}))el.style.setProperty('--'+k,v)});
 el.addEventListener('pointerleave',()=>{for(const k of ['rx','ry'])el.style.setProperty('--'+k,'0deg');for(const k of ['dx','dy'])el.style.setProperty('--'+k,'0px')});
}
const portrait=$('.portrait');let w=1,h=1,t=0,last=0,tracking=false,mx=0,my=0,cx=0,cy=0,px=0,py=0;const motes=Array.from({length:180},()=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75,phase:Math.random()*6.28,ox:0,oy:0}));const trail=[];
const sprite=document.createElement('canvas');sprite.width=sprite.height=48;const sg=sprite.getContext('2d');const halo=sg.createRadialGradient(24,24,0,24,24,24);halo.addColorStop(0,'#d5ffe5');halo.addColorStop(.16,'#78ffad');halo.addColorStop(.28,'#38ff8970');halo.addColorStop(1,'#38ff8900');sg.fillStyle=halo;sg.fillRect(0,0,48,48);
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,1.75);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0)}addEventListener('resize',resize);resize();
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;if(!tracking){cx=e.clientX;cy=e.clientY}mx=e.clientX;my=e.clientY;tracking=true},{passive:true});document.documentElement.addEventListener('pointerleave',()=>tracking=false);window.addEventListener('blur',()=>tracking=false);
function frame(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(!document.hidden){ctx.clearRect(0,0,w,h);if(!paused){t+=dt;const ease=1-Math.exp(-dt*8);cx+=(mx-cx)*ease;cy+=(my-cy)*ease;if(tracking){const prev=trail[trail.length-1];if(!prev||Math.hypot(cx-prev.x,cy-prev.y)>5)trail.push({x:cx,y:cy,life:1});}for(const p of trail)p.life-=dt*1.8;while(trail.length&&(trail[0].life<=0||trail.length>32))trail.shift();for(const p of trail){ctx.fillStyle=`rgba(80,255,151,${Math.max(0,p.life)*.32})`;ctx.beginPath();ctx.arc(p.x,p.y,1.2+p.life,0,Math.PI*2);ctx.fill()}if(tracking){const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,100);glow.addColorStop(0,'#43ff9224');glow.addColorStop(1,'#43ff9200');ctx.fillStyle=glow;ctx.fillRect(cx-100,cy-100,200,200)}}
const r=hero.getBoundingClientRect(),inHero=tracking&&my>=r.top&&my<=r.bottom&&!paused;px+=((inHero?(mx/w-.5)*20:0)-px)*.08;py+=((inHero?(my/h-.5)*15:0)-py)*.08;portrait?.style.setProperty('--px',px+'px');portrait?.style.setProperty('--py',py+'px');
for(const p of motes){if(window.lvSingularityActive)continue;if(w<650&&p.z<.6)continue;const bx=(p.x*w+t*(24+p.z*38))%w,by=p.y*h+Math.sin(t*.85+p.phase)*45;const dx=cx-bx,dy=cy-by,dist=Math.hypot(dx,dy),pull=tracking&&!paused?Math.max(0,1-dist/290)**1.2:0;const ease=1-Math.exp(-dt*6);p.ox+=(dx*pull*.55-p.ox)*ease;p.oy+=(dy*pull*.55-p.oy)*ease;const x=bx+p.ox,y=by+p.oy,alpha=Math.min(.95,.18+p.z*.32+pull*.65);const radius=(.7+p.z*1.4)*(3.8+pull*.6);ctx.globalAlpha=.55+p.z*.3;ctx.drawImage(sprite,x-radius,y-radius,radius*2,radius*2);ctx.globalAlpha=1;}}requestAnimationFrame(frame)}requestAnimationFrame(frame);
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});

// Individual letter illumination, independent of CSS animation resets.
(()=>{
 const headings=[...document.querySelectorAll('.hero h1,.section h2:not(#project-title)')];
 
 const states=[];const sparks=[];
 const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
 for(const el of headings){
  const hero=el.matches('h1'),label=el.innerText;el.setAttribute('aria-label',label);el.classList.add('energy-title');
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  const letters=[];const total=Array.from(label.replace(/\s/g,'')).length||1;
  for(const node of nodes){const frag=document.createDocumentFragment();for(const word of node.textContent.split(/(\s+)/)){if(!word)continue;if(/^\s+$/.test(word)){frag.append(word);continue;}const w=document.createElement('span');w.className='energy-word';w.setAttribute('aria-hidden','true');for(const ch of Array.from(word)){const s=document.createElement('span');s.className='energy-letter';s.textContent=ch;const p=letters.length/Math.max(1,total-1);const base=mix([245,250,246],[37,255,128],p);s.style.setProperty('--letter-base','rgb('+base.join(',')+')');letters.push({s,base});w.append(s);}frag.append(w);}node.replaceWith(frag);}
  const state={el,hero,letters,start:performance.now(),visible:true,hover:false,lastCycle:-1};states.push(state);
  el.addEventListener('pointerenter',()=>{state.hover=true;state.start=performance.now();});el.addEventListener('pointerleave',()=>state.hover=false);
 }
 const observer=new IntersectionObserver(entries=>{for(const e of entries){const s=states.find(x=>x.el===e.target);s.visible=e.isIntersecting;if(s.visible)s.start=performance.now();}},{threshold:.15});states.forEach(s=>observer.observe(s.el));
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 function tick(now){for(const st of states){if(!st.visible)continue;const span=(st.letters.length-1)*85,cycle=span+2100;if(now-st.start>cycle)st.start=now;const time=now-st.start;const resonance=smooth((time-span-850)/350)*(1-smooth((time-span-1200)/850))*.48;
 for(let i=0;i<st.letters.length;i++){const {s,base}=st.letters[i],age=time-i*85;let power=smooth(age/210)*(1-smooth((age-380)/1500));power=Math.max(power,resonance);power=Math.max(.14,power);const strength=power*(st.hero?1:.8)*(st.hover?1.12:1);const col=mix(base,[255,255,255],Math.min(1,power));s.style.color='rgb('+col.join(',')+')';s.style.filter='drop-shadow(0 0 '+(3+strength*16)+'px rgba(35,255,120,'+Math.min(1,.25+strength)+'))';s.style.textShadow=strength>.01?'0 0 '+(3+strength*7)+'px rgba(195,255,219,'+Math.min(1,strength)+'),0 0 '+(10+strength*19)+'px rgba(35,255,120,'+Math.min(.95,strength*.85)+'),0 0 '+(18+strength*32)+'px rgba(0,255,100,'+Math.min(.65,strength*.55)+')':'none';
 if(age>=210&&age<235&&Math.random()<.22&&sparks.length<45){const r=s.getBoundingClientRect(),p=document.createElement('i');p.setAttribute('aria-hidden','true');p.style.cssText='position:fixed;pointer-events:none;z-index:4;width:3px;height:3px;border-radius:50%;background:#aaffcc;box-shadow:0 0 7px #38ff91;left:'+ (r.left+r.width/2)+'px;top:'+ (r.top+r.height*.5)+'px';document.body.append(p);sparks.push({p,t:now,dx:(Math.random()-.5)*40,dy:-15-Math.random()*35});}
 }}for(let i=sparks.length-1;i>=0;i--){const q=sparks[i],a=(now-q.t)/700;if(a>=1){q.p.remove();sparks.splice(i,1);}else{q.p.style.transform='translate('+q.dx*a+'px,'+q.dy*a+'px)';q.p.style.opacity=String(Math.sin(Math.PI*a)*(1-a));}}requestAnimationFrame(tick);}requestAnimationFrame(tick);
})();

// Footer energy: persistent particle positions and circular orbits.
(()=>{
 const core=$('#lv-core');if(!core)return;
 const fx=document.createElement('canvas');fx.id='core-fx';fx.setAttribute('aria-hidden','true');document.body.append(fx);
 const g=fx.getContext('2d'),tau=Math.PI*2;
 const footer=core.closest('.core-footer'),up=footer.querySelector('.core-up');
 const stage=document.createElement('div');stage.style.cssText='position:relative;width:220px;height:220px;display:grid;place-items:center;flex:none;isolation:isolate';
 core.before(stage);stage.append(core);footer.style.gap='14px';footer.style.paddingBlock='24px';
 core.style.setProperty('display','grid','important');core.style.setProperty('place-items','center','important');core.style.setProperty('padding','0','important');core.style.setProperty('box-sizing','border-box','important');core.style.setProperty('line-height','1','important');core.style.setProperty('letter-spacing','0','important');
 const glyph=core.querySelector('span');glyph.style.cssText='display:block;line-height:1;letter-spacing:0;text-align:center;transform:translateY(-1px)';
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 220 220');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:1';
 const rings=[];for(let i=0;i<4;i++){const ring=document.createElementNS(ns,'circle');ring.setAttribute('cx','110');ring.setAttribute('cy','110');ring.setAttribute('r',String(58+i*13));ring.setAttribute('fill','none');ring.setAttribute('stroke','#46ef91');ring.setAttribute('pathLength','100');if(i)ring.setAttribute('stroke-dasharray',i===1?'19 6':i===2?'11 4 6 4':'16 9');ring.style.transformOrigin='110px 110px';svg.append(ring);rings.push(ring);}stage.prepend(svg);
 stage.classList.add('lv-beacon');
 const signal=document.createElement('div');signal.setAttribute('aria-hidden','true');signal.style.cssText='position:absolute;left:50%;top:50%;width:104px;height:104px;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;z-index:3;border:2px solid #baffd4;box-sizing:border-box;opacity:0';
 stage.append(signal);
 const signalWave=signal.cloneNode();stage.append(signalWave);
 let beaconPhase=0;

 up.style.transition='opacity .3s,box-shadow .3s';
 const hud=document.createElement('div');hud.setAttribute('aria-hidden','true');hud.style.cssText='position:relative;z-index:2;pointer-events:none;width:210px;max-width:80vw;min-height:28px;flex:none;text-align:center;color:#aaffcc;font:600 10px system-ui;letter-spacing:1.4px;opacity:0;transition:opacity .2s';
 const label=document.createElement('div'),track=document.createElement('div'),bar=document.createElement('div');
 track.style.cssText='height:3px;margin-top:8px;background:#163b28;border-radius:4px;overflow:hidden';bar.style.cssText='height:100%;width:0;background:#65ffab;box-shadow:0 0 12px #32ff85';track.append(bar);hud.append(label,track);up.before(hud);

 let lastPercent=-1,lastOpacity='',lastPower=-1;
 let W,H,held=false,q=0,prev=0,spin=0,flash=0,pulse=0,origin=null,ps=[],waves=[],sparks=[];
 function size(){const oldW=W||innerWidth,oldH=H||innerHeight;W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,1.25);fx.width=Math.round(W*d);fx.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0);for(const p of ps){p.x*=W/oldW;p.y*=H/oldH;}}
 size();addEventListener('resize',size);
 const center=()=>{const r=core.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,r:r.width/2}};
 function start(){if(held)return;held=true;stage.classList.add('charging');origin=center();for(const p of ps){p.x+=p.ox||0;p.y+=p.oy||0;p.ox=0;p.oy=0;}if(!ps.length){ps=motes.map(p=>({x:(p.x*w+t*(24+p.z*38))%w+p.ox,y:p.y*h+Math.sin(t*.85+p.phase)*45+p.oy,vx:24+p.z*38,vy:0,a:p.phase,k:p.z,r:.7+p.z*1.4}));window.lvSingularityActive=true;}}
 function release(){if(!held)return;held=false;stage.classList.remove('charging');const power=q,C=origin;if(power<.04)return;flash=power*.65;
 for(let i=0;i<4;i++)waves.push({x:C.x,y:C.y,r:C.r+8-i*13,a:power*(1-i*.16),v:650+i*190});
 for(const p of ps){const dx=p.x-C.x,dy=p.y-C.y,d=Math.hypot(dx,dy)||1,v=power*(350+p.k*950);p.vx+=dx/d*v;p.vy+=dy/d*v;}
 for(let i=0;i<Math.floor(180*power);i++){const a=Math.random()*tau,v=180+Math.random()*1250*power;sparks.push({x:C.x+Math.cos(a)*(C.r+8),y:C.y+Math.sin(a)*(C.r+8),vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45+Math.random()*.65,r:.6+Math.random()*1.7});}if(sparks.length>500)sparks.splice(0,sparks.length-500);
 }
 core.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();core.setPointerCapture(e.pointerId);start()});
 for(const e of ['pointerup','pointercancel','lostpointercapture'])core.addEventListener(e,release);
 core.addEventListener('contextmenu',e=>e.preventDefault());core.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)start()}});core.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='Enter')release()});core.addEventListener('blur',release);addEventListener('blur',release);
 function draw(now){const dt=Math.min(.05,Math.max(0,(now-(prev||now))/1000));prev=now;if(document.hidden){requestAnimationFrame(draw);return;}const C=center(),old=q;q=held?Math.min(1,q+dt/3):Math.max(0,q-dt*1.8);const E=q*q;spin+=dt*(.45+E*4);flash*=Math.exp(-dt*7);pulse-=dt;
 if(held){origin=C;if(old<1&&q===1){flash=.38;waves.push({x:C.x,y:C.y,r:C.r+8,a:.65,v:430})}if(q>.65&&pulse<=0){pulse=.45;waves.push({x:C.x,y:C.y,r:C.r+12,a:.22+E*.22,v:230})}}
 g.clearRect(0,0,W,H);
 const visible=C.y>-160&&C.y<H+160;
 if(visible&&(held||flash>.015||q>.015)){const aura=g.createRadialGradient(C.x,C.y,C.r*.8,C.x,C.y,C.r+180+E*100);aura.addColorStop(0,'rgba(0,150,65,0)');aura.addColorStop(.22,'rgba(30,220,100,'+(.04+E*.23+flash*.2)+')');aura.addColorStop(1,'transparent');g.fillStyle=aura;g.fillRect(0,0,W,H);}
 for(const p of ps){const dx=p.x-C.x,dy=p.y-C.y,d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);
 if(held){const r=C.r+20+p.k*48+Math.sin(now*.008+p.a)*E*5;const radial=Math.max(-2400,Math.min(2400,(r-d)*22));const speed=100+E*390;const tx=-Math.sin(a)*speed,ty=Math.cos(a)*speed;const ax=dx/d*radial+(tx-p.vx)*5,ay=dy/d*radial+(ty-p.vy)*5;p.vx+=ax*dt;p.vy+=ay*dt;}
 else{const k=1-Math.exp(-dt*2.8);p.vx+=(24+p.k*38-p.vx)*k;p.vy+=(Math.cos(now*.00085+p.a)*38-p.vy)*k;}
 p.x+=p.vx*dt;p.y+=p.vy*dt;
 if(!held){if(p.x<-12)p.x=W+12;if(p.x>W+12)p.x=-12;if(p.y<-12)p.y=H+12;if(p.y>H+12)p.y=-12;}
 const dxm=cx-p.x,dym=cy-p.y,dm=Math.hypot(dxm,dym),pull=!held&&tracking&&!paused?Math.max(0,1-dm/290)**1.2:0;
 const ease=1-Math.exp(-dt*6);p.ox=(p.ox||0)+((held?0:dxm*pull*.55)-(p.ox||0))*ease;p.oy=(p.oy||0)+((held?0:dym*pull*.55)-(p.oy||0))*ease;
 const x=p.x+p.ox,y=p.y+p.oy;
 if(Math.hypot(x-C.x,y-C.y)<C.r+5)continue;
 if(x<-20||x>W+20||y<-20||y>H+20)continue;const radius=p.r*(3.8+E*1.4+pull*.6);g.globalAlpha=.55+p.k*.3+E*.15;g.drawImage(sprite,x-radius,y-radius,radius*2,radius*2);g.globalAlpha=1;}
 for(const s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vx*=Math.exp(-dt*2);s.vy*=Math.exp(-dt*2);s.life-=dt;if(s.life<=0||Math.hypot(s.x-C.x,s.y-C.y)<C.r+5)continue;g.fillStyle='rgba(155,255,193,'+Math.min(.95,s.life)+')';g.beginPath();g.arc(s.x,s.y,s.r,0,tau);g.fill();}sparks=sparks.filter(s=>s.life>0);
 for(const v of waves){v.r+=v.v*dt;v.a*=Math.exp(-dt*3.5);if(v.r<=0)continue;g.strokeStyle='rgba(70,255,150,'+v.a+')';g.lineWidth=1+v.a*3;g.beginPath();g.arc(v.x,v.y,v.r,0,tau);g.stroke();}waves=waves.filter(v=>v.a>.015&&v.r<Math.hypot(W,H)*1.5);
 if(visible)for(let i=0;i<rings.length;i++){const ring=rings[i];ring.style.transform='rotate('+(spin*180/Math.PI*(i%2?-1:1)*(1+i*.22))+'deg)';ring.setAttribute('stroke-opacity',String(.38+E*.42-i*.045));ring.setAttribute('stroke-width',String(1+E*(i===1?1.5:.5)));}
 if(visible){
 // Keep the foreground canvas transparent over the actual monogram.
 g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(C.x,C.y,C.r+2,0,tau);g.fill();g.restore();}
 const proximity=tracking?Math.hypot(mx-C.x,my-C.y):Infinity;
 const period=proximity<C.r?.6:proximity<160?1.2:3;
 beaconPhase=(beaconPhase+dt/period)%1;
 const beaconOn=visible&&!held&&q<.02;
 const glow=beaconOn?Math.pow(Math.max(0,Math.sin(beaconPhase*Math.PI*2)),2):0;
 for(const [i,node] of [signal,signalWave].entries()){const phase=(beaconPhase+1-i*.22)%1;node.style.opacity=beaconOn?String(.95*Math.pow(1-phase,2)):'0';node.style.transform='translate(-50%,-50%) scale('+(1+phase*1.65)+')';}
 if(beaconOn){core.style.setProperty('background','rgb('+Math.round(9+105*glow)+','+Math.round(23+165*glow)+','+Math.round(16+105*glow)+')','important');core.style.boxShadow='0 0 '+(18+32*glow)+'px rgba(90,255,160,'+(.2+.65*glow)+'), inset 0 0 '+(20*glow)+'px rgba(180,255,210,'+(.7*glow)+')';}else if(lastPower===-2){core.style.setProperty('background','#091710','important');}
 const visualPower=Math.round((E+flash*.4)*50);if(!beaconOn&&visualPower!==lastPower){lastPower=visualPower;core.style.background='#091710';core.style.color='#d5ffe5';core.style.textShadow='0 0 '+(5+E*16)+'px #39ff8c';core.style.boxShadow='0 0 '+(20+E*45+flash*25)+'px rgba(0,255,100,'+(.15+E*.45)+')';}
 if(beaconOn)lastPower=-2;
 const opacity=held||flash>.03||sparks.length?'.35':'1';if(opacity!==lastOpacity){lastOpacity=opacity;up.style.opacity=opacity;}hud.style.opacity=held&&visible?'1':'0';const percent=Math.floor(q*100);if(percent!==lastPercent){lastPercent=percent;label.textContent='ACUMULANDO ENERGÍA · '+percent+'%';bar.style.width=percent+'%';}
 requestAnimationFrame(draw);
 }requestAnimationFrame(draw);
})();
