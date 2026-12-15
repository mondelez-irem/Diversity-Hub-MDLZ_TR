/* DEI editorial desk — public cards and local approval workflow. */
const deskT = (trText,enText) => lang === 'en' ? enText : trText;
const deskTypes = {
  event: ['Etkinlik ve başvuru','Event & registration'],
  award: ['Ödül ve başarı','Award & achievement'],
  leadership: ['Üst yönetimden mesaj','Leadership message'],
  newsletter: ['Aylık bülten','Monthly newsletter'],
  announcement: ['Duyuru','Announcement']
};
const deskStatuses = {
  draft: ['Taslak','Draft'], review: ['İncelemede','In review'],
  approved: ['Hale onayı bekliyor','Pending Hale approval'],
  final: ['Yayın onaylı','Approved for publication'],
  published: ['Yayında','Published'], archived: ['Arşivlendi','Archived']
};
const deskStorage = 'deiEditorialDeskLiveV2';
let deskItems;
try { deskItems = JSON.parse(localStorage.getItem(deskStorage)) || structuredClone(bulletinRepository); }
catch { deskItems = structuredClone(bulletinRepository); }
let deskEdit = '', deskSlide = 0, deskTimer, deskPaused = false;
const deskText = (item,key) => item[key+(lang==='en'?'EN':'TR')] || '';
const deskLabel = (pairs,key) => deskT(...(pairs[key] || [key,key]));
const deskPublic = () => deskItems.filter(x => x.status === 'published');
const deskDate = value => value ? new Date(value+'T12:00:00').toLocaleDateString(lang==='en'?'en-GB':'tr-TR',{day:'numeric',month:'long',year:'numeric'}) : '';
const deskToday = () => new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Istanbul'});
const deskExpired = item => !!item.deadline && item.deadline < deskToday();
const deskCanEdit = () => roleAccess();
const deskCanReview = () => /^Admin [123]$/.test(session?.role || '');
const deskCanAccess = () => deskCanEdit() || deskCanReview() || session?.role === 'Hale';
function deskURL(value) {
  if (!value) return '';
  if (/^mailto:[^\s]+$/i.test(value)) return value;
  return safeURL(value);
}
function deskImage(value) {
  if (/^data:image\/(png|jpeg|webp);base64,/i.test(value || '')) return value;
  return value ? safeURL(value) : '';
}
function deskSave() {
  try { localStorage.setItem(deskStorage,JSON.stringify(deskItems)); return true; }
  catch { alert(deskT('Depolama alanı dolu. Görseli GitHub yolu ile ekleyin.','Storage is full. Use a repository image path.')); return false; }
}
function deskMedia(item) {
  const image = deskImage((lang==='en'?item.imageEN:item.imageTR)||item.image);
  return image ? '<img class="desk-media" src="'+e(image)+'" alt="'+e(deskText(item,'title'))+'">' :
    '<div class="desk-art desk-'+e(item.type)+'"><span>DEI · 2027</span><strong>'+({event:'↗',award:'✦',leadership:'“',newsletter:'▤',announcement:'✳'}[item.type]||'✦')+'</strong><small>'+e(deskLabel(deskTypes,item.type))+'</small></div>';
}
function deskActions(item) {
  let url=deskURL(item.link), related=deskURL(item.related), expired=deskExpired(item);
  return '<div class="desk-actions">'+
    (url && !(item.type==='event'&&expired)?'<a class="btn gold" target="_blank" rel="noopener" href="'+e(url)+'">'+deskT(item.type==='event'?'Katılım formu':'İçeriği aç',item.type==='event'?'Registration form':'Open content')+'</a>':'')+
    (related?'<a class="pill" target="_blank" rel="noopener" href="'+e(related)+'">'+deskT('İlgili kaynaklar','Related resources')+'</a>':'')+
    (item.contact?'<span class="desk-contact">'+deskT('İletişim: ','Contact: ')+e(item.contact)+'</span>':'')+'</div>';
}
function deskCard(item) {
  const expired=deskExpired(item);
  return '<article class="desk-card '+(item.mode==='banner'?'desk-banner':'')+'">'+deskMedia(item)+
    '<div class="desk-copy"><span class="desk-kicker">'+e(deskLabel(deskTypes,item.type))+'</span>'+
    '<h3>'+e(deskText(item,'title'))+'</h3><p>'+e(deskText(item,'text'))+'</p>'+
    (item.date?'<span class="desk-chip">'+deskT('Etkinlik: ','Event: ')+e(deskDate(item.date))+'</span>':'')+
    (item.deadline?'<span class="desk-chip '+(expired?'desk-ended':'desk-deadline')+'">'+deskT(expired?'Başvuru kapandı: ':'Son başvuru: ',expired?'Registration closed: ':'Deadline: ')+e(deskDate(item.deadline))+'</span>':'')+
    (item.type==='event'&&!item.date&&!item.deadline?'<span class="desk-chip">'+deskT('Tarih duyurulacak','Date to be announced')+'</span>':'')+
    deskActions(item)+'</div></article>';
}
function deskCarousel() {
  const items=deskPublic().filter(x=>x.featured && !(x.type==='event'&&deskExpired(x)));
  if(!items.length) return '';
  deskSlide=Math.min(deskSlide,items.length-1);
  return '<section class="section desk-section" aria-label="'+deskT('Gündem','Highlights')+'"><div class="desk-heading"><div><span class="desk-kicker">'+deskT('GÜNDEM · DUYURULAR','HIGHLIGHTS · ANNOUNCEMENTS')+'</span><h2>'+deskT('Şu anda DEI gündeminde','What’s happening in DEI')+'</h2></div><div class="desk-controls">'+
    (items.length>1?'<button class="pill" onclick="deskMove(-1)" aria-label="'+deskT('Önceki','Previous')+'">‹</button><button class="pill" id="desk-pause" onclick="deskPause()">'+(deskPaused?'▶':'Ⅱ')+'</button><button class="pill" onclick="deskMove(1)" aria-label="'+deskT('Sonraki','Next')+'">›</button>':'')+
    '</div></div><div id="desk-slides">'+items.map((x,i)=>'<div class="desk-slide" '+(i===deskSlide?'':'hidden')+'>'+deskCard(x)+'</div>').join('')+'</div><div class="desk-dots">'+items.map((x,i)=>'<button class="'+(i===deskSlide?'active':'')+'" aria-label="'+e(deskText(x,'title'))+'" onclick="deskMove('+i+',true)"></button>').join('')+'</div></section>';
}
function deskMove(n,absolute=false) {
  const slides=[...document.querySelectorAll('.desk-slide')];
  if(!slides.length) return;
  deskSlide=absolute?n:(deskSlide+n+slides.length)%slides.length;
  slides.forEach((s,i)=>s.hidden=i!==deskSlide);
  document.querySelectorAll('.desk-dots button').forEach((b,i)=>b.classList.toggle('active',i===deskSlide));
}
function deskPause() {
  deskPaused=!deskPaused;
  const b=document.getElementById('desk-pause');
  if(b) b.textContent=deskPaused?'▶':'Ⅱ';
}
function deskUpcoming() {
  const items=deskPublic().filter(x=>x.type==='event'&&!deskExpired(x)&&(!x.date||x.date>=deskToday()))
    .sort((a,b)=>(a.deadline||a.date||'9999').localeCompare(b.deadline||b.date||'9999'));
  return '<section class="section desk-section"><span class="desk-kicker">'+deskT('KATIL · BAĞLAN','JOIN · CONNECT')+'</span><h2>'+deskT('Yaklaşan etkinlikler ve başvurular','Upcoming events & registrations')+'</h2>'+
    (items.length?'<div class="desk-event-grid">'+items.map(deskCard).join('')+'</div>':'<div class="card">'+deskT('Yeni etkinlikler açıklanınca burada yer alacak.','New events will appear here when announced.')+'</div>')+'</section>';
}
function deskNewsletter() {
  const month=deskToday().slice(0,7);
  const all=deskPublic().filter(x=>x.type==='newsletter').sort((a,b)=>(b.month||'').localeCompare(a.month||''));
  const item=all.find(x=>x.month===month)||all.find(x=>x.month<=month);
  const label=item?.month?new Date(item.month+'-15T12:00:00').toLocaleDateString(lang==='en'?'en-GB':'tr-TR',{month:'long',year:'numeric'}):'';
  return '<section class="section desk-section"><span class="desk-kicker">'+deskT('AYIN OKUMA İÇERİĞİ','FEATURED MONTHLY READ')+'</span><h2>'+deskT('Bu ayın bülteni','This month’s newsletter')+'</h2>'+
    (item?'<p class="sub">'+e(label)+'</p>'+deskCard(item):'<div class="desk-news-empty"><span>▤</span><div><h3>'+deskT('Yeni sayımız hazırlanıyor','Our next issue is in preparation')+'</h3><p>'+deskT('Onaylanan aylık bülten burada yayınlanacak.','The approved monthly issue will appear here.')+'</p></div></div>')+'</section>';
}
function deskAchievements() {
  const list=deskPublic().filter(x=>x.type==='award'||x.type==='leadership');
  return list.length?'<section class="section desk-section"><h2>'+deskT('Başarılarımız ve yönetimden mesajlar','Achievements & leadership messages')+'</h2><div class="desk-event-grid">'+list.map(deskCard).join('')+'</div></section>':'';
}
function deskField(name,label,value,type='text') {
  return '<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+e(value||'')+'"></label>';
}
function deskAdmin() {
  const item=deskItems.find(x=>x.id===deskEdit)||{};
  const editable=deskCanEdit();
  const label=(a,b)=>deskT(a,b);
  return '<h2>'+label('Yayın ve duyuru merkezi','Editorial desk')+'</h2><p class="sub">'+label('Duyuru, etkinlik, ödül, yönetim mesajı ve aylık bültenleri tek yerden yönet.','Manage announcements, events, awards, leadership messages and monthly newsletters in one place.')+'</p>'+
    (editable?'<div class="desk-actions"><button class="btn" onclick="deskEdit=\'\';render()">'+label('+ Yeni içerik','+ New content')+'</button><button class="pill" onclick="deskExport()">'+label('GitHub yayın dosyasını indir','Download GitHub publication file')+'</button></div>'+
    '<form class="card section desk-form" onsubmit="deskSubmit(event)"><h3>'+label(item.id?'İçeriği düzenle':'Yeni içerik',item.id?'Edit content':'New content')+'</h3><label>'+label('İçerik türü','Content type')+'<select name="type">'+Object.keys(deskTypes).map(k=>'<option value="'+k+'" '+(item.type===k?'selected':'')+'>'+deskLabel(deskTypes,k)+'</option>').join('')+'</select></label>'+
    '<label><input type="checkbox" name="featured" '+(item.featured?'checked':'')+'> '+label('Ana sayfa kayan kartlarında göster','Feature in homepage carousel')+'</label>'+
    '<div class="desk-fields">'+deskField('titleTR','Başlık (TR)',item.titleTR)+deskField('titleEN','Title (EN)',item.titleEN)+
    '<label>Metin (TR)<textarea name="textTR">'+e(item.textTR||'')+'</textarea></label><label>Text (EN)<textarea name="textEN">'+e(item.textEN||'')+'</textarea></label>'+
    '<label>Ayrıntılı metin (TR)<textarea name="detailTR">'+e(item.detailTR||'')+'</textarea></label><label>Full text (EN)<textarea name="detailEN">'+e(item.detailEN||'')+'</textarea></label>'+deskField('date',label('Etkinlik tarihi','Event date'),item.date,'date')+deskField('deadline',label('Son başvuru tarihi','Registration deadline'),item.deadline,'date')+
    deskField('month',label('Bülten ayı','Newsletter month'),item.month,'month')+deskField('contact',label('İletişim kişisi','Contact person'),item.contact)+
    deskField('link',label('Katılım / içerik bağlantısı','Registration / content link'),item.link)+deskField('related',label('İlgili kaynak bağlantısı','Related resource link'),item.related)+
    deskField('imageTR','Görsel TR',item.imageTR)+deskField('imageEN','Image EN',item.imageEN)+deskField('image',label('Görsel yolu (images/duyurular/...)','Image path (images/duyurular/...)'),item.image?.startsWith('data:')?'':item.image)+
    '<label>'+label('PNG / JPG yükle','Upload PNG / JPG')+'<input name="file" type="file" accept="image/png,image/jpeg,image/webp"></label></div>'+
    '<label>'+label('Kart düzeni','Card layout')+'<select name="mode"><option value="split" '+(item.mode!=='banner'?'selected':'')+'>'+label('Görsel yanında metin','Image beside text')+'</option><option value="banner" '+(item.mode==='banner'?'selected':'')+'>'+label('Görsel üstte, metin altta','Full image above text')+'</option></select></label><button class="btn">'+label('Taslak kaydet','Save draft')+'</button></form>':'')+
    '<div class="section">'+deskItems.map(x=>'<div class="card desk-list"><div><span class="desk-chip">'+deskLabel(deskStatuses,x.status)+'</span><h3>'+e(deskText(x,'title'))+'</h3><p>'+deskLabel(deskTypes,x.type)+'</p></div><div class="desk-actions">'+
    (editable?'<button class="pill" onclick="deskEdit='+JSON.stringify(x.id).replace(/"/g,'&quot;')+';render()">'+label('Düzenle','Edit')+'</button>':'')+
    (editable&&x.status==='draft'?deskButton(x,'review',label('Onaya gönder','Submit for review')):'')+
    (deskCanReview()&&x.status==='review'&&!x.votes?.includes(session.role)?deskButton(x,'vote',label('Kontrol onayı','Approve review')):'')+
    ((deskCanReview()||session?.role==='Hale')&&['review','approved'].includes(x.status)?deskButton(x,'draft',label('Revizyon iste','Request revision')):'')+
    (session?.role==='Hale'&&x.status==='approved'?deskButton(x,'final',label('Nihai onay','Final approval')):'')+
    (editable&&x.status==='final'?deskButton(x,'published',label('Yayınla','Publish')):'')+
    (editable&&x.status==='published'?deskButton(x,'archived',label('Arşivle','Archive')):'')+
    (editable&&x.status==='archived'?deskButton(x,'draft',label('Taslağa al','Restore draft')):'')+'</div></div>').join('')+'</div>';
}
function deskButton(item,status,label) {
  return '<button class="pill" onclick="deskTransition('+e(JSON.stringify(item.id))+','+e(JSON.stringify(status))+')">'+e(label)+'</button>';
}
function deskTransition(id,status) {
  const x=deskItems.find(i=>i.id===id);
  if(!x) return;
  if(status==='vote'&&deskCanReview()&&x.status==='review') {
    x.votes=[...new Set([...(x.votes||[]),session.role])];
    if(x.votes.length===3)x.status='approved';
  } else if(
    (deskCanEdit()&&((x.status==='draft'&&status==='review')||(x.status==='final'&&status==='published')||(x.status==='published'&&status==='archived')||(x.status==='archived'&&status==='draft'))) ||
    (session?.role==='Hale'&&x.status==='approved'&&status==='final') ||
    ((deskCanReview()||session?.role==='Hale')&&['review','approved'].includes(x.status)&&status==='draft')
  ) {x.status=status;if(['draft','review'].includes(status))x.votes=[];}
  else return;
  deskSave();render();
}
async function deskSubmit(ev) {
  ev.preventDefault(); if(!deskCanEdit())return;
  const f=ev.currentTarget, data=new FormData(f), existing=deskItems.find(x=>x.id===deskEdit);
  const item={id:existing?.id||crypto.randomUUID(),status:'draft',votes:[],featured:data.has('featured')};
  for(const k of ['type','titleTR','titleEN','textTR','textEN','detailTR','detailEN','date','deadline','month','contact','link','related','image','imageTR','imageEN','mode'])item[k]=String(data.get(k)||'').trim();
  if(!item.titleTR||!item.titleEN){alert(deskT('Her iki dilde başlık girin.','Enter a title in both languages.'));return;}
  if(item.type==='newsletter'&&!item.month){alert(deskT('Bülten ayını seçin.','Choose the newsletter month.'));return;}
  const file=f.elements.file.files[0];
  if(file){
    if(file.size>1500000){alert(deskT('1,5 MB üzerindeki görselleri GitHub klasörüne yükleyin.','Upload images above 1.5 MB to the repository.'));return;}
    item.image=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});
  }else if(!item.image&&existing?.image?.startsWith('data:'))item.image=existing.image;
  
  const before=deskItems;
  deskItems=existing?deskItems.map(x=>x.id===item.id?item:x):[...deskItems,item];
  if(!deskSave()){deskItems=before;return;}
  deskEdit='';render();
}
function deskExport() {
  if(!deskCanEdit())return;
  const data=deskPublic().map(({votes,...item})=>item);
  const blob=new Blob(['const bulletinRepository = '+JSON.stringify(data,null,2)+';\n'],{type:'text/javascript'});
  const url=URL.createObjectURL(blob), a=document.createElement('a');
  a.href=url;a.download='bulletin-data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const deskBaseDatedEvents=datedEvents;
datedEvents=function(){
  return [...deskBaseDatedEvents(),...deskPublic().filter(x=>x.type==='event'&&x.date).map(x=>({date:x.date,title:deskText(x,'title'),text:deskText(x,'text')}))].sort((a,b)=>a.date.localeCompare(b.date));
};
const deskBaseRender=render;
render=function(){
  clearInterval(deskTimer);
  deskBaseRender();
  const root=document.getElementById('main');
  if(page==='Ana Sayfa'){
    const anchor=root.querySelector('.quickbar');
    if(anchor)anchor.insertAdjacentHTML('afterend',deskCarousel());
    else root.insertAdjacentHTML('afterbegin',deskCarousel());
    deskTimer=setInterval(()=>{if(!deskPaused&&!document.hidden&&!document.querySelector('.desk-section:hover')&&!document.activeElement?.closest('.desk-section')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)deskMove(1);},8000);
  }
  if(page==='Etkinlikler') {
    const tabs=root.querySelector('.tabs');
    if(tabs)tabs.insertAdjacentHTML('afterend',deskUpcoming());
    else root.insertAdjacentHTML('afterbegin',deskUpcoming());
  }
  if(page==='Aylık Bülten'){
    root.insertAdjacentHTML('afterbegin',deskNewsletter());
    root.insertAdjacentHTML('beforeend',deskAchievements());
  }
  if(page==='Yönetim Paneli'&&deskCanAccess()){
    const side=root.querySelector('.side'), target=root.querySelector('.admin>div');
    if(side)side.insertAdjacentHTML('beforeend','<button onclick="admin=\'Yayın ve Duyuru Merkezi\';render()">'+deskT('Yayın ve duyuru merkezi','Editorial desk')+'</button>');
    if(target&&admin==='Yayın ve Duyuru Merkezi')target.innerHTML=deskAdmin();
  }
};
render();
