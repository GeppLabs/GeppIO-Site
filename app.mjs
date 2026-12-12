import {fetchReleases,normalize,source,release,windows} from './data.mjs'

const $=s=>document.querySelector(s)
const locale=document.documentElement.lang
const t=(en,pt)=>locale==='en'?en:pt
const menu=$('#menu'),lang=$('.language')
function toggle(open){
  menu.setAttribute('aria-expanded',String(open))
  $('#nav').classList.toggle('open',open)
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{
  if(!e.target.closest('.language'))lang.open=false
  if(!e.target.closest('#menu'))toggle(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(lang.open)lang.querySelector('summary').focus()
    if($('#nav').classList.contains('open'))menu.focus()
    lang.open=false
    toggle(false)
  }
})
lang.querySelectorAll('a').forEach(a=>a.onclick=()=>{a.hash=location.hash})

document.querySelectorAll('[data-mode]').forEach(button=>{
  button.onclick=()=>{
    const mode=button.dataset.mode
    $('.example').dataset.layout=mode
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
    document.querySelectorAll('.desc p').forEach((p,n)=>p.hidden=String(n)!==mode)
  }
})

if($('#copy')){
  const btn=$('#copy'),label=btn.querySelector('span')
  btn.onclick=async()=>{
    try{
      await navigator.clipboard.writeText($('.command pre').textContent)
      label.textContent=t('Copied','Copiado')
    }catch{
      window.getSelection().selectAllChildren($('.command pre'))
      label.textContent='Ctrl+C'
    }
    setTimeout(()=>label.textContent=t('Copy','Copiar'),2400)
  }
}

function el(tag,content,style){
  const node=document.createElement(tag)
  if(content)node.textContent=content
  if(style)node.className=style
  return node
}
function link(text,href,style){
  const node=el('a',text,style)
  node.href=href
  return node
}
function asset(a,style){
  return link(a.name+(a.size?' · '+(a.size/1048576).toLocaleString(locale,{maximumFractionDigits:2})+' MB':''),a.browser_download_url,style)
}
function downloads(rows){
  const bin=$('#binary')
  bin.replaceChildren()
  const candidate=rows.find(v=>windows(v).length)
  if(candidate){
    bin.append(el('h2',t('Windows packages','Pacotes Windows')+' · '+candidate.tag_name))
    windows(candidate).forEach(a=>bin.append(asset(a,'btn primary')))
    bin.append(link(t('Release notes','Notas da versão'),release(candidate.tag_name)))
  }else{
    bin.append(el('p',t('No Windows package is attached to these releases yet. You can build the beta from source.','Ainda não há pacote para Windows anexado a essas versões. Você pode compilar a versão beta pelo código-fonte.')))
  }
  $('[data-source]').href=source(rows[0].tag_name)
}
function archive(rows){
  const input=$('#query'),channel=$('#channel'),list=$('#versions')
  const openTags=new Set([...list.querySelectorAll('details[open]')].map(d=>d.id))
  function render(){
    const query=input.value.toLowerCase().trim()
    const selected=rows.filter(v=>(channel.value==='all'||channel.value===(v.prerelease?'beta':'stable')) &&
        (v.tag_name+' '+v.body).toLowerCase().includes(query))
    list.replaceChildren()
    if(!selected.length)list.append(el('p',t('No matching releases. Try another search or channel.','Nenhuma versão encontrada. Tente outra busca ou outro canal.')))
    for(const v of selected){
      const tag=v.tag_name
      const d=el('details'),s=el('summary')
      d.id=tag
      d.open=openTags.has(tag)||location.hash==='#'+tag
      d.ontoggle=()=>{if(d.open)openTags.add(tag);else openTags.delete(tag)}
      const date=new Date(v.published_at).toLocaleDateString(locale,{dateStyle:'medium',timeZone:'UTC'})
      s.append(el('strong',tag),el('small',v.prerelease?t('Pre-release','Prévia'):t('Stable','Estável')),el('time',date),el('span','+'))
      const body=el('div',null,'releaseBody')
      const notes=el('div',null,'notes')
      notes.lang='en'
      for(const line of v.body.split('\n').filter(Boolean)){
        const p=el('p')
        line.replace(/^- /,'').split('`').forEach((part,n)=>p.append(n%2?el('code',part):part))
        notes.append(p)
      }
      body.append(notes)
      for(const a of v.assets)body.append(asset(a))
      body.append(link(t('Source code (.zip)','Código-fonte (.zip)'),source(tag)),link(t('View on GitHub','Ver no GitHub'),release(tag)))
      d.append(s,body)
      list.append(d)
    }
  }
  input.oninput=render
  channel.onchange=render
  render()
}
function show(rows,offline=false){
  const latest=rows[0]
  if($('[data-version]'))$('[data-version]').textContent=latest.tag_name
  if($('#binary'))downloads(rows)
  if($('#versions'))archive(rows)
  if($('.sync'))$('.sync').textContent=offline?
    t('Showing saved releases. Check GitHub for newer versions.','Exibindo versões salvas. Confira se há novas versões no GitHub.'):
    t('Updated from GitHub','Atualizado pelo GitHub')
}
async function init(){
  if(!$('#binary')&&!$('#versions')&&!$('[data-version]'))return
  const live=fetchReleases().catch(()=>null)
  try{
    const rows=normalize(await (await fetch(new URL('./snapshot.json',import.meta.url))).json())
    show(rows)
    if($('.sync'))$('.sync').textContent=t('Checking GitHub…','Consultando GitHub…')
    const updated=await live
    if(updated)show(updated)
    else if($('.sync'))$('.sync').textContent=t('Showing saved releases. Check GitHub for newer versions.','Exibindo versões salvas. Confira se há novas versões no GitHub.')
  }catch{
    const updated=await live
    if(updated)show(updated)
    else if($('.sync'))$('.sync').textContent=t('Could not load releases. Visit GitHub Releases.','Erro ao carregar as versões. Acesse GitHub Releases.')
  }
}
init()
