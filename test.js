import {start,advance,step,finish,maya,cue} from './surf.js'
import assert from 'node:assert/strict'
export function run(input){
 const p=start();let low=1000
 while(p.tick<30/step&&p.x<finish){
  advance(p,input(p));low=Math.min(low,p.y)
  assert.ok(Number.isFinite(p.y)&&p.y>170&&p.y<800)
 }
 assert.ok(low>170)
 return p
}
const idle=run(p=>p.tick<8),hold=run(()=>true),bot=run(maya)
function follow(delay){
 let key=false,next=0
 return p=>{
  const prompt=cue(p)
  if(p.tick>=next){
   key=prompt.startsWith('Hold')||prompt.startsWith('Keep')
   next=p.tick+delay
  }
  return key
 }
}

assert.equal(run(()=>false).x,0)
assert.ok(idle.x<150&&idle.flights===0)
assert.ok(hold.tick>bot.tick&&hold.flights===0)
assert.equal(bot.x,finish)
assert.deepEqual(bot,run(maya))
console.log('Tap and idle metres',Math.floor(idle.x/10),'Maya seconds',bot.tick*step)
for(const delay of [1,12,24,36,48]){
 const beginner=run(follow(delay))
 assert.ok(beginner.tick<bot.tick&&beginner.clean>0&&beginner.x===finish)
 console.log('Cue interval ms',Math.round(delay*step*1000),'finish seconds',(beginner.tick*step).toFixed(2),'clean',beginner.clean)
}
for(let i=1;i<=200;i++)run(p=>p.tick%(11*i)<i*6)
