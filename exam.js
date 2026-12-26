const versions=[[1,6,13,19,24,30,37,45],[3,7,11,16,23,32,41,50],[5,9,12,20,25,29,36,48]]
const prompts=`
2|Все ПК подключены к одному хабу. Назови физическую и логическую топологии и объясни работу хаба.|Физически это звезда. Логически получается шина, потому что хаб повторяет сигнал на остальных портах.|звезда=звезд,общая шина=шин/общ.*сред,повторение сигнала=повтор/ретрансл/на все/всем/остальн
10|Как запитать IP-камеру без розетки питания рядом с ней? Назови технологию и два возможных источника.|PoE передаёт питание по кабелю Ethernet. Источником может быть PoE-коммутатор или инжектор.|PoE=poe/power over ethernet,коммутатор=коммутатор/свитч/switch,инжектор=инжектор/injector
15+18|Коммутатор принял кадр в VLAN 10. MAC назначения неизвестен. Что запомнит коммутатор и где разошлёт копии?|Коммутатор свяжет MAC источника с входным портом в VLAN 10. Копии уйдут на остальные разрешённые порты VLAN 10, кроме входного.|MAC источника=источник/отправител/исходн,ограничение VLAN 10=10/этой vlan/той же/своей vlan,исключение входа=кроме/исключ/остальн/за вычетом
21+22|Для 192.168.9.103/27 выпиши по порядку последние октеты адреса сети, broadcast и число доступных адресов узлов.|Сеть .96, broadcast .127, для хостов остаётся 30 адресов. Остаётся 5 бит, шаг 32.|сеть 96=#96,broadcast 127=#127,30 узлов=#30
34|Назови два состояния OSPF после первого Hello без собственного ID и после обнаружения своего ID. Почему два DROther могут дальше не идти?|Сначала Init, затем 2-Way. В общей Ethernet-сети DROther формируют полную смежность с DR и BDR. Друг с другом они остаются в 2-Way.|Init=init/инит,2-Way=2.?way/two.?way/двусторон,роль DR=~dr/выделенн,резервный BDR=bdr/резервн
39|TCP ждёт 500. Пришли байты 500–599 и 700–799. Какие ACK будут до и после повтора 600–699, если второй блок сохранён? Запиши два числа по порядку.|ACK 600 указывает на разрыв. После его заполнения непрерывно получены байты до 799 включительно, поэтому ACK 800.|первый ACK 600=#600,следующий ACK 800=#800
47|Кэш пуст. Как резолвер ищет IPv4 для www.example.org? Назови три типа серверов по порядку и тип записи.|Корневой сервер направляет к серверу зоны org, тот — к авторитетному серверу example.org. У него резолвер запрашивает запись A.|корень=корн/root,зона верхнего уровня=верхн/tld/org,авторитетный сервер=авторитет/авторитат/authoritative,запись A=~a/запис.* а$
4|Как упаковывается запрос HTTP/1.1 при передаче через TCP, IPv4 и Ethernet? Назови три PDU по порядку.|Данные запроса попадают в сегмент TCP, затем в пакет IPv4, затем в кадр Ethernet.|сегмент=сегмент/segment,пакет=пакет/packet/дейтаграм/датаграм,кадр=кадр/фрейм/frame
8|Какие три диапазона поддерживает Wi-Fi 6E и какой из них добавлен к Wi-Fi 6? Запиши частоты в порядке возрастания, новой укажи последнюю.|Диапазоны 2,4 ГГц, 5 ГГц и 6 ГГц. Дополнительный диапазон 6E — 6 ГГц.|2.4 ГГц=2[.,]4,5 ГГц=#5,6 ГГц=#6
17|В одной VLAN у мостов одинаковый приоритет. Кто станет корнем? Как некорневой мост выбирает RP?|При равном приоритете выигрывает меньший MAC. Корневым становится порт с минимальной суммарной стоимостью пути до корня.|меньший MAC=mac,стоимость пути=стоим/cost/метрик,минимум=миним/меньш/низш
26+28|Для 10.1.2.3 установлены 10.0.0.0/8 и 10.1.0.0/16. Какой префикс выберет роутер и что произойдёт с TTL?|Победит /16 как самый длинный совпавший префикс. TTL при пересылке уменьшится минимум на один.|префикс 16=#16,длина префикса=длин/точн/специф/совпад/больше бит,уменьшение TTL=уменьш/сниз/убав/минус/декрем/- *1
35|Как BGP связывает автономные системы? Укажи транспорт, порт и атрибут для обнаружения петли AS.|eBGP передаёт маршруты между автономными системами через TCP 179. Если собственный ASN найден в AS_PATH, обычная проверка отклоняет путь.|TCP=tcp,179=#179,AS_PATH=as[ _-]?path/спис.*автоном/путь.*автоном
38|Рукопожатие TCP без данных. Клиент отправил SYN с SEQ 120, сервер выбрал SEQ 700. Каковы флаги второго сегмента и значения ACK во втором и третьем? Числа укажи по порядку.|Сервер отвечает SYN+ACK с ACK 121. Клиент отправляет ACK 701. Каждый SYN занимает одну позицию.|SYN=syn,ACK=ack,121=#121,701=#701
46+51|Чем различаются FTPS и SFTP? Что защищает каждый протокол и какой обычный порт у SFTP?|FTPS защищает FTP с помощью TLS. SFTP работает через SSH, обычно по TCP 22.|TLS=tls,SSH=ssh,порт 22=#22
14|Назови алгоритмы доступа для полудуплексного Ethernet и Wi-Fi. Что каждый делает с коллизиями?|CSMA/CD обнаруживает коллизию во время передачи. CSMA/CA снижает вероятность коллизии заранее с помощью прослушивания и случайной отсрочки.|CSMA/CD=csma.?cd/кд,обнаружение=обнаруж/выяв/детект,CSMA/CA=csma.?ca/ка,предотвращение=избег/предотвр/предупр/снижа/отсроч/предотв/избеж
27+33|Есть прямой путь стоимостью 9 и путь через два канала стоимостью 2 и 3. Какой выберет внутризонный OSPF и какой RIP при обычных метриках? Объясни.|OSPF выберет путь через два канала, сумма cost равна 5. RIP предпочитает прямой путь с меньшим числом переходов.|OSPF=ospf,сумма 5=#5/пять,RIP=rip,прямой путь=прям/один переход/1 переход/меньше хоп
31|RIPv2 по RFC 2453. После последнего обновления тишина. Через сколько секунд маршрут недействителен, какую метрику получает и через сколько ещё секунд удаляется? Запиши три числа по порядку.|Через 180 с без обновлений метрика становится 16. Запись хранится ещё 120 с для объявления недоступности.|180 секунд=#180,метрика 16=#16,ещё 120 секунд=#120
40|Уже отправлены кадры 1–5. Потерян только №3. Назови в порядке Go-Back-N и Selective Repeat количество повторных передач. Почему оно разное?|Go-Back-N повторяет 3 кадра с третьего по пятый. Selective Repeat повторяет 1 потерянный кадр, поскольку последующие сохранены в буфере.|три кадра=#3/три,один кадр=#1/один,роль буфера=буфер/сохран/запом/хран/принят
43|Как называется архитектура, где узлы скачивают и раздают файлы? Назови одно преимущество и один риск.|В P2P равноправные участники делят нагрузку раздачи. Если владелец единственной копии отключится, файл станет недоступен.|P2P=p2p/одноранг/peer,преимущество=нагруз/масштаб/скорост/распредел/без сервер/ресурс/нет един,риск=отключ/доступ/контрол/безопас/уход/завис/риск/сложн
44|Сравни HTTP/2 и HTTP/3 по транспорту. Почему потеря данных одного потока может меньше влиять на другие в HTTP/3?|HTTP/2 использует один поток TCP. HTTP/3 использует QUIC поверх UDP. Независимая доставка по потокам позволяет другим потокам продолжать работу.|TCP=tcp,QUIC=quic,UDP=udp,независимость потоков=независ/отдельн/не блок/не жд/не завис/паралл/раздельн
42+49|Как письмо идёт от почтового клиента до другого почтового сервера? Назови протокол, обычный порт submission, запись DNS для поиска получателя и межсерверный порт.|Клиент отправляет письмо через SMTP на TCP 587. Сервер ищет MX домена получателя и передаёт письмо следующему серверу через SMTP на TCP 25.|SMTP=smtp,порт 587=#587,MX=mx,порт 25=#25
`.trim().split('\n').map(l=>{let [ids,title,sample,keys]=l.split('|');return {ids:ids.split('+').map(Number),title,sample,keys:keys.replace('2[.,]4','2[.]4').split(',').map(p=>p.split('='))}})
function paper(v){
 let a=versions[v].map(n=>({ids:[n],title:data[n-1].test[0],choices:data[n-1].test.slice(1,4),sample:data[n-1].test[4]}))
 let b=prompts.slice(v*7,v*7+7)
 return a.flatMap((x,i)=>b[i]?[x,b[i]]:[x])
}
let versionNo,items,answers,orders,at,examDone
function examMenu(){return '<article><h2>Итоговый зачёт</h2><p>Три варианта охватывают все 51 вопрос. В каждом 8 заданий с выбором и 7 письменных. Разбор станет доступен после сдачи. Черновики сохраняются на этом устройстве.</p><aside>После сдачи можно бесплатно включить смысловую проверку MiniLM. При первом запуске загрузится около 145 МБ. Ответы остаются на устройстве. Задания на числа проверяются сразу.</aside>'+versions.map((v,i)=>'<div class="panel"><h3>Вариант '+(i+1)+'</h3><div class="actions">'+btn('exam/'+i,state.papers?.[i]?.done?'Разбор · '+pointsText(state.papers[i].score)+' из 15':state.papers?.[i]?'Продолжить':'Начать')+'</div></div>').join('')+'</article>'}
function openExam(i,again=false){
 versionNo=i;items=paper(i);state.papers??={}
 if(again)delete state.papers[i]
 let draft=state.papers[i];at=draft?.at||0;answers=draft?.answers||Array(15).fill('');orders=draft?.orders||items.map(()=>shuffle([0,1,2]));examDone=draft?.done||false
 return '<article id="paper"></article>'
}
function storePaper(score){state.papers[versionNo]={reviews:state.papers[versionNo]?.reviews,at,answers,orders,done:examDone,score};save()}
function examPage(){
 if(examDone)return report()
 let q=items[at]
 $('#paper').innerHTML='<a href="#exam" class="back">← Варианты</a><small>ВАРИАНТ '+(versionNo+1)+'　 •　 '+(at+1)+' / 15</small><div class="numbers">'+items.map((_,i)=>'<button aria-label="Задание '+(i+1)+'" class="'+(i===at?'now':answers[i]!==''?'filled':'')+'" onclick="goItem('+i+')">'+(i+1)+'</button>').join('')+'</div><h3>'+esc(q.title)+'</h3><p>'+(q.choices?'Выбери один ответ':'Можно кратко, своими словами. Ответь на каждую часть вопроса.')+'</p>'+(q.choices?orders[at].map(i=>'<button class="choice '+(answers[at]===i?'picked':'')+'" onclick="answers[at]='+i+';storePaper();examPage()">'+esc(q.choices[i])+'</button>').join(''):'<textarea aria-label="Письменный ответ" maxlength="1600" rows="6" placeholder="Твой ответ…" oninput="answers[at]=this.value;storePaper()">'+esc(answers[at])+'</textarea>')+'<div class="actions end"><button class="btn secondary" onclick="goItem('+Math.max(0,at-1)+')">Назад</button>'+(at<14?'<button class="btn primary" onclick="goItem('+(at+1)+')">Дальше →</button>':'<button class="btn primary" onclick="submitExam()">Сдать вариант</button>')+'</div><p id="missing"></p>'
}
function goItem(i){at=i;storePaper();examPage();scrollTo(0,0)}
function submitExam(){
 let empty=answers.flatMap((a,i)=>String(a).trim()===''?[i+1]:[])
 if(empty.length){$('#missing').innerHTML='Остались пустые задания № '+empty.join(', ')+'. <button class="pill" onclick="goItem('+(empty[0]-1)+')">Вернуться</button> <button class="pill" onclick="report()">Сдать с пропусками</button>';return}
 report()
}
function pointsText(x){return Number(x.toFixed(2)).toLocaleString('ru-RU')}
function credit(r){
 if(!r)return 0
 if(r.ok)return 1
 if(!r.ai||r.issue||!r.found?.length||!r.missing?.length)return 0
 return r.found.length/(r.found.length+r.missing.length)
}
function report(){
 examDone=true;let score=0,choiceScore=0,pending=0
 const reviews=state.papers[versionNo]?.reviews||{}
 let html=items.map((q,i)=>{
 let a=answers[i],n=q.ids[0],blank=String(a).trim()===''
 let r=q.choices?{ok:a===0}:blank?{ok:false}:numeric[n]?numbersOnly(n,a):reviews[i]
 if(!r)pending++
 if(r?.ai&&r.revision!==5){
   const semantic=r.semantic||r.found||[]
   r=reviews[i]={...assess(n,a,semantic),semantic,revision:5}
 }
 let pts=credit(r)
 score+=pts
 if(r?.ok&&q.choices)choiceScore++
 const label=blank?'ПРОПУСК':!r?'ЖДЁТ ПРОВЕРКИ':r.ok?'ВЕРНО':pts>0?'ЧАСТИЧНО ВЕРНО · '+r.found.length+' ИЗ '+(r.found.length+r.missing.length)+' · +'+pointsText(pts):'СТОИТ УТОЧНИТЬ'
 return '<section class="panel"><small>'+(i+1)+' / 15 · '+label+'</small><h3>'+esc(q.title)+'</h3><p>Твой ответ — '+esc((q.choices?q.choices[a]:a)||'пропуск')+'</p>'+
 (r?.summary?'<p style="color:var(--lime)">'+esc(r.summary)+'</p>':'')+
 (r?.found?.length&&!r.summary&&!r.issue?'<b>Что удалось передать</b><ul>'+r.found.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
 (r?.missing?.length&&!r.issue?'<b class="warn">Что добавить к ответу</b><ul>'+r.missing.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
 (r?.issue?'<p class="warn">'+esc(r.issue)+'</p>':'')+
 '<aside><b>'+(q.choices?esc(q.choices[0]):'Как ответить на зачёте')+'</b><p>'+esc(q.sample)+'</p></aside>'+
 (!q.choices?(!r?.ok&&!r?.summary?'<p>'+tips[n]+'</p>':'')+'<button class="pill" onclick="revise('+i+',this)">Улучшить ответ</button>':'')+'<div class="chips">'+chips(q.ids)+'</div></section>'
 }).join('')
 storePaper(score)
 $('#paper').innerHTML='<a class="back" href="#exam">← К вариантам</a><h2>Вариант '+(versionNo+1)+' · '+pointsText(score)+' / '+(15-pending)+'</h2><p>Верных ответов с выбором — '+choiceScore+' из 8. Баллы за письменные ответы — '+pointsText(score-choiceScore)+' из '+(7-pending)+'. '+(pending?'Ожидают смысловой проверки — '+pending+'. Они пока не входят в оценку.':'')+'</p>'+
 (pending?`<aside><b>Смысловая проверка · MiniLM</b><p>Бесплатно, без регистрации. При первом запуске браузер загрузит модель с Hugging Face и файлы для её работы (около 145 МБ). Ответы останутся на этом устройстве.</p><button id="aiStart" class="btn primary" onclick="runReview()">Проверить нейросетью</button> <button id="cancelReview" class="pill" hidden onclick="stopReview();report()">Отменить</button><p role="status" id="aiStatus"></p></aside>`:'')+
 '<p>В письменных ответах каждый раскрытый тезис даёт долю балла. При противоречии или ошибке в расчёте балл не начисляется. Оценка ориентировочная. Проверка сочетает сравнение смысла с проверкой фактов, ролей и порядка. Возможны ошибки, особенно в нестандартных формулировках. Числа и порядок в расчётах проверяются отдельно. Образцы и советы составлены заранее.</p><button class="pill" onclick="if(confirm(\'Заменить ответы этого варианта новой попыткой?\')){stopReview();openExam(versionNo,true);storePaper();examPage()}">Пройти заново</button>'+html
 scrollTo(0,0)
}

function revise(i,button){
 if($('#aiStart')?.disabled)return
 const q=items[i],edit=document.createElement('div')
 edit.innerHTML='<textarea aria-label="Исправленный ответ" rows="5" maxlength="1600"></textarea><div class="actions"><button class="btn primary">Сохранить ответ</button><button class="pill">Отмена</button></div>'
 const t=edit.querySelector('textarea');t.value=answers[i]
 button.hidden=true;button.after(edit);t.focus()
 edit.querySelector('.pill').onclick=()=>{edit.remove();button.hidden=false}
 edit.querySelector('.primary').onclick=()=>{
 if(!t.value.trim()){t.focus();return}
 stopReview()
 answers[i]=t.value.trim()
 let d=state.papers[versionNo];if(d.reviews)delete d.reviews[i]
 report()
 if(!numeric[q.ids[0]]&&d.reviews)runReview()
 else document.querySelectorAll('#paper section')[i].scrollIntoView()
 }
}
