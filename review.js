// Each row describes distinct ideas in an oral answer. MiniLM compares complete
// statements, including paraphrases, instead of looking for individual words.
const criteria={
 2:['Физически кабели сходятся к концентратору звездой','Логическая топология — общая шина','Хаб дублирует входящий сигнал на все другие порты'],
 10:['PoE позволяет передать питание по сетевому кабелю','Питание может подать коммутатор с поддержкой PoE','Если свитч обычный, питание добавит инжектор'],
 15:['Запоминается MAC-адрес отправителя и порт, откуда пришёл кадр','Рассылка ограничена той же VLAN 10','Порт приёма исключают из рассылки'],
 34:['Получили Hello, не увидели себя в списке — состояние Init','Свой идентификатор в Hello соседа означает 2-Way','DROther устанавливают полную смежность только с DR и BDR, между собой остаются в 2-Way'],
 47:['Резолвер начинает с корневого сервера','Затем обращается к серверу домена верхнего уровня org','У авторитетного сервера example.org запрашивают запись A для IPv4'],
 4:['Запрос помещают в сегмент TCP','Сегмент оборачивают в IP-пакет','Пакет передают внутри кадра Ethernet'],
 17:['Если приоритеты совпали, корнем станет мост с наименьшим MAC-адресом','Корневой порт выбирают по минимальной суммарной стоимости пути до корня'],
 26:['Выигрывает маршрут /16, потому что у него длиннее совпавший префикс','Маршрутизатор уменьшает TTL на единицу'],
 35:['Между автономными системами BGP работает через TCP на порту 179','Свой номер автономной системы в AS_PATH указывает на петлю'],
 38:['Второй сегмент сервера содержит флаги SYN и ACK','Сервер подтверждает номер 121, а клиент — 701'],
 46:['FTPS защищает FTP с помощью TLS','SFTP передаёт файлы по защищённому соединению SSH, обычно через порт 22'],
 14:['В полудуплексном Ethernet CSMA/CD обнаруживает столкновение при передаче','В Wi-Fi CSMA/CA помогает избежать столкновений за счёт случайной задержки'],
 27:['OSPF выбирает два канала, потому что сумма стоимостей 5 меньше 9','RIP выбирает прямую связь из-за меньшего числа переходов'],
 40:['Go-Back-N повторяет три кадра начиная с потерянного','Selective Repeat повторяет один кадр, потому что остальные уже сохранены в буфере'],
 43:['Это одноранговая архитектура P2P','Участники распределяют нагрузку между собой','Доступность файла зависит от подключённых участников'],
 44:['HTTP/2 передаёт потоки через одно соединение TCP','HTTP/3 использует QUIC поверх UDP','Независимые потоки позволяют продолжать доставку остальных при потере данных одного из них'],
 42:['Клиент отправляет письмо через SMTP на порт 587','Почтовый сервер находит получателя через DNS-запись MX','Между серверами почту передают по SMTP на TCP 25']
}
const tips={
2:'Начни с кабелей, затем объясни, что происходит с одним сигналом внутри хаба.',
10:'Назови технологию и предложи два способа подать питание в зависимости от возможностей коммутатора.',
15:'Раздели обучение по источнику и поиск адресата. В конце укажи границы рассылки.',
21:'Сначала вычисли шаг подсети, затем найди её границы и исключи два специальных адреса.',
34:'Различай соседство и полную смежность. Привяжи каждое состояние к содержимому Hello.',
39:'Назови первый недостающий байт. После заполнения разрыва учти уже сохранённые данные.',
47:'Пройди иерархию от корня до зоны домена и назови тип запрашиваемой записи.',
4:'Двигайся от приложения к линии связи. На каждом шаге назови протокол и его единицу данных.',
8:'Назови частоты с единицами и отдельно отметь новый диапазон 6E.',
17:'Раздели выбор корня и выбор порта. MAC и стоимость пути используются на разных шагах.',
26:'Покажи, сколько бит совпало у каждого префикса, затем опиши изменение заголовка.',
35:'Свяжи транспорт с портом. Для объяснения петли приведи пример появления своего ASN в пути.',
38:'SYN занимает одну позицию. ACK каждой стороны подтверждает номер другой стороны.',
46:'Для каждого протокола назови способ защиты. Уточни, какой из них связан с FTP.',
14:'Противопоставь обнаружение уже произошедшей коллизии и снижение вероятности коллизии до отправки.',
27:'Сравни метрики в разных единицах. Покажи арифметику для стоимости и отдельно посчитай переходы.',
31:'Укажи начало отсчёта каждого таймера. Сбор мусора начинается после признания маршрута недоступным.',
40:'Перечисли номера повторно передаваемых кадров и объясни роль буфера получателя.',
43:'Добавь короткий пример выгоды и риска, например раздачу файла и отключение последнего участника с его копией.',
44:'Объясни, кто ждёт пропущенные байты в каждом протоколе. Общая перегрузка всё ещё возможна.',
42:'Раздели отправку из приложения, поиск сервера домена и доставку между серверами.'
}
const alternate={
2:['Провода образуют физическую звезду','Логически все компьютеры делят одну шину','Концентратор копирует сигнал всем остальным устройствам'],
10:['Электричество поступает к камере по витой паре','Запитать камеру через свитч PoE','Питание камеры через отдельный инжектор'],
15:['Изучает адрес источника на входном порту','Копии только в пределах VLAN 10','Кроме того порта, откуда кадр пришёл'],
17:['Корнем будет меньший MAC','Порт с самой дешёвой дорогой к корню'],
26:['Более точное совпадение даёт маска /16','TTL снизится на один'],
43:['Все участники равноправны, P2P','Плюс в масштабируемости и отсутствии центрального сервера','Риск потери контроля над безопасностью и копиями данных'],
44:['HTTP/2 поверх TCP','HTTP/3 поверх QUIC на UDP','Когда один поток ждёт повтор, другие не блокируются']
}
const brief={
 2:['Физически звезда','Логически шина','Сигнал всем остальным'],
 10:['Питание по PoE','PoE-свитч','PoE-инжектор'],
 15:['MAC источника и входной порт','Только в VLAN 10','Кроме входного'],
 34:['Сначала Init','Затем 2-Way','Full только с DR и BDR'],
 47:['Корневой DNS','Сервер .org','Авторитетный DNS, запись A'],
 4:['Сегмент','Пакет','Кадр'],
 17:['Меньший MAC','Минимальный cost до корня'],
 26:['/16, самый длинный префикс','TTL − 1'],
 35:['TCP 179','Петля по AS_PATH'],
 38:['SYN+ACK','ACK 121 и 701'],
 46:['FTPS через TLS','SFTP через SSH, TCP 22'],
 14:['CSMA/CD обнаруживает коллизии','CSMA/CA предотвращает коллизии'],
 27:['OSPF через два канала, cost 5','RIP напрямую, меньше хопов'],
 40:['GBN повторит 3','SR повторит 1, остальные в буфере'],
 43:['P2P','Общая нагрузка делится','Зависимость от доступности пиров'],
 44:['HTTP/2 — TCP','HTTP/3 — QUIC по UDP','Потоки независимы'],
 42:['SMTP 587','Запись MX','SMTP 25']
}
function hubReview(raw,r){
 const s=raw.toLowerCase().replaceAll('ё','е').replace(/\s+/g,' ')
 const clues=['Физическая топология — звезда','Логическая топология — шина','Хаб повторяет сигнал на всех портах, кроме входного']
 const pair=/(звезд|шин)[а-я]*\s*[,;→/—–-]+\s*(звезд|шин)/.exec(s)
 const physical=/(?:физ(?:ическ[а-я]*)?\.?|кабели)\s*(?:топология\s*)?[-—–:= ]*(?:это )?(звезд|шин)/.exec(s)?.[1]
 const logical=/лог(?:ическ[а-я]*)?\.?\s*(?:топология\s*)?[-—–:= ]*(?:это |получается |общая )*(звезд|шин)/.exec(s)?.[1]
 const p=physical||(!logical&&pair?.[1]),l=logical||(!physical&&pair?.[2])
 const names=r.found||[]
 const matches=i=>names.includes(criteria[2][i])||names.includes(clues[i])
 const wrong=/(?:выбирает|фильтрует|находит) (?:адресата |порт )?по mac|только (?:на |в )?(?:один|нужн|порт получател)|только получателю|не (?:повторя|рассыла|дублиру)/.test(s)
 const action=/повтор|копир|реплиц|рассыл|разда|дублир|ретрансл|переда|транслир|отправ|шл[ею]т|раскиды|гонит|кидает|веща|распростран/.test(s)
 const destinations=/остальн|прочие|прочим|други|все[хм]?\b|всем|кажд|кроме вход|за исключен|на все/.test(s)
 const accept=[p?p==='звезд':/звезд|star|лучами|сходят/.test(s)&&matches(0),
 l?l==='шин':/шин|общ[а-я]+ (?:сред|канал|сегмент)|bus/.test(s)&&matches(1),
 !wrong&&((destinations&&(action||/сигнал|кадр|пакет|бит|хаб.{0,6}на все порт/.test(s)))||(matches(2)&&/повторител|ретрансл|веща|копии|дублир/.test(s)))]
 const swapped=/логич[^,;]{0,16}кольц|физич[^,;]{0,16}кольц/.test(s)||p==='шин'||l==='звезд'||/физич[^,;]{0,20}не звезда|логич[^,;]{0,20}не шина/.test(s)
 const issue=swapped?'Проверь, где речь о расположении кабелей, а где — о распространении сигнала.':wrong?'Хаб не выбирает адресата по MAC. Это умеет коммутатор.':''
 const found=clues.filter((_,i)=>accept[i]),missing=clues.filter((_,i)=>!accept[i])
 return {ai:true,found,missing,issue,ok:!issue&&!missing.length,summary:!issue&&accept[0]&&accept[1]&&!accept[2]?'Обе топологии названы верно. Осталось объяснить работу хаба.':''}
}
const numeric={21:[96,127,30],39:[600,800],31:[180,16,120],8:[2.4,5,6]}
function numbersOnly(n,raw){
 const wanted=numeric[n]
 let s=raw.toLowerCase().replaceAll('ё','е').replace(/wi[- ]?fi *6e?|802\.11ax|ripv?2|rfc *2453|\/27/g,' ')
 let bad=/(?:^|[ ,;])[-−]\d|или\s*\d|не\s+\d|-\s*\d+\s*(?:секунд|хост)/.test(s)
 if(n===21){
   s=s.replace(/(\d+\.\d+\.\d+)\.(\d+)/g,(_,prefix,last)=>{if(prefix!=='192.168.9')bad=true;return ' '+last})
   s=s.replace(/(?:шаг|блок|всего)\s*32|(?:остается\s*)?5 бит|32 адрес[а-я]*/g,' ')
 }
 if(n===8){
   s=s.replace(/2\s*,\s*4/g,'2.4').replace(/6e/g,'').replace(/(\d+(?:\.\d+)?)\s*(мгц|mhz)/g,(_,x)=>' '+Number(x)/1000+' ')
   if(/(?:нов|добав|дополн)[^0-9]{0,20}(?:2\.4|5)\b/.test(s))bad=true
 }
 if(n===31)s=s.replace(/([23])\s*(?:минут[ыа]?|мин\b)/g,(_,x)=>' '+Number(x)*60+' ')
 if(n===39)s=s.replace(/(?:байты до 799 включительно|500[–-]599|600[–-]699|700[–-]799)/g,' ')
 let got=(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number)
 if(n===8&&got.length===4&&got[3]===6)got.pop()
 const ok=!bad&&got.length===wanted.length&&wanted.every((v,i)=>got[i]===v)
 return {ok,numeric:true,issue:ok?'':'Сверь значения и их порядок. Ожидается '+wanted.join(' → ')+'.'}
}
// MiniLM measures paraphrases. Check the facts that similarity alone cannot
// distinguish: roles, direction, order, exact values and negation.
function assess(n,raw,semantic){
 const s=raw.normalize('NFKC').toLowerCase().replaceAll('ё','е').replace(/[−–—]/g,'-').replace(/[\n\t ]+/g,' ')
 .replace(/мак(?:ом|а)?(?=[^а-я]|$)|мас(?=[^а-я]|$)/g,'mac').replace(/по[еэ](?=[^а-я]|$)/g,'poe')
 .replace(/тсп|тср/g,'tcp').replace(/вай[- ]?фай|wi-fi/g,'wifi').replace(/влан/g,'vlan')
 .replace(/инит/g,'init').replace(/ту[- ]?вей|two[- ]?way|2[- ]?way|двусторонн[а-я]+/g,'2way')
 .replace(/http\s*\/?\s*([23])/g,'h$1').replace(/свитч/g,'свич')
 const has=re=>re.test(s)
 const sem=i=>semantic.includes(criteria[n][i])
 let hits=[],issue=''
 const reject=(condition,msg)=>{if(condition&&!issue)issue=msg}
 function sequence(keys,msg){
  const pos=keys.map(k=>s.search(k)).filter(v=>v>=0)
  reject(pos.some((v,i)=>i&&pos[i-1]>v),msg)
 }
 function roles(left,right){
  let a=s.search(left),b=s.search(right)
  return [a<0?'':s.slice(a,b>a?b:undefined),b<0?'':s.slice(b,a>b?a:undefined)]
 }
 let clues=criteria[n]
 if(n===2)return hubReview(s,{found:semantic})
 const prose=s.split(/\s+/).length>=4
 const meaningOf=(i,evidence)=>sem(i)&&prose&&has(evidence)
 switch(n){
 case 10:
 hits=[has(/poe|power over ethernet|питани[а-я]* (?:через|по) (?:вит|ethernet|сетев)/),has(/свич|коммут|switch|endspan/),has(/инжект|инъект|inject|midspan/)]
 reject(has(/патч[- ]?панел|концентратор|только кабель|сплиттер|splitter|не подход|не пита|вместо poe|без poe[ ,]+инжектор и/),'Проверь источники питания. Сплиттер отделяет питание от данных на стороне потребителя.')
 break
 case 15:
 hits=[has(/mac|аппаратн/) && (has(/отправ|источ|src|исход/)||meaningOf(0,/пришел|прислал|получен|принял/)) && has(/порт|интерфейс|вход/),has(/vlan\s*10\b|той же|сво[ейю]+ vlan|этой vlan|одной vlan|в пределах vlan/),has(/кроме|исключ|остальн|не обратно|без вход|не на вход/)||meaningOf(2,/обратно|други|прочи|не верн/)]
 reject(has(/(?:запом|изуч|занес|запиш|учит)[^.,;]{0,23}(?:mac )?(?:получател|назначени)|^mac (?:назначения|получателя)|в(?:о)? все vlan|между vlan|включая вход|и на входной|vlan\s*(?!10\b)\d/),'Изучают адрес источника. Копии идут в той же VLAN, кроме входного порта.')
 break
 case 34:
 hits=[has(/init/),has(/2way/),has(/\bdr\b/) && has(/bdr/) && (has(/full|смеж|сосед|только|лишь/)||sem(2))]
 sequence([/init/,/2way/],'Сначала приходит Hello (Init), затем подтверждается двусторонняя видимость (2-Way).')
 reject(has(/^full.*init|full со всеми|bdr не нуж|init.{0,12}full.{0,12}2way|обязаны.{0,18}full между собой|должны.{0,12}full друг с другом|сразу full/),'DROther не обязаны синхронизировать базы друг с другом.')
 break
 case 47:{
 const steps=[/кор[не]|root/,/\borg\b|tld|верхнего уровня|домен[а-я]* первого уровня/,/авторит|authoritative|авторизованн|сервер[а-я]* (?:зоны )?example\.org|конечн[а-я]* dns/]
 const first=s.search(steps[0]),zone=s.search(steps[1]),auth=s.search(steps[2])
 hits=[first>=0,zone>=0,auth>=0&&has(/(?:^|[^a-zа-я])(?:a|а)(?![a-zа-я])(?:[- ]запис[а-я]*|[.,! ]*$)|запис[а-я]*\s*[aа]\b/i)]
 reject((zone<first&&zone>=0)||(auth>=0&&auth<zone)||has(/\baaaa\b|\bmx\b|\bptr\b|\bcname\b/),'Для IPv4 нужна запись A. Порядок поиска — корень, зона верхнего уровня, авторитетный сервер.')
 break}
 case 4:{
 const steps=[/сегмент|segment/,/пакет|дейтаграм|датаграм|дейтограм|packet|datagram/,/кадр|фрейм|frame/]
 hits=steps.map(has)
 sequence(steps,'При отправке сегмент помещают в пакет, а пакет — в кадр.')
 reject(has(/(?:^|[^а-я])бит(?:ы|ов)?(?:$|[^а-я])|udp|вместо кадра/),'В этой задаче TCP передаёт сегменты, Ethernet — кадры.')
 break}
 case 17:
 hits=[has(/mac/) && has(/мал|меньш|мин(?:им)?|низш|ниже|min\b/),(has(/cost|стоим|цен[аеы]|дешев|затрат|метрик|вес[ау]? пут/)||meaningOf(1,/путь|пути|маршрут/)) && (has(/мин|меньш|дешев|низш|ниже|наим|миним|min\b/)||sem(1))]
 reject(has(/больш[а-я]* (?:значение )?mac|максим|самый дорог|по числу хоп|по количеству переход|макс\.? cost|mac выше|наибольш/),'И Bridge ID, и стоимость пути до корня минимизируют.')
 break
 case 26:
 hits=[has(/\/\s*16\b|^16\b|255\.255\.0\.0/),has(/ttl|время жизни|лимит|хоп/) && (has(/уменьш|сниз|убав|выч|минус|-\s*1\b|декрем|сократ|падает|меньше|--/)||meaningOf(1,/единиц|отним|потеря|сбав/))]
 reject(has(/увелич|прибав|\+\s*1|не (?:изм|мен|уменьш)|останется|без измен|минус [2-9]|ttl\s*-\s*[2-9]|^\/8(?!.*\/16)|(?:выберет|победит)\s*(?:10\.0\.0\.0)?\/8\b/),'Подходит /16. При пересылке TTL уменьшается минимум на единицу.')
 break
 case 35:
 hits=[has(/tcp/) && has(/\b179\b/),has(/as[ _-]*path|путь as|цепочк[а-я]* as|спис[а-я]* (?:номер[а-я]* )?(?:as|автоном)|свой (?:номер )?as/)]
 reject(has(/udp|tcp\s*[:/ -]*(?!179\b)\d|порт[а-я ]+(?!179\b)\d|community|не as[ _-]?path|next[_ -]?hop|local[_ -]?pref|не tcp/),'Проверь транспорт TCP, порт 179 и атрибут AS_PATH.')
 break
 case 38:{
 const seq=(s.match(/\d+/g)||[]).map(Number).filter(x=>x!==120&&x!==700||!s.includes('seq'))
 hits=[has(/syn/) && has(/ack/),seq.length===2&&seq[0]===121&&seq[1]===701]
 reject(has(/fin|rst|psh|^ack(?!.*syn)|без ack|без syn/)||seq.length>=2&&!hits[1],'Сервер посылает SYN+ACK с ACK 121. Ответ клиента содержит ACK 701.')
 break}
 case 46:{
 const [f,t]=roles(/ftps/,/sftp/)
 hits=[/tls/.test(f),/ssh/.test(t)&&has(/\b22\b/)]
 reject(/ssh/.test(f)||/tls/.test(t)||/порт[а-я ]*21\b|\b21\b/.test(t)||has(/sftp.{0,20}не ssh/),'У FTPS защита TLS. SFTP работает через SSH на TCP 22.')
 break}
 case 14:{
 const z=s.replace(/csma[ /-]*/g,'')
 const a=z.search(/\bcd\b/),b=z.search(/\bca\b/)
 const cd=a<0?'':z.slice(a,b>a?b:undefined),ca=b<0?'':z.slice(b,a>b?a:undefined)
 const detect=/ловит|детект|обнаруж|замеч|выяв|фиксир|распозна|после коллиз/,avoid=/избег|избеж|предотвр|предупр|снижа|минимиз|отсроч|заранее/
 hits=[detect.test(cd)||sem(0)&&/столк|коллиз/.test(cd)&&/после|уже|прерыва/.test(cd),avoid.test(ca)||sem(1)&&/ждет|отлож|случайн/.test(ca)]
 reject(has(/не (?:обнаруж|предотвр|избега|выяв)|ethernet\s*[-: ]*(?:csma[ /-]*)?ca\b|wifi\s*[-: ]*(?:csma[ /-]*)?cd\b/)||avoid.test(cd)&&!detect.test(cd)||detect.test(ca)&&!avoid.test(ca),'CD обнаруживает столкновение в Ethernet, CA снижает его вероятность в Wi-Fi.')
 break}
 case 27:{
 const [o,r]=roles(/ospf/,/\brip\b/)
 hits=[/2\s*\+\s*3|\b5\b|пять|дешев|меньш.{0,12}стоим/.test(o)&&/два|двум|через|2\s*\+\s*3|стоим|cost|сумм/.test(o),/прям|напрям|один переход|один хоп|1 хоп|1 переход|в один шаг/.test(r)&&/переход|хоп|hop/.test(r)]
 reject(/напрям|выберет прям|^ospf\s*[-: ]*прям|=\s*(?!5\b)\d/.test(o)||/через два|через 2|два переход|2 хоп|cost|по стоимости каналов/.test(r),'OSPF сравнивает сумму стоимостей 2 + 3 = 5 с 9. RIP выбирает меньше переходов.')
 break}
 case 40:{
 const vals=s.replace(/(?:^|[^а-я])три(?![а-я])/g,' 3').replace(/(?:^|[^а-я])один(?![а-я])/g,' 1').match(/\d+/g)||[]
 hits=[vals[0]==='3',vals[1]==='1'&&(has(/буфер|хран|запом|принима|принял|принят|остав[а-я]* у получ/)||sem(1)&&s.length>30)]
 reject(vals.length>=2&&(vals[0]!=='3'||vals[1]!=='1')||has(/sr 3|не буфер|не сохран|не хран|sr отбрасыв|selective repeat отбрасыв/),'Go-Back-N повторяет три кадра. Selective Repeat сохраняет следующие и повторяет один.')
 break}
 case 43:
 hits=[has(/p[ -]?2[ -]?p|одноранг|пирингов|peer|равноправ/),has(/нагруз|масштаб|ресурс|пропускн|скорост|без центр|нет един|децентрал|эконом/)||sem(1)&&s.length>25,has(/отключ|контрол|пи[р]+ы могут|потер|недоступ|уход|безопас|вредонос|завис|исчез|раздающ|выйдет|вирус/)||sem(2)&&s.length>25]
 reject(has(/никаких плюс|минусов нет|без недостатк|нет никаких риск|риск[а-я]* нет|требует центральн|^клиент[- ]сервер|обязателен центральн/),'Назови одноранговый обмен, его преимущество и конкретный риск.')
 break
 case 44:{
 const [a,b]=roles(/\bh2\b/,/\bh3\b/)
 hits=[/tcp/.test(a),/quic/.test(b)&&/udp/.test(b),has(/независ|не завис|не жд|не блок|не меш|не останав|отдельн|раздельн|паралл|продолж|не тормоз/)||sem(2)&&has(/поток/)]
 reject(/udp|quic/.test(a)||/tcp/.test(b)&&!/в отличие от tcp/.test(b)||has(/не независим|остальные ждут|потоки зависят|все потоки ждут|блокирует все потоки/),'HTTP/2 использует TCP. В HTTP/3 потоки QUIC поверх UDP доставляются независимо.')
 break}
 case 42:
 hits=[has(/smtp/)&&has(/\b587\b/),has(/\bmx\b/),has(/\b25\b/)]
 sequence([/\b587\b/,/\b25\b/],'У клиента submission на 587, между серверами SMTP на 25.')
 reject(has(/imap|pop3|aaaa|smtp\s*(?:порт )?(?!587\b|25\b)\d+|\b(?:465|110|143)\b/)||!hits[1]&&has(/\ba\b|\bns\b/),'Сервер ищет MX. Для отправки письма обычно используют SMTP 587, для дальнейшей передачи — SMTP 25.')
 break
 }
 if(has(/(?:^|[ ,;])не (?:tcp|udp|tls|ssh|poe|syn|ack|smtp|mx|init|сегмент|пакет|кадр)(?![a-zа-я])/))reject(true,'В ответе есть отрицание важного условия. Сверь его с образцом.')
 const found=clues.filter((_,i)=>hits[i]),missing=clues.filter((_,i)=>!hits[i])
 return {found,missing,issue,ok:!issue&&!missing.length,ai:true}
}
let engine=null,callId=0,reviewRun=0
function stopReview(){reviewRun++;engine?.terminate();engine=null}
function embed(texts,onprogress){
 return new Promise((resolve,reject)=>{
  engine??=new Worker('ml/worker.js',{type:'module'})
  let id=++callId
  let timer=setTimeout(()=>reject(Error('timeout')),240000)
  engine.onerror=e=>{clearTimeout(timer);reject(Error(e.message))}
  engine.onmessage=({data})=>{
   if(id!==data.id)return
   if(data.progress!=null){onprogress(data.progress);return}
   clearTimeout(timer);if(data.error)reject(Error(data.error));else resolve(data.vectors)
  }
  engine.postMessage({id,texts})
 })
}
function similarity(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
async function meaning(q,raw,progress){
 const n=q.ids[0],ideas=criteria[n]
 const parts=raw.split(/[;!?→\n]|\.\s+|,\s+(?!\d)|\s+->\s+/).map(x=>x.trim()).filter(x=>x.length>=3)
 const inputs=[raw,...parts].slice(0,12)
 const vectors=await embed([...inputs,q.sample,...ideas,...brief[n],...(alternate[n]||[])],progress)
 const refs=vectors.slice(inputs.length+1),user=vectors.slice(0,inputs.length)
 const whole=similarity(user[0],vectors[inputs.length])
 const scores=ideas.map((_,i)=>Math.max(...user.flatMap(w=>refs.filter((_,j)=>j%ideas.length===i).map(v=>similarity(v,w)))))
 const found=[]
 ideas.forEach((idea,i)=>{if(scores[i]>=.52||whole>.69&&scores[i]>.43||whole>.88&&scores[i]>.33||whole>.97)found.push(idea)})
 return {...assess(n,raw,found),semantic:found,revision:5}
}
async function runReview(){
 if($('#aiStart')?.disabled)return
 const token=++reviewRun,checks={},paper=state.papers[versionNo]
 const pending=items.flatMap((q,i)=>!paper.reviews?.[i]&&!q.choices&&!numeric[q.ids[0]]&&answers[i].trim()?[i]:[])
 const status=t=>{if(token===reviewRun&&$('#aiStatus'))$('#aiStatus').textContent=t}
 $('#aiStart').disabled=true
 $('#cancelReview').hidden=false
 try{
 for(let [j,i] of pending.entries()){
 status('Проверяю ответ '+(j+1)+' из '+pending.length+'…')
 checks[i]=await meaning(items[i],answers[i],pct=>status('Загрузка MiniLM · '+pct+'%'))
 if(token!==reviewRun)return
 }
 paper.reviews={...paper.reviews,...checks};save();report()
 }catch(e){
 if(token!==reviewRun)return
 status('Не удалось запустить MiniLM. Проверь интернет, свободную память и доступ к Hugging Face. Ответы сохранены, их можно сравнить с образцами ниже.')
 $('#aiStart').disabled=false;$('#cancelReview').hidden=true;stopReview()
 }
}
