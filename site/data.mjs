export const repo='https://github.com/GeppLabs/GeppIO'
export const api='https://api.github.com/repos/GeppLabs/GeppIO/releases'
export function normalize(rows){
  if(!Array.isArray(rows)) throw new Error('Invalid release list')
  const releases = rows.filter(v=>!v.draft && /^v?\d[\w.+-]*$/.test(v.tag_name) && Number.isFinite(Date.parse(v.published_at))).map(v=>{
    const {tag_name,body,published_at,prerelease}=v
    const prefix=repo+'/releases/download/'+tag_name+'/'
    const assets=(v.assets||[]).filter(a=>a.browser_download_url?.startsWith(prefix)
      && /^[-A-Za-z0-9_.+%()]+$/.test(a.browser_download_url.slice(prefix.length))
      && !/%(2e|2f|5c)/i.test(a.browser_download_url)
      && a.state!=='open').map(({name,size,browser_download_url})=>({name,size,browser_download_url}))
    return {tag_name,body:body||'',published_at,prerelease,assets}
  })
  return releases.sort((a,b)=>Date.parse(b.published_at)-Date.parse(a.published_at))
}
export const source=tag=>repo+'/archive/refs/tags/'+tag+'.zip'
export const release=tag=>repo+'/releases/tag/'+tag
export function windows(v){
  return v.assets.filter(a=>/\.(exe|msi|msix|msixbundle|appinstaller)$/i.test(a.name)
    || (/\.(zip|7z)$/i.test(a.name) && /win(dows|32|64)?/i.test(a.name) && !/darwin|symbol|source|pdb/i.test(a.name)))
}
export async function fetchReleases(){
  const result=[]
  for(let page=1;page<=50;page++){
    const response=await fetch(api+'?per_page=100&page='+page,{signal:AbortSignal.timeout(7000)})
    if(!response.ok) throw new Error('Release API unavailable')
    const rows=await response.json()
    result.push(...normalize(rows))
    if(rows.length<100)break
  }
  if(!result.length)throw new Error('Empty release list')
  return normalize(result)
}
