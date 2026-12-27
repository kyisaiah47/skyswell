import * as T from './node_modules/three/build/three.module.js'

// Author the silhouette in screen coordinates, with positive depth toward the camera.
export function renderRider(){
 const scene=new T.Scene(), camera=new T.OrthographicCamera(0,1100,0,-600,1,2000)
 camera.position.z=1000
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
 renderer.setSize(1100,600)
 scene.add(new T.HemisphereLight(0xfffaff,0xfad7ff,2.25))
 function sun(x,y,z,c,i){
  let l=new T.DirectionalLight(c,i)
  l.position.set(x,y,z)
  scene.add(l)
 }
 sun(4,4,1,0xffead6,3.25)
 sun(2,3,-6,0xffedde,6)
 sun(-3,2,1,0xa1dbff,.65)
 function mesh(geo,color){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.76}))
  scene.add(m)
  return m
 }
 function oval(c,x,y,z,w,h,d,angle=0){
  const m=mesh(new T.SphereGeometry(1,40,28),c)
  m.scale.set(w,h,d)
  m.position.set(x,-y,z)
  m.rotation.z=angle
 }
 // Smooth cross sections along each seam. Width and depth vary independently.
 function loft(c,rows,twist=()=>0){
  const path=new T.CatmullRomCurve3(rows.map(([x,y,z])=>new T.Vector3(x,-y,z)),false,'catmullrom')
  const shape=new T.CatmullRomCurve3(rows.map(([,,,r,d=r])=>new T.Vector3(r,d,0)),false,'catmullrom')
  const verts=[],faces=[],n=rows.length*8,k=32
  for(let i=0;i<=n;i++){
   const t=i/n,p=path.getPoint(t),v=path.getTangent(t),r=shape.getPoint(t)
   const a=Math.atan2(v.y,v.x),b=twist(t)
   for(let j=0;j<k;j++){
    const q=j*2*Math.PI/k,u=Math.cos(q)*r.x,w=Math.sin(q)*r.y,h=u*Math.cos(b)-w*Math.sin(b)
    verts.push(p.x-h*Math.sin(a),p.y+h*Math.cos(a),p.z+u*Math.sin(b)+w*Math.cos(b))
    if(i){let f=i*k+j,g=i*k+(j+1)%k
     faces.push(f-k,g-k,f,g-k,g,f)}
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setIndex(faces)
  geo.computeVertexNormals()
  mesh(geo,c)
 }
 const skin=0xe59264,teal=0x128d9a,cuff=0x2c9ea4,ink=0x3e476d,hair=0x48221d,gold=0xffc000
 // Board, curved rail and deck
 loft(0xff7465,[[676,544,0,.5],[705,536,0,6,30],[814,510,0,13,53],[953,473,0,15,49],[1034,448,0,8,23],[1060,443,0,.3]])
 loft(0xff9981,[[685,541,8,.3],[805,507,51,3],[934,473,49,3],[1030,446,24,2],[1058,442,2,.2]])
 for(const [x,y,z] of [[751,496,-23],[931,451,32]]){
  loft(skin,[[x+24*(x<800?1:-1),y-49,z,13],[x,y,z,10],[x+4,y+8,z,5]])
  oval(0xfdf7ef,x+14,y+10,z,30,11,15,.21)
  oval(0x71a9bd,x+3,y+6,z,16,11,15,.1)
  oval(0xfffaf4,x+15,y+15,z+2,32,5,16,.22)
  for(let i=0;i<3;i++)oval(0xfffcf6,x+11+i*5,y+3-i,z+11,2,5,2,.45)
 }
 loft(0x32395c,[[757,371,-27,31],[796,391,-31,26],[794,408,-30,23],[773,447,-23,16],[771,454,-23,1]])
 loft(ink,[[777,434,-24,16],[772,444,-24,19],[769,451,-24,17],[768,453,-24,1]])
 oval(ink,759,374,0,46,41,39)
 loft(ink,[[735,378,12,1],[758,377,15,34],[799,374,22,30],[851,357,31,24],[878,355,32,18],[887,361,32,14],[899,385,32,21],[911,406,32,17],[915,415,32,2]])
 loft(0x454f74,[[904,396,32,17],[908,403,32,20],[914,412,32,19],[916,415,32,1]])
 // Arms and open fingers
 function hand(x,y,z,dir){
  const p=(a,b,r)=>[x+a*dir,y+b,z,r]
  loft(skin,[p(-90,dir===1?-19:-27,11),p(-51,dir===1?-11:-19,10),p(-9,-1,6),p(7,2,7),p(15,3,5),p(18,4,1)])
  for(let j=0;j<4;j++)loft(skin,[p(9,j*2-2,2.2),p(24-j*2,j*3,1.9),p(36-j*3,6+j*3,1.25),p(37-j*3,7+j*3,.1)])
  loft(skin,[p(0,4,3.6),p(8,10,3),p(15,15,2),p(17,16,.1)])
 }
 hand(647,320,-52,-1)
 hand(987,305,26,1)
 loft(teal,[[799,266,-38,15],[753,280,-42,21],[732,289,-47,18],[710,293,-51,20],[697,298,-52,10]])
 loft(cuff,[[719,290,-50,17],[709,293,-51,21],[697,298,-52,18],[693,300,-52,1]])
 loft(skin,[[811,270,0,18],[822,244,0,18],[830,226,0,16]])
 loft(teal,[[750,352,0,41,33],[754,335,0,46,35],[765,318,0,43,34],[790,292,0,48,38],[806,268,0,45,33],[810,254,0,29],[810,245,0,1]])
 loft(0x28959c,[[704,356,9,1],[719,349,15,10,29],[757,341,17,10,33],[791,344,15,6,18],[800,348,7,1]])
 loft(teal,[[818,275,7,6],[835,275,8,22],[859,281,12,18],[877,286,17,19],[893,288,20,17],[901,289,20,1]])
 loft(cuff,[[875,286,18,14],[884,288,19,22],[894,289,20,21],[899,290,21,22],[907,291,21,17],[909,292,21,1]])
 // Profile, tied hair and overlapping locks
 loft(skin,[[834,192,1,1],[835,207,1,27],[836,228,1,26],[843,245,1,17],[850,252,1,6],[851,253,1,1]])
 oval(skin,859,232,1,5,4,4,.35)
 oval(0x442324,856,224,15,1.7,3,2)
 oval(hair,825,208,1,36,33,35)
 oval(hair,814,218,7,25,26,27)
 for(let i=0;i<6;i++){
  const y=188+i*4
  loft([hair,0x602f25,0x562a21][i%3],[[794,195+i*2,16,1],[813,y,27,7],[837,y-5,32,8],[855,y+3,23,6],[868-i*2,y-3,12,3],[857-i*3,y-10,7,.3]])
 }
 oval(skin,843,226,29,6,9,4,.33)
 oval(0xcb704b,844,226,33,3,5,2,.33)
 oval(0xfcc755,843,234,34,2,2,2)
 oval(0xf1a23b,799,194,9,7,11,14,-.5)
 for(let j=0;j<7;j++){
  const y=166+j*8,x=723+Math.cos(j*1.2)*16
  loft([0x753e2a,hair,0x5b2a1c][j%3],[[797,194,8,3],[780,y+5,9+j,11],[758,y+9,14+j,12],[739,y+Math.sin(j)*8,16+j,8],[x,y+3,14+j,4],[x+1,y-2,13+j,3],[x+6,y-6,12+j,.25]])
 }
 // Hood and twisting silk
 oval(teal,791,264,17,36,18,22,.3)
 loft(gold,[[757,247,9,1],[774,246,20,14],[805,249,39,16],[835,253,14,9],[851,261,1,.5]])
 loft(gold,[[825,254,34,1],[779,256,55,10],[672,234,52,16],[551,243,37,21],[422,188,24,32],[300,194,12,27],[202,177,23,41],[126,164,29,20],[33,188,24,.1]].map(([x,y,z,w])=>[x,y,z,w,2]),t=>1.25*Math.sin(t*11.75+.35))
 // Bake a small pose cycle locally. The board and shoes stay fixed.
 const poses=[]
 const parts=scene.children.filter(m=>m.isMesh)
 for(const m of parts){
  m.updateMatrix()
  m.geometry.applyMatrix4(m.matrix)
  m.position.set(0,0,0);m.scale.setScalar(1);m.rotation.set(0,0,0)
  m.userData.rest=m.geometry.attributes.position.array.slice()
 }
 for(let i=0;i<12;i++){
  const phase=i%4*Math.PI/2,bend=[0,1,-.6][Math.floor(i/4)]
  for(const m of parts){
   const a=m.geometry.attributes.position,rest=m.userData.rest
   for(let n=0;n<a.count;n++){
    const x=rest[n*3],y=-rest[n*3+1],z=rest[n*3+2]
    const upper=Math.max(0,Math.min(1,(345-y)/80))
    const silk=m.material.color.getHex()===gold?Math.max(0,(770-x)/740):0
    // Keep wrists aligned with the sleeves.

    a.setXYZ(n,x+upper*bend*22,-y-upper*bend*34+silk*32*Math.sin(phase+x*.012),z+silk*22*Math.cos(phase+x*.01))
   }
   a.needsUpdate=true
   m.geometry.computeVertexNormals()
  }
  renderer.render(scene,camera)
  const frame=document.createElement('canvas')
  frame.width=1100;frame.height=600
  frame.getContext('2d').drawImage(renderer.domElement,0,0)
  poses.push(frame)
 }
 for(const m of parts){m.geometry.dispose();m.material.dispose()}
 renderer.dispose()
 return poses
}
