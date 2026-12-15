# Mondelēz Türkiye · DEI Hub — GitHub teslimi
TR/EN intranet sitesi, iki dilli resmi rehber, sunucu taraflı içerik stüdyosu ve onay akışı.
 
## Yerelde başlat
Node.js 24 LTS önerilir (22.13+ gerekir). Dış npm paketi yok.
```sh
npm run setup
npm start
```
Tarayıcıda http://127.0.0.1:3000 adresini açın. İlk komut listedeki her profile ayrı, rastgele altı haneli geçici PIN üretir. Geçici PIN listesi yalnızca sunucudaki runtime/ klasörüne yazılır, GitHub'a gönderilmez. Yönetici bu dosyadaki PIN'leri kişilere ayrı ayrı iletip dosyayı silmelidir. İlk girişte PIN değişikliği zorunludur. Sıfırlamak için: `npm run setup -- mithat` (kullanıcı adına uyarlayın).
 
## Yönetim paneli
- İrem / irem: dijital yönetici; tüm editoryal içerikleri oluşturur, düzenler, yayımlar ve arşivler.
- İrem / irem.icerik: içerik yöneticisi; tüm editoryal içerikleri oluşturur, düzenler, yayına alır.
- Hale / hale: nihai onay ve revizyon isteği.
- Mithat / mithat, Sanem / sanem, Hava / hava: seçildikleri içeriklerde kontrol onayı ve revizyon.
- Zeynep / zeynep, Esra / esra, Nur / nur, Zahide / zahide, Ece / ece, İpek / ipek: kendi içeriklerini oluşturur ve gönderir.
- İçerik yarat: yayın sayfası, ana sayfada gösterme, TR/EN başlık, özet ve detay, görsel, bağlantı, tarih, kart düzeni. Önizleme her girişte güncellenir; TR/EN kart ve pop-up ayrı görünür.
- Seçilen kontrol onaycılarının tamamı onaylayınca Hale'ye gider. Hale zorunlu nihai onaycıdır. Sonrasında editör veya dijital yönetici yayımlar. Revizyonda içerik taslağa döner, önceki yayındaki sürüm korunur. Yayına alınana kadar yeni taslak genel sayfalarda görünmez. Onay geçmişi kaydedilir.
- Profiller ve yetkiler ekranı mevcut kişileri ve rollerini listeler. Hesap ekleme/rol güncelleme bu sürümde sunucu operatörü işlemi olarak ele alınmalıdır.
 
## GitHub ve yayınlama
ZIP içeriğinin kökünü **private** (şirket onaylı) repoya yükleyin, .gitignore dosyasını koruyun. Bu proje GitHub Pages üzerinde yalnızca statik olarak çalışmaz; güvenli ortak yönetim paneli için Node.js sunucusu ve kalıcı SQLite disk gerekir. GitHub kaynak kodu için, şirket onaylı Node sunucusu çalıştırmak içindir. Dockerfile örneği dahil. Canlı sunucuda HTTPS ve kurum VPN/SSO erişim kısıtlaması zorunlu; içerikler dahili olduğu için internetten herkese açık sunmayın. Altı haneli PIN kurum erişim kontrolünün yerine geçmez.
 
Sunucu: `HOST=0.0.0.0 PORT=3000 COOKIE_SECURE=1 DEI_DATA_DIR=/kalici/dei npm start`. TLS'yi güvenilir ters proxy yapmalıdır. SQLite dosyaları yedeklenmeli, runtime dizini özel izinli olmalıdır. Kurumsal kullanıcı kimliği, SSO, güvenlik testi, gizlilik ve erişim incelemesi canlıya almadan önce IT tarafından yapılmalıdır. Kullanıcı profilleri isim ve rol bazlıdır; kurumsal e-posta adresi doğrulanmamıştır. Sunucu scrypt tuzlu PIN özetleri, HttpOnly/SameSite oturum çerezleri, giriş hız limiti ve sunucu taraflı rol kontrolü kullanır. 
   
Eski sayfa içerikleri ve TR/EN rehber PDF'leri korunmuştur. İngilizce rehber web için görüntü tabanlı sıkıştırılmış 45 sayfalık kopyadır. Eski tarayıcıya özel görev/KPI düzenleme, site yerleşim editörü ve hassas vaka modülleri bu yeni sunucu tabanlı panelde etkin değildir; ayrı onaylı backend entegrasyonu gerekir. Yönetim işlevi editoryal iş akışına odaklanır. Genel siteyi sunucuda kurum erişimiyle sınırlayın. 
   
## Doğrulama
`node smoke.mjs` geçici veritabanı ile hesap, ilk PIN değişikliği, yetki, seçili onaycı, Hale, yayın, önceki sürümün korunması ve eşzamanlı revizyon kontrollerini test eder.
