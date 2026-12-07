/* Hub resource, representative and language extensions. */
let lang=localStorage.getItem('deiLanguage')||'tr';
let profilePhotos=JSON.parse(localStorage.getItem('deiProfilePhotos')||'{}');
let resourceFiles=JSON.parse(localStorage.getItem('deiResourceFiles')||'null')||structuredClone(typeof repositoryResources==="object"&&repositoryResources?repositoryResources:{
});
const defaultRepresentatives=[...new Set(['Hale','İrem',...DATA[6].slice(1).map(r=>r[0]).filter(n=>!/^irem$/i.test(n))])].sort((a,
b)=>a.localeCompare(b,'tr'));
let representativeNames=JSON.parse(localStorage.getItem('deiRepresentatives')||'null')|| (typeof repositoryRepresentatives!=='undefined'&&Array.isArray(repositoryRepresentatives)?repositoryRepresentatives:defaultRepresentatives);
function saveRepresentatives(){
  representativeNames.sort((a,b)=>a.localeCompare(b,'tr'));
  localStorage.setItem('deiRepresentatives',JSON.stringify(representativeNames));
  render()
}
function addRepresentative(ev){
  ev.preventDefault();
  if(!roleAccess())return;
  let n=ev.currentTarget.personName.value.trim();
  if(!n||representativeNames.some(x=>slug(x)===slug(n)))return alert(tr('Bu isim zaten mevcut.','This name already exists.'));
  representativeNames.push(n);
  saveRepresentatives()
}
function removeRepresentative(i){
  if(!roleAccess())return;
  let n=representativeNames[i];
  if(!n||!confirm(tr(n+' açık Hub listesinden kaldırılsın mı?', 'Remove '+n+' from the public Hub list?')))return;
  representativeNames.splice(i,1);
  saveRepresentatives()
}
function exportRepresentatives(){
  if(!roleAccess())return;
  let blob=new Blob(['const repositoryRepresentatives = '+JSON.stringify(representativeNames,null,2)+';\n'],
  {
    type:'text/javascript'
  });
  let u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;
  a.download='representatives.js';
  a.click();
  URL.revokeObjectURL(u)
}
const tr=(a,b)=>lang==='en'?b:a;
const slug=n=>n.toLocaleLowerCase('tr-TR').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,
'').replace(/\s+/g,'-');
function personImage(n){
  return profilePhotos[n]||'images//'+slug(n)+'.png'
}
function personCard(n){
  return '<article class="person-card"><div class="person-photo"><img src="'+e(personImage(n))+'" alt="'+e(n)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>'+
  e(n[0])+'</span></div><h3>'+e(n)+'</h3></article>'
}
function peopleHTML(){
  return '<div class="eyebrow">ONE TEAM · DEI</div><h2>'+tr('Temsilcilerimiz','Our representatives')+'</h2><p class="sub">'+
  tr('Farklılıklarımızla birlikte güçlüyüz.','Stronger together through our differences.')+'</p><div class="people-grid">'+
  representativeNames.map(personCard).join('')+'</div>'
}
function uploadPerson(index,file){
  if(!roleAccess()||!file||!file.type.startsWith('image/'))return;
  let name=representativeNames[index];
  if(!name)return;
  let r=new FileReader;
  r.onload=()=>{
    let img=new Image();
    img.onload=()=>{
      let c=document.createElement('canvas');
      let ratio=Math.min(1,600/Math.max(img.width,img.height));
      c.width=Math.round(img.width*ratio);
      c.height=Math.round(img.height*ratio);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      profilePhotos[name]=c.toDataURL('image/jpeg',.78);
      try{
        localStorage.setItem('deiProfilePhotos',JSON.stringify(profilePhotos));
        render()
      }
      catch{
        alert(tr('Depolama alanı dolu.','Storage is full.'))
      }
    };
    img.src=r.result
  };
  r.readAsDataURL(file)
}
function personAdmin(){
  return '<h2>'+tr('Temsilci fotoğrafları','Representative photos')+'</h2><p class="sub">'+tr('GitHub: images//isim.png · Yüklenen fotoğraf bu tarayıcıda öncelikli gösterilir.',
  'GitHub: images//name.png · Uploaded photos override repository images in this browser.')+'</p><div class="card"><div class="workspace-head"><h3>'+
  tr('Temsilci sayısı','Representative count')+': '+representativeNames.length+'</h3><button class="pill" onclick="exportRepresentatives()">'+
  tr('GitHub için listeyi indir','Export roster for GitHub')+'</button></div><form class="row" onsubmit="addRepresentative(event)"><input name="personName" required maxlength="80" style="flex:1" placeholder="'+
  tr('Yeni temsilci adı','New representative name')+'"><button class="btn">'+tr('+ Temsilci ekle','+ Add representative')+
  '</button></form></div><div class="people-grid">'+representativeNames.map((n,i)=>'<div class="card">'+personCard(n)+'<p class="file-path">'+
  e('images//'+slug(n)+'.png')+'</p><label class="upload-label">'+tr('Fotoğraf yükle','Upload photo')+'<input type="file" accept="image/*" onchange="uploadPerson('+
  i+',this.files[0])"></label><button class="pill" onclick="delete profilePhotos[representativeNames['+i+']];localStorage.setItem(\'deiProfilePhotos\',JSON.stringify(profilePhotos));render()">'+
  tr('Repo görseline dön','Use repository photo')+'</button> <button class="pill" onclick="removeRepresentative('+i+')">'+
  tr('Listeden kaldır','Remove from roster')+'</button></div>').join('')+'</div>'
}
const resourceNames=[['Rehberler','Guides'],['Sunumlar','Presentations'],['Eğitim Materyalleri','Training materials'],
['Okuma Listesi','Reading list'],['İzleme Listesi','Watch list'],['Dinleme Listesi','Listening list'],
['Makale Arşivi','Article archive']];
function publicResources(i){
  return (resourceFiles[i]||[]).map((r,j)=>({
    r,j
  })).filter(x=>x.r.visibility==='public')
}
function resourceHTML(){
  return '<div class="eyebrow">'+tr('ÖĞREN · KEŞFET · GELİŞ','LEARN · EXPLORE · GROW')+'</div><h2>'+tr('Kaynaklar & Arşiv','Resources & Archive')+'</h2><p class="sub">'+
  tr('Kaynakları doğrudan Hub içerisinde görüntüleyin.','View resources directly inside the Hub.')+'</p><div class="grid">'+
  resourceNames.map((n,i)=>'<article class="card resource-card"><div class="symbol">▤</div><h3>'+e(tr(...n))+'</h3><p>'+ (publicResources(i).length?publicResources(i).length+
  ' PDF':tr('Eklenecek','Coming soon'))+'</p><button class="btn light" onclick="openResources('+i+')">'+tr('Kaynakları görüntüle',
  'View resources')+'</button></article>').join('')+'</div>'
}
function openResources(i){
  let d=document.getElementById('storydialog');
  document.getElementById('article').innerHTML='<button class="close" onclick="document.getElementById(\'storydialog\').close()">×</button><div class="article-content"><h2>'+
  e(tr(...resourceNames[i]))+'</h2>'+(publicResources(i).length?publicResources(i).map(({
    r,j
  })=>'<div class="card"><h3>'+e(r.title)+'</h3><button class="btn light" onclick="readPDF('+i+','+j+')">'+tr('PDF görüntüle',
  'View PDF')+'</button></div>').join(''):'<p>'+tr('Eklenecek','Coming soon')+'</p>')+'</div>';
  if(!d.open)d.showModal()
}
function readPDF(i,j){
  let r=resourceFiles[i]?.[j];
  if(!r||r.visibility!=='public')return;
  let src=r.url.startsWith('data:application/pdf')?r.url:safeURL(r.url);
  document.getElementById('article').innerHTML='<div class="article-content"><button class="pill" onclick="openResources('+
  i+')">'+tr('Geri','Back')+'</button><button class="close" onclick="document.getElementById(\'storydialog\').close()">×</button><h2>'+
  e(r.title)+'</h2><iframe class="pdf-reader" title="'+e(r.title)+'" src="'+e(src+'#toolbar=0&navpanes=0')+'"></iframe></div>'
}
function resourceAdmin(){
  return '<h2>'+tr('PDF kaynak yönetimi','PDF resource management')+'</h2><p class="sub">'+tr('Yalnızca açık Hub için onaylanmış PDF ekleyin. Kurum içi belgeler SharePoint yetkileriyle sunulmalıdır.',
  'Add only PDFs approved for the public Hub. Internal documents must use SharePoint permissions.')+'</p><form class="card" onsubmit="addResource(event)"><label><input type="checkbox" name="publicApproved" required style="width:auto"> '+
  tr('Açık Hub için yayın onayı var','Approved for public Hub publication')+'</label><label>'+tr('Kategori',
  'Category')+'</label><select name="category">'+resourceNames.map((n,i)=>'<option value="'+i+'">'+e(tr(...n))+'</option>').join('')+
  '</select><label>'+tr('Belge adı','Document title')+'</label><input name="title" required><label>PDF URL</label><input name="url" placeholder="resources/guide.pdf"><label>'+
  tr('PDF yükle (maks. 1 MB)','Upload PDF (max. 1 MB)')+'</label><input type="file" name="pdf" accept="application/pdf"><p><button class="btn">'+
  tr('Kaynağı ekle','Add resource')+'</button></p></form>'+resourceNames.map((n,i)=>'<div class="card section"><h3>'+e(tr(...n))+
  '</h3>'+(resourceFiles[i]||[]).map((r,j)=>'<p>'+e(r.title)+' <button class="pill" onclick="removeResource('+i+','+j+')">'+
  tr('Kaldır','Remove')+'</button></p>').join('')+'</div>').join('')
}
function addResource(ev){
  ev.preventDefault();
  if(!roleAccess())return;
  let f=ev.currentTarget;
  if(!f.publicApproved.checked)return;
  let i=f.category.value,title=f.title.value,url=f.url.value,file=f.pdf.files[0];
  function add(v){
    resourceFiles[i]??=[];
    resourceFiles[i].push({
      title,url:v,visibility:'public'
    });
    try{
      localStorage.setItem('deiResourceFiles',JSON.stringify(resourceFiles));
      render()
    }
    catch{
      resourceFiles[i].pop();
      alert('Storage limit')
    }
  }
  if(file){
    if(file.size>1000000||file.type!=='application/pdf')return alert('PDF max. 1 MB');
    let r=new FileReader;
    r.onload=()=>add(r.result);
    r.readAsDataURL(file)
  }
  else if(url&&safeURL(url))add(url);
  else alert(tr('PDF seçin veya bağlantı girin.','Choose a PDF or enter a link.'))
}
function removeResource(i,j){
  if(!roleAccess())return;
  resourceFiles[i].splice(j,1);
  localStorage.setItem('deiResourceFiles',JSON.stringify(resourceFiles));
  render()
}
const translations={
  'İç kullanım':'Internal use','MONDELĒZ TÜRKİYE · DEI':'MONDELĒZ TÜRKİYE · DEI','Ana Sayfa':'Home','Etkinlikler':'Events','Aylık Bülten':'Monthly Newsletter','Kaynaklar & Arşiv':'Resources & Archive',
  'Global DEI':'Global DEI','Temsilciler':'Representatives','Öneri & Bildirim':'Suggestions & Feedback',
  'Yönetim Paneli':'Management Portal','Siteyi düzenle':'Edit site','Çıkış':'Sign out','Farklılıklarımızla':'Through our differences,',
  'daha güçlüyüz.':'we are stronger.','Manifestomuzu keşfet':'Discover our manifesto','Bizden hikâyeler':'Stories from our community',
  'İnsanlar, fikirler ve birlikte yarattığımız değişim.':'People, ideas and the change we create together.',
  'Tüm içerikler':'All stories','Haberi oku':'Read story','İlham veren konuşmalar':'Inspiring talks','DEI üzerine farklı bakış açıları: editörün TED seçkisi.':'Different perspectives on DEI: our curated TED selection.',
  'TED’de izle':'Watch on TED','Birlikte başardıklarımız':'What we achieved together','Etkinlik arşivi':'Event archive',
  'Her ses değişimin bir parçası.':'Every voice is part of change.','Fikrini paylaş':'Share your idea',
  'Değişim her gün,':'Change starts every day,','her yerde başlar.':'everywhere.','Kadın & Temsiliyet':'Women & Representation',
  'Nesiller Arası Uyum':'Intergenerational Harmony','Kapsayıcı Kültür':'Inclusive Culture','Raporlama güveni':'Confidence in reporting',
  '2026 stratejik öncelik':'2026 strategic priorities','Anket katılımcısı':'Survey respondents','Kadınların sesi, geleceğin gücü':'Women’s voices, the power of the future',
  'Nesiller birbirinden öğreniyor':'Generations learn from each other','Herkesin ait olduğu bir kültür':'A culture where everyone belongs',
  'Birlikte topluma değer katmak':'Creating community impact together','2026 Planı':'2026 Plan','2025 Arşivi':'2025 Archive',
  'ETKİNLİK TAKVİMİ':'EVENT CALENDAR','Birlikte öğreniyoruz.':'We learn together.','Komite çalışma alanı':'Committee workspace',
  'KPI Takip':'KPI Tracking','Görev Yönetimi':'Task Management','İçerik Onayları':'Content Approvals',
  'Case Yönetimi':'Case Management','Sayfa Düzeni':'Page Layout','Kullanıcı Yönetimi':'User Management',
  'Giriş yap':'Sign in','Yönetim paneline giriş':'Management portal sign-in','Demo erişim kodu':'Demo access code',
  'Demo kullanıcı adı':'Demo username','Panele dön':'Back to portal','Taslağı kaydet':'Save draft','Önizle':'Preview',
  'Onaya gönder':'Submit for approval','+ İçerik ekle':'+ Add content','Kaynak yönetimi':'Resource management',
  'Temsilci fotoğrafları':'Representative photos','Fikirlerin, soruların ve önerilerinle katkıda bulun.':'Contribute your ideas, questions and suggestions.',
  'Temsili görsel':'Illustrative image','BİLİNÇSİZ ÖNYARGI':'UNCONSCIOUS BIAS','TAKIM KÜLTÜRÜ':'TEAM CULTURE',
  'KADIN & TEMSİLİYET':'WOMEN & REPRESENTATION','NESİLLER ARASI UYUM':'INTERGENERATIONAL HARMONY','KAPSAYICI KÜLTÜR':'INCLUSIVE CULTURE',
  '2025 · Tamamlandı':'2025 · Completed'
};
Object.assign(translations,{
  "Ofisten fabrikaya, sahadan liderliğe: farklı deneyimlerin iş yaşamını nasıl zenginleştirdiğini keşfet.": "From the office and factory floor to leadership: discover how different experiences enrich working life.",
   "Reverse Mentoring ile deneyim, merak ve yeni bakış açıları aynı masada buluşuyor.": "Reverse mentoring brings experience, curiosity and fresh perspectives together.",
   "Gündelik iş alışkanlıklarında kapsayıcılığı güçlendiren küçük ama etkili adımlar.": "Small but powerful steps towards inclusion in everyday working habits.",
   "Gönüllülük ve dayanışma, topluluklarımız arasında bağ kurmanın bir yolu.": "Volunteering and solidarity connect our communities.",
   "Ofis, fabrika ve saha dahil her çalışma ortamında fırsat eşitliğini ve aidiyeti güçlendirmek için üç ortak hedefimiz var.": "Three shared priorities strengthen equal opportunity and belonging across our offices, factories and field teams.",
   "Önyargılarımızı fark etmek ve onlarla yüzleşmek üzerine.": "Recognizing and confronting our biases.",
   "İş yerinde daha iyi bir destekçi olmak için üç yaklaşım.": "Three approaches to becoming a better ally at work.",
   "Farklı uzmanlık ve geçmişlerden gelen insanların iş birliği.": "Collaboration across different backgrounds and expertise.",
   "Fotoğraflar yapay zekâ ile üretilmiş temsili görsellerdir; gerçek Mondelēz çalışanı veya tesis kaydı değildir. Haberler örnek editoryal içeriklerdir.": "Images are AI-generated illustrations, not photographs of actual Mondelēz employees or facilities. Stories are editorial examples.",
   "Ofis, fabrika ve saha ekipleri için etkinlikler ve ortak deneyimler.": "Events and shared experiences for office, factory and field teams.",
   "Birlikte öğreniyor, gelişiyor ve ilerliyoruz.": "Learning, growing and moving forward together.", "Tarihi kesinleşmiş ve onaylanmış etkinlikler burada görünür; 2026 planı aşağıda yer alır.": "Approved events with confirmed dates appear here; the 2026 plan is below.",
   "İç kullanım · Prototip": "Internal use · Prototype", "Prototip kullanıcı hesapları. Gerçek şirket şifrenizi kullanmayın.": "Prototype accounts. Do not use real company credentials.",
   "Rol simülasyonu · Gerçek kimlik doğrulama veya ortak veri yok. Yalnızca kurgusal içerik kullanın.": "Role simulation · No real authentication or shared data. Use fictional content only.",
   "4 sütunlu canlı tasarım simülatörü · Taslak mod": "Four-column live design simulator · Draft mode",
   "Bu düzenleyici tarayıcıda çalışır; gerçek siteye ortak yayın için SharePoint/API entegrasyonu gerekir.": "This editor works locally; shared publishing requires SharePoint/API integration.",
   "SEÇİLİ BÖLÜM": "SELECTED SECTION", "Genişlik · 4 sütun": "Width · 4 columns", "Kart sütun sayısı": "Card columns",
   "Sıralama": "Order", "Yazı rengi": "Text color", "Arka plan tipi": "Background type", "Arka plan rengi": "Background color",
   "İkinci renk": "Second color", "Düz": "Solid", "Gradyan": "Gradient", "Başlık": "Title", "Etiket": "Tag",
   "İçerik": "Content", "Etkinlik / yayın tarihi": "Event / publication date", "Görsel URL": "Image URL",
   "Görsel yükle": "Upload image", "Bağlantı URL": "Link URL", "Bağlantı metni": "Link text", "Gizle": "Hide",
   "Göster": "Show", "Kaldır": "Remove", "JSON indir": "Export JSON", "Yayınla": "Publish", "Nihai onay ver": "Give final approval",
   "Revizyon iste": "Request revision", "Onayla": "Approve", "Görev ekle": "Add task", "Taslak oluştur": "Create draft",
   "Konu aç": "Start topic", "Ad": "Name", "Kullanıcı adı": "Username", "Rol": "Role", "Durum / İşlem": "Status / Action",
   "Kodu sıfırla": "Reset code", "Hesap oluştur": "Create account", "Demo kullanıcı ekle": "Add demo account",
   "Eklenecek": "Coming soon", "Aylık Bülten": "Monthly Newsletter", "DEI Editoryal": "DEI Editorial",
   "Hikâyeler, ilham ve gündem": "Stories, inspiration and news", "İzleme listesi": "Watch list", "Keşif listesi": "Discovery list",
   "Kitap önerileri": "Book recommendations", "Film & belgesel": "Films & documentaries", "İçerikler onay sürecinden sonra eklenecek.": "Content will be added after approval.",
   "Hazırlanıyor": "In preparation", "Farklılıklarımız inovasyon ve büyümenin kaynağı. Her sesin duyulduğu, herkesin ait hissettiği bir kültürü birlikte kuruyoruz.": "Our differences drive innovation and growth. Together we build a culture where every voice is heard and everyone belongs."
});
function translateUI(root=document.body){
  if(lang!=='en')return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n;
  while(n=walker.nextNode()){
    if(n.parentElement?.closest('script,style,textarea'))continue;
    let v=n.nodeValue.trim();
    if(translations[v])n.nodeValue=n.nodeValue.replace(v,translations[v])
  }
}
function toggleLanguage(){
  lang=lang==='tr'?'en':'tr';
  localStorage.setItem('deiLanguage',lang);
  document.documentElement.lang=lang;
  render()
}
const previousRender=render;
render=function(){
  previousRender();
  let root=document.getElementById('main');
  if(page==='Temsilciler'||page==='Kaynaklar & Arşiv'){
    root.innerHTML=page==='Temsilciler'?peopleHTML():resourceHTML();
    if(live[page]){
      let nodes=Array.from(root.children).map((n,i)=>({
        key:'base-'+i,html:n.outerHTML
      }));
      applyGrid(root,live[page],nodes)
    }
  }
  if(page==='Yönetim Paneli'&&session&&roleAccess()){
    let side=root.querySelector('.side'),target=root.querySelector('.admin>div');
    if(side){
      side.insertAdjacentHTML('beforeend','<button onclick="admin=\'Temsilci Fotoğrafları\';render()">'+tr('Temsilci fotoğrafları',
      'Representative photos')+'</button><button onclick="admin=\'Kaynak Yönetimi\';render()">'+tr('Kaynak yönetimi',
      'Resource management')+'</button>')
    }
    if(target&&admin==='Temsilci Fotoğrafları')target.innerHTML=personAdmin();
    if(target&&admin==='Kaynak Yönetimi')target.innerHTML=resourceAdmin()
  }
  document.querySelector('.topright').insertAdjacentHTML('afterbegin','<button class="btn light language-toggle" onclick="toggleLanguage()" aria-label="Change language">'+
  (lang==='tr'?'TR / EN':'EN / TR')+'</button>');
  translateUI();
  document.documentElement.lang=lang
};

