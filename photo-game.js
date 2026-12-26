const photoGames=[
 ['Угадай устройство','Определи оборудование по разъёмам, индикаторам и маркировке.',[5,6,7,8,9,10,15,28]],
 ['Угадай кабель','Рассмотри экран, жилы и штекеры. Отличи оптику, коаксиал и разные виды витой пары.',[5,6,7]]
]
function photoPage(k){
 return `<article class="photolab"><a href="#games" class="back">← Все игры</a><small>ФОТОПРАКТИКА　·　${photoSets[k].length} ФОТО</small><h2>${photoGames[k][0]}</h2><p>${photoGames[k][1]}</p><div id="photoBoard"></div><dialog id="zoom"><form method="dialog"><button class="pill">Закрыть ×</button></form><img alt="Увеличенный снимок"></dialog><p class="tiny"><a target="_blank" href="photos/credits.txt">Фотографии Wikimedia Commons · Авторы и лицензии ↗</a></p></article>`
}
function photoStart(k){
 const board=$('#photoBoard'),pool=photoSets[k],zoom=$('#zoom')
 let deck,mode,index,points,wrong,retry,hinted,answered
 const button=(label,fn,cl='primary')=>{
  let b=document.createElement('button');b.textContent=label;b.className='btn '+cl;b.onclick=fn;return b
 }
 function menu(){
 board.innerHTML='<div class="panel"><h3>Выбери режим</h3><div class="actions"></div><p>За верный ответ получишь 2 очка, с подсказкой — 1. В конце можно повторить ошибки.</p></div>'
 board.querySelector('.actions').append(button('Назови по фото',()=>start(0)),button('Найди среди четырёх',()=>start(1),'secondary'))
 }
 function start(m,missed){
 mode=m;retry=!!missed;deck=shuffle((missed||pool).slice());index=points=0;wrong=[];show()
 }
 function source(d){
 return '<div class="tiny"><a href="'+d.link+'" target="_blank" rel="noopener">'+esc(d.title)+' ↗</a> · '+esc(d.author)+' · '+(d.url?'<a target="_blank" rel="noopener" href="'+d.url+'">'+esc(d.license)+'</a>':esc(d.license))+'</div>'
 }
 function show(){
 const q=deck[index];hinted=answered=false
 const twisted=d=>d.name.includes('Витая пара'),patch=d=>d.name.includes('8P8C')

 let unique=[q]
 for(const d of shuffle(pool.slice())){
  if(unique.some(o=>o.name===d.name||twisted(o)&&patch(d)||patch(o)&&twisted(d)))continue
  unique.push(d)
  if(unique.length===4)break
 }
 const variants=shuffle(!mode&&twisted(q)?[q,...[...new Set(pool.filter(twisted).map(v=>v.name))].filter(name=>name!==q.name).map(name=>pool.find(v=>v.name===name)),{name:'Витая пара U/FTP'}]:unique)
 board.innerHTML='<div class="pichead"><small>'+(index+1)+' / '+deck.length+'　·　'+points+' ОЧК.</small><button class="pill" id="picExit">Режимы</button></div><progress max="'+deck.length+'" value="'+index+'"></progress><h3>'+(mode?'Найди на фото — '+q.name:(twisted(q)?'Какой тип экранирования у витой пары?':k?'Какой кабель на фото?':'Что на фото?'))+'</h3><div id="picGrid" class="'+(mode?'findGrid':'')+'"></div><div class="actions" id="aid"></div><div id="picAnswers" class="options"></div><div aria-live="polite" id="picResult"></div>'
 $('#picExit').onclick=menu
 function showZoom(d){zoom.querySelector('img').src=d.src;zoom.showModal()}
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
 for(const [j,d] of (mode?variants:[q]).entries()){
  const wrap=document.createElement('div')
  wrap.className='snap'
  const img=document.createElement('img');img.src=d.src;img.alt='Снимок '+(j+1)
  let pick=button('',()=>mode?choose(j):showZoom(d),'photoPick')
  pick.append(img);wrap.append(pick)
  if(mode)wrap.append(button('Увеличить',()=>showZoom(d),'magnify'))
  $('#picGrid').append(wrap)
 }
 const help=button('Подсказка −1',()=>{hinted=true;help.replaceWith(Object.assign(document.createElement('p'),{textContent:q.hint}))},'secondary')
 $('#aid').append(help)
 if(!mode){
 $('#aid').append(button('Увеличить',()=>showZoom(q),'secondary'))
 variants.forEach((v,j)=>$('#picAnswers').append(button(v.name,()=>choose(j),'choice')))
 }
 function choose(j){
 if(answered)return;answered=true
 const ok=variants[j]===q
 if(ok)points+=hinted?1:2;else wrong.push(q)
 help.remove()
 $('#photoBoard progress').value=index+1
 const choices=mode?document.querySelectorAll('.photoPick'):document.querySelectorAll('#picAnswers button')
 choices.forEach((b,i)=>{
 b.disabled=true
 if(variants[i]===q)b.classList.add('right');else if(i===j)b.classList.add('bad')
 if(mode){let label=document.createElement('b');label.textContent=variants[i].name;b.parentNode.append(label)}
 })
 const panel=$('#picResult')
 panel.innerHTML='<aside><b>'+(ok?'Верно! +'+(hinted?1:2):'Правильный ответ — '+q.name)+'</b><p>'+q.why+'</p><a class="ref" target="_blank" href="#q/'+q.n+'">Теория № '+q.n+' ↗</a></aside>'
 panel.append(button(index+1===deck.length?'Результат':'Следующее фото →',()=>{if(++index<deck.length)show();else finish()}))
 panel.insertAdjacentHTML('beforeend',source(q))
 panel.scrollIntoView({block:'nearest'})
 }
 board.scrollIntoView({block:'start'})
 }
 function finish(){
 if(!retry){state.best??={};state.best[25+k]=Math.max(state.best[25+k]||0,Math.round(100*points/(deck.length*2)));save()}
 board.innerHTML='<div class="panel"><h2>'+points+' из '+(2*deck.length)+' очков</h2><p>Верных ответов — '+(deck.length-wrong.length)+' из '+deck.length+'.</p><div class="actions"></div></div>'
 const actions=board.querySelector('.actions')
 if(wrong.length)actions.append(button('Повторить ошибки · '+wrong.length,()=>start(mode,wrong)))
 actions.append(button('Выбрать режим',menu,'secondary'))
 scrollTo(0,0)
 }
 menu()
}
