/* Çok oyunculu sunucu: Express + Socket.io + SQLite.
   Taş canı, hasar, drop, envanter, yükseltme ve pazar burada hesaplanır; istemci yalnız niyetini bildirir. */
const express=require('express'),http=require('http'),path=require('path'),crypto=require('crypto'),cors=require('cors');
const {Server}=require('socket.io'),Database=require('better-sqlite3');

const PORT=process.env.PORT||3000,DB_YOL=process.env.DB_YOL||path.join(__dirname,'metin2_oyuncular.db');
const db=new Database(DB_YOL);db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS oyuncular(ad TEXT PRIMARY KEY, ad_kucuk TEXT UNIQUE NOT NULL, anahtar_ozet TEXT NOT NULL, sinif TEXT, seviye INTEGER, exp INTEGER, yang INTEGER, statuler TEXT, envanter TEXT, veri TEXT NOT NULL, guncelleme INTEGER);
CREATE TABLE IF NOT EXISTS pazarlar(pazarId TEXT PRIMARY KEY, saticiAd TEXT, baslik TEXT, x REAL, z REAL, esyalar TEXT);
CREATE TABLE IF NOT EXISTS loncalar(ad TEXT PRIMARY KEY, liderAd TEXT, seviye INTEGER, exp INTEGER, kazanma INTEGER, kaybetme INTEGER, uyeler TEXT);`);
const S={bul:db.prepare('SELECT * FROM oyuncular WHERE ad_kucuk=?'),ekle:db.prepare('INSERT INTO oyuncular(ad,ad_kucuk,anahtar_ozet,veri) VALUES(?,?,?,?)'),
 yaz:db.prepare('UPDATE oyuncular SET sinif=?,seviye=?,exp=?,yang=?,statuler=?,envanter=?,veri=?,guncelleme=? WHERE ad=?'),
 pazarYaz:db.prepare('INSERT OR REPLACE INTO pazarlar(pazarId,saticiAd,baslik,x,z,esyalar) VALUES(?,?,?,?,?,?)'),pazarSil:db.prepare('DELETE FROM pazarlar WHERE pazarId=?'),pazarlar:db.prepare('SELECT * FROM pazarlar'),
 loncaYaz:db.prepare('INSERT OR REPLACE INTO loncalar(ad,liderAd,seviye,exp,kazanma,kaybetme,uyeler) VALUES(?,?,?,?,?,?,?)'),loncaSil:db.prepare('DELETE FROM loncalar WHERE ad=?'),loncalar:db.prepare('SELECT * FROM loncalar')};
const kaydet=k=>S.yaz.run(k.sinif,k.seviye,k.xp,k.yang,JSON.stringify(k.stat),JSON.stringify(k.env),JSON.stringify(k),Date.now(),k.ad);
/* çevrimdışı satıcının hesabına Yang ekler */
const yangEkle=(ad,n)=>{const r=db.prepare('SELECT veri FROM oyuncular WHERE ad=?').get(ad);if(!r)return;const k=JSON.parse(r.veri);k.yang+=n;kaydet(k)};
const ozet=a=>crypto.createHash('sha256').update(a).digest('hex');

async function baslat(){
 const {Dunya,yeniKarakter}=await import('./public/ortak.mjs');
 const app=express();app.use(cors());app.use(express.static(path.join(__dirname,'public')));
 const server=http.createServer(app),io=new Server(server,{cors:{origin:'*',methods:['GET','POST']},maxHttpBufferSize:20000});
 const dunya=new Dunya({pazarlar:S.pazarlar.all().map(p=>({...p,esyalar:JSON.parse(p.esyalar)})),yangEkle,loncalar:S.loncalar.all().map(l=>({...l,uyeler:JSON.parse(l.uyeler)})),
  loncaYaz(l){if(l.uyeler.length)S.loncaYaz.run(l.ad,l.liderAd,l.seviye,l.exp,l.kazanma,l.kaybetme,JSON.stringify(l.uyeler));else S.loncaSil.run(l.ad)},islem:f=>db.transaction(f)(),
  pazarYaz(p){if(p.esyalar.length)S.pazarYaz.run(p.pazarId,p.saticiAd,p.baslik,p.x,p.z,JSON.stringify(p.esyalar));else S.pazarSil.run(p.pazarId)},
  cikis(h,olay,veri){if(h.id){io.to(h.id).emit(olay,veri);return}if(!h.oda){io.to('oyunda').emit(olay,veri);return}for(const o of this.oyuncular.values())if(o.oda===h.oda&&o.id!==h.haric)io.to(o.id).emit(olay,veri)},
  sakla(id,k){kaydet(k)}});
 const tumunuKaydet=db.transaction(()=>{for(const o of dunya.oyuncular.values())kaydet(dunya.kayit(o))});

 io.on('connection',socket=>{
  let sayac=0,pencere=Date.now();
  socket.on('oyunaKatil',v=>{
   if(!v||typeof v!=='object'||dunya.oyuncular.has(socket.id))return;
   const ad=String(v.ad||'').replace(/[^\p{L}\p{N}_]/gu,'').slice(0,16),anahtar=typeof v.anahtar==='string'?v.anahtar.slice(0,100):'';
   if(ad.length<2)return socket.emit('girisHatasi','Karakter adı 2–16 harf veya rakam olmalı.');
   if(anahtar.length<16)return socket.emit('girisHatasi','Kayıt kodu geçersiz.');
   const kucuk=ad.toLocaleLowerCase('tr'),r=S.bul.get(kucuk);let k;
   if(r){
    if(!crypto.timingSafeEqual(Buffer.from(r.anahtar_ozet),Buffer.from(ozet(anahtar))))return socket.emit('girisHatasi','Bu ad başka bir oyuncuya ait. Senin karakterinse kayıt kodunu yaz.');
    for(const o of [...dunya.oyuncular.values()])if(o.k.ad===r.ad){io.to(o.id).emit('girisHatasi','Karakterinle başka bir yerden girildi.');dunya.ayril(o.id);io.in(o.id).disconnectSockets()}
    k=JSON.parse(S.bul.get(kucuk).veri);
   }else{k=yeniKarakter(ad,v.sinif);S.ekle.run(ad,kucuk,ozet(anahtar),JSON.stringify(k));kaydet(k)}
   socket.join('oyunda');dunya.katil(socket.id,k);console.log('[+]',k.ad,'Lv.'+k.seviye)});
  socket.onAny((olay,veri)=>{
   if(olay==='oyunaKatil')return;const s=Date.now();if(s-pencere>1000){pencere=s;sayac=0}if(++sayac>80)return;
   try{dunya.olay(socket.id,olay,veri)}catch(e){console.error('Olay hatası',olay,e)}});
  socket.on('disconnect',()=>{const o=dunya.oyuncular.get(socket.id);if(o){console.log('[-]',o.k.ad);dunya.ayril(socket.id)}})});

 let son=Date.now();const adim=setInterval(()=>{const s=Date.now();try{dunya.adim((s-son)/1000)}catch(e){console.error('Adım hatası',e)}son=s},50),yedek=setInterval(tumunuKaydet,20000);
 let kapandi=false;const kapat=()=>{if(kapandi)return;kapandi=true;clearInterval(adim);clearInterval(yedek);tumunuKaydet();db.close();console.log('Kaydedildi, sunucu kapandı.');process.exit(0)};
 process.on('SIGINT',kapat);process.on('SIGTERM',kapat);
 server.listen(PORT,()=>console.log('Sunucu hazır: http://localhost:'+PORT))}
baslat();
