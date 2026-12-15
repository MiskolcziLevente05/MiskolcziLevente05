// Cross-sections of a trefoil, drawn back to front.
const motion = matchMedia('(prefers-reduced-motion: reduce)')

function draw(){

  const canvas = $('canvas')
  const size = canvas.clientWidth
  if(!size) return
  const ctx = canvas.getContext('2d')
  canvas.width = canvas.height = size*Math.min(devicePixelRatio,2)
  const scale = canvas.width/8
  ctx.setTransform(scale,0,0,scale,4*scale,4*scale)
  const {sin,cos,PI}=Math
  const angle = .38
  function point(u){
    const x=sin(u)+2*sin(2*u), y=cos(u)-2*cos(2*u), z=-sin(3*u)
    return [x*cos(angle)-y*sin(angle), (y*cos(angle)+x*sin(angle))*.91-z*.415,z*.91+(y*cos(angle)+x*sin(angle))*.415]
  }
  const rings=[]
  for(let i=0;i<380;i++){
    const u=i*PI/190
    const [x,y,z]=point(u)
    const [a,b,c]=point(u+.001)
    rings.push({x,y,z,rotation:Math.atan2(b-y,a-x),ratio:Math.abs(c-z)/Math.hypot(a-x,b-y,c-z)})
  }
  const light=root.dataset.theme==='light'
  ctx.lineWidth=.009
  for(const {x,y,z,rotation,ratio} of rings.sort((a,b)=>a.z-b.z)){
    ctx.beginPath()
    ctx.ellipse(x,y,.76*ratio,.76,rotation,0,2*PI)
    ctx.fillStyle=light?'rgba(234,236,255,.16)':'rgba(15,12,46,.16)'
    ctx.fill()
    const gradient=ctx.createLinearGradient(x-.6,y-.6,x+.6,y+.6)
    const hue=240+x*8
    gradient.addColorStop(0,'hsl('+hue+' 100% '+((light?46:76)+z*8)+'%)')
    gradient.addColorStop(.55,'hsl('+hue+' 90% '+((light?60:56)+z*9)+'%)')
    gradient.addColorStop(1,'hsl('+(hue+15)+' 98% '+((light?50:78)+z*8)+'%)')
    ctx.strokeStyle=gradient
    ctx.stroke()
  }
}
// Keep the expensive mesh raster stationary inside a composited layer.
let frame = 0
let x = 0, y = 0
function moveArt(){
  frame = 0
  const art = $('canvas')
  const depth = Math.min(scrollY / innerHeight, 1)
  art.style.setProperty('--tilt', (x * 12 + depth * 14) + 'deg')
  art.style.setProperty('--lift', (y * 22 + depth * 46) + 'px')
}
function queueMotion(){
  if(!motion.matches && !frame) frame = requestAnimationFrame(moveArt)
}
addEventListener('pointermove', e => {
  if(e.pointerType !== 'mouse' || scrollY > innerHeight) return
  x = e.clientX / innerWidth - .5
  y = e.clientY / innerHeight - .5
  queueMotion()
}, {passive:true})
addEventListener('scroll', queueMotion, {passive:true})
new ResizeObserver(draw).observe($('.hero'))
addEventListener('resize',draw)
draw()
