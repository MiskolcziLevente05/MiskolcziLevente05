function githubIcon() {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
}

const $ = s => document.querySelector(s)
const c = CONFIG
const root = document.documentElement
function preference(key,value){
  try {
    if(value) localStorage.setItem(key,value)
    return localStorage.getItem(key)
  } catch { return value }
}
let en = preference('language') === 'en'
root.dataset.theme = preference('theme') || 'dark'
const t = (hu,english) => en ? english : hu
const paths = {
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
const ids = ['home','skills','education','projects','contact']
// Local SVGs from Simple Icons (https://simpleicons.org)
const logos = {'HTML / CSS':'html5','Node.js':'nodedotjs'}
const logo = name => logos[name] || name.toLowerCase()
function project(p,i){
  return `<article><small>0${i+1}</small><div><h3>${p.name}</h3>
    <p>${t(p.description,p.en)}</p>
    <div class="tags">${[p.language,...p.tags].map(x=>`<span>${x}</span>`).join('')}</div>
    <details><summary>${t('Részletek','Details')}</summary><p>${p.details[+en]}</p></details></div>
    <a href="${p.url}">GitHub ${icon('arrow')}</a></article>`
}
function transition(change){
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    change()
    return
  }
  document.startViewTransition(change)
}

function render(){
  root.lang = t('hu','en')
  document.title = c.name+' · '+t('Portfólió','Portfolio')
  const labels = t(['Kezdőlap','Készségek','Tanulmányok','Projektek','Kapcsolat'],['Home','Skills','Education','Projects','Contact'])
  $('header').innerHTML = `<div class="wrap bar">
    <a href="#home"><img src="favicon.svg" width="46" height="36" alt="ML"></a>
    <nav id="links">${ids.map((x,i)=>`<a href="#${x}">${labels[i]}</a>`).join('')}</nav>
    <div class="controls"><button id="lang">${t('EN','HU')}</button>
    <button id="theme" aria-label="${t('Témaváltás','Toggle theme')}">${icon('sun')}</button>
    <button id="menu" aria-label="${t('Menü','Menu')}" aria-controls="links" aria-expanded="false">${icon('menu')}</button></div></div>`
  const heading = i => `<h2><small>0${i} /</small> ${labels[i]}</h2>`
  const socials = `<div class="social"><a href="${c.socialLinks.github}">${githubIcon()} GitHub</a>
    <a href="${c.socialLinks.linkedin}">${icon('linkedin')} LinkedIn</a></div>`
  const [first,last] = c.name.split(' ')
  $('main').innerHTML = `<section id="home"><div class="wrap hero">
    <canvas aria-hidden="true"></canvas>
    <div class="intro">
    <div class="location">${icon('pin')} ${t(c.location,c.en.location)}</div>
    <h1>${first} <span>${last}<b>.</b></span></h1>
    <strong>${t(c.huTitle,c.title)}</strong>
    <p>${t(c.bio,c.en.bio)}</p>
    <div class="actions"><a href="mailto:${c.email}">${icon('mail')} ${t('Írj nekem','Email me')}</a>
    <button id="cv">${icon('file')} ${t('Önéletrajz','Print CV')}</button></div>
    ${socials}</div>
    <a href="#skills" class="scroll">${icon('down')} ${t('Görgetés','Scroll')}</a></div></section>
    <div class="wrap">
    <section id="skills">${heading(1)}${c.skills.map((s,i)=>`<div class="group"><h3>${en&&i===2?'DevOps & Other':s.category}</h3>
    <div class="items">${s.items.map(x=>`<span><img src="icons/${logo(x.name)}.svg" alt="" width="24" height="24">${x.name}</span>`).join('')}</div></div>`).join('')}</section>
    <section id="education">${heading(2)}${c.education.map((e,i)=>{
      const [school,degree,desc]=en?c.en.education[i]:[e.institution,e.degree,e.description]
      return `<div class="study"><small>${e.year.replace('-','–')}</small><div><h3>${degree}</h3>${school}<p>${desc}</p></div></div>`
    }).join('')}</section>
    <section id="projects">${heading(3)}${c.repos.map(project).join('')}</section>
    <section id="contact">${heading(4)}<a href="mailto:${c.email}">${c.email}</a>
    <button id="copy" aria-label="${t('E-mail másolása','Copy email')}">${icon('copy')}</button>
    <output></output>${socials}</section></div>`
  $('#cv').onclick=()=>window.print()
  $('#theme').onclick=()=>transition(()=>{
    root.dataset.theme=preference('theme',root.dataset.theme==='light'?'dark':'light')
    draw()
  })
  $('#lang').onclick=()=>transition(()=>{
    en=!en
    preference('language',t('hu','en'))
    render()
    $('#lang').focus({preventScroll:true})
  })
  $('#copy').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(c.email)
      $('output').textContent=t('Másolva ✓','Copied ✓')
    } catch { window.prompt(t('Másolás','Copy'),c.email) }
  }
  const menu=$('#menu')
  const toggle=open=>{
    $('nav').classList.toggle('open',open)
    menu.setAttribute('aria-expanded',open)
  }
  menu.onclick=()=>toggle(!$('nav').classList.contains('open'))
  $('nav').onclick=()=>toggle(false)
  document.onkeydown=e=>{
    if(e.key==='Escape' && $('nav').classList.contains('open')){toggle(false);menu.focus()}
  }
  observer.disconnect()
  document.querySelectorAll('.study,article,.group,h2').forEach(el=>observer.observe(el))
  active()
  if(typeof window.draw==='function') window.draw()
}
function active(){
  const current=innerHeight+scrollY>=root.scrollHeight-2?'contact':
    ids.filter(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.35).pop()||'home'
  document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+current?'location':'false'))
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    e.target.classList.add('visible')
    observer.unobserve(e.target)
  }
}))
render()
addEventListener('scroll',active,{passive:true})

