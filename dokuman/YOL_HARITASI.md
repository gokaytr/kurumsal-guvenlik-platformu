# YOL HARİTASI — Görev Listesi

Bu doküman şu ana kadar konuşulan her şeyin (teknik + iş modeli) tek yerde
toplanmış halidir.

## Paket Yapısı ve Fiyatlandırma Mantığı

| Paket | İçerik | Hedef Kitle |
|---|---|---|
| **Temel** | OSQuery + Fleet + pynput (aktivite, envanter, performans) | Küçük/orta ölçekli şirketler, giriş seviyesi |
| **Güvenlik** | Temel + Wazuh + USBGuard + Zeek | Veri güvenliği önceliği olan şirketler |
| **Kurumsal** | Güvenlik + GoPhish + GLPI + Uptime Kuma + Restic | Uçtan uca IT güvenliği/operasyon isteyen, bütçesi büyük şirketler |

## Yapılacaklar Listesi

### Faz 0 — Yerel Test Ortamı (şu an buradayız)
- [x] Proje iskeleti oluşturuldu (bu klasör)
- [ ] Docker Desktop kurulumu (kullanıcı tarafında)
- [ ] Fleet panelinin yerel olarak ayağa kaldırılması
- [ ] OSQuery ajanının bir test bilgisayarına kaydı
- [ ] pynput ajanının çalıştırılması ve `activity_log.jsonl` çıktısının doğrulanması

### Faz 1 — Temel Paket Sağlamlaştırma
- [ ] Fleet sorgularının (queries.conf) panelde zamanlanması
- [ ] pynput ajanının Fleet/kendi API'nizle konuşacak hale getirilmesi
- [ ] Basit bir performans skor algoritmasının yazılması (aktif dakika / mesai)
- [ ] Türkçe, tek ekranlı özet panel (web arayüzü) — ilk taslak

### Faz 2 — Güvenlik Paketi
- [ ] Wazuh docker kurulumu ve Fleet ile aynı panelde gösterimi
- [ ] USBGuard entegrasyonu ve USB olaylarının panelde görünmesi
- [ ] Zeek ile ağ trafiği görünürlüğü

### Faz 3 — Kurumsal Paket
- [ ] GoPhish entegrasyonu (oltalama testi sonuçlarının panelde raporlanması)
- [ ] GLPI entegrasyonu (envanter verisinin OSQuery ile senkronizasyonu)
- [ ] Uptime Kuma ile servis izleme
- [ ] Restic ile otomatik yedekleme

### Faz 4 — KVKK Uyum Katmanı
- [ ] Aydınlatma metni şablonu
- [ ] Rıza/bilgilendirme kayıt mekanizması
- [ ] Veri saklama süresi politikası ve otomatik silme

### Faz 5 — Ürünleştirme
- [ ] Multi-tenant altyapı (birden fazla müşteri şirketi aynı sistemde, verileri izole)
- [ ] Abonelik/faturalama sistemi
- [ ] Subdomain ile ilk pilot müşteri testi (örn. guvenlik.sirketiniz.com)
- [ ] Bağımsız domain alımı ve profesyonel kurulum

### Faz 6 — Satış
- [ ] Paket karşılaştırma ve fiyatlandırma sayfası
- [ ] Satış sunumu / one-pager
- [ ] İlk 2-3 referans müşteri

## Şu Anki Durum

Temel Paket'in kod iskeleti hazır (bu klasördeki `temel-paket/`). Sıradaki
adım: kullanıcı kendi bilgisayarında Docker Desktop kurup `docker compose up`
ile Fleet panelini ayağa kaldıracak, birlikte test edeceğiz.
