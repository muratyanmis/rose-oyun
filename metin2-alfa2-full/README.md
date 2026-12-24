# Rose Diyarı (Alfa2)

Tarayıcıda çalışan, PC ve mobil uyumlu 3D çok oyunculu oyun.

```bash
npm install
npm start
```

Sonra `http://localhost:3000`. Aynı ağdaki telefondan `http://BİLGİSAYAR-IP:3000`.

| Dosya | Görevi |
|---|---|
| `server.js` | Express + Socket.io + SQLite. Kayıt, çevrimdışı pazar, olay sınırı |
| `metin2_oyuncular.db` | İlk çalışmada oluşur (`oyuncular`, `pazarlar`, `loncalar` tabloları) |
| `public/index.html` | Arayüz |
| `public/game.js` | 3D dünya, kamera, kontroller, Oto-Av, efektler |
| `public/network.js` | Sunucu bağlantısı; sunucu yoksa tek kişilik mod |
| `public/systems.js` | Envanter, karakter, demirci, pazar, market, zindan, lonca pencereleri |
| `public/ortak.mjs` | Oyun kuralları: hasar, drop, yükseltme, slot, zindan, pazar (sunucu ve tek kişilik mod ortak kullanır) |

Tuşlar: WASD yürü, sağ tık kamera, tekerlek yakınlık, Space saldır, 1–4 beceri, F1/F2 iksir (at üstünde F2–F4 at becerileri), Z/Alt topla, H at, I envanter, C karakter, T ışınlanma yüzüğü, Enter sohbet, `!` bağır, `/pazar Başlık` pazar kur.

- `PORT` ve `DB_YOL` ortam değişkenleriyle port ve veritabanı yeri değişir.
- `public/` klasörü statik bir sitede (GitHub Pages gibi) tek kişilik çalışır. Çok oyunculu için `server.js`'i çalıştıran bir Node sunucusu gerekir.
- Karakter adı ilk giren tarayıcıya bağlıdır. Başka cihazdan girmek için Karakter penceresindeki kayıt kodu kullanılır.
- Atın başlangıç seviyesi `ortak.mjs` içindeki `AT_BASLANGIC`.

## Sunucuda 7/24 çalıştırma (Ubuntu + PM2)

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs build-essential
sudo npm install -g pm2
```

```bash
cd /var/www/metin2-alfa2-full
npm install
pm2 start server.js --name rose-diyari
pm2 save
pm2 startup
```

`metin2_oyuncular.db` tüm karakterleri tutar; düzenli yedekle. İnternete açarken önüne HTTPS'li bir ters vekil (Nginx, Caddy) koy.
