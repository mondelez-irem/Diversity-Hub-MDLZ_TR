const stories=[
{
  title:'Kadınların sesi, geleceğin gücü',desc:'Ofisten fabrikaya, sahadan liderliğe: farklı deneyimlerin iş yaşamını nasıl zenginleştirdiğini keşfet.',
  img:'factory',tag:'KADIN & TEMSİLİYET',body:'2025 yılında Kadın Çalışanlarımızın Sesi videosu hazırlandı. 2026 stratejisinde kadınların liderlikte ve yetenek havuzunda temsili öncelikli alanlardan biri. Farklı kariyer deneyimlerinin görünür olması, eşit fırsat kültürünün gelişmesine katkı sağlar.'
},
{
  title:'Nesiller birbirinden öğreniyor',desc:'Reverse Mentoring ile deneyim, merak ve yeni bakış açıları aynı masada buluşuyor.',
  img:'mentoring',tag:'NESİLLER ARASI UYUM',body:'2025 yılında Türkiye’de başlatılan Reverse Mentoring programı, farklı nesillerin karşılıklı öğrenmesini destekliyor. 2026 planında en az 15 liderle eşleşme ve ortak öğrenme oturumları hedefleniyor.'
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
const photo=(name,alt='Temsili iş yeri fotoğrafı')=>'<img loading="lazy" src="images/'+name+'.jpg" alt="'+e(alt)+'">';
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
function editorialHome(){
  return ('<div class="maghero"><div class="magcopy"><span class="eyebrow">DIVERSITY · EQUITY · INCLUSION</span>' +
    '<h1>Farklılıklarımızla<br><em>daha güçlüyüz.</em></h1><p>We are stronger through our diverse, inclusive and connected community.</p>' +
    '<button class="btn gold" onclick="go(\'Global DEI\')">Manifestomuzu keşfet</button><div class="herotag">' +
    'MONDELĒZ TÜRKİYE &nbsp; / &nbsp; DEI HUB</div></div><div class="magphoto">')+
  photo('team','Temsili çeşitlilik ve iş birliği fotoğrafı')+('<div class="photo-note">Temsili görsel</div></div></div><div class="quickbar"><div><b>84%</b>' +
    '<span>2025 Engagement</span></div><div><b>91%</b><span>Raporlama güveni</span></div><div><b>' +
    '3</b><span>2026 stratejik öncelik</span></div><div><b>99</b><span>Anket katılımcısı</span>' +
    '</div></div><section class="section"><div class="sectionhead"><div><span class="eyebrow">FROM OUR COMMUNITY</span>' +
    '<h2>Bizden hikâyeler</h2><p class="sub">İnsanlar, fikirler ve birlikte yarattığımız değişim.</p>' +
    '</div><button class="pill" onclick="go(\'Aylık Bülten\')">Tüm içerikler</button></div>')+
  storyCards(stories.slice(0,3))+'</section><section class="section feature"><div class="featurephoto">'+photo('factory')+
  ('</div><div class="featurecopy"><span class="eyebrow">2026 · STRATEGIC PRIORITIES</span><h2>' +
    'Değişim her gün,<br>her yerde başlar.</h2><p>Ofis, fabrika ve saha dahil her çalışma ortamında fırsat eşitliğini ve aidiyeti güçlendirmek için üç ortak hedefimiz var.</p>')+
  ['Kadın & Temsiliyet','Nesiller Arası Uyum','Kapsayıcı Kültür'].map((x,i)=>'<div class="featureline"><span>0'+(i+1)+'</span><strong>'+
  x+'</strong></div>').join('')+('</div></section><section class="section"><span class="eyebrow">WATCH · LEARN · REFLECT</span>' +
    '<h2>İlham veren konuşmalar</h2><p class="sub">DEI üzerine farklı bakış açıları: editörün TED seçkisi.</p>')+
  talkCards()+('</section><section class="section"><div class="sectionhead"><div><span class="eyebrow">2025 · OUR JOURNEY</span>' +
    '<h2>Birlikte başardıklarımız</h2></div><button class="pill" onclick="go(\'Etkinlikler\')">' +
    'Etkinlik arşivi</button></div>')+
  grid(DATA[10].slice(1,4).map((r,i)=>'<article class="news-card">'+photo(['workshop','volunteer','mentoring'][i])+'<div class="news-copy"><span class="badge">2025 · Tamamlandı</span><h3>'+
  e(r[0])+'</h3><p>'+e(r[1])+'</p></div></article>'))+('</section><section class="section voice"><div><span class="eyebrow">YOUR VOICE MATTERS</span>' +
    '<h2>Her ses değişimin bir parçası.</h2><p>Fikirlerin, soruların ve önerilerinle katkıda bulun.</p>' +
    '</div><button class="btn gold" onclick="go(\'Öneri & Bildirim\')">Fikrini paylaş</button></section>' +
    '<p class="photodisclaimer">Fotoğraflar yapay zekâ ile üretilmiş temsili görsellerdir; gerçek Mondelēz çalışanı veya tesis kaydı değildir. Haberler örnek editoryal içeriklerdir.</p>')
}
