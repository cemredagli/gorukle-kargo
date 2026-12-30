# gorukle-kargo
Spica - Görükle Kargo dönem projesi

## Proje Özeti
Bursa / Görükle şubesi için insanların karışık ya da kısaltmalı yazdığı teslimat adreslerini kurallara göre düzenleyen ve ilçeye göre tahmini teslim gününü gösteren bir web sitesi yaptık

# Dosyalar
- `index.html` & `style.css`: Adres girme kutusu ve sonuç ekranının tasarımı
- `adres_kurallari.md`: Adres temizleme adımları, kısaltmalar ve yazım düzeltmeleri
- `ornek_adresler.csv`: 40 tane karışık Türkçe örnek adres
- `script.js`: Kuralları uygulayıp teslim gününü hesaplayan kısım

# Ajan İzleme (Claude Code)
- Proje planını, görev dağılımını, `script.js` kodunu ve README yazımını yaparken yapay zekâdan yardım aldık
- Adres temizleme kurallarında (`mh.` → `Mahallesi`, `sk` → `Sokak`, Türkçe karakter düzeltme ve mahalleden ilçe bulma gibi) verdiği önerileri kendi veri setimize göre uyarladık

# Ajanın Yaptığı ve Reddettiğimiz Adımlar
- İlk başta karmaşık bir veritabanı ve çok sayfalı bir panel önerdi ama hem sade kalsın hem de vaktinde yetişsin diye onu eledik, tek ekranlı bir arayüz (`index.html`) yaptık
- Örnek veri olarak yabancı ve alakasız adresler vermişti, onları kullanmayıp Bursa / Görükle tarafına uygun 40 tane Türkçe örnek adres (`ornek_adresler.csv`) hazırladık

# Ekip
**Cemre:** GitHub deposu ve proje kurulumu
**Hüseyin:** Arayüz tasarımı (`index.html`, `style.css`)
**Minel:** Adres temizleme kuralları ve örnek veriler (`adres_kurallari.md`, `ornek_adresler.csv`)
**Nisa:** Koordinasyon, `script.js` entegrasyonu ve dokümantasyon

# Etik ve güvenlik
- Projede gerçek müşteri verisi, kişisel telefon numarası ya da gizli bilgi kullanmadık; `ornek_adresler.csv` dosyasındaki adresler tamamen deneme amaçlı hazırlanmış örnek verilerdir.
- Kod içerisinde herhangi bir API anahtarı, şifre veya veritabanı bağlantı bilgisi bulunmuyor.
- Kullanıcıdan alınan adres metni `innerHTML` yerine `textContent` ile ekrana yazdırıldığı için XSS gibi temel güvenlik açıklarına karşı korumalıdır.
- Uygulama tamamen tarayıcı tarafında (client-side) çalışıyor, girilen adresler hiçbir dış sunucuya gönderilmiyor veya kaydedilmiyor.

#Ekip Promptları

**Cemre (Depo ve Yayın)**: "Ekip arkadaşlarımın ortak çalışabileceği gorukle-kargo adlı bir GitHub deposu kurma, iş birlikçi ekleme ve Vercel canlı yayınını kontrol etme adımlarını sırayla özetle."

**Hüseyin (Arayüz)**: "Bursa Görükle Kargo için koyu temalı, mobil uyumlu, adres giriş kutusu, düzenleme butonu ve sonuç kartları içeren tek ekranlı bir HTML ve CSS arayüzü tasarla."

**Minel (Veri ve Kurallar)**: "Bursa ve Görükle bölgelerine uygun 40 karışık Türkçe örnek adres içeren bir CSV dosyası ve kısaltmalarla yazım hatalarını düzelten adres temizleme kuralları belgesi hazırla."

**Nisa (Kod ve Dokümantasyon)**: "Adresi Türkçe karakterleri koruyarak temizleyen, mahalleden ilçeyi bulup teslim gününü hesaplayan, çıktıyı textContent ile güvenli yazdıran bir script.js kodu ve proje özeti README.md dosyası yaz."

#Düzeltme ve Geliştirme Promptları

Desi hesabı: "script.js içindeki teslim süresi hesaplamasına kargonun hacmini belirten desi değerini de ekleyerek günü buna göre güncelle."

Hafta sonu atlama: "Teslim tarihini bugünün tarihine eklerken Cumartesi ve Pazar günlerini atlayıp sadece iş günlerini sayacak şekilde script.js kodunu düzenle."

Sabit tarih yazısı: "index.html sayfası ilk açıldığında görünen sabit 23 Aralık örneğini kaldırıp yerine boş bir başlangıç durumu veya güncel tarih gösterimi ekle."

Gereksiz dosya temizliği: "Sitenin çalışmasında hiçbir rolü olmayan files (1).zip arşiv dosyasını GitHub deposundan silerek proje klasörünü sadeleştir."
