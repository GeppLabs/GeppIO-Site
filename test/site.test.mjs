import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {repo,normalize,windows,source,release,fetchReleases} from '../site/data.mjs'

const read=path=>readFileSync(path,'utf8')
const row={tag_name:'v1.0.0',published_at:'2026-10-15T01:00:00Z',assets:[]}
const asset=name=>({name,browser_download_url:repo+'/releases/download/'+row.tag_name+'/'+name})
test('Published releases include beta builds, newest first, excluding drafts',()=>{
  const recent={...row,tag_name:'v1.1.0-beta.1',published_at:'2026-11-20T00:00:00Z',prerelease:true}
  const rows=normalize([row,recent,{...recent,draft:true}])
  assert.deepEqual(rows.map(v=>v.tag_name),[recent.tag_name,row.tag_name])
  assert.equal(windows(rows[0]).length,0)
  assert.equal(source(recent.tag_name),repo+'/archive/refs/tags/v1.1.0-beta.1.zip')
  assert.equal(release(row.tag_name),repo+'/releases/tag/v1.0.0')
})
test('Windows downloads are official packages only',()=>{
  const packages=['setup.msi','setup.exe','geppio-Windows-x64.zip','GeppIO.msix']
  const extras=['gepp-darwin.zip','source-win.zip','symbols-win.zip','notes.txt','Linux.zip']
  const bad=['https://invalid.example/file.exe','javascript:alert(1)',asset('../file.exe').browser_download_url]
  const [v]=normalize([{...row,assets:[...packages,...extras].map(asset).concat(bad.map(url=>({name:'setup.exe',browser_download_url:url})))}])
  assert.deepEqual(windows(v).map(a=>a.name),packages)
  assert.equal(v.assets.length,packages.length+extras.length)
  assert.deepEqual(normalize([{...row,tag_name:'../other'}]),[])
})
test('Pagination includes older releases and fails closed on an API error',async t=>{
  let page=0
  const mock=t.mock.method(globalThis,'fetch',async()=>Response.json(++page===1?Array(100).fill(row):[row]))
  assert.equal((await fetchReleases()).length,101)
  mock.mock.mockImplementation(async()=>new Response(null,{status:403}))
  await assert.rejects(fetchReleases())
})
test('Snapshot is usable offline',()=>{
  const data=normalize(JSON.parse(read('dist/snapshot.json')))
  assert.ok(data.length)
  assert.ok(read('dist/download/index.html').includes(source(data[0].tag_name)))
})
for(const lang of ['en','pt-BR']){
  const root=lang==='en'?'/':'/pt-br/'
  for(const route of ['','features/','docs/','releases/','download/']){
    test('Page structure and local links '+root+route,()=>{
      const html=read('dist'+root+route+'index.html')
      assert.ok(html.includes('<html lang="'+lang+'">'))
      assert.equal(html.match(/<h1>/g).length,1)
      for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
        if(url.startsWith('https://'))continue
        const prefix='/GeppIO-Site/'
        const resolved=new URL(url,'https://example.org'+prefix+root.slice(1)+route)
        assert.ok(resolved.pathname.startsWith(prefix),url+' left the project path')
        const path=resolved.pathname.slice(prefix.length)
        const hash=resolved.hash.slice(1)
        const target='dist/'+path+(!path||path.endsWith('/')?'index.html':'')
        assert.ok(existsSync(target),target)
        if(hash)assert.ok(read(target).includes('id="'+hash+'"'),url)
      }
    })
  }
}
