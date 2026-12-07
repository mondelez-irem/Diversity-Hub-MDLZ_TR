/* 2027 public Hub: consistent bilingual editorial and compact events. */
const L=(a,b)=>lang==='en'?b:a;
const monthLabels=[['Ocak','January'],['Şubat','February'],['Mart','March'],['Nisan','April'],['Mayıs',
'May'],['Haziran','June'],['Temmuz','July'],['Ağustos','August'],['Eylül','September'],['Ekim','October'],
['Kasım','November'],['Aralık','December']];
let chosenMonth=0,chosenYear=2027;
const topics=[
['Yeni yıl, yeni hedefler','New year, new goals'],['Liderlikte çeşitlilik','Diversity in leadership'],
['Kadın ve eşitlik','Women and equality'],['Nesiller arası diyalog','Intergenerational dialogue'],['Kapsayıcı iletişim',
'Inclusive communication'],['Çeşitlilik ve aidiyet','Diversity and belonging'],['Engelsiz yaşam','Accessible living'],
['Kültürel çeşitlilik','Cultural diversity'],['Eğitimde eşitlik','Equality in education'],['Ruh sağlığı',
'Mental health'],['Şiddete hayır','Combating violence'],['Yıl sonu değerlendirmesi','Year-end review']];
const archive26=[
['Ocak–Mart','January–March','Tersine mentorluk eşleşmeleri','Reverse mentoring matching'],
['Ocak–Mart','January–March','İlk DEI genel toplantısı','First DEI townhall'],
['Şubat','February','DEI hedef paylaşımı','DEI goal sharing'],
['Mart','March','8 Mart Dünya Kadınlar Günü','International Women’s Day'],['Nisan','April','İlk kısa anket',
'First pulse survey'],['Mayıs','May','İkinci DEI genel toplantısı','Second DEI townhall'],['Mayıs','May',
'INAN mentorluk programı','INAN mentorship programme'],['Haziran','June','Türkiye DEI rehberi','Türkiye DEI guide'],
['Haziran','June','Çeşitlilik odaklı işe alım','Diverse recruitment'],['Temmuz','July','Üçüncü DEI genel toplantısı',
'Third DEI townhall'],['Eylül','September','Kadınların çalışma deneyiminin iyileştirilmesi','Improving women’s workplace experience'],
['Ekim','October','İkinci kısa anket','Second pulse survey'],['Ekim','October','360 derece DEI değerlendirmesi',
'360-degree DEI assessment'],['Kasım','November','Dördüncü DEI genel toplantısı ve 25 Kasım','Fourth DEI townhall and 25 November'],
['Yıl boyunca','Throughout the year','Spotify oturumları','Spotify sessions'],['Yıl boyunca','Throughout the year',
'Snacktastic ve işveren markası','Snacktastic and employer branding']];
const archive25=[
['Toplumsal cinsiyet eşitliği ve aile içi şiddet oturumları','Gender equality and domestic violence sessions',
'11 oturum düzenlendi.','11 sessions were held.'],['Kadın Çalışanlarımızın Sesi','Voice of Women','Ofis, fabrika ve saha çalışanlarının deneyimleri.',
'Experiences of office, factory and field colleagues.'],['Stargate MT Programı','Stargate MT programme',
'22 genç yetenek işe alındı; %50 kadın temsili.','22 young talents hired; 50% women.'],['Nesiller arası çalışma anketi',
'Intergenerational working survey','Dört eğitim oturumu düzenlendi.','Four training sessions were held.'],
['Tersine mentorluk programı','Reverse mentoring programme','Mayıs 2025’te başlatıldı.','Launched in May 2025.'],
['Being at My Best eğitimi','Being at My Best training','Yerel dilde eğitim.','Training in the local language.'],
['TEID liderlik eğitimi','TEID leadership training','Liderlikte kapsayıcılık.','Inclusive leadership.'],
['Bilinçsiz önyargılar toplantısı','Unconscious bias townhall','Farkındalık oturumu.','Awareness session.'],
['DEI performans hedefi','DEI performance objective','SG12+ için %100 uyum sağlandı.','100% compliance for SG12+.']];
function datedEvents(){
  return (live['Etkinlikler']?.blocks||[]).filter(b=>!b.hidden&&b.date).sort((a,b)=>a.date.localeCompare(b.date))
}
calendarYear=2027;
calendarMonth=0;
calendarHTML=function(){
  let days=new Date(calendarYear,calendarMonth+1,0).getDate(),off=(new Date(calendarYear,calendarMonth,
  1).getDay()+6)%7,items=datedEvents(),name=new Date(calendarYear,calendarMonth).toLocaleDateString(lang==='en'?'en-GB':'tr-TR',
  {
    month:'long',year:'numeric'
  });
  return '<section class="card mini-calendar"><div class="workspace-head"><div><span class="eyebrow">'+L('ETKİNLİK TAKVİMİ',
  'EVENT CALENDAR')+'</span><h3>'+e(name)+('</h3></div><div class="row"><button class="pill" onclick="calShift(-1)" aria-label="'+L('Önceki ay','Previous month')+'">' +
    '‹</button><button class="pill" onclick="calShift(1)" aria-label="'+L('Sonraki ay','Next month')+'">›</button></div>' +
    '</div><div class="cal-grid">')+
  (lang==='en'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Pzt','Sal','Çar','Per','Cum','Cmt','Paz']).map(d=>'<b>'+d+'</b>').join('')+
  Array.from({
    length:off
  },()=>'<div class="cal-day blank"></div>').join('')+Array.from({
    length:days
  },(_,i)=>{
    let d=calendarYear+'-'+String(calendarMonth+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0'),hits=items.filter(b=>b.date===d);return '<div class="cal-day '+
    (hits.length?'has-event':'')+'" title="'+e(hits.map(b=>b.title).join(', '))+'"><strong>'+(i+1)+'</strong>'+hits.map(b=>'<div class="cal-event">'+
    e(b.title)+'</div>').join('')+'</div>'
  }).join('')+'</div><p class="sub">'+L('Onaylanmış etkinlikler mor gradyanla işaretlenir.','Approved events are highlighted in a purple gradient.')+
  '</p></section>'
};
events=function(){
  let head='<div class="eyebrow">DEI · 2027</div><h2>'+L('Etkinlikler','Events')+'</h2><div class="tabs">'+[2027,
  2026,2025].map(y=>'<button class="pill '+(chosenYear===y?'on':'')+'" onclick="chosenYear='+y+';calendarYear='+y+';calendarMonth=0;render()">'+
  y+' '+(y===2027?L('Planı','Plan'):L('Arşivi','Archive'))+'</button>').join('')+'</div>';
  let list=chosenYear===2027?datedEvents().filter(b=>b.date.startsWith('2027')).map(b=>card(b.title,b.text||'',
  b.date)):chosenYear===2026?archive26.map(r=>card(L(r[2],r[3]),L('2026 planında yer alan çalışma; gerçekleşme bilgisi doğrulanacak.',
  'Listed in the 2026 plan; completion to be confirmed.'),L(r[0],r[1])+' · 2026')):archive25.map(r=>card(L(r[0],
  r[1]),L(r[2],r[3]),L('2025 · Arşiv','2025 · Archive')));
  return head+(list.length?grid(list):'<div class="card empty"><h3>'+L('2027 programı hazırlanıyor','2027 programme coming soon')+
  '</h3><p>'+L('Onaylanan etkinlikler tarih sırasına göre burada yer alacak.','Approved events will appear here in chronological order.')+
  '</p></div>')+calendarHTML()
};
newsletter=function(){
  return '<section class="section"><span class="eyebrow">'+L('2027 YAYIN TAKVİMİ','2027 EDITORIAL CALENDAR')+'</span><h2>'+
  L('Aylık Bülten','Monthly Newsletter')+'</h2><p class="sub">'+L('2027 temaları öneri aşamasındadır; yayın tarihleri henüz kesinleşmedi.',
  '2027 themes are provisional; publication dates are pending.')+'</p><div class="tabs">'+monthLabels.map((m,
  i)=>'<button class="pill '+(chosenMonth===i?'on':'')+'" onclick="chosenMonth='+i+';render()">'+L(...m)+'</button>').join('')+
  '</div>'+card(L(...topics[chosenMonth]),L('İçerik planlanıyor. Onay sonrasında yayınlanacak.','Content is being planned and will be published after approval.'),
  L(...monthLabels[chosenMonth])+' 2027 · '+L('Hazırlanıyor','Coming soon'))+'</section>'
};
const storyEN=[
['Women’s voices, the power of the future','From the office and factory floor to leadership: discover how experiences enrich working life.',
'Women & representation','In 2025 the Voice of Women video was prepared. Visibility and equal opportunity are important for inclusive workplaces.'],
['Generations learn from each other','Reverse mentoring brings experience, curiosity and new perspectives together.',
'Intergenerational harmony','Reverse mentoring started in Türkiye in 2025. Different generations can learn from each other through open dialogue.'],
['A culture where everyone belongs','Small steps that strengthen inclusion in everyday working habits.',
'Inclusive culture','Listen to different perspectives, make space for every voice and give respectful feedback.'],
['Creating community impact together','Volunteering and solidarity connect our communities.','Community',
'Community activities can help strengthen belonging and mutual understanding.'],
['Making work accessible to everyone','Accessibility begins with noticing barriers and designing them out.',
'Accessibility','Accessible meeting rooms, digital documents, clear communication and flexible participation benefit colleagues.'],
['The courage to speak up','Building trust through listening, respectful feedback and psychological safety.',
'Psychological safety','Encourage questions, listen without judgment and make space for constructive disagreement.']];
stories.push({
  title:'Herkes için erişilebilir iş yaşamı',desc:'Erişilebilirlik, engelleri fark etmek ve ortadan kaldırmakla başlar.',
  img:'factory',tag:'ERİŞİLEBİLİRLİK',body:'Erişilebilir toplantı alanları, dijital belgeler ve açık iletişim tüm çalışanların katılımını destekler.'
},{
  title:'Fikrini söyleme cesareti',desc:'Dinleme, saygılı geri bildirim ve psikolojik güvenle güven kültürü oluşturmak.',
  img:'hands',tag:'PSİKOLOJİK GÜVEN',body:'Soru sormayı teşvik etmek, yargılamadan dinlemek ve farklı görüşlere alan açmak kapsayıcı bir ortamı güçlendirir.'
});
function localStory(s){
  let i=stories.indexOf(s),v=storyEN[i];
  return lang==='en'?{
    ...s,title:v[0],desc:v[1],tag:v[2],body:v[3]
  }
  :s
}
storyCards=function(list=stories){
  return '<div class="newsgrid">'+list.map(s=>{
    let t=localStory(s),i=stories.indexOf(s);return '<article class="news-card"><button class="image-button" onclick="openStory('+
    i+')" aria-label="'+e(t.title)+'">'+photo(s.img)+'</button><div class="news-copy"><span class="eyebrow">'+e(t.tag)+'</span><h3>'+
    e(t.title)+'</h3><p>'+e(t.desc)+'</p><button class="read" onclick="openStory('+i+')">'+L('Haberi oku',
    'Read story')+'</button></div></article>'
  }).join('')+'</div>'
};
openStory=function(i){
  let s=localStory(stories[i]);
  document.getElementById('article').innerHTML='<button class="close" onclick="document.getElementById(\'storydialog\').close()">×</button>'+
  photo(s.img)+'<div class="article-content"><span class="eyebrow">'+e(s.tag)+'</span><h2>'+e(s.title)+'</h2><p>'+e(s.desc)+
  '</p><p>'+e(s.body)+'</p><small>'+L('Editoryal içerik · Temsili görsel','Editorial feature · Illustrative image')+'</small></div>';
  document.getElementById('storydialog').showModal()
};
const talkTR=['Önyargılarımızı nasıl aşabiliriz?','İş yerinde daha iyi bir destekçi olmanın üç yolu','Bir grup yabancıyı nasıl takıma dönüştürürüz?'];
const talkEN=['Recognizing and confronting our biases.','Three approaches to becoming a better ally at work.',
'Collaboration across different backgrounds and expertise.'];
talkCards=function(){
  return '<div class="newsgrid">'+talks.map((t,i)=>'<article class="news-card"><a class="video-cover" href="'+t.url+'" target="_blank" rel="noopener">'+
  photo(t.img)+'<span class="play">▶</span><b>TED</b></a><div class="news-copy"><span class="eyebrow">'+L(['Bilinçsiz önyargı',
  'Dayanışma','Takım kültürü'][i],['Unconscious bias','Allyship','Team culture'][i])+'</span><h3>'+e(L(talkTR[i],
  t.title))+'</h3><p><strong>'+e(t.speaker)+'</strong> · '+e(L(t.desc,talkEN[i]))+'</p><a class="read" href="'+t.url+'" target="_blank" rel="noopener">'+
  L('TED’de izle','Watch on TED')+'</a></div></article>').join('')+'</div>'
};
personCard=function(n){
  return '<article class="person-card horizontal-person"><h3>'+e(n)+'</h3><div class="person-photo"><img src="'+e(personImage(n))+
  '" alt="'+e(n)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>'+e(n[0])+'</span></div></article>'
};
peopleHTML=function(){
  return '<h2>'+L('Temsilciler','Representatives')+'</h2><div class="people-grid equal-roster">'+[...representativeNames].sort((a,
  b)=>a.localeCompare(b,'tr')).map(personCard).join('')+'</div>'
};
function globalSoon(){
  return '<section class="global-soon"><span class="eyebrow">'+L('KÜRESEL ÇEŞİTLİLİK VE KAPSAYICILIK','GLOBAL DEI')+'</span><h2>'+L('Dünyayla birlikte',
  'Connected across the world')+'</h2><p>'+L('Küresel çeşitlilik, eşitlik ve kapsayıcılık içerikleri yakında burada.','Global DEI content coming soon.')+'</p><span class="badge">'+
  L('Yakında','Coming soon')+'</span></section>'
}
function discoveryHTML(){
  const picks=[['Kitap','Book',L('Kültür Haritası','The Culture Map'),'Erin Meyer',L('Kültürler arası iletişim ve iş birliği.',
  'Cross-cultural communication and collaboration.'),'https://erinmeyer.com/','book'],['Film','Film',L('Gizli Sayılar','Hidden Figures'),
  '2016',L('Bilim ve fırsat eşitliği üzerine bir hikâye.','A story about science and equal opportunity.'),
  'https://family.20thcenturystudios.com/movies/hidden-figures/','film'],['Podcast','Podcast',L('Eleştiriyi sevmeyi öğrenmek','How to love criticism'),
  'WorkLife · Adam Grant',L('Geri bildirim kültürünü yeniden düşünmek.','Rethinking feedback culture.'),
  'https://www.ted.com/talks/worklife_with_adam_grant_how_to_love_criticism','podcast']];
  return '<section class="section"><span class="eyebrow">'+L('OKU · İZLE · DİNLE','READ · WATCH · LISTEN')+'</span><h2>'+L('Keşif listesi',
  'Discovery list')+'</h2><div class="newsgrid">'+picks.map(p=>'<article class="card discovery-card"><div class="discovery-art '+
  p[6]+'"><span>'+e(L(p[0],p[1]))+'</span><strong>'+e(p[2])+'</strong><small>'+e(p[3])+'</small></div><div class="discovery-copy"><h3>'+
  e(p[2])+'</h3><p>'+e(p[4])+'</p><a class="read" href="'+p[5]+'" target="_blank" rel="noopener">'+L('Keşfet',
  'Explore')+'</a></div></article>').join('')+'</div></section>'
}
const prev2027=render;
render=function(){
  prev2027();
  let root=document.getElementById('main');
  if(page==='Temsilciler')root.innerHTML=peopleHTML();
  if(page==='Ana Sayfa')root.insertAdjacentHTML('beforeend',discoveryHTML());
  if(page==='Global DEI')root.innerHTML=globalSoon();
  if(page==='Aylık Bülten'){
    root.innerHTML='<span class="eyebrow">'+L('HİKÂYELER · İLHAM · GÜNDEM','STORIES · INSPIRATION · NEWS')+'</span><h2>'+L('DEI Editoryal',
    'DEI Editorial')+'</h2>'+storyCards()+section(L('İzleme listesi','Watch list'),'<p class="sub">'+L('İzle · Öğren · Düşün','Watch · Learn · Reflect')+'</p>'+talkCards())+newsletter()
  }
  if(page==='Etkinlikler'){
    root.innerHTML=events();
    if(live[page]){
      let nodes=Array.from(root.children).map((n,i)=>({
        key:'base-'+i,html:n.outerHTML
      }));
      let config=live[page];
      if(config.version===2027){
        let layout={
          ...config,blocks:config.blocks.filter(b=>!b.date)
        };
        applyGrid(root,layout,nodes)
      }
    }
  }
  document.querySelectorAll('nav button').forEach(b=>{
    if(b.textContent==='Global DEI')b.classList.add('global-nav')
  });
  const footer = document.querySelector('.footer');
  if (footer) footer.innerHTML = '<span>'+L('Mondelēz Türkiye · Çeşitlilik, Eşitlik ve Kapsayıcılık','Mondelēz Türkiye · Diversity, Equity & Inclusion')+'</span><span>2027 · '+L('Çeşitlilik Merkezi','DEI Hub')+'</span>';
  const brand = document.querySelector('.brand small');
  if (brand) brand.textContent = L('TÜRKİYE · ÇEŞİTLİLİK MERKEZİ','TÜRKİYE · DEI HUB');
  translateUI();
  if(lang==='tr') document.querySelectorAll('nav button').forEach(b=>{if(b.textContent==='Global DEI')b.textContent='Küresel DEI'});
};
render();

