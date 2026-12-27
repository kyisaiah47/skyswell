import assert from 'node:assert/strict'
import {advance,start,wave,slope,step,duration} from './surf.js'
function play(input){
 const p=start()
 while(p.tick<duration/step){
  advance(p,input(p))
  assert.ok(p.y<=wave(p.x)&&p.y>220)
  assert.ok(p.v>0&&Number.isFinite(p.x))
 }
 const end={...p}
 advance(p,true)
 assert.deepEqual(p,end)
 return p
}
const coast=play(()=>false),hold=play(()=>true)
const timing=p=>slope(p.x)>0&&(!p.air||p.vy>0)
const surf=play(timing)
assert.ok(surf.x>hold.x*1.2&&surf.x>coast.x*1.2)
assert.ok(surf.flights>0&&hold.flights===0&&coast.flights===0)
assert.deepEqual(surf,play(timing))
for(let i=1;i<=100;i++)play(p=>(p.tick%(7*i))<4*i)
console.log('Metres coasting, holding, timing',...[coast,hold,surf].map(p=>Math.round(p.x/10)))
