"""
Temel Paket - Aktivite/Performans Ajanı
----------------------------------------
pynput ile klavye/fare aktivitesini arka planda dinler, belirli aralıklarla
"aktif dakika" verisini yerel bir JSON dosyasına yazar ve (opsiyonel) Fleet/
kendi API sunucunuza gönderir.

Bu dosya tamamen özgün kod - hiçbir açık kaynak projeden kopyalanmadı,
pynput sadece klavye/fare olaylarını dinlemek için bir kütüphane (MIT lisans)
olarak kullanılıyor. Bu script'in tamamı sizin mülkiyetinizdedir.

Kurulum:
    pip install pynput requests

Çalıştırma:
    python activity_tracker.py
"""

import json
import time
import threading
from datetime import datetime, timezone
from pathlib import Path

from pynput import mouse, keyboard

# ---------------------------------------------------------------------------
# AYARLAR
# ---------------------------------------------------------------------------
IDLE_ESIGI_SANIYE = 60          # Bu süre boyunca hareket yoksa "boşta" sayılır
RAPOR_ARALIGI_SANIYE = 300      # 5 dakikada bir özet kaydı yaz
CIKTI_DOSYASI = Path("activity_log.jsonl")
API_ENDPOINT = None              # Örn: "https://sizinmarkaniz.com/api/activity" - dolduracaksınız

# ---------------------------------------------------------------------------
# DURUM
# ---------------------------------------------------------------------------
son_hareket_zamani = time.time()
aktif_saniye_sayaci = 0
kilit = threading.Lock()


def hareket_algilandi(*args, **kwargs):
    global son_hareket_zamani
    with kilit:
        son_hareket_zamani = time.time()


def dinleyicileri_baslat():
    mouse_listener = mouse.Listener(
        on_move=hareket_algilandi,
        on_click=hareket_algilandi,
        on_scroll=hareket_algilandi,
    )
    keyboard_listener = keyboard.Listener(on_press=hareket_algilandi)
    mouse_listener.start()
    keyboard_listener.start()
    return mouse_listener, keyboard_listener


def olcum_dongusu():
    """Her saniye kontrol eder: kullanıcı aktif mi boşta mı, sayaçları günceller."""
    global aktif_saniye_sayaci
    while True:
        time.sleep(1)
        with kilit:
            bosta_mi = (time.time() - son_hareket_zamani) > IDLE_ESIGI_SANIYE
        if not bosta_mi:
            aktif_saniye_sayaci += 1


def rapor_dongusu():
    """Belirli aralıklarla özet kaydı diske yazar (ve varsa API'ye gönderir)."""
    global aktif_saniye_sayaci
    while True:
        time.sleep(RAPOR_ARALIGI_SANIYE)
        with kilit:
            aktif_dakika = round(aktif_saniye_sayaci / 60, 2)
            aktif_saniye_sayaci = 0

        kayit = {
            "zaman": datetime.now(timezone.utc).isoformat(),
            "pencere_suresi_dk": round(RAPOR_ARALIGI_SANIYE / 60, 2),
            "aktif_dakika": aktif_dakika,
            "verimlilik_yuzdesi": round(
                (aktif_dakika / (RAPOR_ARALIGI_SANIYE / 60)) * 100, 1
            ),
        }

        with open(CIKTI_DOSYASI, "a", encoding="utf-8") as f:
            f.write(json.dumps(kayit, ensure_ascii=False) + "\n")

        print(f"[kayıt] {kayit}")

        if API_ENDPOINT:
            try:
                import requests
                requests.post(API_ENDPOINT, json=kayit, timeout=5)
            except Exception as e:
                print(f"[uyarı] API'ye gönderilemedi: {e}")


if __name__ == "__main__":
    print("Aktivite ajanı başlatıldı. Durdurmak için Ctrl+C.")
    dinleyicileri_baslat()

    olcum_thread = threading.Thread(target=olcum_dongusu, daemon=True)
    rapor_thread = threading.Thread(target=rapor_dongusu, daemon=True)
    olcum_thread.start()
    rapor_thread.start()

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nAjan durduruldu.")
