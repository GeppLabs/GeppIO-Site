import {icon as i} from './icons.mjs'
import {repo,release,source} from '../site/data.mjs'
import {demo} from './demo.mjs'

function badge({base,snapshot}){
  return `<a href="${base}releases/" class="badge"><span></span><span data-version>${snapshot[0].tag_name}</span></a>`
}
function callout({base,t}){
  return `<section class="wrap callout"><div><h2>${t('Get GeppIO','Obtenha o GeppIO')}</h2><p>${t('Explore the Windows beta or check what changed in the latest release.','Conheça a versão beta para Windows ou confira o que mudou na última versão.')}</p></div><div class="buttons"><a class="btn primary" href="${base}download/">${i('download')}${t('Downloads','Baixar')}</a><a href="${base}releases/" class="btn">${t('All releases','Todas as versões')}</a></div></section>`
}
export function home(ctx){
  const {t,base}=ctx
  const highlights=[
    ['layers',t('Modular layouts','Layouts modulares'),t('Arrange widgets and save your favorite layouts.','Organize widgets e salve seus layouts favoritos.')],
    ['bolt',t('Native performance','Desempenho nativo'),t('Built with Rust and GPUI for Windows.','Feito com Rust e GPUI para Windows.')],
    ['code',t('Open source','Código aberto'),t('Explore the code and contribute on GitHub.','Explore o código e contribua pelo GitHub.')]]
  return `<section class="hero"><div class="wrap">
  <div class="lead">${badge(ctx)}
  <h1>${t('Your workspace,','Seu espaço,')}<br><span>${t('piece by piece.','peça por peça.')}<svg viewBox="0 0 250 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 15Q93 -8 244 10Q254 13 244 13Q110 6 6 19Q0 20 3 15Z"/></svg></span></h1>
  <p>${t('GeppIO is a modular desktop workbench. Arrange widgets, write code, and keep your tools right where you need them.','GeppIO é uma bancada modular para desktop. Organize widgets, escreva código e deixe suas ferramentas sempre à mão.')}</p>
  <div class="buttons"><a class="btn primary" href="${base}download/">${i('windows')}${t('Get GeppIO','Baixar GeppIO')}</a><a class="btn" href="#tour">${i('play')}${t('Take a tour','Ver demonstração')}</a></div>
  </div><div class="scene"><img src="/assets/workshop.webp" width="1536" height="1024" alt="${t('Gepp holding a glowing puzzle piece in his workshop','Gepp mostra uma peça de quebra-cabeça iluminada em sua oficina')}" fetchpriority="high"><span class="glint">${i('star')}</span></div></div></section>
  <section class="wrap highlights">${highlights.map(([name,title,copy],n)=>`<a href="${[base+'features/',base+'docs/#windows',repo][n]}"><span class="glyph">${i(name)}</span><div><h2>${title}</h2><p>${copy}</p></div></a>`).join('')}</section>
  ${demo(t)}
  <div class="afterDemo"><a class="btn" href="${base}features/">${i('grid')}${t('Explore all features','Explorar recursos')}</a></div>
  ${callout(ctx)}`
}

function heading(eyebrow,title,sub){
  return `<section class="pageTop wrap"><p class="kicker">${eyebrow}</p><h1>${title}<span>.</span></h1><p>${sub}</p></section>`
}
export function features(ctx){
  const {t,base}=ctx
  const items=[
    ['grid',t('A place for each tool','Um lugar para cada ferramenta'),t('Resize widgets and move them between compatible regions. The editor stays in the main area. The Explorer can sit in the sidebar or beside your code, and the terminal can move between the main area and the bottom panel.','Redimensione os widgets e mova cada um entre as regiões compatíveis. O editor fica na área principal. O Explorador pode ir na barra lateral ou ao lado do código. O terminal pode alternar entre a área principal e o painel inferior.')],
    ['layers',t('Saved compositions','Composições salvas'),t('Save the arrangement you use for writing code, then create another for reviewing changes. Switch compositions to bring the tools back to their places. Custom bars group the sidebar widgets you use together.','Salve uma organização para escrever código e outra para revisar alterações. Alterne entre composições para recolocar cada ferramenta no lugar. As barras personalizadas agrupam os widgets que você usa juntos na barra lateral.')],
    ['code','GeppIO Code',t('Open a project folder, browse files in the Explorer and edit them in tabs. Find a file by name with Quick Open, or search for text across the project. Local copies help you recover unsaved edits.','Abra uma pasta de projeto, navegue pelo Explorador e edite arquivos em abas. Busque um arquivo pelo nome ou localize um trecho de texto no projeto. Cópias locais ajudam a recuperar edições sem salvar.')],
    ['git',t('Git and the terminal','Git e terminal'),t('See which files changed, compare revisions, and stage or unstage files in the Git panel. Use the terminal to run tests and commands without covering the editor.','Veja quais arquivos mudaram, compare revisões e adicione ou remova arquivos da área de preparação no painel Git. Use o terminal para rodar testes e comandos sem cobrir o editor.')]]
  return heading(t('Features','Recursos'),t('Meet the workbench','Conheça a Bancada'),t('GeppIO turns the parts of a code editor into widgets you can arrange around your project.','O GeppIO transforma as ferramentas de um editor de código em widgets que você organiza em torno do seu projeto.'))+
    demo(t)+`<section class="wrap featureList">${items.map(([icon,title,copy])=>`<article><span class="glyph">${i(icon)}</span><h2>${title}</h2><p>${copy}</p></article>`).join('')}</section>
    <div class="wrap note"><h2>${t('In development','Em desenvolvimento')} · Plugins</h2><p>${t('The plugin API and sandbox are under development. This beta does not run third-party plugins yet.','A API de plugins e o ambiente isolado estão em desenvolvimento. Esta versão beta ainda não executa plugins de terceiros.')}</p><a href="${repo}/blob/main/docs/architecture/plugins.md">${t('Read the plugin design','Ler sobre a arquitetura dos plugins')}</a></div>`+callout(ctx)
}

export function downloads(ctx){
  const {t,base,snapshot}=ctx
  return heading('GeppIO',t('Downloads','Baixar GeppIO'),t('Windows is the first supported platform. Linux and macOS are planned.','O primeiro sistema compatível é o Windows. Linux e macOS estão nos planos.'))+
  `<section class="wrap downloadBox"><div class="package">
  <div class="packageHead">${i('windows')} Windows ${badge(ctx)}</div>
  <div id="binary"></div>
  <div class="sourceBlock"><h2>${t('Build from source','Compilar o código-fonte')}</h2><p>${t('The ZIP contains the source files. You’ll need Rust and the Windows build tools to run GeppIO.','O ZIP contém o código-fonte. Para executar o GeppIO, você precisa do Rust e das ferramentas de compilação do Windows.')}</p>
  <div class="buttons"><a class="btn primary" data-source href="${source(snapshot[0].tag_name)}">${i('download')}${t('Source code (.zip)','Código-fonte (.zip)')}</a><a class="btn" href="${base}docs/#windows">${i('book')}${t('Build guide','Como compilar')}</a></div></div>
  <p class="sync" role="status"></p>
  </div><aside><h2>${t('Before you start','Antes de começar')}</h2><p>${t('GeppIO is in beta. Stored formats may change between releases. Keep a backup of your work and saved layouts.','O GeppIO está em beta. Os formatos de dados podem mudar entre versões. Faça uma cópia dos seus projetos e layouts salvos.')}</p>
  <a href="${base}releases/">${t('Browse all releases','Ver todas as versões')}</a><a href="${repo}/releases">${i('github')} GitHub Releases</a></aside></section>`
}

export function archive({t,snapshot}){
  return heading('GeppIO',t('Releases','Versões'),t('Browse builds, read the original release notes and download files from GitHub.','Explore as versões, leia as notas originais em inglês e baixe os arquivos pelo GitHub.'))+
  `<section class="wrap archive"><div class="filters"><label>${i('search')}<input type="search" id="query" aria-label="${t('Search releases','Buscar versões')}" placeholder="${t('Search releases','Buscar versões')}"></label>
  <select id="channel" aria-label="${t('Release channel','Canal de versões')}"><option value="all">${t('All releases','Todas as versões')}</option><option value="beta">${t('Pre-releases','Prévias')}</option><option value="stable">${t('Stable','Estáveis')}</option></select></div>
  <p class="sync" role="status"></p>
  <div id="versions">${snapshot.map(v=>`<p><a href="${release(v.tag_name)}">${v.tag_name}</a></p>`).join('')}</div>
  <a href="${repo}/releases" class="btn">${i('github')} GitHub Releases</a></section>`
}

export function docs(ctx){
  const {t,base}=ctx
  const parts=[
    ['windows',t('Run on Windows','Rodar no Windows'),`
      <ol><li>${t('Install Visual Studio Build Tools with the Desktop development with C++ workload and the Windows SDK. Install','Instale o Visual Studio Build Tools com a carga de trabalho Desenvolvimento para desktop com C++ e o Windows SDK. Instale o')} <a href="https://rustup.rs/">rustup</a>.</li>
      <li>${t('Download the','Baixe o')} <a href="${base}download/">${t('source ZIP','ZIP do código-fonte')}</a> ${t('and extract it. Open PowerShell in the folder containing Cargo.toml.','e extraia o arquivo. Abra o PowerShell na pasta que contém Cargo.toml.')}</li>
      <li>${t('Run both lines in the same session. The first build downloads about 1.2 GB of UI framework source.','Execute as duas linhas na mesma sessão. A primeira compilação baixa cerca de 1,2 GB de código da interface.')}</li></ol>
      <div class="command"><pre>. scripts/env.ps1
cargo run --locked -p geppio</pre><button id="copy">${i('copy')}<span aria-live="polite">${t('Copy','Copiar')}</span></button></div>
      <p>${t('The project selects the Rust version automatically. After compilation, Cargo starts GeppIO.','O projeto seleciona a versão do Rust automaticamente. Depois da compilação, o Cargo inicia o GeppIO.')}</p><a href="${repo}/blob/main/docs/development/local.md">${t('Full build instructions','Instruções completas de compilação')}</a>`],
    ['layout',t('Arrange widgets','Organizar widgets'),`<p>${t('Open Edit layout and add widgets from the Widget catalog. Drag a widget to a compatible region. Use the guides to align it and resize it by its edges.','Abra Editar layout e adicione widgets pelo Catálogo de widgets. Arraste o widget para uma região compatível. Use as guias para alinhá-lo e as bordas para redimensioná-lo.')}</p>
    <p>${t('Try the Explorer in the sidebar, the editor in the main area and the terminal below it. Save the result as a composition to restore it later.','Experimente o Explorador na barra lateral, o editor na área principal e o terminal embaixo. Salve o resultado como composição para recuperá-lo quando quiser.')}</p><a href="${base}features/#tour">${t('Try the interactive preview','Experimentar a demonstração')}</a>`],
    ['code','GeppIO Code',`<p>${t('Open a folder as a project. Choose a file in the Explorer to open it in an editor tab. Use Open project file to find a file by name or Search in project to find text across files.','Abra uma pasta como projeto. Escolha um arquivo no Explorador para abri-lo em uma aba do editor. Use Abrir arquivo do projeto para localizar um arquivo pelo nome ou Busca no projeto para encontrar texto em vários arquivos.')}</p>
    <p>${t('In a Git repository, open Changes to review the difference between versions. Run your project’s commands from the terminal.','Em um repositório Git, abra Alterações para revisar as diferenças entre versões. Execute os comandos do seu projeto no terminal.')}</p>`],
    ['data',t('Data and backups','Dados e cópias de segurança'),`<p>${t('GeppIO stores its application data in','O GeppIO guarda os dados do aplicativo em')} <code>%APPDATA%&#92;GeppLabs&#92;GeppIO</code>. ${t('Close the app before backing up this folder. Back up your project files separately, especially before changing beta versions.','Feche o aplicativo antes de copiar essa pasta. Faça uma cópia separada dos arquivos do projeto, especialmente antes de trocar de versão beta.')}</p>`],
    ['help',t('Get help','Obter ajuda'),`<p>${t('If something breaks, include your GeppIO version, Windows version and the steps to reproduce it. Remove personal details and secrets from any screenshots or logs.','Se algo der errado, inclua a versão do GeppIO, a versão do Windows e os passos para reproduzir o problema. Remova informações pessoais e segredos de capturas de tela e registros.')}</p><a href="${repo}/issues">${t('View GitHub issues','Ver issues no GitHub')}</a> · <a href="${repo}/blob/main/docs/README.md">${t('Technical docs','Documentação técnica')}</a>`]]
  return heading(t('Docs','Guias'),t('Getting started','Primeiros passos'),t('Build GeppIO for Windows and set up your first workbench.','Compile o GeppIO para Windows e monte sua primeira bancada.'))+
    `<div class="wrap guides"><aside>${parts.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}</aside><div>${parts.map(([id,title,copy])=>`<article id="${id}"><h2>${title}</h2>${copy}</article>`).join('')}</div></div>`
}
