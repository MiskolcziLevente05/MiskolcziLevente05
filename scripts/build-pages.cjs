// Run with Node after changing config/data.js. No build dependencies.
const fs = require('node:fs')
const path = require('node:path')
process.chdir(path.join(__dirname, '..'))
const c = require('node:vm').runInNewContext(fs.readFileSync('config/data.js','utf8')+'\nCONFIG')
const base = 'https://miskolczilevente05.github.io/MiskolcziLevente05/'
const asset = file => file+'?v='+require('node:crypto').createHash('sha256')
  .update(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n')).digest('hex').slice(0,10)
const urls = {hu:base, en:base+'en.html'}
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const join = rows => rows.join('\n')
function page(lang){
  const en = lang==='en'
  const url = urls[lang]
  const job = en ? c.title : c.huTitle
  const title = c.name+' – '+job
  const describe = english => english
    ? 'Explore Miskolczi Levente’s software projects in TypeScript, Angular and Python, including GPS navigation, 3D asset management and price tracking.'
    : 'Miskolczi Levente budapesti szoftverfejlesztő portfóliója. GPS-navigáció, 3D-modellek kezelése és árfigyelés TypeScript, Angular és Python használatával.'
  const description=describe(en)
  const labels = en ? ['Projects','Skills','Education','Contact'] : ['Projektek','Készségek','Tanulmányok','Kapcsolat']
  const profile = {
    '@context':'https://schema.org','@type':'ProfilePage','@id':url+'#profile',url,
    name:title,description,inLanguage:lang,
    mainEntity:{'@type':'Person','@id':base+'#person',name:c.name,url:base,
      image:base+'portrait.jpg',jobTitle:job,sameAs:Object.values(c.socialLinks),
      knowsAbout:[...c.skills.flatMap(s=>s.items.map(i=>i.name)),
        'C#','WPF','NUnit','Sequelize','Jest','Supertest','shadcn/ui','Zod','Axios','MySQL']}
  }
  const projects = join(c.repos.map(p=>`<article><h3>${esc(p.name)}</h3>
<p>${esc(en?p.en:p.description)}</p><p>${esc(p.details[+en])}</p>
<p>${esc([p.language,...p.tags].join(' · '))}</p><a href="${esc(p.url)}">GitHub · ${esc(p.name)}</a></article>`))
  const education = join(c.education.map((e,i)=>{
    const [school,degree,notes] = en ? c.en.education[i] : [e.institution,e.degree,e.description]
    return `<div><h3>${esc(degree)}</h3>${esc(school)} · ${esc(e.year.replace('-','–'))}<p>${esc(notes)}</p></div>`
  }))
  const altText = english => english ? 'Miskolczi Levente’s developer portfolio' : 'Miskolczi Levente fejlesztői portfóliója'
  const alt = altText(en)
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" data-other="${esc(describe(!en))}" content="${esc(description)}">
<meta name="author" content="${esc(c.name)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="hu" href="${urls.hu}">
<link rel="alternate" hreflang="en" href="${urls.en}">
<link rel="alternate" hreflang="x-default" href="${urls.hu}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:type" content="profile">
<meta property="og:locale" content="${en?'en_US':'hu_HU'}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}share-${lang}.jpg">
<meta property="og:image:alt" data-other="${altText(!en)}" content="${alt}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(profile).replaceAll('<','\\u003c')}</script>
<link rel="preload" href="portrait-dark.jpg" as="image">
<link rel="icon" href="favicon.svg">
<link rel="stylesheet" href="${asset('css/style.css')}">
</head>
<body>
<header></header>
<main>
<div class="wrap fallback">
<a href="${en?'./':'en.html'}" hreflang="${en?'hu':'en'}">${en?'Magyar':'English'}</a>
<section id="home"><h1>${esc(c.name)}</h1><strong>${esc(job)}</strong>
<p>${esc(en?c.en.location:c.location)}</p><p>${esc(en?c.en.bio:c.bio)}</p>
<a href="Miskolczi-Levente-CV-${lang.toUpperCase()}.pdf" type="application/pdf">${en?"CV":"Önéletrajz"} (PDF)</a></section>
<section id="projects"><h2>${labels[0]}</h2>${projects}</section>
<section id="skills"><h2>${labels[1]}</h2><p>${esc(profile.mainEntity.knowsAbout.join(' · '))}</p></section>
<section id="education"><h2>${labels[2]}</h2>${education}</section>
<section id="contact"><h2>${labels[3]}</h2><span>${esc(c.email)}</span>
<a href="mailto:${esc(c.email)}">${en?'Email me':'Írj nekem'}</a>
<a href="${esc(c.socialLinks.github)}">GitHub</a><a href="${esc(c.socialLinks.linkedin)}">LinkedIn</a></section>
</div>
</main>
<script>
  history.scrollRestoration='manual'
  if(location.hash)history.replaceState(history.state,'',location.href.split('#')[0])
  if(new URLSearchParams(location.search).get('motion')==='off')document.documentElement.classList.add('motion-off')
  document.documentElement.classList.add('opening','intro-locked')
  window.scrollTo({top:0,behavior:'instant'})
  const introElements=document.querySelectorAll('header,main')
  introElements.forEach(el=>el.inert=true)
  setTimeout(()=>{
    const html=document.documentElement
    if(!html.classList.contains('intro-locked'))return
    html.classList.remove('opening','intro-locked')
    introElements.forEach(el=>el.inert=false)
  },8000)
</script>
<script src="${asset('config/data.js')}"></script>
<script src="${asset('js/app.js')}"></script>
<script src="${asset('js/art.js')}"></script>
</body></html>\n`
}
fs.writeFileSync('index.html',page('hu'))
fs.writeFileSync('en.html',page('en'))
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${join(Object.values(urls).map(url=>`  <url>
    <loc>${url}</loc>
    <xhtml:link rel="alternate" hreflang="hu" href="${urls.hu}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${urls.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${urls.hu}"/>
  </url>`))}
</urlset>\n`)
