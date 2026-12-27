import {renderRider} from './rider.js'
import {advance,start,wave,slope,course,step,finish,maya,cue,zone} from './surf.js'
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
function label(text,x,y,size,align='center'){
 ctx.fillStyle='#082e80'
 ctx.font='900 '+size+'px "Arial Rounded MT Bold",Arial,sans-serif'
 ctx.textAlign=align
 ctx.lineJoin='round';ctx.lineWidth=size*.03;ctx.strokeStyle=ctx.fillStyle
 ctx.strokeText(text,x,y);ctx.fillText(text,x,y)
}
label('Skyswell',832,455,76)
label('Getting the clouds ready…',832,530,34)
const sky=new Image()
sky.src='sky.png'
async function init(){
await sky.decode()
const poses=renderRider()
// Recolour only the clothing and silk, leaving Maya's skin tones intact.
const rivals=poses.map(src=>{
 const c=document.createElement('canvas')
 c.width=550;c.height=300
 const g=c.getContext('2d')
 g.drawImage(src,0,0,550,300)
 const image=g.getImageData(0,0,550,300),a=image.data
 for(let i=0;i<a.length;i+=4){
  if(!a[i+3])continue
  const [red,green,blue]=[a[i],a[i+1],a[i+2]]
  if(green>red*1.35&&blue>red*1.3){
   a[i]=green*.87;a[i+1]=green*.53;a[i+2]=blue*1.34
  }else if(red>150&&green>blue*2&&green>red*.54){
   a[i]=red*.78;a[i+1]=green*.54;a[i+2]=red
  }
 }
 g.putImageData(image,0,0);return c
})
let p=start(),r=start(),state='ready',acc=0,last=0,key=false,pointer=null
function begin(){
 if(state==='ride')return
 p=start();r=start();state='ride';acc=0;last=performance.now()
}
window.addEventListener('keydown',e=>{
 if(e.code==='Space'){e.preventDefault();if(!e.repeat){key=true;begin()}}
})
window.addEventListener('keyup',e=>{if(e.code==='Space')key=false})
canvas.onpointerdown=e=>{
 if(e.button||!e.isPrimary)return
 canvas.setPointerCapture(e.pointerId);pointer=e.pointerId;begin()
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(e.pointerId===pointer)pointer=null
}
canvas.oncontextmenu=e=>e.preventDefault()
window.onblur=()=>{key=false;pointer=null}
document.onvisibilitychange=()=>{window.onblur();last=performance.now()}
let seed=354
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function puff(c,x,y,r,opacity){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba(255,252,248,'+opacity+')');g.addColorStop(1,'rgba(255,249,250,0)')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
const spray=document.createElement('canvas')
spray.width=500;spray.height=180
for(let i=0;i<900;i++){
 const f=rand()
 puff(spray.getContext('2d'),480-470*f,75+(rand()-.5)*(10+150*f),2+rand()**3*12,(1-f)*.84)
}
function rider(x,y,s,a,pose,alpha=1){
 ctx.save();ctx.translate(x,y);ctx.rotate(a+.24);ctx.scale(s,s);ctx.globalAlpha=alpha
 ctx.drawImage(poses[pose],-862,-502)
 ctx.restore()
}
// Bake overlapping cloud tiles. Each uses the actual course, including the run-out.
const tiles=[]
for(let offset=-1024;offset<finish+1600;offset+=1024){
 const tile=document.createElement('canvas')
 tile.width=1024;tile.height=544
 const b=tile.getContext('2d')
 for(let x=0;x<1024;x+=2){
  const y=wave(offset+x)-400,g=b.createLinearGradient(0,y,0,y+300)
  g.addColorStop(0,'#fffffb');g.addColorStop(.08,'#fff1e5')
  g.addColorStop(.35,'#bbd1fa');g.addColorStop(.65,'#aac6ed');g.addColorStop(1,'#e5e8fc')
  b.fillStyle=g;b.fillRect(x,y,2,544)
 }
 for(let i=offset-180;i<offset+1200;i+=4){
  const y=wave(i)-400
  puff(b,i-offset,y+10+8*Math.sin(i*.041),32,.52)
  if(i%16===0)puff(b,i-offset,y+138+74*Math.sin(i*.012),100,.14)
 }
 tiles.push({tile,offset})
}
const mist=document.createElement('canvas')
mist.width=1800;mist.height=260
for(let i=0;i<145;i++)puff(mist.getContext('2d'),rand()*1800,175+rand()*88,70+rand()*120,.37)
function line(x,y,end,h,color){
 ctx.lineWidth=h;ctx.strokeStyle=color;ctx.lineCap='round'
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(end,y);ctx.stroke()
}
function pill(x,y,w,h,color){
 ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,h/2);ctx.fill()
}
function bank(scroll,y,scale,alpha){
 ctx.save();ctx.globalAlpha=alpha;ctx.translate(0,y);ctx.scale(scale,scale)
 for(const {offset,tile} of tiles){
  const x=Math.round(offset-scroll)
  if(x>-1025&&x<1664/scale)ctx.drawImage(tile,x,400,1025,544)
 }
 ctx.restore()
}
function arc(scroll){
 for(let j=1;j<course.length-1;j+=2){
  const x=course[j][0],screen=x-scroll
  if(screen< -220||screen>1890)continue
  ctx.beginPath()
  for(let u=-185;u<=155;u+=5)ctx.lineTo(screen+u,wave(x+u)-4)
  ctx.lineWidth=12;ctx.strokeStyle='#fff';ctx.stroke()
  ctx.lineWidth=7;ctx.strokeStyle='#ffac12';ctx.stroke()
  for(let i=-1;i<=1;i++){
   const a=screen+i*36,b=wave(x)-35-Math.abs(i)*8
   ctx.beginPath();ctx.moveTo(a-10,b+5);ctx.lineTo(a,b-6);ctx.lineTo(a+10,b+5)
   ctx.lineWidth=6;ctx.strokeStyle='#cf7100';ctx.stroke()
  }
 }
}
const angle=q=>Math.max(-.47,Math.min(.46,Math.atan2(q.vy,Math.max(250,q.v))*.72))
const pose=(q,f)=>f+(q.held?4:q.air?8:0)
function draw(t){
 const ready=state==='ready',result=state==='result',frame=Math.floor(t/105)%4
 const scroll=p.x-465
 const drift=56*Math.sin(t*.00019)
 ctx.drawImage(sky,-65-p.x*.032+drift,-68,2100,1080)
 bank(p.x*.36-350,205,.51,.54)
 bank(p.x*.61-400,121,.73,.72)
 // Maya rides in the far lane. Compress large gaps so both riders stay visible.
 const gap=r.x-p.x,rx=1030+377*Math.tanh(gap/980),ry=178+r.y*.44
 ctx.save();ctx.translate(rx,ry);ctx.rotate(angle(r)+.24);ctx.globalAlpha=.91
 ctx.drawImage(rivals[pose(r,frame)],-362,-211,462,252)
 ctx.restore()
 const tagY=Math.max(140,ry-185)
 pill(rx,tagY,124,42,'#eeeaffed');label('MAYA',rx,tagY+9,25)
 bank(scroll,0,1,1)
 arc(scroll)
 const flag=finish-scroll
 if(flag<1700&&!result){
  for(let i=0;i<14;i++)for(let j=0;j<2;j++){
   ctx.fillStyle=(i+j)%2?'#173684':'white';ctx.fillRect(flag+j*23,208+i*23,23,23)
  }
  label('FINISH',flag,190,30)
 }
 const a=angle(p),height=wave(p.x)-p.y
 ctx.save();ctx.translate(465,wave(p.x)+6);ctx.rotate(Math.atan(slope(p.x)))
 ctx.fillStyle='rgba(68,96,168,'+(.24/(1+height/65))+')'
 ctx.beginPath();ctx.ellipse(0,0,129,10,0,0,Math.PI*2);ctx.fill();ctx.restore()
 if(!p.air&&p.v>40){
  ctx.save();ctx.translate(465,p.y);ctx.rotate(a);ctx.globalAlpha=Math.min(.94,p.v/700)
  ctx.drawImage(spray,-510+frame*8,-78);ctx.restore()
 }
 rider(465,p.y,.64-Math.min(.13,height*.0004),a,pose(p,frame))
 for(let x=-(p.x*1.42%1800);x<1664;x+=1800)ctx.drawImage(mist,x,680)
 if(ready){
  label('SKYSWELL',260,97,68)
  label('Beat Maya to 1,000 m',1230,106,53)
  label('YOU',456,237,26)
 }else{
  label(Math.round(p.x/10)+' m',42,80,52,'left')
  label((gap===0?'Level':Math.ceil(Math.abs(gap)/10)+' m '+(gap>0?'behind':'ahead')),1620,78,42,'right')
  for(const [q,y,name,color] of [[p,44,'YOU','#ed5c47'],[r,85,'MAYA','#7555cc']]){
   label(name,455,y+9,24,'right')
   line(485,y,1175,11,'#ffffffbb');line(485,y,485+690*q.x/finish,11,color)
   pill(485+690*q.x/finish,y,24,24,color)
  }
  label('1,000 m',1203,74,27,'left')
 }
 if(result){
  const won=p.x>=finish
  pill(1130,406,870,420,'#fbfdfff5')
  label(won?'You win!':'Maya wins',1130,337,73)
  label(won?'Finished in '+(p.tick*step).toFixed(2)+' s':Math.ceil((finish-p.x)/10)+' m to go',1130,409,40)
  label(p.flights+' launches    ·    '+p.clean+' smooth landings',1130,483,30)
  label(won?'Beat your time':'Release on gold to gain speed',1130,546,31)
 }else if(p.flash>0){
  pill(266,156,410,60,'#ffffffeb');label(p.msg,266,167,31)
 }
 const hint=ready?'Hold Space or press to dive. Release on gold.':result?'Press to race again':cue(p)
 const gold=hint==='Release!'
 pill(832,865,ready?1040:550,88,gold?'#ffce4a':'#ffffffde')
 label(hint,832,880,ready?38:43)
 Object.assign(canvas.dataset,{state,cue:hint,flights:p.flights,clean:p.clean,distance:Math.floor(p.x/10),maya:Math.floor(r.x/10),tick:p.tick})
}
function loop(t){
 if(state==='ride'){
  acc+=Math.min(.12,Math.max(0,(t-last)/1000))
  while(acc>=step&&state==='ride'){
   advance(p,key||pointer!==null);advance(r,maya(r));acc-=step
   if(p.x>=finish||r.x>=finish)state='result'
  }
 }
 last=t;draw(t);requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
}
init().catch(()=>{
 ctx.clearRect(0,0,1664,936)
 label('Open Skyswell in a browser with WebGL 2 enabled.',832,468,36)
})
