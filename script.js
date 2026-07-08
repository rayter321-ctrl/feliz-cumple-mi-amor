const screens=[...document.querySelectorAll('.screen')];
const show=id=>{screens.forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0);if(id==='introVideo')document.getElementById('memoryVideo').play();if(id==='starsGame')spawnStars();if(id==='roseGame')spawnRoses();if(id==='memoryGame')spawnCards();if(id==='puzzleGame')spawnPuzzle();if(id==='lettersGame')spawnLetters();if(id==='holdHeart')initHoldHeart();if(id==='constellation')spawnConstellation();};
const toast=t=>{const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)};
const song=document.getElementById('song');
function playSong(){song.volume=.72;song.play().catch(()=>{});}
document.getElementById('musicBtn').onclick=()=>{playSong();toast('Canción prendida ❤️')};
document.getElementById('floatingMusic').onclick=()=>{song.volume=.72;song.paused?song.play():song.pause();toast(song.paused?'Canción pausada':'Canción prendida ❤️')};
document.getElementById('startBtn').onclick=()=>{playSong();show('gateGame')};
document.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>show(b.dataset.next));

// Puertas iniciales
const clean=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
document.getElementById('gameBtn').onclick=()=>{const v=clean(document.getElementById('gameInput').value);if(v==='roblox'){document.getElementById('gameMsg').textContent='Puerta abierta 💜';roseBurst();setTimeout(()=>show('gateDate'),900)}else{document.getElementById('gameMsg').textContent='Todavía no... piensa en el juego donde empezó todo.'}};
document.getElementById('dateBtn').onclick=()=>{let v=document.getElementById('dateInput').value.trim().replace(/-/g,'/').replace(/\s/g,'');if(v==='15/09'||v==='15/9'){document.getElementById('dateMsg').textContent='Puerta abierta 💜';roseBurst();setTimeout(()=>show('choice'),900)}else{document.getElementById('dateMsg').textContent='Todavía no... escribe la fecha como dd/mm.'}};

// Botón que se escapa
const noBtn=document.getElementById('noBtn');let noClicks=0;document.getElementById('yesBtn').onclick=()=>show('introVideo');noBtn.addEventListener('mouseenter',moveNo);noBtn.addEventListener('click',moveNo);function moveNo(){noClicks++;const area=document.querySelector('.play-area');const r=area.getBoundingClientRect();noBtn.style.position='absolute';noBtn.style.left=Math.random()*(r.width-150)+'px';noBtn.style.top=Math.random()*(r.height-60)+'px';const texts=['Va porfi, inténtalo 😂','No se puede decir que no ❤️','Se escapó otra vez','El universo quiere que digas sí'];document.getElementById('noText').textContent=texts[noClicks%texts.length];if(noClicks>6){noBtn.textContent='BUENO... SÍ ❤️';noBtn.onclick=()=>show('introVideo')}}

// Juego estrellas
let starCount=0, starsSpawned=false;function spawnStars(){if(starsSpawned)return;starsSpawned=true;const zone=document.getElementById('starZone');for(let i=0;i<12;i++){const s=document.createElement('div');s.className='star';s.textContent=i%2?'⭐':'💖';s.style.left=Math.random()*88+'%';s.style.top=Math.random()*78+'%';s.onclick=()=>{s.remove();starCount++;document.getElementById('starCount').textContent=starCount;toast(['Una estrella por cada “te extraño”','Un recuerdo desbloqueado','Otro pedacito de nosotros'][starCount%3]);if(starCount===12)setTimeout(()=>show('roseGame'),900)};zone.appendChild(s)}}

// Juego rosas
let roseCount=0, rosesSpawned=false;function spawnRoses(){if(rosesSpawned)return;rosesSpawned=true;const zone=document.getElementById('roseZone');for(let i=0;i<10;i++){const r=document.createElement('div');r.className='rose';r.textContent=i%2?'🌹':'💜';r.style.left=Math.random()*88+'%';r.style.top=Math.random()*78+'%';r.onclick=()=>{r.remove();roseCount++;document.getElementById('roseCount').textContent=roseCount;toast('Rosa guardada 💜');if(roseCount===10)setTimeout(()=>show('memoryGame'),900)};zone.appendChild(r)}}

// Memorama
let cardsSpawned=false, first=null, lock=false, pairs=0;function spawnCards(){if(cardsSpawned)return;cardsSpawned=true;const grid=document.getElementById('cardsGrid');const vals=['🌙','🌙','💜','💜','🌹','🌹','⭐','⭐'].sort(()=>Math.random()-.5);vals.forEach(v=>{const c=document.createElement('div');c.className='memory-card';c.dataset.val=v;c.textContent='?';c.onclick=()=>{if(lock||c.classList.contains('done')||c===first)return;c.classList.add('open');c.textContent=v;if(!first){first=c;return}if(first.dataset.val===c.dataset.val){first.classList.add('done');c.classList.add('done');first=null;pairs++;document.getElementById('pairCount').textContent=pairs;toast('Par encontrado ✨');if(pairs===4)setTimeout(()=>show('puzzleGame'),1000)}else{lock=true;setTimeout(()=>{first.classList.remove('open');c.classList.remove('open');first.textContent='?';c.textContent='?';first=null;lock=false},800)}};grid.appendChild(c)})}

// Puzzle sencillo: tocar piezas en orden
let puzzleSpawned=false, nextPiece=1;function spawnPuzzle(){if(puzzleSpawned)return;puzzleSpawned=true;const p=document.getElementById('puzzle');const order=[1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5);order.forEach(n=>{const d=document.createElement('div');d.className='piece';d.dataset.num=n;d.style.backgroundPosition=`${((n-1)%3)*50}% ${Math.floor((n-1)/3)*50}%`;d.onclick=()=>{if(+d.dataset.num===nextPiece){d.classList.add('done');nextPiece++;document.getElementById('puzzleMsg').textContent=`Piezas colocadas: ${nextPiece-1}/9`;if(nextPiece===10){toast('Recuerdo armado ❤️');setTimeout(()=>show('gallery'),1200)}}else{toast('Esa pieza todavía no va')}};p.appendChild(d)})}


// Cartas escondidas
let lettersSpawned=false, foundLetters=0;
const letterTexts=[
  'Desde que llegaste, algo en mí aprendió a sonreír diferente.',
  'La distancia no me hizo quererte menos; me hizo valorar cada segundo contigo.',
  'No quiero un amor perfecto, quiero uno real, de esos que se cuidan y se eligen.',
  'Si algún día dudas de lo mucho que te amo, vuelve a esta galaxia y acuérdate de nosotros.'
];
function spawnLetters(){
  if(lettersSpawned)return;lettersSpawned=true;
  const zone=document.getElementById('letterZone');
  const spots=[[12,20],[73,18],[20,70],[78,72]];
  spots.forEach((xy,i)=>{
    const l=document.createElement('button');
    l.className='secret-letter';l.textContent='💌';
    l.style.left=xy[0]+'%';l.style.top=xy[1]+'%';
    l.onclick=()=>{if(l.classList.contains('open'))return;l.classList.add('open');l.textContent='💜';foundLetters++;document.getElementById('letterCount').textContent=foundLetters;document.getElementById('letterPhrase').textContent=letterTexts[i];roseBurst();if(foundLetters===4)setTimeout(()=>show('holdHeart'),1800)};
    zone.appendChild(l);
  });
}

// Mantener corazón
let holdReady=false, holdTimer=null, heartPower=0;
function initHoldHeart(){
  if(holdReady)return;holdReady=true;
  const heart=document.getElementById('bigHeart'),fill=document.getElementById('heartFill'),msg=document.getElementById('heartMsg');
  const start=()=>{clearInterval(holdTimer);holdTimer=setInterval(()=>{heartPower=Math.min(100,heartPower+3);fill.style.width=heartPower+'%';msg.textContent=heartPower<100?'No lo sueltes...': 'Corazón completo 💜';if(heartPower>=100){clearInterval(holdTimer);confetti();setTimeout(()=>show('distancePoem'),1200)}},90)};
  const stop=()=>{clearInterval(holdTimer);if(heartPower<100){heartPower=Math.max(0,heartPower-8);fill.style.width=heartPower+'%';msg.textContent='Otra vez, poquito a poquito ❤️'}};
  heart.addEventListener('pointerdown',start);heart.addEventListener('pointerup',stop);heart.addEventListener('pointerleave',stop);heart.addEventListener('touchstart',e=>{e.preventDefault();start()},{passive:false});heart.addEventListener('touchend',stop);
}

// Constelación
let constSpawned=false, constCount=0;const frases=['Me haces feliz','Eres mi lugar favorito','La distancia no pudo con nosotros','Cada recuerdo contigo vale oro','Me encanta tu forma de existir','Te amo más de lo que imaginas'];function spawnConstellation(){if(constSpawned)return;constSpawned=true;const zone=document.getElementById('constellationZone');const coords=[[12,25],[28,55],[43,30],[58,62],[73,34],[88,58]];let last=null;coords.forEach((xy,i)=>{const n=document.createElement('div');n.className='node';n.style.left=xy[0]+'%';n.style.top=xy[1]+'%';n.onclick=()=>{if(n.classList.contains('open'))return;n.classList.add('open');constCount++;document.getElementById('constellationMsg').textContent=frases[i];if(last)drawLine(zone,last,n);last=n;if(constCount===6)setTimeout(()=>show('finale'),1800)};zone.appendChild(n)})}
function drawLine(zone,a,b){const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),zr=zone.getBoundingClientRect();const x1=ar.left-zr.left+14,y1=ar.top-zr.top+14,x2=br.left-zr.left+14,y2=br.top-zr.top+14;const len=Math.hypot(x2-x1,y2-y1),ang=Math.atan2(y2-y1,x2-x1)*180/Math.PI;const l=document.createElement('div');l.className='constellation-line';l.style.left=x1+'px';l.style.top=y1+'px';l.style.width=len+'px';l.style.transform=`rotate(${ang}deg)`;zone.appendChild(l)}

// Final
const gift=document.getElementById('gift');gift.onclick=()=>{document.getElementById('letter').classList.remove('hidden');gift.textContent='🎂';confetti();roseBurst()};
function confetti(){for(let i=0;i<90;i++){const c=document.createElement('div');c.textContent=['💖','✨','🎉','⭐','💜'][i%5];c.style.position='fixed';c.style.left=Math.random()*100+'vw';c.style.top='-30px';c.style.zIndex=100;c.style.fontSize=18+Math.random()*24+'px';c.style.transition='3s linear';document.body.appendChild(c);setTimeout(()=>{c.style.top='110vh';c.style.transform=`rotate(${Math.random()*720}deg)`},20);setTimeout(()=>c.remove(),3100)}}

// Fondo galaxia
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let W,H,particles=[];function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight;particles=Array.from({length:170},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*2+.3,v:Math.random()*.6+.15}))}addEventListener('resize',resize);resize();function draw(){ctx.clearRect(0,0,W,H);for(const p of particles){p.y+=p.v*p.z;if(p.y>H)p.y=0;ctx.beginPath();ctx.fillStyle=`rgba(255,255,255,${.35+p.z*.28})`;ctx.arc(p.x,p.y,p.z*1.4,0,Math.PI*2);ctx.fill()}requestAnimationFrame(draw)}draw();addEventListener('pointermove',e=>{if(Math.random()<.35){const spark=document.createElement('div');spark.textContent='✦';spark.style.position='fixed';spark.style.left=e.clientX+'px';spark.style.top=e.clientY+'px';spark.style.pointerEvents='none';spark.style.color='#ffb7ee';spark.style.zIndex=50;spark.style.transition='900ms';document.body.appendChild(spark);setTimeout(()=>{spark.style.transform='translateY(-30px) scale(0)';spark.style.opacity=0},10);setTimeout(()=>spark.remove(),950)}});
function roseBurst(){for(let i=0;i<28;i++){const r=document.createElement('div');r.textContent=i%2?'🌹':'💜';r.className='rose-pop';r.style.left=(45+Math.random()*10)+'vw';r.style.top=(45+Math.random()*10)+'vh';r.style.setProperty('--x',(Math.random()*420-210)+'px');r.style.setProperty('--y',(Math.random()*300-220)+'px');document.body.appendChild(r);setTimeout(()=>r.remove(),1200)}}
