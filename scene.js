import {renderRider} from './rider.js'
import {advance,start,wave,slope,duration,step,period} from './surf.js'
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
let p=start(),state='ready',trace=[],previous=[],best=0,held=false,acc=0,last=0
try{best=Number(localStorage.getItem('skyswell-best-v1'))||0}catch{}
const metres=()=>Math.round(p.x/10)
const format=n=>n.toLocaleString('en-US')+' m'
const tickCount=duration/step
function finish(){
 state='result'
 held=false
 best=Math.max(best,metres())
 try{localStorage.setItem('skyswell-best-v1',String(best))}catch{}
}
function press(){
 if(state==='result'){
  previous=trace;trace=[];p=start()
 }
 if(state!=='ride'){acc=0;last=performance.now();state='ride'}
 held=true
}
function release(){held=false}
window.addEventListener('keydown',e=>{
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)press()}
})
window.addEventListener('keyup',e=>{if(e.code==='Space')release()})
canvas.onpointerdown=e=>{
 if(e.button||!e.isPrimary)return
 canvas.setPointerCapture(e.pointerId)
 press()
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.isPrimary)release()}
canvas.oncontextmenu=e=>e.preventDefault()
window.onblur=release
document.onvisibilitychange=()=>{release();last=performance.now()}

// Repeat a soft cloud bank along the exact curve used by the board.
const bank=document.createElement('canvas')
bank.width=period;bank.height=936
const b=bank.getContext('2d')
for(let x=0;x<period;x+=2){
 const y=wave(x),g=b.createLinearGradient(0,y,0,y+292)
 g.addColorStop(0,'#fffef8');g.addColorStop(.08,'#fff1ee')
 g.addColorStop(.34,'#c4d6f9');g.addColorStop(.65,'#b1c8f0');g.addColorStop(1,'#e5e8fc')
 b.fillStyle=g;b.fillRect(x,y,2,500)
}
let seed=354
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function puff(c,x,y,r,opacity){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba(255,252,248,'+opacity+')');g.addColorStop(1,'rgba(255,249,250,0)')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
for(let i=0;i<1450;i++){
 const x=rand()*period,front=i<300,r=front?25+rand()*100:5+rand()*31
 const y=wave(x)+(front?80+rand()*245:rand()*21)
 for(const offset of [-period,0,period])puff(b,x+offset,y,r,front?.18:.48)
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
function draw(t){
 ctx.drawImage(sky,0,0,1664,936)
 const frame=Math.floor(t/130)%4
 const ghost=previous[p.tick]
 if(ghost){
  const [gx,gy,angle,pose]=ghost,x=600+(gx-p.x)*.64,y=gy*.68+40
  if(x>50&&x<1610){
   rider(x,y,.37,angle,pose,.33)
   label('LAST RUN',x,y-162,22)
  }
 }
 for(let x=-((p.x+period-600)%period);x<1664;x+=period)ctx.drawImage(bank,x,0,period+1,936)
 const a=Math.atan2(p.vy,p.v)*.78
 if(!p.air){
  ctx.save();ctx.translate(600,p.y);ctx.rotate(a);ctx.globalAlpha=.8
  ctx.drawImage(spray,-510+frame*8,-78);ctx.restore()
 }
 rider(600,p.y,.74,a,frame+(held?4:p.air?8:0))
 label(format(metres()),36,76,64,'left')
 label('0:'+String(Math.ceil(duration-p.tick*step)).padStart(2,'0'),1628,76,64,'right')
 if(state==='result'){
  ctx.fillStyle='#f8fcffef';ctx.beginPath();ctx.roundRect(830,205,695,430,54);ctx.fill()
  label('DISTANCE',1177,287,31)
  label(format(metres()),1177,395,94)
  label(p.flights+' flights    ·    Best '+format(best),1177,468,34)
  label('Hold to race your ghost',1177,563,44)
 }else{
  if(state==='ready')label('SKYSWELL',1155,323,84)
  const cue=state==='ready'?'HOLD to dive    LET GO at the bottom to fly':
   p.boost>0?'LIFTOFF!':p.air?(p.vy>0?'HOLD to dive':'GLIDE'):
   slope(p.x)<.30&&p.charge>.24?'LET GO to fly':slope(p.x)>=0?'HOLD to dive':'Coast over the crest'
  label(cue,832,885,43)
 }
 canvas.dataset.state=state
 canvas.dataset.tick=p.tick
 canvas.dataset.flights=p.flights
 canvas.dataset.distance=metres()
 canvas.dataset.ghost=previous.length
}
function loop(t){
 if(state==='ride'){
  acc+=Math.max(0,Math.min(duration,(t-last)/1000))
  while(acc>=step&&p.tick<tickCount){
   trace.push([p.x,p.y,Math.atan2(p.vy,p.v)*.78,Math.floor(t/130)%4+(held?4:p.air?8:0)])
   advance(p,held);acc-=step
  }
  if(p.tick===tickCount)finish()
 }
 last=t;draw(t)
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
}
init().catch(()=>{
 ctx.clearRect(0,0,1664,936)
 label('Open Skyswell in a browser with WebGL 2 enabled.',832,468,36)
})
