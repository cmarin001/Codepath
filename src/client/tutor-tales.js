// The lives of the six companions, told as short films over painted scenes. Loaded only when somebody plays one.
import {living} from './painting.js'

const names=['ember','moss','vesper','nova','mango','limon']
// shot: scene, camera [x%, y%, zoom] from and to, what is in the air, words. Optional: mood, side, foe (world number), dark.
const shot=(scene,from,to,air,text,more={})=>({scene,from,to,air,text,...more})
export const tales=[
 {title:'The Last Hearth|El último horno',notes:[57,60,64,67,69,72],shots:[
  shot(1,[50,55,1.3],[50,50,1.02],'embers','My sister Inés and I baked for all of Cinderfen. The ovens belonged to everyone.|Mi hermana Inés y yo horneábamos para toda Cinderfen. Los hornos eran de todos.',{mood:'happy',side:'left'}),
  shot(1,[50,40,1.05],[56,45,1.35],'ash','One night King Veyr closed them. We kept one fire alive and slept in turns. In the morning, Inés was gone.|Una noche, el rey Veyr los cerró. Mantuvimos vivo un solo fuego y dormimos por turnos. Por la mañana, Inés ya no estaba.',{foe:13,dark:1}),
  shot(2,[62,50,1.5],[52,50,1.05],'embers','In her cracked teacup, a flame whispered: “Two more minutes.” It was what she said every morning when I woke her.|En su taza agrietada, una llama susurró: «Dos minuticos más». Era lo que ella decía cada mañana cuando la despertaba.',{mood:'sad',side:'left'}),
  shot(2,[75,60,1.35],[60,50,1.1],'ash','The Ash Regent had taken twelve bakers to feed the palace. I packed a single roll. At the gate, a hungry boy was looking at it.|El Regente de Ceniza se había llevado a doce panaderos para alimentar al palacio. Empaqué un solo pan. En la puerta, un niño con hambre lo miraba.',{foe:11,dark:1}),
  shot(1,[40,60,1.4],[50,50,1.05],'embers','I burned a lot of dough on that road. I tried again each time. We brought all twelve home and opened the first bakery that belongs to everyone.|Quemé mucha masa en ese camino. Cada vez lo intenté de nuevo. Trajimos a los doce a casa y abrimos la primera panadería de todos.',{mood:'happy',side:'right'}),
  shot(1,[50,58,1.15],[50,52,1.3],'embers','That is why I guide you. A mistake is only a batch that needs two more minutes. Bring me yours, and we will fix it together.|Por eso te guío. Un error es solo una masa que necesita dos minutos más. Tráeme los tuyos y los arreglamos juntos.',{mood:'rest',side:'centre'})]},
 {title:'The Mountain That Walked|La montaña que caminaba',notes:[55,59,62,64,67,71],shots:[
  shot(2,[74,100,1.45],[55,75,1.04],'petals','My father kept the last orchard in MOTIFF. He used to undo the buckles of my armour, because my paws were too small.|Mi padre cuidaba el último huerto de MOTIFF. Me soltaba las hebillas de la armadura, porque mis patas eran muy pequeñas.',{mood:'happy',side:'left'}),
  shot(1,[50,60,1.45],[52,45,1.05],'dust','One morning I woke inside his armour. He had filled the helmet with seed packets so it would fit me. And my whole city was walking away.|Una mañana desperté dentro de su armadura. Había rellenado el casco con sobres de semillas para que me quedara. Y mi ciudad entera se alejaba caminando.',{mood:'sad',side:'left'}),
  shot(1,[55,30,1.15],[45,40,1.4],'dust','The Glass General had stolen the bells that steer it. Without them, nobody could tell the mountain to stop.|El General de Cristal había robado las campanas que la dirigen. Sin ellas, nadie podía pedirle a la montaña que parara.',{foe:8,dark:1}),
  shot(1,[40,85,1.6],[50,70,1.25],'dust','I tried to stand and fell on my face. Then I heard it. Two knocks, from under the ground. Two knocks mean: go slowly.|Intenté levantarme y caí de cara. Entonces lo oí. Dos golpes, desde abajo de la tierra. Dos golpes significan: ve despacio.',{mood:'think',side:'right'}),
  shot(2,[50,40,1.35],[50,50,1.02],'petals','I followed that sound, one step at a time. The mountain knelt by the river. My father opened the gate and said: “You grew.”|Seguí ese sonido, un paso a la vez. La montaña se arrodilló junto al río. Mi padre abrió la puerta y dijo: «Creciste».',{mood:'happy',side:'left'}),
  shot(2,[50,58,1.1],[50,52,1.25],'petals','That is why I guide you. Nobody has to run here. We put one foot on solid ground, then the other. I will hold the gate.|Por eso te guío. Aquí nadie tiene que correr. Ponemos un pie en tierra firme y después el otro. Yo sostengo la puerta.',{mood:'rest',side:'centre'})]},
 {title:'The Atlas of Unborn Stars|El atlas de las estrellas por nacer',notes:[52,55,59,62,64,67],shots:[
  shot(1,[50,45,1.4],[50,50,1.03],'stars','In the Sky Archive, every owl receives a star at birth. In my photograph, my mother points at an empty piece of sky.|En el Archivo Celeste, cada búho recibe una estrella al nacer. En mi foto, mi madre señala un pedazo de cielo vacío.',{mood:'sad',side:'left'}),
  shot(1,[78,60,1.5],[62,55,1.15],'stars','For years I kept that photograph face down. When she died, she left me her desk, and I was afraid to open it.|Durante años guardé esa foto boca abajo. Cuando ella murió, me dejó su escritorio, y me daba miedo abrirlo.',{mood:'think',side:'left'}),
  shot(2,[80,50,1.5],[60,50,1.12],'ink','Inside was the Ink Serpent, eating the names of children who were not born yet. It had already eaten mine.|Adentro estaba la Serpiente de Tinta. Se comía los nombres de los niños que aún no nacían. El mío ya se lo había comido.',{foe:6,dark:1}),
  shot(2,[50,60,1.35],[55,50,1.08],'stars','Then I found her letter. She could pay for one star, mine. She gave twelve to other children on credit, and ran out of time.|Entonces encontré su carta. Podía pagar una estrella, la mía. Les dio doce a otros niños a crédito, y se quedó sin tiempo.',{mood:'sad',side:'left'}),
  shot(1,[50,45,1.05],[50,42,1.45],'stars','I had read that picture wrong all my life. She was pointing at the chair where I would sit. I opened the windows and gave the sky to everyone.|Toda mi vida leí mal esa foto. Ella señalaba la silla donde yo me sentaría. Abrí las ventanas y le di el cielo a todo el mundo.',{mood:'happy',side:'right'}),
  shot(1,[50,52,1.12],[50,48,1.28],'stars','That is why I guide you. I know how it feels to be wrong for years. Ask me anything. We will look at the evidence together.|Por eso te guío. Sé lo que es estar en un error durante años. Pregúntame lo que quieras. Miraremos juntos la evidencia.',{mood:'rest',side:'centre'})]},
 {title:'Courier of the Broken Moon|La mensajera de la luna rota',notes:[62,64,66,69,71,74],shots:[
  shot(1,[75,60,1.4],[55,50,1.05],'stars','I learned to read addresses upside down, on the counter of my grandfather’s post office. He waved me off in his slippers.|Aprendí a leer direcciones al revés, en el mostrador del correo de mi abuelo. Él salía a despedirme en pantuflas.',{mood:'happy',side:'left'}),
  shot(1,[42,30,1.05],[42,28,1.6],'stars','On my first night alone, I got a letter addressed to the moon. I did not check the seal. I opened it.|La primera noche que salí sola, me dieron una carta para la luna. No revisé el sello. La abrí.',{mood:'think',side:'right'}),
  shot(2,[47,25,1.7],[50,50,1.05],'ice','The moon split in two. The tide froze with twelve people inside. I could see a pair of slippers.|La luna se partió en dos. La marea se congeló con doce personas dentro. Alcancé a ver unas pantuflas.',{mood:'sad',side:'left',dark:1}),
  shot(2,[60,45,1.1],[48,45,1.4],'ice','King Veyr asked me if I had checked the seal. I heard myself say yes. That lie weighed more than any parcel.|El rey Veyr me preguntó si había revisado el sello. Me oí decir que sí. Esa mentira pesó más que cualquier paquete.',{foe:13,dark:1}),
  shot(1,[50,40,1.4],[50,50,1.05],'stars','So I nailed the truth to the lighthouse door, where everyone could read it. The moon closed. Grandpa sat down, wringing out his slippers: “Start at the beginning.”|Entonces clavé la verdad en la puerta del faro, donde todos pudieran leerla. La luna se cerró. El abuelo se sentó a escurrir sus pantuflas: «Empieza por el principio».',{mood:'happy',side:'left'}),
  shot(1,[45,52,1.12],[50,48,1.28],'stars','That is why I guide you. If you get lost, tell me the truth: “I don’t understand.” With that, I can always find the route.|Por eso te guío. Si te pierdes, dime la verdad: «no entiendo». Con eso siempre puedo encontrar la ruta.',{mood:'rest',side:'centre'})]},
 {title:'The Shepherd and the Sixth Note|El pastor y la sexta nota',notes:[60,62,64,67,69,72],missing:true,shots:[
  shot(1,[70,70,1.6],[60,55,1.2],'fireflies','The night I was born, King Veyr erased my name. To the kingdom, I was file 0417. To my mother, I was Mango.|La noche en que nací, el rey Veyr borró mi nombre. Para el reino yo era el expediente 0417. Para mi madre, yo era Mango.',{foe:13,dark:1}),
  shot(1,[72,100,1.4],[60,90,1.03],'fireflies','She put me in a fruit basket, with my name sewn on the blanket, and let the canal carry me away from him.|Me puso en una canasta de fruta, con mi nombre bordado en la cobija, y dejó que el canal me llevara lejos de él.',{mood:'sad',side:'left'}),
  shot(2,[55,70,1.45],[50,55,1.1],'lamps','A baker, Don Ramón, found me and raised me. All I had from before was a song with five notes. Something was missing at the end.|Un panadero, don Ramón, me encontró y me crió. De antes solo me quedaba una canción de cinco notas. Al final faltaba algo.',{mood:'think',side:'left'}),
  shot(2,[85,65,1.5],[60,52,1.12],'lamps','I looked for that note on every street. I kept meeting others who were lost too, so I walked with them. They called me a shepherd.|Busqué esa nota por todas las calles. Encontraba a otros que también andaban perdidos, así que caminé con ellos. Me llamaron pastor.',{mood:'rest',side:'left'}),
  shot(2,[50,45,1.35],[50,50,1.02],'lamps','The sixth note was my mother’s. It means “I’m coming home.” Now there is one long table, and a chair for whoever arrives.|La sexta nota era de mi madre. Significa «ya vuelvo a casa». Ahora hay una mesa larga y una silla para quien llegue.',{mood:'happy',side:'right',sixth:1}),
  shot(2,[50,58,1.12],[50,52,1.28],'lamps','That is why I guide you. Nobody learns this song alone. If you lose the rhythm, I will play it again, slowly.|Por eso te guío. Nadie aprende esta canción solo. Si pierdes el ritmo, la toco otra vez, despacio.',{mood:'rest',side:'centre',sixth:1})]},
 {title:'The House of the Little Lamp|La Casa de la Pequeña Lámpara',notes:[53,57,60,62,65,69],shots:[
  shot(2,[50,55,1.35],[50,50,1.08],'fireflies','My family had a secret code for crowded places. Three taps on my paw: “I’m here.” Four taps: “I know.”|Mi familia tenía un código secreto para los lugares llenos de gente. Tres toquecitos en mi pata: «aquí estoy». Cuatro: «lo sé».',{mood:'happy',side:'left'}),
  shot(1,[52,50,1.05],[52,55,1.5],'rain','The night the levee broke, they put the children on the last bus. My mother ran beside it, tapping the glass. She got to three.|La noche en que se rompió el dique, subieron a los niños al último autobús. Mi madre corrió al lado, tocando el vidrio. Alcanzó a dar tres.',{mood:'sad',side:'left',dark:1}),
  shot(2,[50,60,1.4],[55,52,1.15],'fireflies','I lost them all. In the House of the Little Lamp, a woman named Mara warmed my paws in her apron. There was one bed left.|Los perdí a todos. En la Casa de la Pequeña Lámpara, una mujer llamada Mara me calentó las patas en su delantal. Quedaba una sola cama.',{mood:'sad',side:'right'}),
  shot(2,[40,45,1.15],[50,50,1.4],'fireflies','One night I prayed for wisdom. I asked: what do I say to the next child who sits outside? I already know everything that hurts.|Una noche pedí sabiduría en oración. Pregunté: ¿qué le digo al próximo niño que se siente afuera? Yo ya sé todo lo que duele.',{mood:'think',side:'left'}),
  shot(2,[88,100,1.6],[72,100,1.15],'fireflies','At dawn there was a basket on the steps, with a kitten too frightened to look at me. I tapped three times. A small paw answered.|Al amanecer había una canasta en la entrada, con un gatito tan asustado que no me miraba. Di tres toquecitos. Una patita respondió.',{mood:'happy',side:'left'}),
  shot(2,[50,58,1.12],[50,52,1.28],'fireflies','That is why I guide you. You don’t need the right words to ask me something. I’m here, and I will leave the lamp on.|Por eso te guío. No necesitas las palabras correctas para preguntarme algo. Aquí estoy, y dejaré la lámpara encendida.',{mood:'rest',side:'centre'})]}
]
// Long enough to read the words twice as slowly as a fast reader would.
export const seconds=(s,lang)=>Math.max(6,2.4+s.text.split('|')[lang==='es'?1:0].split(' ').length*.36)

const air={embers:['#ffb454',-34,8,2.2],ash:['#a99a94',16,14,2],petals:['#ffe3ec',18,16,3],dust:['#ffe9d2',-5,26,2.4],stars:['#dfe8ff',-3,3,1.6],ink:['#140f2c',-14,10,5],ice:['#dff8ff',10,-6,2],fireflies:['#ffe58a',-7,9,2.4],lamps:['#ffcf87',-9,6,2.2],rain:['#bcd6f2',620,-50,1.2]}
function weather(canvas,kind){
 const c=canvas.getContext('2d'),[colour,up,side,size]=air[kind],w=canvas.width=Math.min(1600,innerWidth),h=canvas.height=Math.round(w*canvas.clientHeight/Math.max(1,canvas.clientWidth))||900
 const bits=Array.from({length:kind==='rain'?150:46},()=>({x:Math.random()*w,y:Math.random()*h,r:(.5+Math.random())*size,p:Math.random()*7}))
 let t=0
 return dt=>{
  t+=dt;c.clearRect(0,0,w,h);c.fillStyle=c.strokeStyle=colour
  for(const b of bits){
   b.y=(b.y+up*dt*(kind==='rain'?1.4:.5+b.r/size)+h)%h;b.x=(b.x+side*dt*Math.sin(t*.7+b.p)+w)%w
   c.globalAlpha=kind==='rain'?.35:.25+.55*Math.abs(Math.sin(t*1.1+b.p))
   if(kind==='rain'){c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-2,b.y+22);c.stroke()}else{c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill()}
  }
 }
}
// A music box: one soft note at a time from the notes of this companion. Mango's tune stops at five until the sixth is found.
function music(tale){
 const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return {step(){},quiet(){},close(){}}
 const ctx=new Audio(),out=ctx.createGain();out.connect(ctx.destination);out.gain.value=0
 let next=0,n=0
 const note=(pitch,long,loud)=>{
  const at=ctx.currentTime+.02,g=ctx.createGain();g.connect(out);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(loud,at+.03);g.gain.exponentialRampToValueAtTime(.0008,at+long)
  for(const [ratio,share] of [[1,1],[2,.25]]){const o=ctx.createOscillator(),v=ctx.createGain();o.type='sine';o.frequency.value=440*2**((pitch-69)/12)*ratio;v.gain.value=share;o.connect(v).connect(g);o.start(at);o.stop(at+long)}
 }
 return {
  step(dt,s){
   next-=dt;if(next>0)return
   const low=s.foe||s.dark,k=n++%8,count=tale.missing&&!s.sixth?5:6
   next=low?.95:.52
   if(k<count)note(tale.notes[k]-(low?12:0)+(s.mood==='sad'&&k===2?-1:0),low?2.8:2,.09)
   if(k===0)note(tale.notes[0]-24,4,.11)
  },
  quiet(off){ctx.resume();out.gain.setTargetAtTime(off?0:1,ctx.currentTime,.15)},
  close(){out.gain.setTargetAtTime(0,ctx.currentTime,.2);setTimeout(()=>ctx.close(),900)}
 }
}

// Plays inside its own dialog. done(choice) receives 'pick', 'other' or 'close'. Another story may bring its own film: {title,notes,shots,pic} and the words of its last button.
export async function play(who,{lang,name,muted=false,known=false,film=null,enter='',onMute=()=>{},file=n=>new URL(n,import.meta.url).href,done}){
 const tale=film||tales[who],pic=k=>file((tale.pic||'tale-'+names[who]+'-')+k+'.webp'),es=lang==='es',T=(a,b)=>es?b:a,still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const box=document.createElement('dialog');box.className='tlFilm';box.setAttribute('translate','no');box.setAttribute('aria-label',tale.title.split('|')[es?1:0]);box.lang=lang
 box.innerHTML='<div class="tlView"><img class="tlBack" alt=""><img class="tlBack" alt=""><div class="tlShade"></div><img class="tlFoe" alt="" hidden><div class="tlActor"><img alt="" src="'+file('pet-'+names[who]+'.webp')+'"></div><canvas class="tlAir" aria-hidden="true"></canvas></div>'+
 '<div class="tlTitle"><small>'+name+'</small><b>'+tale.title.split('|')[es?1:0]+'</b></div><p class="tlWords" aria-live="polite"></p>'+
 '<div class="tlEnd" hidden><button class="tlMain" data-act="pick">'+(enter||(known?T('Back to ','Volver con ')+name:T('Walk with ','Caminar con ')+name))+' →</button><button data-act="again">'+T('Watch again','Ver otra vez')+'</button>'+(film?'':'<button data-act="other">'+T('Meet the others','Conocer a los demás')+'</button>')+'</div>'+
 '<div class="tlBar"><button data-act="pause"></button><button data-act="mute"></button><span class="tlDots">'+tale.shots.map(()=>'<i></i>').join('')+'</span><button data-act="skip">'+T('Skip','Saltar')+' ⏭</button></div>'
 const $=s=>box.querySelector(s),backs=[...box.querySelectorAll('.tlBack')],dots=[...box.querySelectorAll('.tlDots i')]
 document.body.append(box);box.showModal()
 let at=-1,time=0,paused=false,ended=false,open=true,face=0,last=performance.now(),pet=null,blow=()=>{}
 const tune=music(tale),label=()=>{
  const p=$('[data-act=pause]'),m=$('[data-act=mute]')
  p.textContent=paused?'▶ '+T('Play','Seguir'):'❚❚ '+T('Pause','Pausa');m.textContent=muted?'🔇 '+T('Sound off','Sin sonido'):'🔊 '+T('Sound on','Con sonido')
  box.classList.toggle('paused',paused);tune.quiet(muted||paused)
 }
 function cut(i){
  at=i;time=0;const s=tale.shots[i],b=backs[face^=1],[x,y,z]=s.from,[X,Y,Z]=s.to
  b.src=pic(s.scene);b.style.objectPosition='50% '+Y+'%'
  b.getAnimations().forEach(a=>a.cancel())
  // The origin moves with the camera, so both ends stay inside the picture.
  b.animate(still?[{transform:'scale('+Z+')',transformOrigin:X+'% '+Y+'%'},{transform:'scale('+Z+')',transformOrigin:X+'% '+Y+'%'}]:[{transform:'scale('+z+')',transformOrigin:x+'% '+y+'%'},{transform:'scale('+Z+')',transformOrigin:X+'% '+Y+'%'}],{duration:(seconds(s,lang)+1.5)*1000,easing:'ease-in-out',fill:'forwards'})
  b.classList.add('on');backs[face^1].classList.remove('on')
  $('.tlShade').classList.toggle('dark',!!(s.foe||s.dark));const foe=$('.tlFoe');foe.hidden=!s.foe;if(s.foe)foe.src=file('world-'+s.foe+'-boss.webp')
  const actor=$('.tlActor');actor.hidden=!s.side;if(s.side){actor.className='tlActor '+s.side;if(!still)actor.animate([{opacity:0,translate:'0 5%'},{opacity:1,translate:'0 0'}],{duration:900,easing:'ease-out'})}
  if(!pet&&s.side)actor.firstChild.src=file('pet-'+names[who]+(s.mood==='sad'?'-sad':'')+'.webp')
  $('.tlWords').textContent=s.text.split('|')[es?1:0];dots.forEach((d,k)=>{d.className=k<i?'past':k===i?'now':''})
  blow=still?()=>{}:weather($('.tlAir'),s.air)
  $('.tlTitle').classList.toggle('on',i===0)
 }
 function finish(){ended=true;$('.tlEnd').hidden=false;box.classList.add('ended');dots.forEach(d=>{d.className='past'});$('[data-act=skip]').hidden=true;$('.tlMain').focus()}
 function close(choice){if(!open)return;open=false;tune.close();pet?.dispose();box.close();box.remove();done(choice)}
 function frame(now){
  if(!open)return
  const dt=Math.min(.05,(now-last)/1000);last=now;requestAnimationFrame(frame)
  if(paused||document.hidden)return
  const s=tale.shots[at];time+=dt;blow(dt);if(!ended)tune.step(dt,s)
  if(pet&&s.side&&!still)pet.draw(dt,s.mood==='sad'?'rest':s.mood,s.mood==='sad'?1:0,s.side==='centre'?{x:0,y:0}:null)
  if(!ended&&time>seconds(s,lang)){if(at+1<tale.shots.length)cut(at+1);else finish()}
 }
 box.onclick=ev=>{
  const act=ev.target.closest('[data-act]')?.dataset.act
  if(at<0&&(act==='pause'||act==='again'))return
  if(act==='pause'){paused=!paused;for(const b of backs)b.getAnimations().forEach(a=>paused?a.pause():a.play());label()}
  if(act==='mute'){muted=!muted;onMute(muted);label()}
  if(act==='skip'){cut(tale.shots.length-1);finish()}
  if(act==='again'){ended=false;$('.tlEnd').hidden=true;$('[data-act=skip]').hidden=false;box.classList.remove('ended');cut(0);$('[data-act=pause]').focus()}
  if(act==='pick'||act==='other')close(act)
 }
 box.oncancel=ev=>{ev.preventDefault();close('close')}
 label();$('[data-act=pause]').focus()
 // Wait for the pictures, but never longer than two seconds.
 await Promise.race([Promise.all([...new Set(tale.shots.map(s=>s.scene))].map(k=>{const i=new Image();i.src=pic(k);return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,2000))])
 if(!open)return
 last=performance.now();if(at<0)cut(0);requestAnimationFrame(frame)
 try{
  const p=await living(names[who],file)
  if(p&&open){p.size(Math.round(Math.min(innerWidth*.62,innerHeight*.62)),.82);p.still(tale.shots[at].mood==='sad'?1:0);$('.tlActor').replaceChildren(p.canvas);pet=p}else p?.dispose()
 }catch{}// Without WebGL the painted portrait stays.
}
