const pages=['Ana Sayfa','Etkinlikler','Aylık Bülten','Kaynaklar & Arşiv','Temsilciler','Öneri & Bildirim',
'Global DEI'];
let page='Ana Sayfa',admin='KPI Takip',role='Digital Maintainer',eventTab='2026 Planı',month='Aralik';
let state=JSON.parse(localStorage.getItem('deiDemo')||'{}');
state.tasks??=[{
  title:'DEI rehberi yayın hazırlığı',status:'To Do'
},{
  title:'Reverse Mentoring planı',status:'In Progress'
},{
  title:'2025 anket özeti',status:'Done'
}];
state.posts??=[];
state.cases??=[];
state.approvals??=[];
state.kpi??={
};
const save=()=>localStorage.setItem('deiDemo',JSON.stringify(state));
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}
[c]));
const card=(title,body,tag='')=>'<article class="card">'+(tag?'<span class="badge">'+e(tag)+'</span>':'')+'<h3>'+e(title)+
'</h3><p>'+e(body)+'</p></article>';
const grid=a=>'<div class="grid">'+a.join('')+'</div>';
const table=a=>'<div class="tablewrap"><table><thead><tr>'+a[0].map(x=>'<th>'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+
a.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+e(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const intro=(t,s)=>'<div class="eyebrow">MONDELĒZ TÜRKİYE · DEI</div><h2>'+t+'</h2><p class="sub">'+s+'</p>';
const section=(t,b)=>'<section class="section"><h2>'+t+'</h2>'+b+'</section>';
function go(p){
  page=p;
  render();
  window.scrollTo(0,0)
}
function home(){
  return '<div class="hero"><div><div class="eyebrow">Diversity • Equity • Inclusion</div><h1>Stronger<br>together.</h1><p>We are stronger through our diverse, inclusive and connected community.</p><button class="btn gold" onclick="go(\'Global DEI\')">Manifestomuzu keşfet</button></div><div class="orb"><b><span>D</span>IVERSITY<br><span>E</span>QUITY <span>&</span><br><span>I</span>NCLUSION</b></div></div>'+
  section('2026 stratejik önceliklerimiz',grid(DATA[1].slice(1).map((r,i)=>'<article class="card priority"><div class="symbol">'+
  ['♀','◎','◇'][i]+'</div><h3>'+['Kadın & Temsiliyet','Nesiller Arası Uyum','Kapsayıcı Kültür'][i]+'</h3><p>'+e(r[2])+'</p><span class="badge">'+
  e(r[3])+'</span></article>')))+section('Birlikte nasıl ilerliyoruz?', '<div class="split"><div class="card"><div class="eyebrow">2025 DEI anketi · 99 çalışan</div><div class="metric">84%</div><p>Genel ortalama engagement skoru</p><div class="line"><i style="width:84%"></i></div><p>91% raporlama güveni · 74% gelişim alanı</p></div><div class="card"><h3>Keşfet & katıl</h3><p>Etkinlikler, kaynaklar ve fikirlerin için tek bir alan.</p><div class="row"><button class="btn light" onclick="go(\'Etkinlikler\')">Etkinlikler</button><button class="btn light" onclick="go(\'Öneri & Bildirim\')">Fikrini paylaş</button></div></div></div>')+
  section('2025 yolculuğumuzdan',grid(DATA[10].slice(1,4).map(r=>card(r[0],r[1],'2025 · Tamamlandı'))))
}
function events(){
  return intro('Etkinlikler','Birlikte öğreniyor, gelişiyor ve ilerliyoruz.')+'<div class="tabs">'+['2026 Planı',
  '2025 Arşivi'].map(t=>'<button class="pill '+(eventTab===t?'on':'')+'" onclick="eventTab=\''+t+'\';render()">'+t+'</button>').join('')+
  '</div>'+grid((eventTab==='2026 Planı'?DATA[9]:DATA[10]).slice(1).map(r=>eventTab==='2026 Planı'?card(r[1],
  r[2],r[0]+' · Plan'):card(r[0],r[1]+' — '+r[2],'Tamamlandı')))
}
function newsletter(){
  return intro('Aylık Bülten','2026 editorial takvimi · Henüz yayınlanmamış planlar')+'<div class="tabs">'+DATA[11].slice(1).map(r=>'<button class="pill '+
  (month===r[0]?'on':'')+'" onclick="month=\''+e(r[0])+'\';render()">'+e(r[0])+'</button>').join('')+'</div>'+grid(DATA[11].slice(1).filter(r=>r[0]===month).map(r=>card(r[1],
  r[2]+' · '+r[3],r[0]+' 2026')))+section('Keşif listesi',grid(['Kitap önerileri','Film & belgesel','TED & podcast'].map(x=>card(x,
  'İçerikler onay sürecinden sonra eklenecek.','Hazırlanıyor'))))
}
function report(){
  return intro(tr('Öneri & Geri Bildirim','Suggestions & Feedback'),tr('Her fikir değerli. Daha kapsayıcı bir çalışma ortamını birlikte şekillendirelim.',
  'Every idea matters. Let’s shape a more inclusive workplace together.'))+'<form class="card" onsubmit="event.preventDefault()"><label>'+
  tr('Kategori','Category')+'</label><select><option>'+tr('Öneri','Suggestion')+'</option><option>'+tr('Soru',
  'Question')+'</option><option>'+tr('Diğer','Other')+'</option></select><label>'+tr('Konu','Topic')+'</label><input disabled><label>'+
  tr('Açıklama','Description')+'</label><textarea disabled></textarea><p class="sub">'+tr('Gönderim kanalı yakında açılacak.',
  'Submission channel coming soon.')+'</p><button class="btn" disabled>'+tr('Gönder','Submit')+'</button></form>'
}
function panel(){
  let mods=['KPI Takip','Görev Yönetimi','İçerik Onayları','DEI Talks','Case Yönetimi','Sayfa Düzeni'];
  let body='';
  if(admin==='KPI Takip')body=section('Kadın & Temsiliyet',table(DATA[15]))+section('Nesiller arası uyum',
  table(DATA[16]))+section('Kapsayıcı kültür',table(DATA[17]))+section('Aksiyon göstergeleri',table(DATA[18]));
  if(admin==='Görev Yönetimi')body='<form class="row" onsubmit="event.preventDefault();state.tasks.push({title:this.task.value,status:\'To Do\'});save();render()"><input required name="task" placeholder="Örnek görev adı" style="flex:1"><button class="btn">Görev ekle</button></form><div class="kanban section">'+
  ['To Do','In Progress','Done'].map(s=>'<div class="lane"><b>'+s+'</b>'+state.tasks.map((t,i)=>t.status===s?'<div class="card"><b>'+
  e(t.title)+'</b><select onchange="state.tasks['+i+'].status=this.value;save();render()">'+['To Do','In Progress',
  'Done'].map(v=>'<option '+(v===s?'selected':'')+'>'+v+'</option>').join('')+'</select></div>':'').join('')+'</div>').join('')+
  '</div>';
  if(admin==='İçerik Onayları')body='<form class="row" onsubmit="event.preventDefault();state.approvals.push({title:this.title.value,stage:0,votes:[]});save();render()"><input required name="title" placeholder="Örnek içerik başlığı" style="flex:1"><button class="btn">Taslak oluştur</button></form>'+
  state.approvals.map((a,i)=>'<div class="card section"><h3>'+e(a.title)+'</h3><p>'+['Taslak','Onay bekliyor',
  'Onaylandı','Yayında','Revizyon gerekli','Hale onayladı'][a.stage]+' · '+a.votes.length+'/3</p>'+(a.stage===0&&role==='Digital Maintainer'?'<button class="btn" onclick="state.approvals['+
  i+'].stage=1;save();render()">Üç onaya gönder</button>':a.stage===1&&role.startsWith('Admin')?'<button class="btn" onclick="vote('+
  i+')">Onayla</button> <button class="btn light" onclick="reject('+i+')">Revizyon iste</button>':a.stage===2&&role==='Hale'?'<button class="btn" onclick="state.approvals['+
  i+'].stage=5;save();render()">Nihai onay ver</button> <button class="btn light" onclick="reject('+i+')">Revizyon iste</button>':a.stage===5&&role==='Digital Maintainer'?'<button class="btn" onclick="publishApproved('+
  i+')">Yayınla</button>':a.stage===4&&role==='Digital Maintainer'?'<p>'+e(a.note)+'</p><button class="btn" onclick="state.approvals['+
  i+'].stage=1;state.approvals['+i+'].votes=[];save();render()">Tekrar onaya sun</button>':'')+'</div>').join('');
  if(admin==='DEI Talks')body='<form class="card" onsubmit="event.preventDefault();state.posts.unshift({title:this.title.value,category:this.category.value,likes:0});save();render()"><label>Kategori</label><select name="category">'+
  DATA[20].slice(1).map(r=>'<option>'+e(r[0])+'</option>').join('')+'</select><label>Örnek konu</label><input name="title" required><p><button class="btn">Konu aç</button></p></form>'+
  state.posts.map((p,i)=>'<div class="card section"><span class="badge">'+e(p.category)+'</span><h3>'+e(p.title)+'</h3><button class="btn light" onclick="state.posts['+
  i+'].likes++;save();render()">Beğen · '+p.likes+'</button></div>').join('');
  if(admin==='Case Yönetimi')body=state.cases.length?state.cases.map((c,i)=>'<div class="card section"><h3>'+e(c.id)+'</h3><p>'+
  e(c.category)+' · '+e(c.topic)+'</p><select onchange="state.cases['+i+'].status=this.value;save();render()">'+['Yeni',
  'Atandı','İnceleniyor','Çözüldü','Kapatıldı'].map(s=>'<option '+(s===c.status?'selected':'')+'>'+s+'</option>').join('')+
  '</select></div>').join(''):'<div class="card empty">Henüz demo case yok.</div>';
  if(admin==='Sayfa Düzeni')body=role==='Digital Maintainer'?table(DATA[22]):'<div class="notice">Bu bölüm Digital Maintainer rolüne özeldir.</div>';
  return intro('Yönetim Paneli','Komite çalışma alanı')+'<div class="notice">Rol simülasyonu · Gerçek kimlik doğrulama veya ortak veri yok. Yalnızca kurgusal içerik kullanın.</div><div class="row"><label>Demo rolü</label><select style="max-width:260px" onchange="role=this.value;render()">'+
  ['Digital Maintainer','Content Maintainer','Hale','Admin 1','Admin 2','Admin 3','Temsilci'].map(x=>'<option '+(x===role?'selected':'')+
  '>'+x+'</option>').join('')+'</select></div><div class="admin section"><aside class="side">'+mods.map(m=>'<button class="'+
  (m===admin?'active':'')+'" onclick="admin=\''+m+'\';render()">'+m+'</button>').join('')+'</aside><div><h2>'+admin+'</h2>'+
  body+'</div></div>'
}
function vote(i){
  let a=state.approvals[i];
  if(!a.votes.includes(role))a.votes.push(role);
  if(a.votes.length===3)a.stage=2;
  save();
  render()
}
function reject(i){
  let note=prompt('Revizyon notu (kurgusal)');
  if(note&&note.trim()){
    state.approvals[i].note=note;
    state.approvals[i].stage=4;
    save();
    render()
  }
}
function render(){
  document.getElementById('nav').innerHTML=pages.map(p=>'<button class="'+(p===page?'active':'')+'" onclick="go(\''+p+'\')">'+
  p+'</button>').join('');
  let html=page==='Ana Sayfa'?editorialHome():page==='Etkinlikler'?events():page==='Aylık Bülten'?intro('DEI Editoryal',
  'Hikâyeler, ilham ve gündem')+storyCards()+section('İzleme listesi',talkCards())+newsletter():page==='Kaynaklar & Arşiv'?intro('Kaynaklar & Arşiv',
  'Öğrenme ve farkındalık merkezi · Dosyalar SharePoint üzerinden eklenecek')+grid(DATA[12].slice(1).map(r=>card(r[0],
  r[1],r[2]))):page==='Global DEI'?intro('Global DEI','Diversity & Inclusion Manifesto')+'<div class="hero"><div><div class="eyebrow">Our core value</div><h1>Embrace the power of difference.</h1><p>Farklılıklarımız inovasyon ve büyümenin kaynağı. Her sesin duyulduğu, herkesin ait hissettiği bir kültürü birlikte kuruyoruz.</p></div></div>'+
  section('CU DEI Framework',grid(['Colleagues — Temsiliyet','Culture — Aidiyet','Community — Bağlılık'].map(t=>card(t,
  'Çeşitlilik, eşitlik ve kapsayıcılık kültürümüzün temel taşı.')))):page==='Temsilciler'?(typeof peopleHTML==='function'?peopleHTML():intro('Temsilciler',
  '')):page==='Öneri & Bildirim'?report():['Rehber','Taahhütler'].includes(page)?'':panel();
  document.getElementById('main').innerHTML=html
}
