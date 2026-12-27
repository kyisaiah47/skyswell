// Each swell has its own crest, trough, depth and rise length.
export const course=[[0,520],[720,733],[1260,556],[1860,695],[2370,485],[3220,756],[3920,540],[4400,680],[4830,553],[5420,726],[6010,466],[6930,740],[7550,575],[8090,719],[8530,510],[9350,755],[10000,525],[10800,712]]
export const finish=10000,step=1/120
export function segment(x){
 let i=0
 while(i<course.length-2&&x>=course[i+1][0])i++
 return i
}
export function wave(x){
 if(x<0)return 520+90*(1-Math.cos(x/235))
 const i=segment(x),[a,b]=course[i],[c,d]=course[i+1]
 return b+(d-b)*.5*(1-Math.cos(Math.PI*(x-a)/(c-a)))
}
export const slope=x=>(wave(x+1)-wave(x-1))/2
export const start=()=>({x:0,y:520,v:0,vy:0,tick:0,held:false,air:false,charge:0,flights:0,clean:0,streak:0,msg:'',flash:0,last:-1})
export function zone(p){
 const i=segment(p.x),j=i%2?i:i+1
 return {j,delta:p.x-course[j][0]}
}
export function cue(p){
 if(p.air)return p.vy<0?'Glide':'Hold to land'
 const {j,delta}=zone(p)
 if(j!==p.last&&p.charge>.11&&delta>=-182&&delta<=152)return 'Release!'
 if(slope(p.x)<-.02&&p.v>190)return 'Coast'
 return p.held?'Keep holding':'Hold to dive'
}
function flash(p,msg){p.msg=msg;p.flash=.62}
export function advance(p,down){
 if(p.x>=finish)return
 p.tick++;p.flash=Math.max(0,p.flash-step)
 const s=slope(p.x),{j,delta}=zone(p)
 if(!p.air){
  if(down&&delta<0)p.charge=Math.min(1,p.charge+step*2.6)
  if(!down&&p.held){
   if(j!==p.last&&p.charge>.11&&delta>=-185&&delta<=155){
    const sweet=Math.abs(delta)<80
    p.air=true;p.last=j;p.flights++;p.charge=0
    p.v=Math.min(1020,Math.max(680,p.v)+(sweet?235:96))
    // Aim the arc beyond the next crest. Diving early shortens it.
    const length=course[j+1][0]-p.x+230
    p.vy=-Math.max(815,Math.min(1140,length/ p.v*850+220))
    flash(p,sweet?'Perfect launch':'Lift off')
   }else if(p.charge>.08){flash(p,delta<0?'Too early':'Too late');p.charge=0}
  }
  if(!p.air){
   if(delta>155&&p.charge>.1){flash(p,'Missed the lift');p.charge=0}
   const target=down?(s<-.03?240:560+350*s):0
   p.v+=(target-p.v)*step*(down?3.7:1.08)
   if(!down&&p.v<12)p.v=0
  }
 }
 p.held=down
 p.x=Math.min(finish,p.x+p.v*step)
 if(p.air){
  p.vy+=step*(down?3050:1700)
  p.y+=p.vy*step
  if(p.y>=wave(p.x)){
   p.air=false
   const clean=slope(p.x)>.035
   p.streak=clean?p.streak+1:0
   if(clean){p.clean++;p.v=Math.min(1150,p.v+(down?205:60));flash(p,down?'Smooth landing  +boost':'Soft landing')}
   else{p.v*=.48;flash(p,'Hard landing')}
  }
 }
 if(!p.air){p.y=wave(p.x);p.vy=p.v*slope(p.x)}
}
export function maya(p){
 if(p.air)return p.vy>440
 const {j,delta}=zone(p)
 return delta>155||delta<[-45,94,40,-132,220,94,220,-45][(j-1)/2]
}
