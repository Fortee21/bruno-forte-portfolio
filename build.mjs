// Execute "node build.mjs" para gerar o HTML. O site funciona sem servidor e sem pacotes.
import {mkdirSync, writeFileSync, readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {mark, portrait, charts} from './src/graphics.mjs'
import pt from './src/pt-BR.mjs'

const root = fileURLToPath(new URL('.',import.meta.url))
const baseUrl = 'https://fortee21.github.io/bruno-forte-portfolio/'
const author = 'Bruno Forte de Lunardi Pinto'
const email = 'brunoforte.lp@gmail.com'
const social = [['LinkedIn','https://www.linkedin.com/in/bruno-forte-294a33240/']]
const locales = [['',pt]]
const write = (filename, source) => writeFileSync(join(root, filename),source.trim()+'\n','utf8')
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icons={
  file:'<path d="M6 2h8l5 5v15H5V2z M14 2v6h5 M9 12h6 M9 16h6"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 6 6M7.5 10.5h6M10.5 7.5v6"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  menu:'<path d="M2 8h20M2 16h20"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>'
}
const icon = k => `<svg aria-hidden="true" class="icon ${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`

function buildLocale(dir, data) {
  const {lang,ui,home,projects} = data
  const prefix=dir?'../':''
  const out=dir?dir+'/':''
  const artDir=dir?'assets/'+dir+'/':'assets/'
  mkdirSync(join(root,out,'projetos'),{recursive:true})
  mkdirSync(join(root,artDir),{recursive:true})
  for(const [name,svg] of Object.entries(charts(data)))write(artDir+name,svg)
  const detail=slug=>'projetos/'+slug+'.html'
  const paths=projects.map(p=>p.slug)
  if(new Set(paths).size!==paths.length || paths.some(slug=>!/^[a-z0-9-]+$/.test(slug)))throw Error('Slug inválido')
  const navigation=[['projetos',ui.projects],['trajetoria',ui.about],['publicacao',ui.publication],['contato',ui.contact]]

  // Tamanhos intrínsecos evitam deslocar o texto enquanto as imagens carregam.
  function size(file) {
    if(file.endsWith('.svg'))return [900,510]
    const b=readFileSync(join(root,'assets',file))
    const fmt=b.toString('ascii',12,16)
    if(fmt==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]
    if(fmt==='VP8L')return [1+(b.readUInt16LE(21)&16383),1+((b.readUInt32LE(21)>>>14)&16383)]
    if(fmt==='VP8 ')return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]
    throw Error('Imagem sem dimensões '+file)
  }

  function render(project,index){
    const rel=project?'../':''
    const path=rel+prefix
    const media=name=>path+(name.endsWith('.svg')?artDir:'assets/')+name
    const img=([file,alt],eager=false,decorative=false)=>{
      const [w,h]=size(file)
      return `<img src="${media(file)}" alt="${decorative?'':esc(alt)}" width="${w}" height="${h}" ${eager?'loading="eager"':'loading="lazy"'} decoding="async">`
    }
    const start=project?'../index.html':''
    const title=project?project.title+' | Bruno Forte':home.title
    const desc=project?project.lead:home.description
    const canonical=baseUrl+out+(project?detail(project.slug):'')
    const fileLink=([file,label,bytes])=>`<a class="doc" href="${media(file)}" type="application/pdf" target="_blank" rel="noopener">${icon('file')}<span>${esc(label)}</span><small>PDF · ${bytes}</small></a>`
    const figure=(item,primary=false)=>`<figure>
      <a class="enlarge" href="${media(item[0])}" aria-label="${ui.zoom} — ${esc(item[1])}">${img(item,primary)}<span>${icon('zoom')}</span></a>
      <figcaption>${esc(item[2])}</figcaption>
    </figure>`
    const header=`<a href="#conteudo" class="skip">${ui.skip}</a>
    <header id="inicio">
      <div class="wrap bar">
        <a class="brand" href="${start||'#inicio'}" aria-label="Bruno Forte — ${ui.home}"><svg aria-hidden="true" viewBox="0 0 40 36">${mark}</svg>Bruno Forte</a>
        <button class="toggle" type="button" aria-expanded="false" aria-controls="nav" hidden>${ui.menu}${icon('menu')}${icon('close')}</button>
        <nav id="nav" aria-label="${ui.nav}">
          ${navigation.map(([id,text])=>`<a href="${id==='contato'?'':start}#${id}" ${id==='contato'?'class="contact-link"':''}>${id==='contato'?icon('mail'):''}${text}</a>`).join('\n          ')}
        </nav>
      </div>
    </header>`
    const footer=`<footer id="contato">
      <div class="wrap">
        <div class="contact-grid">
          <div><h2>${ui.contact}</h2>
          <a class="email" href="mailto:${email}">${email}</a>
          <div class="social">${social.map(([label,href])=>`<a href="${href}" target="_blank" rel="noopener">${label}</a>`).join('')}</div></div>
          <div class="resumes">${home.cv.map(fileLink).join('')}</div>
        </div>
        <div class="end"><span>${author}</span><a href="#inicio">${ui.top}</a></div>
      </div>
    </footer>`

    function history(entries,heading,academic=false){
      return `<div class="history"><h3>${heading}</h3>
        <ol>${entries.map(([dates,place,role,extra])=>`<li>
        <span class="dates">${dates}</span>
        <h4>${!academic&&extra?`<a href="${detail(extra)}">${place}</a>`:place}</h4>
        <p>${role}</p>${academic?`<p>${extra}</p>`:''}</li>`).join('\n')}</ol></div>`
    }
    function front(){
      const pub=home.publication
      return `<main id="conteudo">
        <section class="intro">
          <div class="wrap intro-grid">
            <div class="intro-copy">
              <p class="location">${icon('pin')}${home.location}</p>
              <h1>${esc(home.heading[0])} <br>${esc(home.heading[1])}<em>${esc(home.heading[2])}</em></h1>
              <p class="intro-text">${esc(home.intro)}</p>
              <div class="actions">
                <a class="button" href="#projetos">${ui.see}</a>
                <a class="button secondary" href="${media(home.cv[0][0])}" aria-label="${home.cv[0][1]} (PDF)" type="application/pdf" target="_blank" rel="noopener">${icon('file')}${ui.resume}</a>
              </div>
            </div>
            ${portrait(media(''),ui.cover)}
          </div>
        </section>
        <section id="projetos" class="wrap work block">
          <h2>${ui.work}</h2>
          <div class="selection">
            ${projects.slice(0,3).map(p=>`<article>
              <a class="feature ${p.slug}" href="${detail(p.slug)}">
                <div class="picture">${img(p.cover,true,true)}</div>
                <p class="label">${esc(p.org)}</p>
                <h3>${esc(p.shortTitle||p.title)}</h3>
                <p class="summary">${esc(p.summary)}</p>
              </a>
            </article>`).join('\n')}
          </div>
          <h2 class="others">${ui.more}</h2>
          <ul class="list">
            ${projects.slice(3).map(p=>`<li><a href="${detail(p.slug)}">
              <div class="thumb">${img(p.cover,false,true)}</div>
              <div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div>
              <span>${esc(p.area)}</span>
            </a></li>`).join('\n')}
          </ul>
        </section>
        <section id="trajetoria" class="tint block">
          <div class="wrap"><h2>${ui.about}</h2>
            <div class="histories">${history(home.education,ui.education,true)}${history(home.experience,ui.research)}</div>
          </div>
        </section>
        <section id="publicacao" class="wrap block paper">
          <div>
            <h2>${ui.publication}</h2>
            <p class="label">${pub.label}</p>
            <h3 lang="en">${esc(pub.title)}</h3>
            <p>${esc(pub.text)}</p>
            <div class="paper-links">${fileLink(pub.poster)}<a class="text-link" href="${detail(pub.slug)}">${pub.link}</a></div>
          </div>
          <a href="${media(pub.poster[0])}" class="poster" target="_blank" rel="noopener">${img(['poster.webp',ui.posterLabel])}</a>
        </section>
      </main>`
    }
    const table=t=>`<table>
      <caption>${esc(t.caption)}</caption>
      <thead><tr>${t.heads.map(cell=>`<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map(([label,...values])=>`<tr><th scope="row">${esc(label)}</th>${values.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`
    function caseStudy(p){
      const next=projects[(index+1)%projects.length]
      return `<main id="conteudo">
        <article class="case">
          <div class="tint">
            <div class="wrap case-intro">
              <div>
                <a href="${start}#projetos" class="text-link">${ui.back}</a>
                <p class="label">${esc(p.org)} · ${esc(p.area)}</p>
                <h1>${esc(p.title)}</h1>
                <p class="lead">${esc(p.lead)}</p>
              </div>
              ${figure([...p.cover,p.caption],true)}
            </div>
          </div>
          <div class="wrap case-body">
          ${p.sections.map(s=>`<section class="chapter">
            <h2>${esc(s.title)}</h2>
            <div>
              ${s.body.map(text=>`<p>${esc(text)}</p>`).join('\n')}
              ${s.table?table(s.table):''}
              ${s.figure?figure(s.figure):''}
              ${s.pair?`<div class="pair">${s.pair.map(fig=>figure(fig)).join('')}</div>`:''}
              ${s.video?`<figure class="video"><video controls playsinline muted preload="none" width="480" height="848" poster="${media('moto-video.webp')}" aria-label="${ui.example}" src="${media(s.video)}"></video><figcaption>${esc(s.videoText)}</figcaption></figure>`:''}
              ${s.after?`<p>${esc(s.after)}</p>`:''}
              ${s.file?fileLink(s.file):''}
            </div>
          </section>`).join('\n')}
          </div>
        </article>
        <nav class="wrap sequence" aria-label="${ui.nextNav}">
          <a class="text-link" href="${start}#projetos">${ui.back}</a>
          <a class="next" href="${next.slug}.html"><span>${ui.next}</span>${esc(next.title)}</a>
        </nav>
        <dialog aria-label="${ui.zoom}">
          <div class="modal-actions"><a class="text-link" target="_blank" rel="noopener">${ui.full}</a><button type="button" autofocus>${ui.close}${icon('close')}</button></div>
          <img alt="" src="${media(p.cover[0])}">
          <p></p>
        </dialog>
      </main>`
    }
    const structured = project ? {
      '@context':'https://schema.org','@type':'Article',headline:project.title,description:desc,
      author:{'@type':'Person',name:author},inLanguage:lang,url:canonical,image:baseUrl+'assets/social.jpg'
    } : {
      '@context':'https://schema.org','@type':'ProfilePage',url:canonical,inLanguage:lang,
      mainEntity:{'@type':'Person',name:author,alternateName:'Bruno Forte',email, url:canonical,
        image:baseUrl+'assets/bruno-portrait.webp',sameAs:social.map(pair=>pair[1])}
    }
    return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="author" content="${author}">
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#f1f6ff">
  <link rel="canonical" href="${canonical}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="Bruno Forte">
  <meta property="og:locale" content="${lang.replace('-','_')}">
  <meta property="og:type" content="${project?'article':'website'}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${baseUrl}assets/social.jpg">
  <meta property="og:image:alt" content="${esc(home.title)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${path}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${path}styles.css">
  <script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>
  <script src="${path}script.js" defer></script>
</head>
<body>
  ${header}
  ${project?caseStudy(project):front()}
  ${footer}
</body>
</html>`
  }
  write(out+'index.html',render())
  projects.forEach((p,i)=>write(out+detail(p.slug),render(p,i)))
  console.log(lang,1+projects.length,'páginas')
}

write('assets/favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -6 48 48" color="white"><rect x="-4" y="-6" width="48" height="48" rx="10" fill="#144ee6"/>${mark}</svg>`)
for(const [dir,locale] of locales)buildLocale(dir,locale)