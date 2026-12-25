#!/usr/bin/env bash
# Rose'u Ubuntu/Debian sunucuya kurar: nginx (oyun dosyaları) + mosquitto (çok oyunculu bağlantı) + ücretsiz HTTPS.
#   sudo bash kur.sh alanadi.com     alan adı ile (önerilen, HTTPS'li)
#   sudo bash kur.sh 203.0.113.5     yalnızca IP ile (HTTPS'siz deneme)
# Yeniden çalıştırmak güvenlidir. Sunucudaki başka siteleri değiştirmez.
set -euo pipefail
ADRES="${1:-}"; DEPO="${ROSE_DEPO:-https://github.com/muratyanmis/rose-oyun.git}"; DAL="${ROSE_DAL:-main}"; KOK=/var/www/rose
hata(){ echo "HATA: $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || hata "Komutu sudo ile çalıştır."
[[ "$ADRES" =~ ^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$ && "$ADRES" == *.* ]] || hata "Adres ver: sudo bash kur.sh alanadi.com (http:// yazma, küçük harf)"
command -v apt-get >/dev/null || hata "Bu betik Ubuntu ya da Debian içindir."
IPMI=0; [[ "$ADRES" =~ ^[0-9.]+$ ]] && IPMI=1
SYSD=0; [ -d /run/systemd/system ] && SYSD=1

echo "[1/5] Programlar kuruluyor"
export DEBIAN_FRONTEND=noninteractive
P="curl nginx mosquitto mosquitto-clients git ca-certificates"; [ $IPMI = 1 ] || P="$P certbot python3-certbot-nginx"
apt-get update -qq; apt-get install -y -qq $P >/dev/null

echo "[2/5] Oyun indiriliyor"
if [ -d $KOK/.git ]; then git -C $KOK fetch -q --depth 1 origin "$DAL"; git -C $KOK reset -q --hard FETCH_HEAD
else [ ! -e $KOK ] || hata "$KOK zaten var ve bu betiğe ait değil."; git clone -q --depth 1 -b "$DAL" "$DEPO" $KOK; fi

echo "[3/5] Çok oyunculu bağlantı ayarlanıyor"
cat > /etc/mosquitto/rose.acl <<'A'
topic readwrite rose-oyun/w1/#
A
chown root:mosquitto /etc/mosquitto/rose.acl; chmod 640 /etc/mosquitto/rose.acl
cat > /etc/mosquitto/conf.d/rose.conf <<'A'
# yalnızca bu makineden erişilir; oyuncular nginx'in /mqtt adresinden bağlanır
per_listener_settings true
listener 9001 127.0.0.1
protocol websockets
allow_anonymous true
acl_file /etc/mosquitto/rose.acl
listener 18830 127.0.0.1
allow_anonymous true
acl_file /etc/mosquitto/rose.acl
max_packet_size 65536
max_queued_messages 2000
autosave_interval 300
A

echo "[4/5] Web sunucusu ayarlanıyor"
cat > /etc/nginx/conf.d/rose-ortak.conf <<'A'
map $http_upgrade $rose_baglanti { default upgrade; '' close; }
limit_conn_zone $binary_remote_addr zone=rose_ip:10m;
A
S=/etc/nginx/sites-available/rose; ALTI=""
# IPv6 kapalı makinede nginx'in hazır sayfası açılışı engeller
if [ -e /proc/net/if_inet6 ]; then ALTI="listen [::]:80;"; elif [ -f /etc/nginx/sites-available/default ]; then sed -i 's/^\(\s*\)listen \[::\]/\1# listen [::]/' /etc/nginx/sites-available/default; fi
# certbot'un eklediği HTTPS ayarını ezmemek için dosya yalnızca adres değişince yeniden yazılır
if ! grep -qs "server_name $ADRES;" $S; then cat > $S <<A
server {
    listen 80; $ALTI
    server_name $ADRES;
    root $KOK;
    index index.html;
    server_tokens off;
    gzip on;
    gzip_types text/css text/javascript application/javascript application/json application/manifest+json model/gltf-binary image/svg+xml;
    types {
        text/html html; text/css css; text/javascript js mjs; application/json json;
        application/manifest+json webmanifest; model/gltf-binary glb; image/png png;
        image/jpeg jpg jpeg; image/webp webp; image/svg+xml svg; text/plain txt;
    }
    charset utf-8;
    charset_types text/css text/javascript application/json text/plain;
    location ~ ^/(\.|sunucu/|metin2-alfa2-full/|README) { return 404; }
    location = /mqtt {
        proxy_pass http://127.0.0.1:9001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection \$rose_baglanti;
        proxy_set_header Host \$host;
        proxy_read_timeout 90s;
        proxy_send_timeout 90s;
        limit_conn rose_ip 30;
    }
    location / { try_files \$uri \$uri/ =404; add_header Cache-Control "no-cache"; }
}
A
fi
ln -sfn $S /etc/nginx/sites-enabled/rose
nginx -t -q
if [ $SYSD = 1 ]; then
  systemctl enable -q nginx mosquitto; systemctl restart mosquitto; systemctl reload-or-restart nginx
  cat > /etc/systemd/system/rose-guncelle.service <<A
[Unit]
Description=Rose oyununu GitHub'daki yeni surume gunceller
[Service]
Type=oneshot
ExecStart=/bin/sh -c 'git -C $KOK fetch -q --depth 1 origin $DAL && git -C $KOK reset -q --hard FETCH_HEAD'
A
  cat > /etc/systemd/system/rose-guncelle.timer <<'A'
[Unit]
Description=Rose guncelleme denetimi (5 dakikada bir)
[Timer]
OnBootSec=2min
OnUnitActiveSec=5min
[Install]
WantedBy=timers.target
A
  systemctl daemon-reload; systemctl enable -q --now rose-guncelle.timer
fi
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; fi

# lonca ve sıralama kayıtları eski genel sunucudan bir kez alınır; alınamazsa kurulum sürer
ISARET=/var/lib/rose-aktarildi
if [ $SYSD = 1 ] && [ ! -e $ISARET ]; then
  G=$(mktemp); mosquitto_sub -h "${ROSE_ESKI:-broker.emqx.io}" -t 'rose-oyun/w1/d/#' --retained-only -F '%t\t%p' -W 15 >"$G" 2>/dev/null || true
  if [ -s "$G" ]; then while IFS=$'\t' read -r T M; do [ -z "$M" ] || printf %s "$M" | mosquitto_pub -h 127.0.0.1 -p 18830 -t "$T" -r -s; done <"$G"; echo "    $(wc -l <"$G") lonca/sıralama kaydı aktarıldı"; touch $ISARET
  else echo "    Eski lonca/sıralama kaydı alınamadı; betiği yeniden çalıştırınca tekrar denenir"; fi; rm -f "$G"
fi

echo "[5/5] HTTPS"
if [ $IPMI = 1 ]; then echo "    IP ile HTTPS olmaz: GM girişi, EP kuponu ve uygulama olarak yükleme çalışmaz. Alan adı bağlayıp betiği onunla yeniden çalıştır."; U="http://$ADRES/"
elif [ $SYSD = 1 ] && certbot --nginx -d "$ADRES" --non-interactive --agree-tos --register-unsafely-without-email --redirect --keep-until-expiring; then U="https://$ADRES/"
else echo "    HTTPS alınamadı. Alan adının A kaydı bu sunucunun IP'sini göstermeli; sonra betiği yeniden çalıştır."; U="http://$ADRES/"; fi
curl -fsS -o /dev/null -H "Host: $ADRES" http://127.0.0.1/ 2>/dev/null || echo "    UYARI: oyun sayfası yerelde açılmadı; 'systemctl status nginx' çıktısına bak"
echo; echo "Bitti. Oyun: $U"
