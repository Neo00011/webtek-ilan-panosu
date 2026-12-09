# Staj ve İş İlanı Panosu

- **Geliştirici:** Yakup Temel
- **Canlı Uygulama (GitHub Pages):** https://neo00011.github.io/webtek-ilan-panosu/

## Proje Adımları
- **Adım 0:** `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages yayına alındı.
- **Adım 1:** Anlamsal HTML5 etiketleri (`header`, `nav`, `main`, `section`, `footer`) ile sayfa iskeleti kuruldu.
- **Adım 2:** `form.js` ile HTML5 doğrulamalı başvuru formu ve sayfa yenilenmeden gönderim mesajı eklendi.
- **Adım 3 & 4:** `stil.css` içinde `--ton: 43` değişkeni ile renk paleti ve mobil/masaüstü duyarlı CSS Grid ızgarası tasarlandı.
- **Adım 5:** `ilanlar.json` veri seti (2 yeni ilan eklenerek) ve `fetch` API ile durum yönetimi (`data-durum`) oluşturuldu.
- **Adım 6:** Alana göre filtreleme (`#alan`) ve gerçek zamanlı kelime arama (`#arama`) eklendi.
- **Adım 7:** `localStorage` (`basvuracaklarim`) ile kalıcı liste ve `#liste-sayisi` sayacı geliştirildi.
- **Adım 8:** Veri çekme mantığı `veri.js` ES modülüne ayrıştırılarak `app.js` içine aktarıldı.

## Yapay Zekâ Kullanım Açıklaması
Bu projenin geliştirme sürecinde; HTML5 anlamsal yapı kontrolü, CSS Grid duyarlı düzen kurgusu, JavaScript `fetch` hata yönetimi ve kod hata ayıklama adımlarında yapay zekâ destekli araçlardan rehberlik alınmış; tüm kodlar test edilerek proje gereksinimlerine göre uyarlanmıştır.
