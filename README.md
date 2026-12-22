# Rose – Uzak Doğu Efsaneleri (web sürümü)

Tarayıcıda ve telefonda ücretsiz oynanan 3D aksiyon RPG. Bu klasör, GitHub Pages gibi herhangi bir statik sunucuda çalışır.

- `index.html` oyunun kendisidir. three.js `vendor/` klasöründen, karakter modelleri `models/` klasöründen yüklenir.
- `models/rose/` oyuna özel 3D modelleri (GLB) içerir: köy evi, demirci atölyesi, NPC'ler, ruh taşları ve iki silah. Model yüklenemezse oyun eski çizimi kullanır.
- `manifest.webmanifest` ve `sw.js` sayesinde oyun telefona ve bilgisayara uygulama olarak yüklenebilir ve ilk açılıştan sonra internetsiz de açılır.
- Bu sürüm tek oyunculudur; kayıtlar tarayıcıda tutulur. Çevrimiçi sunucu (PvP, lonca, pazar) claude.ai sürümündedir: https://claude.ai/artifact/9HWb2aedrsCp8zZRVogSux

three.js MIT lisanslıdır (`vendor/THREE-LICENSE.txt`). Karakter modelleri KayKit (CC0) paketlerindendir.
