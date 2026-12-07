/* Live editorial and chronological event presentation. */
calendarYear=2026;
calendarMonth=11;
const liveDeskCard=deskCard;
function deskOpen(id){
  const item=deskPublic().find(x=>x.id===id);
  if(!item)return;
  const title=deskText(item,'title'),body=deskText(item,'detail')||deskText(item,'text');
  const dialog=document.getElementById('storydialog');
  document.getElementById('article').innerHTML='<button class="close" onclick="document.getElementById(\'storydialog\').close()" aria-label="'+deskT('Kapat','Close')+'">×</button>'+
    '<div class="article-content">'+deskMedia(item)+'<span class="desk-kicker">'+e(deskLabel(deskTypes,item.type))+'</span><h2>'+e(title)+'</h2><div class="desk-readable">'+e(body)+'</div>'+deskActions(item)+
    '<button class="pill" onclick="deskCopy()">'+deskT('Metni kopyala','Copy text')+'</button><span id="desk-copy-status" role="status"></span></div>';
  if(!dialog.open)dialog.showModal();
}
async function deskCopy(){
  const body=document.querySelector('.desk-readable');
  if(!body)return;
  try{await navigator.clipboard.writeText(body.textContent);document.getElementById('desk-copy-status').textContent=deskT(' Kopyalandı',' Copied');}
  catch{const range=document.createRange();range.selectNodeContents(body);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);}
}
function deskDetailButton(x){
  return '<button class="pill desk-read" onclick="deskOpen('+e(JSON.stringify(x.id))+')">'+deskT('Devamını oku','Read more')+'</button>';
}
deskCard=function(x){
  return liveDeskCard(x).replace('<div class="desk-copy">','<div class="desk-copy">').replace('</article>',deskDetailButton(x)+'</article>');
};
const originalMedia=deskMedia;
deskMedia=function(x){
  const html=originalMedia(x);
  return '<button class="desk-image-button" onclick="deskOpen('+e(JSON.stringify(x.id))+')" aria-label="'+e(deskText(x,'title'))+'">'+html+'</button>';
};
function eventRow(x){
  const date=x.date?deskDate(x.date):x.month?new Date(x.month+'-15T12:00:00').toLocaleDateString(lang==='en'?'en-GB':'tr-TR',{month:'long',year:'numeric'}):deskT('Tarih açıklanacak','Date to be announced');
  return '<article class="event-row">'+deskMedia(x)+'<div class="event-date"><span>'+e(date)+'</span>'+
    (x.deadline?'<small>'+deskT('Son başvuru: ','Deadline: ')+e(deskDate(x.deadline))+'</small>':'')+'</div><div class="event-info"><span class="desk-kicker">'+deskT('ETKİNLİK','EVENT')+'</span><h3>'+e(deskText(x,'title'))+'</h3><p>'+e(deskText(x,'text'))+'</p>'+deskActions(x)+'</div>'+deskDetailButton(x)+'</article>';
}
deskUpcoming=function(){
  const items=deskPublic().filter(x=>x.type==='event'&&(!x.date||x.date>=deskToday())).sort((a,b)=>(a.date||a.month||'9999').localeCompare(b.date||b.month||'9999'));
  return '<section class="desk-section"><span class="desk-kicker">'+deskT('KATIL · BAĞLAN','JOIN · CONNECT')+'</span><h2>'+deskT('Yaklaşan etkinlikler','Upcoming events')+'</h2>'+
   (items.length?items.map(eventRow).join(''):'<div class="card">'+deskT('Yeni etkinlikler açıklanınca burada yer alacak.','New events will appear here when announced.')+'</div>')+'</section>';
};
function oldRow(date,title,body,img){
  return '<article class="event-row archive-row"><img src="images/'+img+'.jpg" alt="'+deskT('Temsili etkinlik görseli','Illustrative event image')+'"><div class="event-date"><span>'+e(date)+'</span><small>'+deskT('Gün belirtilmemiş','Exact day not supplied')+'</small></div><div class="event-info"><h3>'+e(title)+'</h3><p>'+e(body)+'</p></div></article>';
}
events=function(){
  const years=archive26.map((r,i)=>oldRow(deskT(r[0],r[1])+' · 2026',deskT(r[2],r[3]),deskT('2026 planındaki çalışma; gerçekleşme bilgisi doğrulanacak.','2026 planned activity; completion to be confirmed.'),['workshop','mentoring','team','volunteer'][i%4])).join('');
  const past=archive25.map((r,i)=>oldRow('2025',deskT(r[0],r[1]),deskT(r[2],r[3]),['workshop','team','mentoring','volunteer'][i%4])).join('');
  return '<span class="eyebrow">'+deskT('BİRLİKTE ÖĞRENİYORUZ','LEARNING TOGETHER')+'</span><h2>'+deskT('Etkinlikler','Events')+'</h2>'+
    '<div class="tabs event-jumps"><button class="pill" onclick="document.getElementById(\'event-history\').scrollIntoView({behavior:\'smooth\'})">'+deskT('2026 ve 2025 kayıtları','2026 and 2025 records')+'</button><button class="pill" onclick="document.querySelector(\'.mini-calendar\').scrollIntoView({behavior:\'smooth\'})">'+deskT('Takvime git','View calendar')+'</button></div>'+
    '<section id="event-history" class="section"><h2>'+deskT('2026 · Yıl içindeki çalışmalar','2026 · Activities throughout the year')+'</h2>'+deskPublic().filter(x=>x.type==='event'&&x.date&&x.date<deskToday()).sort((a,b)=>b.date.localeCompare(a.date)).map(eventRow).join('')+years+
    '<details class="card section"><summary><strong>'+deskT('2025 · Geçmiş etkinlikler','2025 · Previous events')+'</strong></summary>'+past+'</details></section>'+calendarHTML()+
    '<p class="sub">'+deskT('Mor günler kesin tarihli etkinliklerdir. Yalnızca ayı bilinen 2026 çalışmalarına gün atanmadı.','Purple days indicate events with confirmed dates. No days were assigned to 2026 activities with month-only information.')+'</p>';
};
const liveRender=render;
render=function(){
 liveRender();
 if(page==='Etkinlikler'){
   const root=document.getElementById('main');
   /* Insert only once; bulletin renderer already adds the upcoming section. */
 }
 const footer=document.querySelector('.footer');
 if(footer)footer.innerHTML='<span>Mondelēz Türkiye · '+deskT('Çeşitlilik, Eşitlik ve Kapsayıcılık','Diversity, Equity & Inclusion')+'</span><span>2027 · '+deskT('Çeşitlilik Merkezi','DEI Hub')+'</span>';
};
render();
