export const duration=20, step=1/120, period=1460
const k=Math.PI*2/period
export const wave=x=>635-107*Math.cos(k*x)
export const slope=x=>107*k*Math.sin(k*x)
export const start=()=>({x:0,y:wave(0),v:575,vy:0,air:false,charge:0,boost:0,flights:0,tick:0})
export function advance(p,down){
 if(p.tick>=duration/step)return
 p.tick++
 const grade=slope(p.x)
 p.boost=Math.max(0,p.boost-step)
 if(!p.air){
  // Pump on the downslope. Holding too long pushes against the climb.
  p.v+=(down?grade*1370:0)*step
  if(down&&grade>0)p.charge=Math.min(1,p.charge+grade*step*5)
  if(grade<-.16&&!down&&p.charge>.19){
   p.air=true
   p.v+=120*p.charge
   p.vy=-390-385*p.charge
   p.boost=.6
   p.flights++
   p.charge=0
  }
  if(grade<-.435&&down)p.charge=0
 }
 p.v=Math.min(1390,Math.max(430,p.v+(575-p.v)*.43*step))
 p.x+=p.v*step
 if(p.air){
  p.vy+=(down?2860:870)*step
  p.y+=p.vy*step
  if(p.y>=wave(p.x)){
   p.air=false
   if(slope(p.x)<-.1)p.v*=.86
  }
 }
 if(!p.air){p.y=wave(p.x);p.vy=p.v*slope(p.x)}
}
