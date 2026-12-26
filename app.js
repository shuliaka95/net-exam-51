const $=s=>document.querySelector(s), main=$('main'),ic=n=>'<i data-lucide="'+n+'"></i>',num=n=>String(n).padStart(2,'0')
const games=[
['Путь пакета','Собери пакет и проведи его через уровни сети.',[3,4,13,19,23,38]],
['Обжим витой пары','Разложи восемь жил в разъёме по схеме T568B.',[6]],
['Побудь коммутатором','Заполни MAC-таблицу и реши, куда отправить кадр.',[15,18]],
['Детектив STP','Выбери корневой мост и заблокируй петли.',[16,17]],
['Выбор маршрута','Сравни пути по префиксу, метрике и протоколу.',[26,27,30,33]],
['Диалоги протоколов','Восстанови порядок сообщений ARP, TCP и DHCP.',[19,38,48]]]
const sections=['Сетевые модели','Среды передачи','Локальные сети','IP и маршрутизация','Транспорт','Приложения']
const notes=[1,2,6,7,8,10,12,13,14,15,17,18,19,20,22,24,25,26,27,28,31,32,34,35,36,39,40,41,42,43,44,46,48,49,50,51]
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
data.forEach((q,i)=>{q.n=i+1;q.section=[4,10,19,35,41,51].findIndex(x=>i<x)})
let state={read:[],scores:{},last:1},filter='all',term='',section=-1,round=[],pos,points,locked
try{Object.assign(state,JSON.parse(localStorage.net51||'{}'))}catch{}
function save(){try{localStorage.net51=JSON.stringify(state)}catch{}progress()}
function progress(){let n=state.read.length;$('#progress').innerHTML='<b style="--pct:'+n/51*360+'deg"></b> Изучено '+n+' / 51'}
const wrong=()=>data.filter(q=>state.scores[q.n]===false),good=()=>data.filter(q=>state.scores[q.n]).length
const btn=(url,label,icon='arrow-right',cl='primary')=>'<a class="btn '+cl+'" href="#'+url+'">'+label+ic(icon)+'</a>'
const chips=ns=>ns.map(n=>'<a href="#q/'+n+'">№ '+n+'</a>').join('')
function cards(ids=games.map((_,i)=>i)){return '<div class="cards">'+ids.map(i=>{let [name,desc,ns]=games[i];return `<a href="#play/${i}" class="card" style="--tone:${['#ba9bff','#ffbf65','#77ccff','#ff98be','#b1f775','#79e4d8'][i]}"><div><img src="i${i}.svg" alt=""><small>ИГРА ${num(i+1)}</small><span>${ic('arrow-up-right')}</span></div><h3>${name}</h3><p>${desc}</p><small>№ ${ns.join(', ')}</small></a>`}).join('')+'</div>'}
function home(){return `<section class="hero"><div><small class="tag">ПОДГОТОВКА К ЗАЧЁТУ</small><h1>Компьютерные<br>сети<span>_</span></h1><p>51 вопрос с ответами, 6 игр и тесты с разбором ошибок. От витой пары до HTTP.</p><div class="actions">${btn(state.last>1?'q/'+state.last:'learn',state.last>1?'Продолжить · № '+state.last:'Начать учиться')}${btn('games','К играм','gamepad-2','secondary')}</div></div><img src="hero.svg" alt="Пиксельный компьютер подключён к серверам"></section>
<div class="row"><h2>Игры <em>06</em></h2><a href="#games">Все игры ${ic('arrow-right')}</a></div>${cards([0,1,2])}
<div class="row"><h2>Теория <em>51</em></h2><a href="#learn">Все вопросы ${ic('arrow-right')}</a></div><div class="topics">${sections.map((s,i)=>`<a href="#topic/${i}"><strong>${num(i+1)}</strong>${s}${ic('chevron-right')}</a>`).join('')}</div>
<div class="panel"><h2>Готов к зачёту?</h2><p>Попробуй ответить вслух на 27 обязательных вопросов. Затем проверь остальные 24 и реши задачи на маски, MAC-адреса и выбор маршрута. Игры охватывают 16 вопросов. Для проверки всех тем пройди тест.</p>${btn('quiz','Пройти тест')}</div>`}
const filters={all:'Все',must:'★ Обязательные',fix:'С уточнениями',left:'Не изучены',errors:'Мои ошибки'}
function learn(){return `<h2>Теория</h2><p>51 вопрос из конспекта. Звёздочкой отмечены 27 обязательных.</p><div class="search"><input aria-label="Поиск по конспекту" type="search" placeholder="Номер, тема или протокол"><select aria-label="Раздел"><option value="-1">Все разделы</option>${sections.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')}</select></div><div class="actions">${Object.entries(filters).map(([v,s])=>'<button class="pill" data-v="'+v+'" onclick="filter=this.dataset.v;list()">'+s+'</button>').join('')}</div><div id="list"></div>`}
function list(){document.querySelectorAll('.pill').forEach(e=>e.classList.toggle('on',filter===e.dataset.v))
let qs=data.filter(q=>(section<0||section==q.section)&&({all:true,must:q.must,fix:notes.includes(q.n),left:!state.read.includes(q.n),errors:state.scores[q.n]===false}[filter])&&(/^№?\s*\d+$/.test(term)?q.n==term.replace('№','').trim():[q.title,...q.body,...q.test].join(' ').toLowerCase().includes(term.toLowerCase())))
$('#list').innerHTML='<p>Найдено '+qs.length+' из 51</p>'+qs.map(q=>`<a class="item" href="#q/${q.n}"><strong>${num(q.n)}</strong><div><small>${sections[q.section]} ${q.must?' <span>★</span>':''} ${state.read.includes(q.n)?' · Изучено':''} ${state.scores[q.n]===false?' · Повторить':''}</small>${esc(q.title)}</div>${ic('chevron-right')}</a>`).join('')+'<button class="pill" onclick="resetSearch();render()">Сбросить фильтры</button>';lucide.createIcons()}
function resetSearch(){term='';section=-1;filter='all'}
function explain(q){let r=q.ref;return '<p>'+esc(q.test[4])+'</p>'+(r?'<a class="ref" target="_blank" rel="noopener" href="'+(typeof r==='number'?'https://www.rfc-editor.org/rfc/rfc'+r+'.html':r)+'">'+(typeof r==='number'?'RFC '+r:q.n===6?'Fluke Networks':'Cisco')+' ↗</a>':'')}
function lesson(n){let q=data[n-1];state.last=n;save();let ids=games.flatMap((g,i)=>g[2].includes(n)?[i]:[])
return `<article><a class="back" href="#learn">← К списку вопросов</a><small>ВОПРОС ${num(n)} / 51　 ${q.must?'<span>★ ОБЯЗАТЕЛЬНЫЙ</span>':''}</small><h2>${esc(q.title)}</h2>
<aside><b>${notes.includes(n)?'Уточнение к конспекту':'Что запомнить'}</b>${q.quote?"<blockquote>В конспекте — «"+esc(q.quote)+"»</blockquote>":""}${explain(q)}</aside>
<h3>Ответ из конспекта</h3>${q.body.map(t=>'<p>'+esc(t)+'</p>').join('')}
${q.pic?'<figure><a href="'+q.pic+'" target="_blank"><img src="'+q.pic+'" alt="'+q.alt+'"></a><figcaption>'+q.alt+' · Нажми, чтобы увеличить</figcaption></figure>':''}
<div class="panel"><small>САМОПРОВЕРКА</small><div id="task"></div></div>
${ids.length?'<h3>Практика по теме</h3>'+cards(ids):''}
<div class="actions end">${n>1?btn('q/'+(n-1),'Назад','arrow-left','secondary'):''}<button class="btn primary" id="mark" onclick="mark(${n})">${state.read.includes(n)?'✓ Изучено':'Отметить изученным'}</button>${btn(n<51?'q/'+(n+1):'learn',n<51?'Дальше':'К списку','arrow-right','secondary')}</div></article>`}
function mark(n){let yes=state.read.includes(n);state.read=yes?state.read.filter(x=>x!==n):[...state.read,n];save();$('#mark').textContent=yes?'Отметить изученным':'✓ Изучено'}
function quiz(){return `<article><h2>Самопроверка</h2><p>По одному заданию на каждый вопрос. После ответа увидишь объяснение и ссылку на теорию.</p><div class="panel"><h3>Верно по темам　${good()} / 51</h3><p>Ошибок для повтора　${wrong().length}</p><div class="actions">${btn('run/ten','Случайные 10')}${btn('run/must','Обязательные · 27','star','secondary')}${btn('run/all','Все 51','list','secondary')}${wrong().length?btn('run/errors','Повторить ошибки','rotate-ccw','secondary'):''}</div></div></article>`}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function ask(q,single=false){locked=false;$('#task').innerHTML=(single?'':'<small>ЗАДАНИЕ '+(pos+1)+' / '+round.length+' · ВЕРНО '+points+'</small>')+'<h3>'+esc(q.test[0])+'</h3>'+shuffle([1,2,3]).map(i=>`<button class="choice" data-i="${i}" onclick="answer(this,${q.n},${single})">${esc(q.test[i])}</button>`).join('')+'<div id="why" aria-live="polite"></div>'}
function answer(el,n,single){if(locked)return;locked=true;let q=data[n-1],ok=el.dataset.i==1;state.scores[n]=ok;save();if(!single&&ok)points++
document.querySelectorAll('.choice').forEach(b=>{b.disabled=true;if(b.dataset.i==1)b.classList.add('right');else if(el===b)b.classList.add('bad')})
$('#why').innerHTML='<aside><b>'+(ok?'Верно!':'Правильный ответ — '+esc(q.test[1]))+'</b>'+explain(q)+'</aside>'+(single?'':`<div class="actions"><button class="btn primary" onclick="next()">${pos+1<round.length?'Дальше →':'Результат'}</button><a target="_blank" href="#q/${n}">Теория № ${n} ↗</a></div>`)}
function next(){scrollTo(0,0);if(++pos<round.length)ask(round[pos]);else $('#task').innerHTML='<h2>Верно '+points+' из '+round.length+'</h2><p>Повторить темы из этого теста</p><div class="chips">'+(chips(round.filter(q=>!state.scores[q.n]).map(q=>q.n))||'Нет ошибок')+'</div>'+btn('quiz','К тестам')}
function render(){let [page,val]=location.hash.slice(1).split('/'),i=Number(val);page=page||'home'
if(page==='topic'){resetSearch();section=i;page='learn';history.replaceState(null,'','#learn')}
let active=({q:'learn',run:'quiz',play:'games'})[page]||page
$('nav').innerHTML=['Главная','Теория','Игры','Тесты'].map((t,j)=>{let k=['home','learn','games','quiz'][j];return '<a class="'+(k===active?'active':'')+'" href="#'+k+'">'+t+'</a>'}).join('')
document.body.classList.toggle('playing',page==='play')
main.innerHTML=page==='learn'?learn():page==='q'&&data[i-1]?lesson(i):page==='games'?'<h2>Игры</h2><p>Выбери тренажёр. На телефоне нажимай на элементы или перетаскивай их.</p>'+cards():page==='play'&&games[i]?`<div class="gamebar"><a href="#games">← Игры</a><div class="chips">${chips(games[i][2])}</div></div><iframe title="${games[i][0]}" src="g${i}.html"></iframe>`:page==='quiz'?quiz():page==='run'?'<article class="panel" id="task"></article>':home()
if(page==='learn'){$('input').value=term;$('select').value=section;$('input').oninput=e=>{term=e.target.value.trim();list()};$('select').onchange=e=>{section=+e.target.value;list()};list()}
if(page==='q'&&data[i-1])ask(data[i-1],true)
if(page==='run'){round=shuffle(val==='must'?data.filter(q=>q.must):val==='errors'?wrong():data.slice()).slice(0,val==='ten'?10:51);pos=points=0;if(round.length)ask(round[0]);else main.innerHTML=quiz()}
progress();lucide.createIcons();scrollTo(0,0)}
window.onhashchange=render;render()
