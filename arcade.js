const arcade=[
 ['Кабельная бригада','Соедини узлы, замкни кольцо и проверь сеть на обрыв.',[2,16]],
 ['Пакетный экспресс','Переключай выходы роутера, пока пакет летит к развилке.',[21,26,28]],
 ['Собери поток TCP','Расставь сегменты по SEQ, найди дубликат и запроси потерю.',[38,39,40]],
 ['Пульт VLAN','Настрой порты двух коммутаторов и посмотри, куда дойдёт broadcast.',[15,18]]
]
let frameId,arcVersion=0
function stopArc(){cancelAnimationFrame(frameId);arcVersion++;document.onkeydown=null}
function arcadePage(i){
 return '<article class="arc"><a href="#games" class="back">← Все игры</a><h2>'+arcade[i][0]+'</h2><div id="board"></div><div class="chips">'+chips(arcade[i][2])+'</div></article>'
}
const control=(id,title,cls='secondary')=>'<button class="btn '+cls+'" id="'+id+'">'+title+'</button>'
function watch(id,fn){$('#'+id).onclick=fn}
function startArc(i){
 const scene=$('#board'),generation=arcVersion
 function score(v){state.best??={};state.best[i+21]=Math.max(v,state.best[i+21]||0);save()}
 function win(title,text,callback,last=false){
  $('#note').innerHTML='<aside><b>'+title+'</b><p>'+text+'</p>'+control('proceed',last?'Ещё раз':'Следующий уровень →','primary')+'</aside>'
  watch('proceed',()=>{callback();scene.scrollIntoView({block:'start'})})
  $('#note').scrollIntoView({block:'nearest'})
 }
 let level=0
 function cables(){
 const tasks=[
 ['Звезда','Выбери любой центр и подключи к нему остальные узлы.',5,4],
 ['Кольцо','Каждому узлу нужны два соседа. Собери единый замкнутый контур.',6,6],
 ['Дерево','Построй связную сеть без циклов с двумя точками ветвления. У каждой минимум три соседа.',6,5],
 ['Ячеистая (частичная)','Используй 7 кабелей на 6 узлов. После обрыва любого кабеля все узлы должны остаться на связи.',6,7],
 ['Полносвязная','Соедини каждую пару устройств напрямую.',5,10]]
 let [name,goal,n,max]=tasks[level],edges=[],sel=-1,done=false
 let pts=shuffle([[16,19],[76,12],[88,62],[49,85],[12,71],[48,44]].slice(0,n))
 scene.innerHTML='<small>МОНТАЖ '+(level+1)+' / 5</small><h3>'+name+'</h3><p>'+goal+'</p><div class="mat" id="wires"></div><div id="led"></div><p class="tiny">Коснись двух узлов подряд, чтобы проложить или убрать кабель. Пересечение линий без узла не создаёт соединение.</p><div class="actions">'+control('erase','Сброс')+control('testLink','Проверить сеть','primary')+'</div><div id="note" role="status"></div>'
 function reach(skip=-1){
 let active=new Set([0])
 for(let pass=0;pass<n;pass++)edges.forEach(([a,b],j)=>{if(j!==skip&&(active.has(a)||active.has(b))){active.add(a);active.add(b)}})
 return active
 }
 function paint(broken=-1){
 const connected=reach(broken)
 $('#wires').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+edges.map(([a,b],j)=>'<line x1="'+pts[a][0]+'" y1="'+pts[a][1]+'" x2="'+pts[b][0]+'" y2="'+pts[b][1]+'" stroke="'+(broken===j?'#ff8088':'#ab9bff')+'" stroke-width="1" '+(broken===j?'stroke-dasharray="2 2"':'')+'/>').join('')+'</svg>'+pts.map(([x,y],j)=>'<button class="jack '+(sel===j?'pick':connected.has(j)?'lit':'')+'" style="left:'+x+'%;top:'+y+'%">'+String.fromCharCode(65+j)+'</button>').join('')
 $('#led').innerHTML='Кабели '+edges.length+' / '+max+'　 •　 Связь с A　'+connected.size+' / '+n
 document.querySelectorAll('.jack').forEach((el,j)=>el.onclick=()=>{
 if(done)return
 $('#note').textContent=''
 if(sel<0)sel=j
 else{
 if(sel!==j){
 let k=edges.findIndex(e=>e.includes(sel)&&e.includes(j))
 if(k>=0)edges.splice(k,1)
 else if(edges.length<max)edges.push([sel,j])
 else $('#note').textContent='Кабели закончились. Убери одну связь.'
 }
 sel=-1
 }
 paint()
 })
 }
 watch('erase',cables)
 watch('testLink',()=>{
 if(done)return
 let degrees=pts.map((_,j)=>edges.filter(e=>e.includes(j)).length),missing=edges.findIndex((e,j)=>reach(j).size<n)
 let msg=reach().size<n?'Часть сети недоступна из A. Соедини отдельные группы.':edges.length!==max?'По условию нужно использовать '+max+' кабелей.':level===0&&!degrees.includes(n-1)?'У центра должны быть прямые линии ко всем остальным.':level===1&&degrees.some(x=>x!==2)?'Проверь узел '+String.fromCharCode(65+degrees.findIndex(x=>x!==2))+'. Нужны ровно две линии.':level===2&&degrees.filter(x=>x>=3).length<2?'Найди второе место для ветвления.':level===3&&missing>=0?'Красная линия — единственный путь к части сети. Перенеси одну из избыточных связей.':''
 if(msg){if(level===3&&missing>=0)paint(missing);$('#note').textContent=msg;return}
 done=true;sel=-1;paint();score((level+1)*20)
 win('Сеть работает!', ['Отказ центрального узла нарушит работу всей звезды.','Есть цикл. Между коммутаторами Ethernet здесь понадобится защита от петель, например STP.','Для шести узлов хватило пяти линий. Обрыв любой разделит дерево.','Симулятор отключил каждую линию по очереди. Во всех случаях сохранился обходной путь.','Пять узлов, десять линий. Каждую пару считаем один раз.'][level],()=>{level=(level+1)%5;cables()},level===4)
 })
 paint()
 }
 function express(){
 cancelAnimationFrame(frameId)
 let points=0,attempt=0,phase='ready',speed=1,start,chosen=-1,answer,ip
 const routes=['0.0.0.0/0','10.0.0.0/8','10.4.0.0/16']
 scene.innerHTML='<p>Выбери самый длинный подходящий префикс до развилки. Можно переключать выход до последнего момента.</p><div id="led"></div><div class="mat race"><svg viewBox="0 0 300 210" preserveAspectRatio="none"><path d="M150 0V113M150 113L50 185V210M150 113V210M150 113L250 185V210" stroke="#66708b" stroke-width="4" fill="none" stroke-dasharray="5 3"/><circle cx="150" cy="113" r="13" fill="#b5fa70"/></svg><b id="parcel">IP</b></div><div class="ports">'+routes.map((s,j)=>'<button class="gate">'+(j+1)+'<br>'+s+'</button>').join('')+'</div><div id="note" role="status"></div><div class="actions">'+control('launch','Старт','primary')+control('pace','Без таймера')+'</div>'
 const led=()=>$('#led').textContent='Доставлено '+points+' / 10　　 Пакет '+(attempt+1)+' / 10'
 function toggle(j){if(phase!=='go')return;chosen=j;document.querySelectorAll('.gate').forEach((b,k)=>b.classList.toggle('picked',j===k));if(!speed)dispatch()}
 document.querySelectorAll('.gate').forEach((b,j)=>b.onclick=()=>toggle(j))
 document.onkeydown=e=>{if(['1','2','3'].includes(e.key))toggle(+e.key-1)}
 function move(x,y){$('#parcel').style.left=x+'%';$('#parcel').style.top=y+'%'}
 function step(t){
 if(generation!==arcVersion||phase!=='go')return
 let f=Math.min(1,(t-start)/(6500-attempt*360))
 move(50,10+44*f)
 if(f<1)frameId=requestAnimationFrame(step);else dispatch()
 }
 function dispatch(){
 phase='result';let correct=chosen===answer
 if(correct)points++
 move(chosen<0?50:[20,50,80][chosen],chosen<0?54:88)
 $('#parcel').style.background=correct?'#b6fa70':'#ff9199'
 document.querySelectorAll('.gate')[answer].classList.add('right')
 led();attempt++
 const reason=['Подходит только маршрут по умолчанию.','Совпал первый октет 10. Для /16 нужен второй октет 4.','Совпали 10 и 4. Префикс /16 точнее, чем /8 и /0.'][answer]
 $('#note').textContent=(correct?'Доставлено. ':chosen<0?'Время вышло. ':'Мимо. ')+reason
 $('#launch').disabled=false;$('#launch').textContent='Следующий пакет →'
 if(attempt===10){score(points*10);$('#launch').hidden=true;$('#pace').hidden=true;win('Доставлено '+points+' из 10',reason,express,true)}
 }
 watch('launch',()=>{
 phase='go';chosen=-1;answer=rand(0,2);ip=[192,10,10][answer]+'.'+[168,rand(10,250),4][answer]+'.'+rand(1,254)+'.'+rand(1,254)
 $('#parcel').textContent=ip;$('#parcel').style.background='#c3aeff';$('#note').textContent='';$('#launch').disabled=true;$('#pace').disabled=true
 document.querySelectorAll('.gate').forEach(b=>b.classList.remove('picked','right'))
 led();move(50,10);start=performance.now();if(speed)frameId=requestAnimationFrame(step)
 })
 watch('pace',()=>{speed=1-speed;$('#pace').textContent=speed?'Без таймера':'Включить таймер'})
 led();move(50,10)
 }
 function stream(){
 let size=level+4,base=rand(10,50)*100,count=0,received=0,next=base,errors=0
 let segments=Array.from({length:size},(_,i)=>{let len=rand(1,5)*25;let seg={seq:next,len};next+=len;return seg})
 let lost=level?rand(1,size-2):-1,duplicate=level===2
 let packets=shuffle(segments.filter((_,i)=>i!==lost))
 if(duplicate)packets.push({...segments[0]})
 shuffle(packets)
 scene.innerHTML='<small>ПРИЁМНИК TCP　'+(level+1)+' / 3</small><p>Нажимай на сегменты в порядке байтов. В этой модели приёмник держит пришедшие блоки в буфере. Собери непрерывный поток. '+(level?'Один блок потерян. ':'')+(duplicate?'Ещё один продублирован.':'')+'</p><div class="mat buffer"><small>СЛЕДУЮЩИЙ БАЙТ</small><h2 id="ack"></h2><div id="progressBar"></div></div><div id="pile"></div><div class="actions">'+control('resend','Запросить повтор')+control('discard','Убрать дубликат')+'</div><div id="note" role="status"></div>'
 function draw(){
 $('#ack').textContent='ACK '+(segments[count]?.seq??next)
 $('#progressBar').innerHTML=segments.map((s,i)=>'<div style="flex:'+s.len+'" class="'+(i<count?'got':'')+'"></div>').join('')
 $('#pile').innerHTML=packets.map(s=>'<button class="chip"><b>SEQ '+s.seq+'</b><br>'+s.len+' Б</button>').join('')
 document.querySelectorAll('.chip').forEach((b,j)=>b.onclick=()=>{
 let s=packets[j],target=segments[count]?.seq??next
 if(s.seq!==target){errors++;$('#note').textContent=s.seq<target?'Эти байты уже приняты. Убери дубликат.':'До этого сегмента не хватает байтов. Найди SEQ '+target+' или запроси повтор.';return}
 count++;packets.splice(j,1);$('#note').textContent=s.seq+' + '+s.len+' = '+(s.seq+s.len)+'. ACK продвинулся.';draw()
 })
 $('#resend').disabled=lost<0;$('#discard').disabled=!duplicate
 if(!packets.length&&count===size){score(Math.round((level+1)*100/3));win('Поток собран · '+(next-base)+' Б','Финальный ACK '+next+'. Ошибочных действий — '+errors+'. Повторно полученные байты не увеличивают ACK.',()=>{level=(level+1)%3;stream()},level===2)}
 }
 watch('resend',()=>{if(lost!==count){errors++;$('#note').textContent='Сегмент с текущим ACK уже есть в буфере.';return}packets.push(segments[lost]);lost=-1;$('#note').textContent='Отправитель повторил недостающий сегмент.';draw()})
 watch('discard',()=>{let idx=packets.findIndex(s=>s.seq<(segments[count]?.seq??next));if(idx<0){$('#note').textContent='Сначала прими первую копию.';return}packets.splice(idx,1);duplicate=false;$('#note').textContent='Дубликат отброшен. ACK прежний.';draw()})
 draw()
 }
 function vlanPanel(){
 const names=['A','B','C','D'],vlan=[10,20,30],goals=[[10,20,10,20],[20,10,10,20],[30,20,20,30]],target=goals[level]
 let ports=[10,10,10,10],trunk=new Set(),hits=0
 scene.innerHTML='<small>ДВА КОММУТАТОРА · '+(level+1)+' / 3</small><p>Подключи рабочие места к нужным VLAN. Нажатие на ПК меняет access-порт. На транке включи только сети из задания.</p><div id="goal"></div><div id="switches" class="mat"></div><div id="trunk" class="actions"></div><p class="tiny">Выбери VLAN для транка. Затем отправь широковещательный кадр из A и проверь все порты.</p><div class="actions">'+control('ping','Broadcast из A')+control('verify','Проверить','primary')+'</div><div id="note" role="status"></div>'
 $('#goal').textContent=names.map((a,j)=>a+' → '+target[j]).join('　')
 function draw(){
 $('#switches').innerHTML='<svg viewBox="0 0 300 240" preserveAspectRatio="none"><path d="M70 30V210M230 30V210M70 120H230" stroke="#8591ad" stroke-width="3"/><path d="M70 120H230" stroke="#b6fa70" stroke-width="'+(trunk.size?4:0)+'" stroke-dasharray="7 3"/></svg>'+names.map((a,j)=>'<button class="pc v'+ports[j]+'" style="left:'+(j<2?23:77)+'%;top:'+(j%2?84:16)+'%">'+a+' · '+ports[j]+'</button>').join('')+'<b class="sw">SW1</b><b class="sw other">SW2</b>'
 $('#trunk').innerHTML=vlan.map(v=>'<button class="pill '+(trunk.has(v)?'on':'')+'">VLAN '+v+'</button>').join('')
 document.querySelectorAll('.pc').forEach((b,j)=>b.onclick=()=>{ports[j]=vlan[(vlan.indexOf(ports[j])+1)%3];$('#note').textContent='';draw()})
 document.querySelectorAll('#trunk button').forEach((b,j)=>b.onclick=()=>{let v=vlan[j];trunk.has(v)?trunk.delete(v):trunk.add(v);$('#note').textContent='';draw()})
 }
 watch('ping',()=>{
 draw();let dest=[]
 document.querySelectorAll('.pc').forEach((b,j)=>{if(j&&ports[j]===ports[0]&&(j<2||trunk.has(ports[0]))){dest.push(names[j]);b.classList.add('pulse')}})
 $('#note').textContent='Кадр из VLAN '+ports[0]+' получили '+(dest.join(', ')||'— никто')+'. '+(!trunk.has(ports[0])?'Транк не пропускает эту VLAN.':'Кадр прошёл через транк.')
 })
 watch('verify',()=>{
 let j=ports.findIndex((v,j)=>v!==target[j])
 if(j>=0){$('#note').textContent='Порт '+names[j]+' сейчас в VLAN '+ports[j]+'. Нужна VLAN '+target[j]+'.';return}
 if(target.some(v=>!trunk.has(v))||trunk.size!==2){$('#note').textContent='На транке должны быть разрешены ровно две VLAN рабочих мест.';return}
 score(Math.round((level+1)*100/3));scene.querySelectorAll('button').forEach(b=>b.disabled=true)
 win('Связь настроена','У A и '+names[target.indexOf(target[0],1)]+' один широковещательный домен. Между разными VLAN потребуется маршрутизация.',()=>{level=(level+1)%3;vlanPanel()},level===2)
 })
 draw()
 }
 ;[cables,express,stream,vlanPanel][i]()
}
