# Güvenlik Paketi (Temel Paket üstüne eklenir)

Bu paket henüz kod iskeleti değil, kurulum planı içerir — Temel Paket yerel
olarak test edildikten sonra buraya docker-compose ve config dosyaları
eklenecektir.

## İçerik

| Bileşen | Görev | Lisans |
|---|---|---|
| **Wazuh** | Merkezi log, dosya bütünlüğü izleme, kötü amaçlı yazılım tespiti | GPLv2 |
| **USBGuard** | USB takma/çıkarma politika motoru, whitelist/blacklist | GPLv2 |
| **Zeek** | Ağ trafiği analizi, anomali tespiti | BSD-3 |

## Kurulum Sırası (bir sonraki adımda birlikte yapılacak)

1. Wazuh tek-node docker-compose kurulumu (resmi Wazuh docker deployment reposu)
2. Wazuh ile Fleet panelini aynı ekranda göstermek için basit bir entegrasyon
   katmanı (ikisinin API'lerini tek dashboard'da birleştirme)
3. USBGuard — bu bir Linux servisi olduğu için container değil, doğrudan
   test makinesine kurulacak (Windows tarafı için ayrı bir yaklaşım
   gerekecek, bunu ayrıca konuşuruz)
4. Zeek — docker container olarak ağ arayüzünü dinleyecek şekilde kurulacak

Not: Wazuh ve Zeek kaynak kodunu değiştirmeden, "olduğu gibi" arka planda
servis olarak çalıştıracağız. Değer kattığımız kısım bunları birleştiren
kendi panelimiz olacak — lisans açısından en temiz yaklaşım budur.
