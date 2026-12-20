# Yol haritası

**Amaç:** Bu belge sitenin aşamalarını, aktif aşamayı ve her aşamanın çıkış ölçütünü verir. Açık işler ve kararı bekleyen konular Orbit'te (proje KAPP) görev olarak izlenir; bu belge yalnız özet ve kanıt yolu taşır.

## Aktif aşama

**Aşama 4: Mağaza sonrası.** Aşama 1 ve 2 2026-11-10'da, Aşama 3 2026-11-13'te bitti. App Store bağlantısı ve mağaza ekranları yayında; sürüm notları sayfası kaldı.

## Aşamalar

| No | Aşama | Durum | Çıkış ölçütü |
|---|---|---|---|
| 1 | İskelet | Bitti, 2026-11-10 | Üç sayfa iki dilde statik üretilir; CI, Dockerfile, güvenlik başlıkları ve belirteç testleri yeşil |
| 2 | Sayfalar | Bitti, 2026-11-10 | Ana sayfa, gizlilik ve destek metinleri iki dilde tamam (PR #1, #4, #7); iki Opus turu, orta bulgular düzeltildi |
| 3 | Yayın | Bitti, 2026-11-13 | `www.kenet.app` Coolify'da yayında, TLS ve başlıklar canlıda doğrulandı, mağaza kaydı adresleri çalışıyor (ilk yayın PR #19, v0.2.0) |
| 4 | Mağaza sonrası | Aktif | App Store bağlantısı, ekran görüntüleri, sürüm notları sayfası |

## Aşama 1: İskelet

- [x] Next.js 16, next-intl, Tailwind 4, vitest; dogancanyildiz.com düzeni
- [x] Rotalar: `/`, `/gizlilik`, `/destek` ve `/en` karşılıkları; `global-not-found`
- [x] Şafak belirteçleri dört varyantta; kontrast testi
- [x] Güvenlik başlıkları ve CSP; önbellek politikası
- [x] CI (kalite ve Docker işleri), CodeQL, Dependabot, release iş akışı
- [x] Uygulama simgesi SVG ve PNG türevleri

## Aşama 2: Sayfalar

| Madde | Durum | Kanıt |
|---|---|---|
| Ana sayfa metni ve bölümleri | Bitti | PR #1: beş bölüm, künye satırı, 46 test |
| Gizlilik politikası | Bitti | PR #7: 10 satırlı veri erişim listesi, her satır Kenet kodundan kanıtlı; kanıt tablosu PR açıklamasında |
| Destek sayfası | Bitti | PR #4: kanallar, hata bildirirken, dört SSS |
| İnceleme | Bitti | Opus iki tur: 0 yüksek; 6 orta ve 25 düşük düzeltildi ya da ürün sorusu olarak PR gövdesine yazıldı |
| Görsel doğrulama | Bitti | `scripts/screenshot.mjs` ile yerel Chrome headless, açık ve koyu, Kontrastı Artır ve Saydamlığı Azalt (`design.md` kural 5b; 2026-11-10'dan beri) |

Ürün sahibine kalan soru (PR #7 ve #4 gövdelerinde): Mac sürümünde metinlerin yeniden gözden geçirilmesi. Kapananlar: künyedeki "6 ilke" satırı PR #8 ile kalktı (2026-11-10); erişim günlüğü ve Apple tanılama paylaşımı `docs/decisions.md` içinde (2026-12-17); "uygulama silinse de dosyalar kalır" ayrımı PR #10'dan beri kasa satırında; günlük önerileri `v1.0` iPhone sürümünde var, 10. satır doğru.

**Çıkış ölçütü:** Üç sayfa iki dilde yayına hazır; CI yeşil; Opus incelemesi orta ve üstü bulgu bırakmadı. Sağlandı.

## Aşama 3: Yayın

- [x] Alan adı alınır (kullanıcı), Cloudflare'a taşınır
- [x] Coolify kaynağı: GitHub App, Dockerfile build pack, `NEXT_PUBLIC_SITE_URL` build değişkeni, sağlık kontrolü
- [x] İlk yayın: PR #19, v0.2.0 (2026-11-13)
- [x] Cloudflare: DNS, SSL Full (strict), `www` CNAME; apex 301 ile www'ye (PR #21 ve #22, 2026-11-13)
- [x] Canlı doğrulama: başlıklar, hreflang, sitemap, 404 (2026-11-13)
- [x] Dal koruması: `main` ve `dev` için zorunlu kontroller `Quality checks`, `Docker image`, `CodeQL analysis` (PR #23, 2026-11-13)

**Çıkış ölçütü:** Sağlandı, 2026-11-13.

## Aşama 4: Mağaza sonrası

| Madde | Durum | Kanıt |
|---|---|---|
| Mağaza ekranları ve önizleme videoları | Bitti | Mağaza turu ekranları PR #12 (2026-11-12), iPad Bugün karesi PR #13 (2026-11-13); TR ve EN App Preview videoları, EN içerikli ekranlar PR #36, v0.4.0 (2026-12-07) |
| Çerezsiz ziyaret sayımı | Bitti | Umami, PR #40, v0.5.0 (2026-12-08) |
| App Store bağlantısı | Bitti | Dile göre mağaza adresi ve Smart App Banner, PR #49, v0.6.0 (2026-12-17) |
| Mağaza kaydıyla eşitleme | Bitti | Platform durumu "App Store'da" PR #57; JSON-LD fiyat ve kategori PR #62, v0.6.3 (2026-12-17) |
| Sürüm notları sayfası | Yapılmadı | Kapsam kararı bekler |

Karar bekleyen öteki konular (Orbit'te): paylaşım kartı iki dilde tek ve Türkçe ekranlı; lisans; destek e-postası; yaş; asıl Mac uygulaması mağazaya girince "Mac sonra" metinleri.

## Sonraki fikirler

Sürüm notları, basın kiti, İngilizce ekranlı paylaşım kartı.
