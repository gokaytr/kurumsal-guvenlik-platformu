# Kurumsal Paket (Temel + Güvenlik üstüne eklenir)

## İçerik

| Bileşen | Görev | Lisans |
|---|---|---|
| **GoPhish** | Oltalama (phishing) simülasyonu, çalışan farkındalık testi | MIT |
| **GLPI** | IT envanter ve varlık yönetimi | GPLv2 |
| **Uptime Kuma** | Servis/sunucu kesinti izleme, anlık bildirim | MIT |
| **Restic** | Otomatik, şifreli yedekleme motoru | BSD-2 |

## Kurulum Sırası (Temel + Güvenlik test edildikten sonra)

1. GoPhish — docker container, kendi SMTP ayarlarınızla e-posta gönderir
2. GLPI — docker-compose (GLPI + MySQL), envanter verisini Fleet'ten de besleyebiliriz
3. Uptime Kuma — tek container, dakikalar içinde ayağa kalkar
4. Restic — zamanlanmış görev (cron/Task Scheduler) olarak çalışır, ayrı bir sunucu gerekmez

Bu paket, "Temel + Güvenlik" alan müşteriye üst seviye (en pahalı) paket
olarak sunulacak — uyum, farkındalık ve iş sürekliliği vurgusu yapılır.
