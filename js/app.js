function githubIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
}

const $ = s => document.querySelector(s)
const c = CONFIG
const root = document.documentElement
const motionPaused=()=>root.classList.contains('motion-off')
function preference(key,value){
  try {
    if(value) localStorage.setItem(key,value)
    return localStorage.getItem(key)
  } catch { return value }
}
let en = root.lang === 'en'
root.dataset.theme = preference('theme') || 'dark'
const t = (hu,english) => en ? english : hu
const paths = {
  home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
  folder:'M2 6a2 2 0 0 1 2-2h6l3 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20',
  code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8',
  moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  mail:'M2 5h20v14H2zM2 6l10 7L22 6',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2',
  down:'M12 3v17m-6-6 6 6 6-6',
  arrow:'M5 19 19 5M6 5h13v13',
  menu:'M2 8h20M2 16h20',
  file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4',
  pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  linkedin:'M2 2h20v20H2zM7 10v7m0-11v.5M11 17v-7m0 3c0-4 6-4 6 0v4'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`
const ids = ['home','projects','skills','education','contact']
// Local SVGs from Simple Icons (https://simpleicons.org)
const logos = {'HTML / CSS':'html5','Node.js':'nodedotjs'}
const logo = name => logos[name] || name.toLowerCase()
function sectionArt(i,standalone=false){
  const shapes=[
    '<path fill-rule="evenodd" d="M60 106C52 94 24 65 24 43a36 36 0 1 1 72 0c0 22-28 51-36 63ZM60 27a16 16 0 1 0 0 32 16 16 0 1 0 0-32Z"/>',
    '<path d="M60 7 106 31 60 56 14 31Z"/><path fill="#8270ed" d="M13 38 57 62V111L13 85Z"/><path fill="#5342b7" d="M63 62 107 38V85L63 111Z"/>',
    '<path fill-rule="evenodd" d="M17 51V18Q17 11 24 11H57Q62 11 66 15L107 56Q114 63 107 70L70 107Q63 114 56 107L20 62Q17 58 17 51ZM38 24a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z"/>'
  ]
  shapes.frontend = '<rect x="7" y="17" width="106" height="84" rx="13"/><path fill="#292054" d="M15 42H105V87Q105 93 99 93H21Q15 93 15 87Z"/><g fill="#4a378f" stroke="none"><circle cx="23" cy="30" r="4"/><circle cx="35" cy="30" r="4"/><circle cx="47" cy="30" r="4"/></g><path d="M44 56 31 68 44 79M76 56 89 68 76 79M65 52 55 83" fill="none" stroke="#d7ccff" stroke-width="6" stroke-linecap="round"/>'
  shapes.backend = [9,45,81].map(y=>`<g transform="translate(0 ${y})"><rect x="10" width="100" height="29" rx="8"/><circle cx="26" cy="14" r="5" fill="#362871"/><path d="M62 14H94" stroke="#46389b" stroke-width="6" stroke-linecap="round"/></g>`).join('')
  shapes.database='<path d="M13 29V91C13 118 107 118 107 91V29Z"/><ellipse cx="60" cy="29" rx="47" ry="19"/><path d="M14 53C14 79 106 79 106 53M14 76C14 102 106 102 106 76" fill="none" stroke="#483596" stroke-width="6"/>'
  shapes.testing='<path d="M60 7 105 24V52Q105 90 60 113Q15 90 15 52V24Z"/><path d="M35 55 54 74 87 38" stroke="#392c82" stroke-width="10" fill="none"/>'
  shapes.desktop='<rect x="5" y="12" width="110" height="77" rx="10"/><rect x="14" y="20" width="92" height="56" rx="4" fill="#45368e"/><path d="M52 88H68V101H89V108H31V101H52Z"/>'
  shapes.webtools='<path d="M6 76 60 48 114 76 60 105Z" fill="#5a49c0"/><path d="M6 57 60 29 114 57 60 86Z" fill="#8771ec"/><path d="M6 38 60 10 114 38 60 67Z"/>'
  shapes.mail = '<rect x="5" y="21" width="110" height="78" rx="12"/><path d="M9 94 52 54Q60 47 68 54L111 94Q109 99 102 99H18Q11 99 9 94Z" fill="#8973ed"/><path d="M6 33 51 71Q60 78 69 71L114 33" fill="#453397" stroke="none"/><path d="M6 30Q8 21 18 21H102Q112 21 114 30L68 65Q60 71 52 65Z"/>'
  shapes.cap = '<path fill="#7964dc" d="M25 51H95V83Q61 108 25 83Z"/><path d="M107 48V79" stroke="#9582eb" stroke-width="5"/><path d="M101 90 107 72 113 90Z"/><path d="M3 42 60 14 117 42 60 70Z"/><path d="M60 42 107 48" stroke="#5742aa" stroke-width="3"/><ellipse cx="60" cy="41" rx="6" ry="4"/>'
  shapes.book = '<path fill="#6451cb" d="M5 26H115V99Q86 91 60 106Q34 91 5 99Z"/><path d="M11 18Q38 14 59 29V97Q38 82 11 89Z"/><path d="M109 18Q82 14 61 29V97Q82 82 109 89Z"/><path d="M22 39Q34 38 47 44M22 53Q34 52 47 58M22 67Q34 66 43 70M82 42 72 55 82 66M91 42 101 55 91 66" fill="none" stroke="#463690" stroke-width="4" stroke-linecap="round"/>'
  shapes.devops = '<rect x="7" y="16" width="106" height="88" rx="16"/><rect x="15" y="24" width="90" height="72" rx="10" fill="#292054"/><path d="M32 44 50 60 32 76M59 76H86" stroke="#d7ccff" stroke-width="8" fill="none" stroke-linecap="round"/>'
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136" stroke-linejoin="round" viewBox="-4 -4 136 136">
    <defs><linearGradient id="face${i}" x2=".7" y2="1"><stop stop-color="#f2efff"/><stop offset=".45" stop-color="#aa9aff"/><stop offset="1" stop-color="#6350dc"/></linearGradient>
    <g id="shape${i}">${shapes[i]||shapes[1]}</g></defs>
    ${[9,7,5,3,1].map(n=>`<use href="#shape${i}" transform="translate(${n*.78} ${n})" fill="#48349e" stroke="#382884" stroke-width="2"/>`).join('')}
    <use href="#shape${i}" fill="url(#face${i})" stroke="#dfd9ff" stroke-width="1.5"/>
    ${i===2?'<path d="M42 61h14V50h14V38m-9 0h9v9" transform="translate(9 15)" stroke="#342483" stroke-width="5"/>':''}
    </svg>`
  // Composite skill artwork as one image while its parent tilts or stretches.
  const art=standalone?'<img alt="" width="43" height="43" src="data:image/svg+xml,'+encodeURIComponent(svg)+'">':svg
  return '<div class="project-art" aria-hidden="true">'+art+'</div>'
}
function project(p,i){
  return `<article>${sectionArt(i)}<div><h3>${p.name}</h3>
    <p>${t(p.description,p.en)}</p>
    <details><summary>${t("Részletek","Details")}</summary>
      <p class="project-note">${p.details[+en]}</p>
    </details>
    <div class="tags">${[p.language,...p.tags].map(x=>`<span>${x}</span>`).join('')}</div>
    <div class="project-actions">
    <a href="${p.url}">GitHub ${icon('arrow')}</a></div></div></article>`
}
function transition(change){
  if (!document.startViewTransition || motionPaused()) {
    change()
    return
  }
  document.startViewTransition(change)
}

const knowledgeMode=!new URLSearchParams(location.search).has('tree')
function drawKnowledge(tree,box){
  const narrow=innerWidth<850
  const w=box.width,h=box.height
  const base=narrow?22:w/2
  const rootY=h-54
  let paths=''
  function line(x,y,u,v,size,delay){
    const mid=y+(v-y)*.57
    const d=`M${x} ${y} C${x} ${mid} ${u} ${mid} ${u} ${v}`
    paths+=`<path d="${d}" stroke-width="${size}"/><path class="spark" d="${d}" style="animation-delay:-${delay}s" pathLength="100"/>`
  }
  tree.querySelectorAll('.branch').forEach((group,i)=>{
    const head=group.querySelector('.branch-head')
    const cx=narrow?w*.55:w*(i===0 ? .5:i%2 ? .238:.762)
    const cy=narrow?164+i*228:190+Math.ceil(i/2)*246
    function place(el,x,y){
      el.style.left=(x-el.offsetWidth/2)+'px'
      el.style.top=(y-el.offsetHeight/2)+'px'
    }
    place(head,cx,cy)
    const fork=cy+52
    if(i===0)line(base,rootY,base,fork,5,i)
    line(base,fork,cx,cy,3.8,i)
    const leaves=group.querySelectorAll('li')
    leaves.forEach((leaf,j)=>{
      leaf.title=leaf.querySelector("span").textContent
      const pos=(j+.5)/leaves.length
      const x=narrow?34+(w-34)*pos:cx+(pos-.5)*Math.min(w*.46,510)
      const y=cy-(narrow?94:104)-(1-Math.abs(2*pos-1))*33
      place(leaf,x,y)
      line(cx,cy,x,y,1.8,i+j*.61)
    })
  })
  if(!narrow)for(const dir of [-1,1])for(let n=1;n<4;n++)line(base,rootY,base+dir*n*48,h-6*n,2,2+n)
  tree.querySelector('.wires').innerHTML=paths
}

function skillTree(){
  const titles=t(['Böngésző','Szerver','Fejlesztés és üzemeltetés'],['Browser','Server','Development & operations'])
  const roles={
    'HTML / CSS':t('Szerkezet és megjelenés','Structure and styling'),
    JavaScript:t('Interakciók','Inter&shy;actions'),
    React:t('Felületi kompo&shy;nensek','UI compo&shy;nents'),
    TypeScript:t('Típus&shy;ellenőrzés','Type checking'),
    'Node.js':t('JavaScript futtatása','JavaScript runtime'),
    Express:t('API és útvonalak','API and routing'),
    Python:t('Szerveroldali logika','Server logic'),
    Git:t('Verziókezelés','Version control'),
    Docker:t('Konténerek','Containers'),
    Linux:t('Operációs rendszer','Operating system')
  }
  const groups=knowledgeMode?[
  ['backend',titles[1],c.skills[1].items],
  ['frontend',titles[0],c.skills[0].items],
  ['webtools',t('Webes eszközök','Web tools'),['shadcn/ui','Zod','Axios']],
  ['database',t('Adatkezelés','Data storage'),['MySQL','Sequelize']],
  ['testing',t('Tesztelés','Testing'),['NUnit','Jest','Supertest']],
  ['desktop',t('Asztali fejlesztés','Desktop apps'),['C#','WPF']],
  ['devops',titles[2],c.skills[2].items]
].map(([art,title,items])=>({art,title,items:items.map(item=>typeof item==='string'?{name:item}:item)}))
:c.skills.map((s,i)=>({...s,art:['frontend','backend','devops'][i],title:titles[i]}))
  const extra={
    'C#':['Alkalmazásfejlesztés','Application development'],
    WPF:['Windows-felületek','Windows interfaces'],
    NUnit:['C# egységtesztek','C# unit tests'],
    Jest:['JavaScript-tesztek','JavaScript tests'],
    Supertest:['HTTP-tesztek','HTTP tests'],
    MySQL:['Relációs adatbázis','Relational database'],
    Sequelize:['Adatbázis-kezelés Node.js-ben','Node.js ORM'],
    'shadcn/ui':['React-komponensek','React components'],
    Zod:['Adatellenőrzés','Schema validation'],
    Axios:['HTTP-kérések','HTTP requests']
  }
  function badge(name){
    if(extra[name]) roles[name]=t(...extra[name])
    const file=({'C#':'csharp','shadcn/ui':'shadcnui'})[name] || logo(name)
    const image=`<img width="24" height="24" alt="" src="icons/${file}.svg">`
    return knowledgeMode ? `<i class="tech-disc">${image}</i>` : image
  }
  return `<div class="skill-tree${knowledgeMode?" knowledge":""}">${knowledgeMode?'<div class="seed">ML</div>':""}
    <svg class="wires" aria-hidden="true"></svg>
    <div class="branches">${groups.map((s,i)=>`<div class="branch">
      <div class="branch-head">${sectionArt(s.art,true)}
      <h3>${s.title}</h3></div>
      <ul>${s.items.map(({name})=>`<li><div class="tech-face">${badge(name)}<div>${name}<span>${roles[name]}</span></div></div></li>`).join('')}</ul>
    </div>`).join('')}</div>
  </div>`
}
const treeLayout = new ResizeObserver(([entry])=>{
  const tree=entry.target
  const box=tree.getBoundingClientRect()
  if(!box.width)return
  if(knowledgeMode)return drawKnowledge(tree,box)
  const point=(el,x,y)=>{
    const r=el.getBoundingClientRect()
    return [r.left-box.left+r.width*x,r.top-box.top+r.height*y]
  }
  let paths=''
  function link(a,b,via=[]){
    paths+='<polyline points="'+[a,...via,b].join(' ')+'"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="3"/>'
  }
  tree.querySelectorAll('.branch').forEach(branch=>{
    const head=branch.querySelector('.branch-head')
    const fork=point(head,.5,1)
    const leaves=branch.querySelectorAll('li')
    leaves.forEach((leaf,i)=>{
      if(matchMedia('(max-width: 650px)').matches){
        const odd=leaves.length%2 && i===leaves.length-1
        const tip=odd ? point(leaf,.5,0) : point(leaf,i%2?0:1,.5)
        link(fork,tip,[[fork[0],tip[1]]])
        return
      }
      const tip=point(leaf,.5,0)
      link(fork,tip)
    })
  })
  tree.querySelector('.wires').innerHTML=paths
})
let tiltController
function enableTilt(tree){
  tiltController?.abort()
  tiltController=new AbortController()
  const opts={passive:true,signal:tiltController.signal}
  const nodes=[...tree.querySelectorAll('li,.branch-head')]
  let frame=0
  function reset(){
    cancelAnimationFrame(frame)
    nodes.forEach(node=>{
      node.classList.remove('tilting')
      node.style.removeProperty('--pose')
      node.style.setProperty('--strength',0)
    })
  }
  function follow(e){
    if(!e.isPrimary)return
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
      if(!tree.isConnected)return
      const area=tree.getBoundingClientRect()
      if(area.top>innerHeight || area.bottom<0)return
      const boxes=nodes.map(node=>(node.querySelector('.tech-face img') && knowledgeMode ? node.querySelector('img') : node).getBoundingClientRect())
      nodes.forEach((node,i)=>{
        const r=boxes[i],head=node.classList.contains('branch-head')
        const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2
        const d=Math.hypot(Math.max(0,Math.abs(dx)-r.width/2),Math.max(0,Math.abs(dy)-r.height/2))
        const strength=Math.max(0,1-d/60)**2
        const length=Math.hypot(dx,dy,head||knowledgeMode?95:70)
        const x=dx/length,y=dy/length
        const clamp=v=>Math.max(0,Math.min(100,v))+'%'
        const s=node.style
        s.setProperty('--shine-x',clamp(50+100*dx/r.width))
        s.setProperty('--shine-y',clamp(50+100*dy/r.height))
        s.setProperty('--strength',strength)
        const lift=strength*(head||knowledgeMode?3:6)
        s.setProperty('--pose',`perspective(520px) translate3d(${x*2}px,${y*2-lift}px,0) rotateX(${-y*8}deg) rotateY(${x*10}deg)`)
        node.classList.toggle('tilting',strength>0)
      })
    })
  }
  window.addEventListener('pointermove',follow,opts)
  tree.addEventListener('pointerdown',follow,opts)
  document.documentElement.addEventListener('pointerleave',reset,opts)
  window.addEventListener('blur',reset,opts)
  window.addEventListener('pointercancel',reset,opts)
  window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse') reset()},opts)
}
async function copyEmail(){
  try{
    await navigator.clipboard.writeText(c.email)
    return
  }catch{
    // Local files and embedded previews may lack clipboard access.
    const selection=window.getSelection()
    const previous=selection.rangeCount?selection.getRangeAt(0).cloneRange():null
    try{
      selection.selectAllChildren($('.contact-email'))
      if(!document.execCommand('copy'))throw new Error('Copy unavailable')
    }finally{
      selection.removeAllRanges()
      if(previous)selection.addRange(previous)
    }
  }
}

let languageTimer, finishLanguage
function languageText(){
  const nodes=[]
  for(const area of [$('header'),$('main')]){
    const walker=document.createTreeWalker(area,NodeFilter.SHOW_TEXT)
    while(walker.nextNode()){
      const node=walker.currentNode
      if(node.data.trim()&&!node.parentElement.closest('#lang, svg, [aria-hidden=true], [aria-live]')) nodes.push(node)
    }
  }
  return nodes
}

// Measure both translations in the real layout, including floated artwork.
function reserveTranslations(){
  const pairs=[]
  function pair(el,hu,english){
    if(el&&hu&&english)pairs.push({el,labels:[hu,english]})
  }
  pair($('.intro strong'),c.huTitle,c.title)
  pair($('.intro p'),c.bio,c.en.bio)
  document.querySelectorAll('#projects article').forEach((el,i)=>{
    const repo=c.repos[i]
    pair(el.querySelector('p'),repo.description,repo.en)
    pair(el.querySelector('.project-note'),...repo.details)
  })
  document.querySelectorAll('.study').forEach((el,i)=>{
    const course=c.education[i],translated=c.en.education[i]
    pair(el.querySelector('h3'),course.degree,translated[1])
    pair(el.querySelector('.school'),course.institution,translated[0])
    pair(el.querySelector('.project-note'),course.description,translated[2])
  })
  for(const {el} of pairs)el.style.removeProperty('min-height')
  function measure(language){
    for(const {el,labels} of pairs)el.textContent=labels[language]
    return pairs.map(({el})=>parseFloat(getComputedStyle(el).height)||0)
  }
  const other=measure(+!en),current=measure(+en)
  pairs.forEach(({el},i)=>el.style.minHeight=Math.max(other[i],current[i])+'px')
}

function readingPosition(){
  const blocks=()=>document.querySelectorAll('.intro,section h2,article,.study,.branch-head,#contact .actions')
  const y=innerHeight*.32
  const positions=Array.from(blocks(),el=>el.getBoundingClientRect().top)
  const index=positions.reduce((best,v,i)=>Math.abs(v-y)<Math.abs(positions[best]-y)?i:best,0)
  const top=scrollY,atEnd=top+innerHeight>=root.scrollHeight-2
  return ()=>{
    const delta=blocks()[index].getBoundingClientRect().top-positions[index]
    window.scrollTo({top:top<2?0:atEnd?root.scrollHeight:scrollY+delta,behavior:'instant'})
    active()
  }
}

// Keep the real words in flow. Only the absolutely positioned ink changes.
function wordOverlay(node){
  const wrapper=document.createElement('scramble-text')
  const words=[]
  for(const part of node.data.split(/(\s+)/)){
    if(!part.trim()){wrapper.append(part);continue}
    const word=document.createElement('scramble-word')
    word.textContent=part
    const ink=document.createElement('scramble-ink')
    ink.setAttribute('aria-hidden','true')
    word.append(ink)
    words.push(ink)
    wrapper.append(word)
  }
  node.replaceWith(wrapper)
  return {
    paint(value){
      const parts=value.match(/\S+/g)||[]
      words.forEach((ink,i)=>ink.textContent=parts[i])
    },
    restore(){wrapper.replaceWith(node)}
  }
}

function languageControls(){
  return Array.from(document.querySelectorAll('.branch-head, .actions > a, .actions > button, #links a'))
}

function resizeLanguageControls(before){
  // Measure the translated labels before the scramble starts changing glyphs.
  const controls=languageControls()
  const widths=controls.map(el=>parseFloat(getComputedStyle(el).width))
  const animations=[]
  const bar=$('#links')
  const timing={duration:660,easing:'ease-in-out',fill:'both'}
  let frameId
  function alignLens(){
    if(!bar.classList.contains('dragging'))moveGlass(bar,bar.querySelector('[aria-current]'))
    frameId=requestAnimationFrame(alignLens)
  }
  controls.forEach((el,i)=>{
    const from=before[i],to=widths[i]
    if(!from||!to)return
    const node=el.matches('.branch-head')
    const fixed=Math.abs(from-to)<1
    if(el.matches('#links a')){
      const label=el.querySelector('span')
      if(!label.offsetWidth||fixed)return
      // Animate layout width so the glass and neighbouring links move together.
      const size=w=>({width:w+'px',minWidth:w+'px',maxWidth:w+'px'})
      animations.push(el.animate([size(from),size(to)],timing))
      bar.classList.add('resizing')
      return
    }
    // Stretch horizontally around the center without changing the height.
    const frame=x=>({
      width:to+'px',minWidth:to+'px',maxWidth:to+'px',
      scale:x+' 1',transformOrigin:'center center',
      ...(node?{}:{whiteSpace:'nowrap'})
    })
    const frames=fixed
      ? [frame(1),frame(1.055),frame(1)]
      : [frame(from/to),frame(1)]
    animations.push(el.animate(frames,timing))
  })
  if(bar.classList.contains('resizing'))alignLens()
  return ()=>{
    cancelAnimationFrame(frameId)
    bar.classList.remove('resizing')
    animations.forEach(animation=>animation.cancel())
  }
}

function scrambleLanguage(previous,widths){
  const releaseSizes=resizeLanguageControls(widths)
  const groups=['ijlítf','mw','abcdeghknopqsuvxyzáéóöőúüű','rsz','IJLT','MW','ABCDEFGHKNOPQRSUVXYZÁÉÍÓÖŐÚÜŰ']
  const changes=[]
  languageText().forEach((node,i)=>{
    const text=node.data
    // Animate all skill headings together, including those outside the viewport.
    const skillTitle=node.parentElement.matches('.branch-head h3')
    if(!skillTitle&&text===previous[i])return
    const box=node.parentElement.getBoundingClientRect()
    if(!skillTitle&&(!box.width||box.bottom<0||box.top>innerHeight))return
    const letters=text.split('').map(ch=>groups.find(group=>group.includes(ch)))
    changes.push({node,text,letters})
  })
  for(const change of changes)change.overlay=wordOverlay(change.node)
  finishLanguage=()=>{
    clearTimeout(languageTimer)
    for(const {overlay} of changes)overlay.restore()
    releaseSizes()
    const tree=$('.skill-tree.knowledge')
    if(tree)drawKnowledge(tree,tree.getBoundingClientRect())
    finishLanguage=null
    active()
  }
  const start=performance.now()
  function tick(){
    const elapsed=performance.now()-start
    if(elapsed>=680){
      finishLanguage()
      return
    }
    for(const {overlay,text,letters} of changes){
      const fixed=Math.floor((elapsed-125)/555*letters.length)
      overlay.paint(letters.map((pool,i)=>!pool||i<fixed?text[i]:pool[Math.floor(Math.random()*pool.length)]).join(''))
    }
    languageTimer=setTimeout(tick,48)
  }
  tick()
}

function floatingIcons(){
  const icons=document.querySelectorAll(':is(#projects,#education,#contact) .project-art svg')
  return Array.from(icons,icon=>icon.getAnimations().find(a=>a.animationName==='section-float'))
}

function updateLanguageMetadata(){
  const url=document.querySelector('link[hreflang="'+root.lang+'"]').href
  const description=$('meta[name="description"]')
  const og=key=>document.querySelector('meta[property="og:'+key+'"]')
  for(const tag of [description,og('image:alt')]){
    const old=tag.content
    tag.content=tag.dataset.other
    tag.dataset.other=old
  }
  $('link[rel="canonical"]').href=url
  og('url').content=url
  og('title').content=document.title
  og('description').content=description.content
  og('locale').content=t('hu_HU','en_US')
  og('image').content=new URL('share-'+root.lang+'.jpg',url).href
  const schema=$('script[type="application/ld+json"]')
  const profile=JSON.parse(schema.textContent)
  Object.assign(profile,{url,'@id':url+'#profile',name:document.title,description:description.content,inLanguage:root.lang})
  profile.mainEntity.jobTitle=t(c.huTitle,c.title)
  schema.textContent=JSON.stringify(profile)
}

addEventListener('popstate',()=>{
  if(location.protocol!=='file:'&&location.pathname.endsWith('/en.html')!==en)location.reload()
})

function render(){
  root.lang = t('hu','en')
  document.title = c.name+' – '+t(c.huTitle,c.title)
  const labels = t(['Kezdőlap','Projektek','Készségek','Tanulmányok','Kapcsolat'],['Home','Projects','Skills','Education','Contact'])
  const glyphs=['home','folder','code','cap','mail']
  $('header').innerHTML = `<nav id="links" aria-label="${t('Navigáció','Navigation')}">
    ${ids.map((x,i)=>`<a href="#${x}" aria-label="${labels[i]}" title="${labels[i]}">${icon(glyphs[i])}<span>${labels[i]}</span></a>`).join('')}
    <i aria-hidden="true"></i>
  </nav>
  <div class="tools">
    <a id="lang" href="${t('en.html','./')}" hreflang="${t('en','hu')}" aria-label="${t('English','Magyar')}" title="${t('English','Magyar')}">${t('EN','HU')}</a>
    <button id="theme" aria-label="${t('Témaváltás','Toggle theme')}" title="${t('Témaváltás','Toggle theme')}">${icon(root.dataset.theme==='dark'?'sun':'moon')}</button>
  </div>`
  const heading = i => `<h2><small>0${i} /</small> ${labels[i]}</h2>`
  const socials = `<div class="social"><a href="${c.socialLinks.github}">${githubIcon()} GitHub</a>
    <a href="${c.socialLinks.linkedin}">${icon('linkedin')} LinkedIn</a></div>`
  const [first,last] = c.name.split(' ')
  $('main').innerHTML = `<section id="home"><div class="wrap hero">
    <div class="portrait"><div class="frame"><div class="photo-crop"><img src="${root.dataset.theme === 'dark' ? 'portrait-dark.jpg' : c.avatar}" alt="${c.name}" fetchpriority="high"></div></div></div>
    <div class="intro">
    <div class="location">${icon('pin')} ${t(c.location,c.en.location)}</div>
    <h1>${first} <span>${last}<b>.</b></span></h1>
    <strong>${t(c.huTitle,c.title)}</strong>
    <p>${t(c.bio,c.en.bio)}</p>
    <div class="actions"><a href="mailto:${c.email}">${icon('mail')} ${t('Írj nekem','Email me')}</a>
    <a id="cv" href="Miskolczi-Levente-CV-${t('HU','EN')}.pdf" target="_blank" rel="noopener" type="application/pdf" aria-label="${t('Önéletrajz megnyitása (PDF)','Open CV (PDF)')}">${icon('file')} ${t('Önéletrajz','View CV')}</a></div>
    ${socials}</div>
    <a href="#projects" class="scroll">${icon('down')} ${t('Görgetés','Scroll')}</a></div></section>
    <div class="wrap">
    <section id="projects">${heading(1)}${c.repos.map(project).join('')}</section>
    <section id="skills">${heading(2)}${knowledgeMode || new URLSearchParams(location.search).has("tree") ? skillTree() : c.skills.map((s,i)=>`<div class="group">${sectionArt(["frontend","backend","devops"][i])}<h3>${en&&i===2?'DevOps & Other':s.category}</h3>
    <div class="items">${s.items.map(x=>`<span><img src="icons/${logo(x.name)}.svg" alt="" width="24" height="24">${x.name}</span>`).join('')}</div></div>`).join('')}</section>
    <section id="education">${heading(3)}${c.education.map((e,i)=>{
      const [school,degree,desc]=en?c.en.education[i]:[e.institution,e.degree,e.description]
      return `<div class="study">${sectionArt(i===0?"cap":"book")}<small>${e.year.replace('-','–')}</small><div><h3>${degree}</h3><div class="school">${school}</div><details><summary>${t("R\u00e9szletek","Details")}</summary><p class="project-note">${desc}</p></details></div></div>`
    }).join('')}</section>

    <section id="contact">
    ${sectionArt('mail')}
    ${heading(4)}
    <span class="contact-email">${c.email}</span>
    <div class="actions">
      <a href="mailto:${c.email}">${icon('mail')} ${t('Írj nekem','Email me')}</a>
      <button id="copy" type="button" aria-label="${t('E-mail másolása','Copy email')}">${icon('copy')} ${t('Másolás','Copy email')}</button>
    </div>
    ${socials}</section></div>`
  enableMenuDrag($('#links'))
  $('.frame img').onerror = function(){ this.onerror = null; this.src = c.avatar }
  $('#theme').onclick=()=>transition(()=>{
    root.dataset.theme=preference('theme',root.dataset.theme==='light'?'dark':'light')
    $('.frame img').src = root.dataset.theme === 'dark' ? 'portrait-dark.jpg' : c.avatar
    $('#theme').innerHTML=icon(root.dataset.theme==='dark'?'sun':'moon')
    draw()
  })
  $('#lang').onclick=event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
    event.preventDefault()
    finishLanguage?.()
    const restorePosition=readingPosition()
    root.classList.add('translated')
    root.style.overflowAnchor='none'
    const widths=languageControls().map(el=>parseFloat(getComputedStyle(el).width))
    const previous=languageText().map(node=>node.data)
    const expanded=Array.from(document.querySelectorAll('details'),el=>el.open)
    // Keep each icon on its original timeline when render replaces the SVGs.
    const phases=floatingIcons().map(a=>a&&({start:a.startTime,time:a.currentTime}))
    en=!en
    const next=new URL(event.currentTarget.href)
    next.search=location.search
    next.hash=location.hash
    if(location.protocol!=='file:')history.replaceState(history.state,'',next)
    render()
    updateLanguageMetadata()
    document.querySelectorAll('details').forEach((el,i)=>el.open=expanded[i])
    reserveTranslations()
    const tree=$('.skill-tree.knowledge')
    if(tree)drawKnowledge(tree,tree.getBoundingClientRect())
    floatingIcons().forEach((animation,i)=>{
      const phase=phases[i]
      if(!animation||!phase)return
      if(phase.start!=null)animation.startTime=phase.start
      else if(phase.time!=null)animation.currentTime=phase.time
    })
    restorePosition()
    requestAnimationFrame(()=>root.style.removeProperty('overflow-anchor'))
    $('#lang').focus({preventScroll:true})
    if(!motionPaused())scrambleLanguage(previous,widths)
  }
  const copyButton=$('#copy')
  const original=copyButton.innerHTML
  const label=copyButton.getAttribute('aria-label')
  let resetCopy
  copyButton.onclick=async()=>{
    try {
      await copyEmail()
      if(!copyButton.isConnected)return
      clearTimeout(resetCopy)
      const message=t('Másolva','Copied')
      copyButton.setAttribute('aria-live','polite')
      copyButton.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg> ${message}`
      copyButton.setAttribute('aria-label',message)
      resetCopy=setTimeout(()=>{
        copyButton.removeAttribute('aria-live')
        copyButton.innerHTML=original
        copyButton.setAttribute('aria-label',label)
      },1500)
    } catch { if(copyButton.isConnected)window.prompt(t('Másold ki az e-mail-címet','Copy the email address'),c.email) }
  }
  treeLayout.disconnect()
  if($('.skill-tree')){ treeLayout.observe($('.skill-tree')); enableTilt($('.skill-tree')) }
  observer.disconnect()
  document.querySelectorAll('.study,article,.group,h2').forEach(el=>observer.observe(el))
  active()
  if(typeof window.draw==='function') window.draw()
}
function moveGlass(links,selected){
  const lens=links.querySelector('i')
  const left=selected.offsetLeft,width=selected.offsetWidth
  if(lens.style.left===left+'px'&&lens.style.width===width+'px')return
  const ready=!!lens.style.left
  const oldLeft=lens.offsetLeft,oldWidth=lens.offsetWidth
  lens.getAnimations().forEach(a=>a.cancel())
  lens.style.left=left+'px'
  lens.style.width=width+'px'
  if(!ready||links.classList.contains('resizing')||Math.abs(left-oldLeft)<3||typeof motionPaused!=='function'||motionPaused())return
  const from=oldLeft+oldWidth/2,to=left+width/2
  const stretch=Math.min(48,Math.abs(to-from)*.26)
  const frame=(center,w,y,offset)=>({left:center-w/2+'px',width:w+'px',transform:'scaleY('+y+')',offset})
  lens.animate([
    frame(from,oldWidth,1,0),
    frame(from+(to-from)*.48,(oldWidth+width)/2+stretch,.88,.4),
    frame(to,width*.96,1.04,.8),
    frame(to,width,1,1)
  ],{duration:510,easing:'cubic-bezier(.27,.65,.3,1)'})
}

function enableMenuDrag(bar){
  const links=Array.from(bar.querySelectorAll('a'))
  const lens=bar.querySelector('i')
  let drag=null,ignoreClick=false
  bar.addEventListener('dragstart',e=>e.preventDefault())
  bar.addEventListener('click',e=>{
    if(ignoreClick&&e.detail){
      e.preventDefault()
      e.stopPropagation()
    }
  },true)
  bar.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    ignoreClick=false
    drag={id:e.pointerId,x:e.clientX,y:e.clientY}
    const target=e.target.closest('a')||bar
    target.setPointerCapture(e.pointerId)
  })
  bar.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(!drag.selected){
      const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y)
      if(Math.max(dx,dy)<6)return
      if(dy>dx){drag=null;return}
      bar.classList.add('dragging')
      lens.getAnimations().forEach(a=>a.cancel())
    }
    const x=e.clientX-bar.getBoundingClientRect().left-bar.clientLeft
    const distance=a=>Math.abs(x-a.offsetLeft-a.offsetWidth/2)
    const selected=links.reduce((a,b)=>distance(a)<distance(b)?a:b)
    if(drag.selected!==selected){
      drag.selected?.classList.remove('preview')
      drag.selected=selected
      selected.classList.add('preview')
    }
    const w=selected.offsetWidth
    lens.style.width=w+'px'
    lens.style.left=Math.max(6,Math.min(bar.clientWidth-w-6,x-w/2))+'px'
  })
  function end(e){
    if(!drag||drag.id!==e.pointerId)return
    const selected=drag.selected
    drag=null
    if(!selected)return
    bar.classList.remove('dragging')
    selected.classList.remove('preview')
    ignoreClick=true
    if(e.type==='pointerup')selected.click()
    active()
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(name,end)
}

let menuFrame=0,menuTarget=null
function stopMenuScroll(){
  if(!menuTarget)return
  cancelAnimationFrame(menuFrame)
  menuTarget=null
  active()
}
document.addEventListener('click',event=>{
  const link=event.target.closest('#links a[href^="#"]')
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return
  const section=document.getElementById(link.hash.slice(1))
  if(!section||motionPaused())return
  event.preventDefault()
  cancelAnimationFrame(menuFrame)
  const start=scrollY
  const padding=parseFloat(getComputedStyle(root).scrollPaddingTop)||0
  const bottom=Math.max(0,root.scrollHeight-innerHeight)
  const end=section.id==='contact'?bottom:Math.max(0,Math.min(bottom,start+section.getBoundingClientRect().top-padding))
  const distance=end-start
  const duration=Math.min(490,260+Math.abs(distance)*.055)
  const began=performance.now()
  if(location.hash!==link.hash)history.pushState(null,'',link.hash)
  menuTarget=section.id
  active()
  function step(now){
    const t=Math.max(0,Math.min(1,(now-began)/duration))
    const progress=t*t*(3-2*t)
    window.scrollTo({top:start+distance*progress,behavior:'instant'})
    if(t<1)menuFrame=requestAnimationFrame(step)
    else stopMenuScroll()
  }
  menuFrame=requestAnimationFrame(step)
})
for(const type of ['wheel','touchstart','pointerdown','popstate','hashchange']){
  addEventListener(type,stopMenuScroll,{passive:true})
}
addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(e.key))stopMenuScroll()
})

function active(){
  const current=innerHeight+scrollY>=root.scrollHeight-2?'contact':
    ids.filter(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.35).pop()||'home'
  const links=$('#links')
  if(links.classList.contains('dragging'))return
  const selected=links.querySelector('a[href="#'+(menuTarget||current)+'"]')
  if(selected.getAttribute('aria-current')!=='location'){
    links.querySelector('[aria-current]')?.removeAttribute('aria-current')
    selected.setAttribute('aria-current','location')
  }
  moveGlass(links,selected)
}
addEventListener('resize',active)
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    e.target.classList.add('visible')
    observer.unobserve(e.target)
  }
}))
render()
reserveTranslations()
function refreshTranslations(){
  finishLanguage?.()
  reserveTranslations()
}
document.fonts.ready.then(refreshTranslations)
let measuredWidth=innerWidth
addEventListener('resize',()=>{
  if(innerWidth===measuredWidth)return
  measuredWidth=innerWidth
  refreshTranslations()
})
document.addEventListener('toggle',event=>{
  if(event.target.matches('details[open]')&&!finishLanguage)reserveTranslations()
},true)
addEventListener('scroll',active,{passive:true})
