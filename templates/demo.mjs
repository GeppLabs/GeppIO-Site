import {icon as i} from './icons.mjs'
export function demo(t) {
  const configs=[['grid',t('Workbench','Bancada'),t('Keep your files next to the editor and run commands in the bottom panel.','Deixe os arquivos ao lado do editor e execute comandos no painel inferior.')],
    ['code',t('Focus','Foco'),t('Give the editor the entire main area while you write.','Aproveite a área principal inteira para escrever código.')],
    ['git',t('Review','Revisão'),t('Bring Git changes into the sidebar to review edits alongside your files.','Traga as alterações do Git para a barra lateral e revise cada arquivo com o código ao lado.')]]
  return `<section class="demo wrap" id="tour">
  <div class="sectionHead"><div><p class="kicker">${t('Interactive preview','Demonstração interativa')}</p><h2>${t('One project, three layouts.','Um projeto, três layouts.')}</h2></div>
  <div class="switcher" role="group" aria-label="Layout">${configs.map(([name,title],n)=>`<button data-mode="${n}" aria-pressed="${!n}">${i(name)}${title}</button>`).join('')}</div></div>
  <div class="example" data-layout="0">
    <div class="appbar"><span class="avatar"></span> GeppIO Code <span class="center">workshop</span><span class="caption">—　 □　 ×</span></div>
    <div class="board">
      <div class="rail">${i('folder')}${i('search')}${i('git')}${i('terminal')}</div>
      <div class="panel tree"><strong>${i('folder')}${t('Explorer','Explorador')}</strong>
      <b>${i('down')} workshop</b><span>${i('down')}${i('folder')} src</span><span class="chosen">${i('code')} main.rs</span><span>${i('code')} layout.rs</span><span>${i('book')} README.md</span><span>${i('box')} Cargo.toml</span></div>
      <div class="panel changes"><strong>${i('git')}${t('Git changes','Alterações Git')}</strong><b>${i('down')} ${t('Changes','Alterações')} (2)</b><span>main.rs <em>M</em></span><span>layout.rs <em>A</em></span></div>
      <div class="panel editor"><strong>${i('code')} main.rs ${i('close')}</strong><pre><span><b>fn</b> <em>main</em>() {</span>
<span>    <b>let</b> name = <q>"Gepp"</q>;</span>
<span>    <b>let</b> tools = [<q>"Editor"</q>, <q>"Git"</q>, <q>"Terminal"</q>];</span>
<span> </span>
<span>    <em>println!</em>(<q>"Welcome, {name}!"</q>);</span>
<span>    <b>for</b> tool <b>in</b> tools {</span>
<span>        <em>println!</em>(<q>"{tool} ready"</q>);</span>
<span>    }</span>
<span>}</span></pre></div>
      <div class="panel console"><strong>${i('terminal')} Terminal</strong><pre>PS C:&#92;workshop&gt; cargo run
<em>Finished</em> dev profile
Welcome, Gepp!
Editor ready
Git ready
Terminal ready</pre></div>
    </div>
    <div class="status">${i('git')} main <span>Rust　 UTF-8　 CRLF</span></div>
  </div>
  <div aria-live="polite" class="desc">${configs.map((a,n)=>`<p ${n?'hidden':''}>${a[2]}</p>`).join('')}</div></section>`
}
