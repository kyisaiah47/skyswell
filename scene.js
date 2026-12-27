import {renderRider} from './rider.js'
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const sky=new Image()
sky.src='sky.png'
await sky.decode()
ctx.drawImage(sky,0,0,1664,936)
ctx.fillStyle="#fff7f82b";ctx.fillRect(0,0,1664,936)
const rider=renderRider()
let seed=835
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const echo=document.createElement('canvas')
echo.width=550;echo.height=300
const ink=echo.getContext('2d')
function ghost(x,y,s,tint,opacity){
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(s,s)
 ctx.globalAlpha=opacity
 ink.globalCompositeOperation='copy'
 ink.drawImage(rider,0,0,550,300)
 ink.globalCompositeOperation='source-atop'
 ink.fillStyle='hsl('+tint+' 66% 63% / 85%)'
 ink.fillRect(0,0,550,300)
 ctx.rotate(s>.4?.08:(rand()-.5)*.35)
 ctx.drawImage(echo,-840,-500,1100,600)
 ctx.restore()
}
for(let i=0;i<27;i++){
 const x=50+i*60+rand()*30,y=405+x*.05+rand()*57
 if(x<100||(x>350&&x<675)||x>1090)ghost(x,y,.07+rand()*.065,rand()*360,.29)
}
for(let i=0;i<6;i++)ghost(1150+i*83,525+rand()*98,.13+rand()*.05,i*65,.32)
ghost(485,516,.14,32,.45)
ghost(257,561,.49,245,.34)
ctx.drawImage(rider,0,0,1100,600)
for(let i=0;i<1550;i++){
 const u=rand(),x=837-u*530,y=526+u*155+(rand()-.5)*(13+u*126)
 const r=rand()**3*14+1
 ctx.globalAlpha=(1-u)*rand()*.8
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'white');g.addColorStop(1,'#fff0')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
ctx.globalAlpha=1
function label(text,x,y,size,align='center'){
 ctx.fillStyle='#082e80'
 ctx.font='900 '+size+'px "Arial Rounded MT Bold",Arial,sans-serif'
 ctx.textAlign=align
 ctx.lineJoin='round';ctx.lineWidth=size*.035;ctx.strokeStyle=ctx.fillStyle
 ctx.strokeText(text,x,y);ctx.fillText(text,x,y)
}
label('1,284 m',32,71,66,'left')
label('0:32',1634,71,66,'right')
label('MAYA',273,360,24)
label('HOLD to dive    LET GO to fly',832,894,40)
canvas.dataset.ready='true'
