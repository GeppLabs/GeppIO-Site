import {mkdirSync,writeFileSync,cpSync,readFileSync} from 'node:fs'
import {icon as i} from './templates/icons.mjs'
import {normalize,repo} from './site/data.mjs'
import {home,features,docs,downloads,archive} from './templates/pages.mjs'
const snapshot=normalize(JSON.parse(readFileSync('snapshot.json','utf8')))
cpSync('site','dist',{recursive:true})
writeFileSync('dist/snapshot.json',JSON.stringify(snapshot))
for(const pt of [false,true]){
  const t=(en,br)=>pt?br:en
  const base=t('/','/pt-br/'), locale=t('en','pt-BR')
  const pages=[
    ['',t('Overview','Início'),home],
    ['features/',t('Features','Recursos'),features],
    ['releases/',t('Releases','Versões'),archive],
    ['docs/',t('Docs','Guias'),docs],
    ['download/',t('Download','Baixar'),downloads]
  ]
  for(const [path,label,template] of pages){
    const title=path?label+' · GeppIO':t('GeppIO · Your modular desktop workbench','GeppIO · Sua bancada modular para desktop')
    const brand=`<a class="brand" href="${base}" aria-label="GeppIO"><span class="avatar"></span>GeppIO</a>`
    const nav=pages.slice(0,4).map(([url,name])=>`<a href="${base+url}" ${url===path?'aria-current="page"':''}>${name}</a>`).join('')
    const download=`<a class="btn primary small" href="${base}download/">${i('download')}${pages[4][1]}</a>`
    const language=`<details class="language"><summary aria-label="${t('Select language','Escolher idioma')}">${i('globe')}${t('EN','PT')}${i('down')}</summary><div><a href="/${path}" lang="en" hreflang="en">English ${pt?'':i('check')}</a><a href="/pt-br/${path}" lang="pt-BR" hreflang="pt-BR">Português (BR) ${pt?i('check'):''}</a></div></details>`
    const file=`<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${t('Arrange widgets, save layouts and work on code, Git and terminal tasks in GeppIO, an open-source desktop workbench for Windows.','Organize widgets, salve layouts e trabalhe com código, Git e terminal no GeppIO, uma bancada de código aberto para Windows.')}">
<meta name="theme-color" content="#091625">
<meta property="og:title" content="${title}">
<meta property="og:image" content="/assets/workshop.webp">
<link rel="icon" href="/assets/gepp.webp">
<link rel="alternate" hreflang="en" href="/${path}"><link rel="alternate" hreflang="pt-BR" href="/pt-br/${path}">
<link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script type="module" src="/app.mjs"></script>
</head>
<body>
<a class="skip" href="#content">${t('Skip to content','Ir para o conteúdo')}</a>
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="${t('Main','Principal')}">${nav}<a class="mobileGithub" href="${repo}">${i('github')} GitHub</a></nav>
<div class="actions"><a class="githubLink" href="${repo}" aria-label="GitHub">${i('github')}</a>${language}${download}
<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${i('menu')}${i('close')}</button></div></div></header>
<main id="content">${template({t,base,locale,snapshot})}</main>
<footer><div class="wrap footer">${brand}<p>© ${new Date().getUTCFullYear()} GeppLabs</p><a href="${base}docs/">${t('Guides','Guias')}</a><a href="${repo}/issues">${t('Report an issue','Relatar problema')}</a><a href="${repo}/blob/main/LICENSE">Apache 2.0</a><a href="${repo}">${i('github')} GitHub</a></div></footer>
</body></html>`
    mkdirSync('dist'+base+path,{recursive:true})
    // Keep a single artifact usable on both custom domains and project Pages.
    const depth=(base+path).split('/').filter(Boolean).length
    const root='../'.repeat(depth)||'./'
    const portable=file.replace(/(href|src|content)="\//g,(_,attr)=>attr+'="'+root)
    writeFileSync('dist'+base+path+'index.html',portable)
  }
}

writeFileSync('dist/.nojekyll','')
