const lessonPhotos=photoSets.flat()
const captions=[
 'Коммутатор TP-Link · 5 портов','Коммутатор ZyXEL без крышки','Патч-панели в стойке','Wi-Fi-роутер Linksys','Wi-Fi-роутер D-Link DI-524','Концентратор Netgear','Концентратор HP Hub8','Сетевая карта PCI Express','ADSL-модем Westell','IP-камера · разъём Ethernet','IP-телефон с PoE','Кримпер для обжима','Тестер кабельной линии','Модуль SFP · вид сбоку','Порты SFP · TX и RX','Точка доступа Cisco Aironet','Точка доступа Linksys','Медиаконвертер · медь и оптика','Коаксиальный кабель RG-59','Коаксиал с F-разъёмом','U/UTP · без экрана','F/UTP · общая фольга','S/FTP · оплётка и фольга на парах','Свет в оптоволокне','Патч-корд Ethernet','Оптический патч-корд','Оптический разъём LC','Патч-корд из витой пары','Срез витой пары Cat 5e','Медный кабель DAC','Коаксиал с разъёмом BNC','Штекер 8P8C (RJ-45)'
]
// Each row specifies the paragraph number in the full and short text.
const photoMap={
 1:[[1,1,8,1,4],[2,2,21,19,24]],
 2:[[2,1,6,1]],
 5:[[1,1,25,24,16],[2,2,8,18,30]],
 6:[[1,1,21,22,23],[2,2,29,25],[3,3,32,12,13]],
 7:[[1,1,19,20,31],[2,2,24,26,27],[2,3,14,15,18]],
 8:[[2,2,16,17,5]],
 9:[[2,1,6,7],[3,2,3,28],[3,3,9]],
 10:[[1,2,3,28,32],[2,3,10,11]],
 11:[[3,2,8]],
 12:[[1,1,8]],
 13:[[1,1,25,14]],
 14:[[2,2,6,1],[3,3,16]],
 15:[[1,1,1,2,6]],
 28:[[2,3,4,5]]
}
function photoRow(ids){
 return '<div class="photoRow count'+ids.length+'">'+ids.map(id=>{
 const d=lessonPhotos[id-1],label=esc(captions[id-1])
 return `<button class="photoThumb" aria-label="Увеличить фото · ${label}" onclick="viewLessonPhoto(${id})"><img src="${d.src}" alt="${label}" loading="lazy" decoding="async"><b>${label}</b></button>`
 }).join('')+'</div>'
}
function nextToText(q,mode,i){
 if(mode==='original')return ''
 return (photoMap[q.n]||[]).filter(row=>row[mode==='short'?1:0]===i+1).map(row=>photoRow(row.slice(2))).join('')
}
function photoFoot(q,mode){
 const groups=photoMap[q.n]
 if(!groups)return ''
 const original=mode==='original'?'<h3>Фотографии к теме</h3>'+groups.map(row=>photoRow(row.slice(2))).join(''):''
 return original+'<p class="tiny">Нажми на фото, чтобы увеличить и увидеть пояснение. <a class="ref" target="_blank" rel="noopener" href="photos/credits.txt">Авторы и лицензии ↗</a></p><dialog id="lessonViewer" aria-label="Фотографии к вопросу"></dialog>'
}
function viewLessonPhoto(id){
 const box=$('#lessonViewer'),ids=Array.from(document.querySelectorAll('#reading .photoThumb img'),img=>lessonPhotos.findIndex(d=>img.getAttribute('src')===d.src)+1)
 let pos=ids.indexOf(id),x
 function paint(){
 const n=ids[pos],d=lessonPhotos[n-1]
 const notes={3:'На патч-панелях заканчиваются стационарные кабели. Короткие патч-корды соединяют панели с портами коммутатора.',28:'Это готовый Ethernet-шнур с модульными разъёмами 8P8C. Цвет оболочки можно использовать для маркировки линий.'}
 const url=d.url?'<a class="ref" target="_blank" rel="noopener" href="'+d.url+'">'+esc(d.license)+'</a>':esc(d.license)
 box.innerHTML=`<div class="pichead"><small>ФОТО ${pos+1} / ${ids.length}</small><button class="pill" id="closeImage">Закрыть ×</button></div><img class="viewPhoto" src="${d.src}" alt="${esc(captions[n-1])}"><h3>${esc(captions[n-1])}</h3><p>${esc(notes[n]||d.why)}</p><div class="tiny"><a class="ref" href="${d.link}" target="_blank" rel="noopener">Wikimedia Commons ↗</a> · ${esc(d.author)} · ${url}</div>${ids.length>1?'<div class="actions end"><button class="pill" id="lastImage">← Назад</button><button class="pill" id="nextImage">Дальше →</button></div>':''}`
 $('#closeImage').onclick=()=>box.close()
 if(ids.length>1){$('#nextImage').onclick=()=>shift(1);$('#lastImage').onclick=()=>shift(-1)}
 box.scrollTop=0
 }
 function shift(delta){pos=(pos+delta+ids.length)%ids.length;paint();$(delta>0?"#nextImage":"#lastImage")?.focus({preventScroll:true})}
 box.onkeydown=e=>{if(e.key==='ArrowRight')shift(1);if(e.key==='ArrowLeft')shift(-1)}
 box.ontouchstart=e=>{x=e.touches.length===1?e.touches[0].clientX:null}
 box.ontouchend=e=>{if(x==null||e.touches.length)return;const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>65)shift(dx<0?1:-1);x=null}
 box.onclick=e=>{if(e.target!==box)return
 const r=box.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}
 paint();box.showModal()
}
