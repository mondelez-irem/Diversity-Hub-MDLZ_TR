/* Client-side prototype only. No production authentication or shared storage. */
const userRoles=['Digital Maintainer','Content Maintainer','Hale','Admin 1','Admin 2','Admin 3','Temsilci'];
const roleNames={
  'Digital Maintainer':'IT & Digital Maintenance','Content Maintainer':'İçerik & Bülten Maintenance','Hale':'DEI Lideri / Nihai Onay',
  'Admin 1':'İçerik Onay Admini','Admin 2':'İçerik Onay Admini','Admin 3':'İçerik Kontrolcüsü','Temsilci':'DEI Temsilcisi'
};
const defaults=[{
  name:'İrem',username:'irem',role:'Digital Maintainer'
},{
  name:'İrem (İçerik)',username:'irem.icerik',role:'Content Maintainer'
},{
  name:'Hale',username:'hale',role:'Hale'
},{
  name:'Mithat',username:'mithat',role:'Admin 1'
},{
  name:'Sanem',username:'sanem',role:'Admin 2'
},{
  name:'Hava',username:'hava',role:'Admin 3'
},{
  name:'Temsilci',username:'temsilci',role:'Temsilci'
}];
let accounts=JSON.parse(localStorage.getItem('deiAccounts')||'null')||defaults, session=JSON.parse(sessionStorage.getItem('deiSession')||'null'),
 live=JSON.parse(localStorage.getItem('deiLayoutLive')||'{}'),draft=JSON.parse(localStorage.getItem('deiLayoutDraft')||'{}'),
studioPage=pages[0],selected=0,previewOnly=false,studioMessage='';
const baseRender=render;
const roleAccess=()=>session?.role==='Digital Maintainer'||session?.role==='Content Maintainer';
function syncSession(){
  role=session?.role||'Temsilci';
  sessionStorage.setItem('deiSession',JSON.stringify(session))
}
function signOut(){
  session=null;
  syncSession();
  go('Ana Sayfa')
}
function accountSave(){
  localStorage.setItem('deiAccounts',JSON.stringify(accounts))
}
function safeURL(v){
  try{
    const u=new URL(v,location.href);
    return ['http:','https:'].includes(u.protocol)?u.href:''
  }
  catch{
    return ''
  }
}
function loginScreen(){
  document.getElementById('main').innerHTML='<div class="card login-card"><div class="eyebrow">DEI · COMMITTEE WORKSPACE</div><h2>'+
  tr('Yönetim paneline giriş','Management portal sign-in')+'</h2><form onsubmit="demoLogin(event)"><label>'+tr('Kullanıcı adı',
  'Username')+'</label><input name="username" required autocomplete="username"><label>'+tr('Erişim kodu',
  'Access code')+'</label><input type="password" name="password" required autocomplete="off"><p><button class="btn">'+tr('Giriş yap',
  'Sign in')+'</button></p><p id="login-error" style="color:#a02939"></p></form></div>'
}
async function digest(v){
  if(!crypto.subtle)return '';
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))).map(x=>x.toString(16).padStart(2,
  '0')).join('')
}
async function demoLogin(ev){
  ev.preventDefault();
  const f=ev.currentTarget,a=accounts.find(x=>x.username===f.username.value.trim().toLowerCase()&&!x.disabled),
  valid=a&&(a.hash?await digest(f.password.value)===a.hash:f.password.value==='DEI2026');
  if(!valid){
    document.getElementById('login-error').textContent=tr('Kullanıcı adı veya erişim kodu hatalı.','Incorrect username or access code.');
    return
  }
  session={
    name:a.name,username:a.username,role:a.role
  };
  syncSession();
  go('Yönetim Paneli')
}
function accountUI(){
  return ('<div class="notice">Demo hesap yöneticisi. Şifreler görüntülenmez; erişim kodu sıfırlanabilir. Gerçek hesaplar için Microsoft Entra ID gerekir.</div>' +
    '<div class="tablewrap account-table"><table><thead><tr><th>Ad</th><th>Kullanıcı adı</th><th>' +
    'Rol</th><th>Durum / İşlem</th></tr></thead><tbody>')+
  accounts.map((a,i)=>'<tr><td>'+e(a.name)+'</td><td>'+e(a.username)+'</td><td><select onchange="updateAccount('+i+',this.value)">'+
  userRoles.map(r=>'<option value="'+e(r)+'" '+(r===a.role?'selected':'')+'>'+e(roleNames[r])+'</option>').join('')+'</select></td><td><button class="btn light" onclick="resetCode('+
  i+')">Kodu sıfırla</button> <button class="pill" onclick="toggleAccount('+i+')">'+(a.disabled?'Etkinleştir':'Devre dışı bırak')+
  '</button></td></tr>').join('')+('</tbody></table></div><form class="card section" onsubmit="addAccount(event)"><h3>Demo kullanıcı ekle</h3>' +
    '<label>Ad</label><input name="person" required><label>Kullanıcı adı</label><input name="username" required pattern="[a-zA-Z0-9._-]+">' +
    '<label>Rol</label><select name="role">')+
  userRoles.map(r=>'<option value="'+e(r)+'">'+e(roleNames[r])+'</option>').join('')+'</select><p><button class="btn">Hesap oluştur</button></p></form>'
}
function updateAccount(i,r){
  if(accounts[i].username==='irem'){
    alert('İrem ana IT bakım hesabı korunuyor.');
    render();
    return
  }
  accounts[i].role=r;
  accountSave();
  render()
}
function toggleAccount(i){
  if(accounts[i].username==='irem'){
    alert('Ana IT hesabı korunuyor.');
    return
  }
  accounts[i].disabled=!accounts[i].disabled;
  accountSave();
  render()
}
async function resetCode(i){
  let code=prompt('Yeni demo erişim kodu (en az 8 karakter)');
  if(!code||code.length<8)return;
  const hash=await digest(code);
  if(!hash){
    alert('HTTPS veya localhost gerekli.');
    return
  }
  accounts[i].hash=hash;
  accountSave();
  alert('Demo kodu sıfırlandı.')
}
function addAccount(ev){
  ev.preventDefault();
  let f=ev.currentTarget;
  if(accounts.some(a=>a.username===f.username.value)){
    alert('Bu kullanıcı adı mevcut.');
    return
  }
  accounts.push({
    name:f.person.value,username:f.username.value,role:f.role.value
  });
  accountSave();
  render()
}
function baseNodes(p){
  let prev=page;
  page=p;
  const off=document.createElement('div'),real=document.getElementById('main');
  baseRender();
  if(p==='Temsilciler'&&typeof peopleHTML==='function')real.innerHTML=peopleHTML();
  if(p==='Kaynaklar & Arşiv'&&typeof resourceHTML==='function')real.innerHTML=resourceHTML();
  off.innerHTML=real.innerHTML;
  page=prev;
  return Array.from(off.children).map((node,i)=>({
    key:'base-'+i,title:node.querySelector('h1,h2,h3')?.textContent||'Bölüm '+(i+1),html:node.outerHTML,
    span:4,cols:null
  }))
}
function getConfig(p){
  if(p==='Etkinlikler'&&draft[p]?.version!==2027){
    let old=draft[p]||live[p];
    draft[p]={
      version:2027,blocks:[...baseNodes(p).map(({
        html,...b
      })=>b),...(old?.blocks||[]).filter(b=>b.key.startsWith('custom-'))]
    }
  }
  if(!draft[p])draft[p]=structuredClone(live[p]||{
    blocks:baseNodes(p).map(({
      html,...b
    })=>b)
  });
  return draft[p]
}
function customHTML(b){
  let src=b.image?.startsWith('data:image/')?b.image:safeURL(b.image||''),link=b.link?safeURL(b.link):'';
  return '<article class="custom-block" style="color:'+e(b.color||'#29113f')+';background:'+(b.gradient?'linear-gradient(130deg,'+
  e(b.bg||'#fff')+','+e(b.bg2||'#eee5f5')+')':e(b.bg||'#fff'))+'">'+(b.image&&src?'<img src="'+e(src)+'" alt="'+e(b.title||'İçerik görseli')+
  '">':'')+'<span class="eyebrow">'+e(b.tag||'DEI · İÇERİK')+(b.date?' · '+e(b.date):'')+'</span><h2>'+e(b.title)+'</h2><p style="white-space:pre-wrap">'+
  e(b.text||'')+'</p>'+(link?'<a class="read" href="'+e(link)+'" target="_blank" rel="noopener">'+e(b.linkText||'İçeriği aç')+
  '</a>':'')+'</article>'
}
function blockHTML(b,nodes){
  return b.key.startsWith('custom-')?customHTML(b):nodes.find(n=>n.key===b.key)?.html||''
}
function blockStyle(b){
  return 'grid-column:span '+Math.min(4,Math.max(1,Number(b.span)||4))+';'+(b.color?'color:'+b.color+';':'')+(b.bg?'background:'+
  (b.gradient?'linear-gradient(130deg,'+b.bg+','+(b.bg2||'#eee5f5')+')':b.bg)+';':'')
}
function applyGrid(root,config,nodes,edit=false){
  root.innerHTML='<div class="'+(edit?'studio-canvas':'live-grid')+'">'+config.blocks.filter(b=>edit||!b.hidden).map((b,
  i)=>'<div class="'+(edit?'studio-block '+(i===selected?'selected':''):'live-block')+(b.cols===2?' compact-cards':'')+'" style="'+
  e(blockStyle(b))+(b.hidden?'opacity:.35;':'')+'" '+(edit?'onclick="event.preventDefault();event.stopPropagation();pickBlock('+
  i+')" draggable="true" ondragstart="dragBlock(event,'+i+')" ondragover="event.preventDefault()" ondrop="dropBlock(event,'+
  i+')"':'')+'>'+(edit?'<span class="studio-label">'+e(b.title)+' · '+b.span+'/4</span>':'')+blockHTML(b,
  nodes)+'</div>').join('')+'</div>';
  if(edit)root.querySelectorAll('.studio-block').forEach((el,i)=>el.addEventListener('click',ev=>{
    ev.preventDefault();ev.stopImmediatePropagation();pickBlock(i)
  },true));
  root.querySelectorAll('.studio-block,.live-block').forEach((el,i)=>{
    let b=config.blocks.filter(x=>edit||!x.hidden)[i];if(b?.cols)el.querySelectorAll('.grid,.newsgrid').forEach(g=>g.style.gridTemplateColumns='repeat('+
    b.cols+', minmax(0,1fr))');if(b?.color)el.querySelectorAll('h1,h2,h3,p,span.eyebrow').forEach(t=>t.style.color=b.color);if(b?.bg)el.querySelectorAll('.card,.feature,.magcopy,.hero,.voice,.quickbar').forEach(t=>t.style.background=b.gradient?'linear-gradient(130deg,'+
    b.bg+','+(b.bg2||'#eee5f5')+')':b.bg)
  })
}
let dragIndex=-1;
function dragBlock(ev,i){
  dragIndex=i;
  ev.dataTransfer.setData('text/plain',String(i))
}
function dropBlock(ev,i){
  ev.preventDefault();
  ev.stopPropagation();
  let a=getConfig(studioPage).blocks;
  if(dragIndex>=0&&dragIndex!==i){
    let b=a.splice(dragIndex,1)[0];
    a.splice(i,0,b);
    selected=i;
    studioRender()
  }
}
function pickBlock(i){
  selected=i;
  studioRender()
}
function changePage(p){
  studioPage=p;
  selected=0;
  studioRender()
}
function setProp(k,v,refresh=true){
  let b=getConfig(studioPage).blocks[selected];
  if(!b)return;
  b[k]=v;
  if(refresh)studioRender()
}
function moveBlock(delta){
  let a=getConfig(studioPage).blocks,i=selected,j=i+delta;
  if(j<0||j>=a.length)return;
  [a[i],a[j]]=[a[j],a[i]];
  selected=j;
  studioRender()
}
function addBlock(){
  let a=getConfig(studioPage).blocks;
  a.push({
    key:'custom-'+Date.now(),title:studioPage==='Etkinlikler'?'Yeni etkinlik':'Yeni içerik',text:'İçerik açıklaması',
    span:4,cols:3,bg:'#ffffff',color:'#29113f',tag:'DEI · İÇERİK'
  });
  selected=a.length-1;
  studioRender()
}
function removeBlock(){
  let a=getConfig(studioPage).blocks;
  if(!a[selected]?.key.startsWith('custom-')){
    setProp('hidden',true);
    return
  }
  a.splice(selected,1);
  selected=Math.max(0,selected-1);
  studioRender()
}
function uploadImage(f){
  if(!f)return;
  if(!f.type.startsWith('image/'))return alert('Bir görsel seçin.');
  if(f.size>1500000)return alert('Demo için 1,5 MB altı görsel kullanın.');
  let r=new FileReader;
  r.onload=()=>setProp('image',r.result);
  r.readAsDataURL(f)
}
function saveDraft(){
  try{
    localStorage.setItem('deiLayoutDraft',JSON.stringify(draft));
    studioMessage='Taslak kaydedildi.'
  }
  catch{
    studioMessage='Taslak depolama sınırı aşıldı.'
  }
  studioRender()
}
function publishLayout(){
  if(!roleAccess())return;
  try{
    state.approvals.push({
      title:'Site düzeni / içerik güncellemesi — '+new Date().toLocaleString('tr-TR'),stage:1,votes:[],
      layout:structuredClone(draft)
    });
    save();
    studioMessage='Taslak 3 admin onayına ve ardından Hale’nin nihai onayına gönderildi.'
  }
  catch{
    studioMessage='Depolama sınırı aşıldı.'
  }
  studioRender()
}
function publishApproved(i){
  let a=state.approvals[i];
  if(session?.role!=='Digital Maintainer'||a.stage!==5)return;
  if(a.layout){
    try{
      localStorage.setItem('deiLayoutLive',JSON.stringify(a.layout));
      live=structuredClone(a.layout)
    }
    catch{
      return alert('Depolama sınırı aşıldı.')
    }
  }
  a.stage=3;
  save();
  render()
}
function downloadLayout(){
  let blob=new Blob([JSON.stringify(draft,null,2)],{
    type:'application/json'
  }),u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;
  a.download='dei-layout.json';
  a.click();
  URL.revokeObjectURL(u)
}
function studioRender(){
  if(!roleAccess())return go('Yönetim Paneli');
  let nodes=baseNodes(studioPage),c=getConfig(studioPage),b=c.blocks[selected];
  const root=document.getElementById('main');
  root.innerHTML=('<div class="workspace-head"><div><div class="eyebrow">İREM · DIGITAL MAINTENANCE</div><h2>' +
    'Siteyi düzenle</h2><p class="sub">4 sütunlu canlı tasarım simülatörü · Taslak mod</p></div>' +
    '<button class="btn light" onclick="go(\'Yönetim Paneli\')">Panele dön</button></div><div class="notice">' +
    'Bu düzenleyici tarayıcıda çalışır; gerçek siteye ortak yayın için SharePoint/API entegrasyonu gerekir.</div>' +
    '<div class="studio-bar"><select style="max-width:230px" onchange="changePage(this.value)">')+
  pages.map(p=>'<option '+(p===studioPage?'selected':'')+'>'+e(p)+'</option>').join('')+('</select><button class="btn" onclick="addBlock()">+ İçerik ekle</button><button class="btn light" onclick="saveDraft()">' +
    'Taslağı kaydet</button><button class="btn light" onclick="previewOnly=!previewOnly;studioRender()">')+
  (previewOnly?'Düzenle':'Önizle')+('</button><button class="btn gold" onclick="publishLayout()">Onaya gönder</button><button class="pill" onclick="downloadLayout()">' +
    'JSON indir</button><span class="studio-alert">')+
  e(studioMessage)+'</span></div><div class="studio-shell"><div class="studio-preview" id="studioPreview"></div><aside class="studio-inspector" id="studioInspector"></aside></div>';
  applyGrid(document.getElementById('studioPreview'),c,nodes,!previewOnly);
  if(!b)return;
  document.getElementById('studioInspector').innerHTML='<div class="eyebrow">SEÇİLİ BÖLÜM</div><h3>'+e(b.title)+'</h3><label>Genişlik · 4 sütun</label><div class="row">'+
  [1,2,3,4].map(n=>'<button class="pill '+(b.span===n?'on':'')+'" onclick="setProp(\'span\','+n+')">'+n+'/4</button>').join('')+
  '</div><label>Kart sütun sayısı</label><select onchange="setProp(\'cols\',Number(this.value))">'+[0,
  1,2,3,4].map(n=>'<option value="'+n+'" '+((b.cols||0)===n?'selected':'')+'>'+(n||'Orijinal')+'</option>').join('')+('</select><label>Sıralama</label><div class="row"><button class="btn light" onclick="moveBlock(-1)">' +
    '↑ Yukarı</button><button class="btn light" onclick="moveBlock(1)">↓ Aşağı</button></div><label>' +
    'Yazı rengi</label><input type="color" value="')+
  e(b.color||'#29113f')+('" onchange="setProp(\'color\',this.value)"><label>Arka plan tipi</label><select onchange="setProp(\'gradient\',this.value===\'gradient\')">' +
    '<option value="solid" ')+
  (!b.gradient?'selected':'')+'>Düz</option><option value="gradient" '+(b.gradient?'selected':'')+'>Gradyan</option></select><label>Arka plan rengi</label><input type="color" value="'+
  e(b.bg||'#ffffff')+'" onchange="setProp(\'bg\',this.value)">'+(b.gradient?'<label>İkinci renk</label><input type="color" value="'+
  e(b.bg2||'#eee5f5')+'" onchange="setProp(\'bg2\',this.value)">':'')+(b.key.startsWith('custom-')?'<label>Başlık</label><input value="'+
  e(b.title)+'" onchange="setProp(\'title\',this.value)"><label>Etkinlik / yayın tarihi</label><input type="date" value="'+
  e(b.date||'')+'" onchange="setProp(\'date\',this.value)"><label>Etiket</label><input value="'+e(b.tag||'')+'" onchange="setProp(\'tag\',this.value)"><label>İçerik</label><textarea onchange="setProp(\'text\',this.value)">'+
  e(b.text||'')+'</textarea><label>Görsel URL</label><input value="'+e(b.image?.startsWith('data:')?'':b.image||'')+('" onchange="setProp(\'image\',this.value)"><label>Görsel yükle</label><input type="file" accept="image/*" onchange="uploadImage(this.files[0])">' +
    '<label>Bağlantı URL</label><input value="')+
  e(b.link||'')+'" onchange="setProp(\'link\',this.value)"><label>Bağlantı metni</label><input value="'+e(b.linkText||'')+
  '" onchange="setProp(\'linkText\',this.value)">':'')+'<p><button class="pill" onclick="setProp(\'hidden\',!getConfig(studioPage).blocks[selected].hidden)">'+
  (b.hidden?'Göster':'Gizle')+'</button> <button class="pill" onclick="removeBlock()">Kaldır</button></p>'
}
let calendarMonth=11,calendarYear=2026;
function calendarHTML(){
  let ds=new Date(calendarYear,calendarMonth+1,0).getDate(),offset=(new Date(calendarYear,calendarMonth,
  1).getDay()+6)%7,monthName=new Date(calendarYear,calendarMonth).toLocaleDateString('tr-TR',{
    month:'long',year:'numeric'
  }),items=(live['Etkinlikler']?.blocks||[]).filter(b=>!b.hidden&&b.date);
  return '<section class="card calendar"><div class="workspace-head"><div><span class="eyebrow">ETKİNLİK TAKVİMİ</span><h2>'+
  e(monthName)+('</h2></div><div class="row"><button class="pill" onclick="calShift(-1)">‹</button><button class="pill" onclick="calShift(1)">' +
    '›</button></div></div><div class="cal-grid">')+
  ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(d=>'<b>'+d+'</b>').join('')+Array.from({
    length:offset
  },()=>'<div class="cal-day blank"></div>').join('')+Array.from({
    length:ds
  },(_,i)=>{
    let d=calendarYear+'-'+String(calendarMonth+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0');return '<div class="cal-day"><strong>'+
    (i+1)+'</strong>'+items.filter(b=>b.date===d).map(b=>'<div class="cal-event">'+e(b.title)+'</div>').join('')+'</div>'
  }).join('')+'</div><p class="sub">Tarihi kesinleşmiş ve onaylanmış etkinlikler burada görünür; 2026 planı aşağıda yer alır.</p></section>'
}
function calShift(delta){
  let d=new Date(calendarYear,calendarMonth+delta,1);
  calendarYear=d.getFullYear();
  calendarMonth=d.getMonth();
  render()
}
const originalRender=baseRender;
render=function(){
  syncSession();
  let root=document.getElementById('main');
  document.querySelector('.topright').innerHTML=(session?'<span class="tag">'+e(session.name)+' · '+e(roleNames[session.role])+
  '</span>':'<span class="tag">İç kullanım</span>')+(roleAccess()?'<button class="btn light" onclick="go(\'Siteyi düzenle\')">Siteyi düzenle</button>':'')+
  '<button class="btn gold" onclick="go(\'Yönetim Paneli\')">Yönetim Paneli</button>'+(session?'<button class="btn light" onclick="signOut()">Çıkış</button>':'');
  if(page==='Siteyi düzenle'){
    if(!roleAccess()){
      page='Yönetim Paneli';
      render();
      return
    }
    studioRender();
    return
  }
  if(page==='Yönetim Paneli'&&!session){
    loginScreen();
    return
  }
  originalRender();
  if(page==='Yönetim Paneli'){
    let side=root.querySelector('.side');
    let selector=root.querySelector('select[onchange="role=this.value;render()"]');
    if(selector)selector.parentElement.remove();
    if(side&&roleAccess()){
      side.insertAdjacentHTML('beforeend','<button onclick="go(\'Siteyi düzenle\')">Siteyi düzenle</button>');
      if(session.role==='Digital Maintainer')side.insertAdjacentHTML('beforeend','<button onclick="admin=\'Kullanıcı Yönetimi\';render()">Kullanıcı Yönetimi</button>')
    }
    if(admin==='Kullanıcı Yönetimi'){
      let target=root.querySelector('.admin>div');
      if(target)target.innerHTML=session.role==='Digital Maintainer'?'<h2>Kullanıcı Yönetimi</h2>'+accountUI():'<div class="notice">Bu alan IT Maintenance rolüne özeldir.</div>'
    }
    if(admin==='Sayfa Düzeni'&&roleAccess()){
      let target=root.querySelector('.admin>div');
      target.innerHTML=('<h2>Site Düzeni</h2><p>Canlı sayfayı önizleyin, içerik bloklarını taşıyın ve renkleri düzenleyin.</p>' +
    '<button class="btn" onclick="go(\'Siteyi düzenle\')">Visual Editor’ü aç</button>')
    }
    return
  }
  if(live[page]){
    let nodes=Array.from(root.children).map((n,i)=>({
      key:'base-'+i,html:n.outerHTML
    }));
    applyGrid(root,live[page],nodes)
  }
};
syncSession();
