const stories=[
{
  title:'Kadınların sesi, geleceğin gücü',desc:'Ofisten fabrikaya, sahadan liderliğe: farklı deneyimlerin iş yaşamını nasıl zenginleştirdiğini keşfet.',
  img:'factory',tag:'KADIN & TEMSİLİYET',body:'2025 yılında Kadın Çalışanlarımızın Sesi videosu hazırlandı. 2026 stratejisinde kadınların liderlikte ve yetenek havuzunda temsili öncelikli alanlardan biri. Farklı kariyer deneyimlerinin görünür olması, eşit fırsat kültürünün gelişmesine katkı sağlar.'
},
{
  title:'Nesiller birbirinden öğreniyor',desc:'Tersine mentorluk ile deneyim, merak ve yeni bakış açıları aynı masada buluşuyor.',
  img:'mentoring',tag:'NESİLLER ARASI UYUM',body:'2025 yılında Türkiye’de başlatılan tersine mentorluk programı, farklı nesillerin karşılıklı öğrenmesini destekliyor. 2026 planında en az 15 liderle eşleşme ve ortak öğrenme oturumları hedefleniyor.'
},
{
  title:'Herkesin ait olduğu bir kültür',desc:'Gündelik iş alışkanlıklarında kapsayıcılığı güçlendiren küçük ama etkili adımlar.',
  img:'workshop',tag:'KAPSAYICI KÜLTÜR',body:'Toplantılarda herkese konuşma alanı açmak, farklı görüşleri dinlemek ve geri bildirim verirken saygılı olmak kapsayıcılığın gündelik örnekleridir. Kapsayıcı iletişim, 2026 DEI planının temel konularından biridir.'
},
{
  title:'Birlikte topluma değer katmak',desc:'Gönüllülük ve dayanışma, topluluklarımız arasında bağ kurmanın bir yolu.',
  img:'volunteer',tag:'TOPLULUK',body:'Bu örnek editoryal içerik, gönüllülük ve dayanışmayı teşvik eden bir Hub haberi formatını gösterir. Gerçek etkinlik fotoğrafları ve sonuçları komite onayıyla eklenebilir.'
}
];
const talks=[
{
  title:'How to overcome our biases?',speaker:'Vernā Myers',desc:'Önyargılarımızı fark etmek ve onlarla yüzleşmek üzerine.',
  img:'workshop',url:'https://www.ted.com/talks/verna_myers_how_to_overcome_our_biases_walk_boldly_toward_them',
  tag:'Bilinçsiz önyargı'
},
{
  title:'3 ways to be a better ally in the workplace',speaker:'Melinda Briana Epler',desc:'İş yerinde daha iyi bir destekçi olmak için üç yaklaşım.',
  img:'mentoring',url:'https://www.ted.com/talks/melinda_briana_epler_3_ways_to_be_a_better_ally_in_the_workplace',
  tag:'Allyship'
},
{
  title:'How to turn a group of strangers into a team',speaker:'Amy Edmondson',desc:'Farklı uzmanlık ve geçmişlerden gelen insanların iş birliği.',
  img:'team',url:'https://www.ted.com/talks/amy_edmondson_how_to_turn_a_group_of_strangers_into_a_team',
  tag:'Takım kültürü'
}
];
const photo=(name,alt=tr('Temsili iş yeri fotoğrafı','Illustrative workplace image'))=>'<img loading="lazy" src="images/'+name+'.jpg" alt="'+e(alt)+'">';
function storyCards(list=stories){
  return '<div class="newsgrid">'+list.map((s)=>'<article class="news-card" tabindex="0"><button class="image-button" onclick="openStory('+
  stories.indexOf(s)+')" aria-label="'+e(s.title)+'">'+photo(s.img)+'</button><div class="news-copy"><span class="eyebrow">'+
  e(s.tag)+'</span><h3>'+e(s.title)+'</h3><p>'+e(s.desc)+'</p><button class="read" onclick="openStory('+stories.indexOf(s)+
  ')">Haberi oku</button></div></article>').join('')+'</div>'
}
function openStory(i){
  const s=stories[i];
  document.getElementById('article').innerHTML='<button class="close" onclick="document.getElementById(\'storydialog\').close()" aria-label="Kapat">×</button>'+
  photo(s.img)+'<div class="article-content"><span class="eyebrow">'+e(s.tag)+'</span><h2>'+e(s.title)+'</h2><p>'+e(s.desc)+
  '</p><p>'+e(s.body)+'</p><small>Örnek editoryal içerik · Görseller temsilidir.</small></div>';
  document.getElementById('storydialog').showModal()
}
function talkCards(){
  return '<div class="newsgrid">'+talks.map(t=>'<article class="news-card"><a class="video-cover" href="'+t.url+'" target="_blank" rel="noopener">'+
  photo(t.img)+'<span class="play">▶</span><b>TED</b></a><div class="news-copy"><span class="eyebrow">'+e(t.tag)+'</span><h3>'+
  e(t.title)+'</h3><p><strong>'+e(t.speaker)+'</strong> · '+e(t.desc)+'</p><a class="read" href="'+t.url+'" target="_blank" rel="noopener">TED’de izle</a></div></article>').join('')+
  '</div>'
}
function editorialHome() {
  const t = tr;
  const tag = (a,b) => '<span class="eyebrow">' + t(a,b) + '</span>';
  const priorities = [
    ['Kadın ve temsil','Women & representation'],
    ['Nesiller arası uyum','Intergenerational harmony'],
    ['Kapsayıcı kültür','Inclusive culture']
  ];
  return '<div class="maghero"><div class="magcopy">' +
    tag('ÇEŞİTLİLİK · EŞİTLİK · KAPSAYICILIK','DIVERSITY · EQUITY · INCLUSION') +
    '<h1>' + t('Farklılıklarımızla<br><em>daha güçlüyüz.</em>','Through our differences,<br><em>we are stronger.</em>') + '</h1>' +
    '<p>' + t('Çeşitliliğe sahip, kapsayıcı ve birbirine bağlı topluluğumuzla daha güçlüyüz.','We are stronger through our diverse, inclusive and connected community.') + '</p>' +
    '<button class="btn gold" onclick="go(\'Global DEI\')">' + t('Manifestomuzu keşfet','Discover our manifesto') + '</button>' +
    '<div class="herotag">MONDELĒZ TÜRKİYE &nbsp; / &nbsp; ' + t('ÇEŞİTLİLİK MERKEZİ','DEI HUB') + '</div></div><div class="magphoto">' +
    photo('team',t('Temsili çeşitlilik ve iş birliği fotoğrafı','Illustrative diversity and teamwork image')) +
    '<div class="photo-note">' + t('Temsili görsel','Illustrative image') + '</div></div></div>' +
    '<div class="quickbar">' +
    [['84%','2025 çalışan bağlılığı','2025 engagement'],['91%','Raporlama güveni','Confidence in reporting'],['3','2026 stratejik öncelik','2026 strategic priorities'],['99','Anket katılımcısı','Survey respondents']].map(r =>
      '<div><b>'+r[0]+'</b><span>'+t(r[1],r[2])+'</span></div>').join('') +
    '</div><section class="section"><div class="sectionhead"><div>' +
    tag('TOPLULUĞUMUZDAN','FROM OUR COMMUNITY') +
    '<h2>'+t('Bizden hikâyeler','Stories from our community')+'</h2><p class="sub">'+t('İnsanlar, fikirler ve birlikte yarattığımız değişim.','People, ideas and the change we create together.')+'</p></div>' +
    '<button class="pill" onclick="go(\'Aylık Bülten\')">'+t('Tüm içerikler','All stories')+'</button></div>'+
    storyCards(stories.slice(0,3))+'</section><section class="section feature"><div class="featurephoto">'+photo('factory')+
    '</div><div class="featurecopy">'+tag('2026 · STRATEJİK ÖNCELİKLER','2026 · STRATEGIC PRIORITIES')+
    '<h2>'+t('Değişim her gün,<br>her yerde başlar.','Change starts every day,<br>everywhere.')+'</h2><p>'+
    t('Ofis, fabrika ve saha dahil her çalışma ortamında fırsat eşitliğini ve aidiyeti güçlendirmek için üç ortak hedefimiz var.','Three shared priorities strengthen equal opportunity and belonging across our offices, factories and field teams.')+'</p>'+
    priorities.map((r,i)=>'<div class="featureline"><span>0'+(i+1)+'</span><strong>'+t(...r)+'</strong></div>').join('')+
    '</div></section><section class="section"><div class="sectionhead"><div>'+tag('2025 · YOLCULUĞUMUZ','2025 · OUR JOURNEY')+
    '<h2>'+t('Birlikte başardıklarımız','What we achieved together')+'</h2></div><button class="pill" onclick="go(\'Etkinlikler\')">'+t('Etkinlik arşivi','Event archive')+'</button></div>'+
    grid(archive25.slice(0,3).map((r,i)=>'<article class="news-card">'+photo(['workshop','volunteer','mentoring'][i])+
      '<div class="news-copy"><span class="badge">'+t('2025 · Tamamlandı','2025 · Completed')+'</span><h3>'+e(t(r[0],r[1]))+'</h3><p>'+e(t(r[2],r[3]))+'</p></div></article>'))+
    '</section><section class="section voice"><div>'+tag('SESİN DEĞERLİ','YOUR VOICE MATTERS')+
    '<h2>'+t('Her ses değişimin bir parçası.','Every voice is part of change.')+'</h2><p>'+t('Fikirlerin, soruların ve önerilerinle katkıda bulun.','Contribute your ideas, questions and suggestions.')+'</p></div><button class="btn gold" onclick="go(\'Öneri & Bildirim\')">'+t('Fikrini paylaş','Share your idea')+'</button></section>'+
    '<p class="photodisclaimer">'+t('Fotoğraflar yapay zekâ ile üretilmiş temsili görsellerdir; gerçek Mondelēz çalışanı veya tesis kaydı değildir. Haberler örnek editoryal içeriklerdir.','Images are AI-generated illustrations, not photographs of actual Mondelēz employees or facilities. Stories are editorial examples.')+'</p>';
}
