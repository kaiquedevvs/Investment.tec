const toggle=document.querySelector('#menu')
const closeNav=()=>toggle.setAttribute('aria-expanded','false')
toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))closeNav()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeNav();toggle.focus()}})
document.querySelector('header').addEventListener('focusout',e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))closeNav()})
const sections=[...document.querySelectorAll('section')]
const slots=sections.map(el=>el.querySelector('.visual'))
const links=[...document.querySelectorAll('header a[href^="#"]')]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const halo=document.querySelector('#halo'),fallback=document.querySelector('#fallback')
// A narrow window or a touchscreen alone does not make a PC a phone.
const lightweight=/Android|iPhone|iPad|iPod|Windows Phone|Mobile/i.test(navigator.userAgent) ||
 (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) ||
 (matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches && navigator.maxTouchPoints>0 && !/Windows NT/.test(navigator.userAgent))
const shots={}
for(const [id,name] of Object.entries({1:'investment',2:'andrea',4:'plinio'})){
 const image=shots[id]=new Image()
 if(!lightweight)image.onload=()=>{prev=-1;schedule()}
 if(!lightweight)image.src='capturas/'+name+'.webp'
}
const blue='#3478f6',cyan='#60cfff',white='#f5faff',dark='#07152e'
const clamp=x=>Math.max(0,Math.min(1,x))
const mix=(a,b,t)=>a+(b-a)*t
// Each face is painted only when its service changes.
function paint(canvas,index,front){
 const c=canvas.getContext('2d'),W=600,H=index===2&&!front?1200:400
 canvas.width=front?Math.round(resolution*.6):resolution;canvas.height=Math.round(canvas.width*(index===2&&!front?1.7:.7))
 c.scale(canvas.width/W,canvas.height/H)
 function box(x,y,w,h,r,color){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function text(s,x,y,size,color=white){
  c.font='700 '+size+'px Jakarta, sans-serif';c.fillStyle=color;c.fillText(s,x,y)
 }
 const g=c.createLinearGradient(0,0,550,H)
 const colors=index===0?(front?['#8afaff','#02cbff','#0065ff']:['#008eff','#004cff','#0019c4']):front?['#168aff','#1258f0','#102995']:['#153562','#0c1d3b','#071124']
 colors.forEach((v,i)=>g.addColorStop(i/2,v));box(0,0,W,H,0,g)
 if(index===0)return
 if(shots[index]&&!front){
  const img=shots[index]
  if(img.naturalWidth){
   canvas.width=Math.min(img.naturalWidth,resolution)
   canvas.height=Math.round(canvas.width*img.naturalHeight/img.naturalWidth)
   c.imageSmoothingQuality='high'
   c.drawImage(img,0,0,canvas.width,canvas.height)
  }
 }else if(index===4){text('Galeria ↗',62,246,100)
 }else if(index===3&&!front){
  text('Projetos',32,66,36);text('Equipe   /   Hoje',421,61,17,cyan)
  for(let i=0;i<3;i++){
   const x=26+185*i
   text(['A fazer','Em andamento','Entregue'][i],x,126,19)
   for(let j=0;j<(i===1?1:2);j++){
    const y=148+j*111
    box(x,y,168,97,13,'#ffffff14');box(x+15,y+15,42,6,3,i?cyan:blue)
    text(['Pesquisa','Conteúdo','Protótipo','Teste','Briefing','Layout'][i*2+j],x+15,y+53,19)
    box(x+15,y+69,102,6,3,'#ffffff36')
   }
  }
 }else if(index===5){
  if(front){for(let i=0;i<3;i++)box(154+i*121,155,66,90,33,white)}
  else {text('Olá!',55,141,75,cyan);text('Tenho uma ideia.',55,235,54)}
 }else{
  text(index===1?'Painel ↗':index===2?'Carrinho':'Concluído',48,240,102)
 }
}
// center, dimensions, shear and depth for both pieces of the brand
const poses=[
 [[-.52,-.51,1.8,1.46,-.55,-.18],[.54,.51,1.75,1.43,-.55,.18]],
 [[-.05,.11,3.45,2.27,0,0],[1.1,-1.16,1.14,.51,0,.38]],
 [[-.18,0,1.53,3.25,0,0],[1.08,-.83,1.12,.51,0,.38]],
 [[-.05,.12,3.48,2.32,0,0],[.87,-1,1.86,.67,0,.32]],
 [[-.12,.12,3.48,2.28,0,0],[1.1,-1.16,1.15,.51,0,.35]],
 [[-.4,.45,2.55,1.48,0,0],[.61,-.62,1.96,1.04,0,.35]]
]
let renderer,scene,camera,group,light,size,resolution,prev=-1,phone
function build(){
 const T=THREE
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 scene=new T.Scene();camera=new T.PerspectiveCamera(29,1,.1,30);camera.position.z=9
 group=new T.Group();scene.add(group)
 const path=new T.Shape()
 path.moveTo(-.4,-.5);path.lineTo(.4,-.5);path.quadraticCurveTo(.5,-.5,.5,-.4)
 path.lineTo(.5,.4);path.quadraticCurveTo(.5,.5,.4,.5);path.lineTo(-.4,.5)
 path.quadraticCurveTo(-.5,.5,-.5,.4);path.lineTo(-.5,-.4);path.quadraticCurveTo(-.5,-.5,-.4,-.5)
 for(let i=0;i<2;i++){
  const geo=new T.ExtrudeGeometry(path,{depth:.127,bevelThickness:.032,bevelSize:.016,bevelSegments:6})
  const pos=geo.attributes.position,uv=geo.attributes.uv
  for(let j=0;j<pos.count;j++)uv.setXY(j,pos.getX(j)+.5,pos.getY(j)+.5)
  const map=new T.CanvasTexture(document.createElement('canvas'));map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
  const mesh=new T.Mesh(geo,[new T.MeshBasicMaterial({map}),new T.MeshStandardMaterial({color:i?0x51caff:0x3478f6,metalness:.54,roughness:.24})])
  mesh.matrixAutoUpdate=false;group.add(mesh)
 }
 scene.add(new T.HemisphereLight(0xffffff,0x154bb9,1.8))
 light=new T.DirectionalLight(0xffffff,4);scene.add(light)
 document.querySelector('#stage').append(renderer.domElement);fallback.hidden=true
}
let mx=0,my=0,tx=0,ty=0,queued=false
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function draw(){
 queued=false
 const rects=sections.map(s=>s.getBoundingClientRect())
 let i=0
 while(i<rects.length-1&&rects[i+1].top<=1)i++
 const j=Math.min(i+1,rects.length-1)
 let u=clamp(-rects[i].top/rects[i].height)
 if(motion.matches)u=Math.round(u)
 const t=u*u*(3-2*u),arc=Math.sin(t*Math.PI),key=t<.5?i:j
 if(key!==prev)links.forEach(a=>a.hash==='#'+sections[key].id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 const lerp=(a,b)=>mix(a,b,t)
 const center=k=>{
  const r=slots[k].getBoundingClientRect()
  return r.top+r.height/2
 }
 const y=phone?lerp(center(i),center(j)):innerHeight*.52
 const target=renderer?renderer.domElement:fallback
 target.style.left=phone?'50%':'73%';target.style.top=y+'px'
 target.style.opacity=phone?clamp(1-arc*1.65):1
 if(!renderer){
  if(key!==prev)fallback.src=shots[key]?.src||'simbolo.svg'
  fallback.style.width=size*(key===2?.38:.8)+'px'
  prev=key;return
 }
 mx+=(tx-mx)*.16;my+=(ty-my)*.16
 if(Math.abs(tx-mx)+Math.abs(ty-my)>.004)schedule()
 halo.style.setProperty('--x',phone?'50%':(73+mx*12)+'%')
 halo.style.setProperty('--y',phone?y+'px':(50+my*15)+'%')
 light.position.set(-2+mx*5,4-my*4,4)
 const angles=[[-.34,.24,-.12],[-.23,.09,.045],[.24,.02,-.09],[-.15,.14,.02],[.19,.06,-.045],[.18,-.07,.11]]
 const [ry,rx,rz]=angles[i].map((v,n)=>lerp(v,angles[j][n]))
 group.rotation.set(rx+my*.19+arc*[.24,-.25,.46,-.24,.25,0][i],ry+mx*.3+arc*[-.58,.63,-.38,.46,-.45,0][i],rz+arc*[.09,-.24,.18,-.15,.19,0][i])
 group.children.forEach((mesh,k)=>{
  const [x,y,w,h,s,z]=poses[i][k].map((v,n)=>lerp(v,poses[j][k][n]))
  const dir=k?1:-1
  mesh.matrix.set(w,s*h,0,x+dir*(mx*.095+arc*.17),0,h,0,y+dir*(-my*.09+arc*(i===1?-.35:.19)),0,0,1,z+dir*arc*.29,0,0,0,1)
  mesh.matrixWorldNeedsUpdate=true
  if(key!==prev){
   const map=mesh.material[0].map
   map.dispose()
   paint(map.image,key,k);map.needsUpdate=true
  }
 })
 prev=key;renderer.render(scene,camera)
}
function resize(){
 phone=slots[0].offsetHeight>0
 size=phone?Math.min(innerWidth*1.02,slots[0].offsetHeight*1.08, ...slots.map(el=>el.offsetHeight*1.08)):Math.min(innerHeight*.84,innerWidth*.49)
 if(renderer){
  const px=Math.min(2560,Math.round(size*Math.max(2,devicePixelRatio)))
  if(renderer.domElement.width===px && prev!==-1){schedule();return}
  resolution=Math.min(2048,Math.max(1152,px))
  renderer.setSize(px,px,false)
  renderer.domElement.style.width=renderer.domElement.style.height=size+'px'
 }
 prev=-1;schedule()
}
if(lightweight){
 document.documentElement.classList.add('lightweight')
 fallback.hidden=true
 // Only move the layers currently in view. Read layout before writing styles.
 const visible=new Set()
 const tilts=[-24,20,-26,18,-20,19]
 const turns=[-8,5,9,-5,-6,7]
 let pending=false,selected=-1
 function animateScenes(){
  pending=false
  const height=innerHeight
  const frames=Array.from(visible,idx=>{
   const rect=sections[idx].getBoundingClientRect()
   const top=rect.top
   const distance=top>0?top/height:top/rect.height
   return {idx,distance,progress:Math.max(-1,Math.min(1,distance))}
  })
  let nearest=Infinity,active=selected
  for(const {idx,distance,progress:p} of frames){
   if(Math.abs(distance)<nearest){nearest=Math.abs(distance);active=idx}
   const image=slots[idx].querySelector('.scene')
   if(motion.matches){image.style.transform='';continue}
   const amount=Math.abs(p)
   const x=turns[idx]*p*2
   const y=p*(p<0?48:34)
   image.style.transform='perspective(920px) translate3d('+x+'px,'+y+'px,0) rotateY('+tilts[idx]*p+'deg) rotateX('+(-13*p)+'deg) rotateZ('+turns[idx]*p+'deg) scale('+(1-.16*amount)+')'
  }
  if(active>=0&&active!==selected){
   selected=active
   links.forEach(a=>a.hash==='#'+sections[active].id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  }
 }
 function requestScene(){
  if(!pending){pending=true;requestAnimationFrame(animateScenes)}
 }
 const watch=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const idx=sections.indexOf(entry.target)
   const image=slots[idx].querySelector('.scene')
   image.classList.toggle('arrive',entry.isIntersecting)
   if(entry.isIntersecting)visible.add(idx)
   else visible.delete(idx)
  }
  requestScene()
 },{rootMargin:'60px 0px'})
 addEventListener('scroll',requestScene,{passive:true})
 addEventListener('resize',requestScene)
 motion.addEventListener('change',requestScene)
 slots.forEach((slot,i)=>{
  const image=new Image()
  image.className='scene'
  image.alt=''
  image.decoding='async'
  image.loading='eager'
  image.fetchPriority=i===0||location.hash==='#'+sections[i].id?'high':'low'
  image.src='capturas/cena'+i+'.webp'
  slot.prepend(image)
  watch.observe(sections[i])
 })
}else{
 const library=document.createElement('script')
 library.src='three.min.js'
 library.onload=()=>{try{build()}catch(e){renderer=null;fallback.hidden=false}resize()}
 document.head.append(library)
addEventListener('resize',resize)
addEventListener('scroll',schedule,{passive:true})
addEventListener('pointermove',e=>{
 if(phone||motion.matches||e.pointerType!=='mouse')return
 tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1;schedule()
})
document.documentElement.addEventListener('pointerleave',()=>{tx=ty=0;schedule()})
resize();document.fonts.ready.then(()=>{prev=-1;resize()})
if('ResizeObserver' in window){const observer=new ResizeObserver(resize);slots.forEach(el=>observer.observe(el))}



}
const bar=document.querySelector('header')
toggle.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>')
bar.classList.add('ready')
let lastPosition=scrollY
function adaptHeader(){
 const delta=scrollY-lastPosition
 if(scrollY<30||delta < -10)bar.classList.remove('compact')
 else if(scrollY>86&&delta>10)bar.classList.add('compact')
 if(Math.abs(delta)>10)lastPosition=scrollY
}
addEventListener('scroll',adaptHeader,{passive:true})
bar.addEventListener('focusin',()=>bar.classList.remove('compact'))
const viewer=document.createElement('dialog')
viewer.innerHTML='<button type="button">Fechar ×</button><img alt="">'
document.body.append(viewer)
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
for(const [id,img] of Object.entries(shots)){
 const name={1:'Investment',2:'Andrea Rações',4:'Oplinio'}[id]
 const button=document.createElement('button')
 button.className='zoom'
 button.innerHTML='<span aria-hidden="true">⤢</span>'
 button.setAttribute('aria-label','Ampliar '+name)
 slots[id].removeAttribute('aria-hidden')
 slots[id].append(button)
 button.onclick=()=>{
  const photo=viewer.querySelector('img')
  photo.src=img.src||'capturas/'+({1:'investment',2:'andrea',4:'plinio'})[id]+'.webp'
  photo.alt='Tela de '+name
  viewer.setAttribute('aria-label',name)
  viewer.showModal()
  if(motion.matches)return
  const a=button.getBoundingClientRect(),b=viewer.getBoundingClientRect()
  const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2
  viewer.animate([{transform:'translate('+x+'px,'+y+'px) scale('+Math.min(.85,a.width/b.width,a.height/b.height)+')',opacity:.5},{transform:'none',opacity:1}],{duration:330,easing:'cubic-bezier(.2,.75,.24,1)'})
 }
}
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return
   reveal.unobserve(target)
   if(!motion.matches)target.animate([{clipPath:'inset(0 0 100% 0)',translate:'0 9px'},{clipPath:'inset(-8% -3% -12% -3%)',translate:'0 0'}],{duration:360,easing:'ease-out'})
  })
 },{threshold:.45})
 document.querySelectorAll('h2').forEach(el=>reveal.observe(el))
}


