/* Sunucu bağlantısı. Socket.io sunucusu yoksa aynı kurallar tarayıcıda çalışır ve LocalStorage'a kaydedilir. */
import {Dunya,yeniKarakter} from './ortak.mjs';
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
export const kayitAdi=ad=>'diyar_tek_'+ad.toLocaleLowerCase('tr');

/* socket.io ile aynı arayüz: on / emit */
class YerelBaglanti{
 constructor(){this.L={};this.yerel=true;this.connected=true;this.dunya=new Dunya({pazarlar:oku('diyar_pazarlar',[]),loncalar:oku('diyar_loncalar',[]),loncaYaz:()=>yaz('diyar_loncalar',this.dunya.loncalar),pazarYaz:()=>yaz('diyar_pazarlar',this.dunya.pazarlar),cikis:(h,o,v)=>{if(h.haric==='ben'||h.id&&h.id!=='ben')return;const ben=this.dunya&&this.dunya.oyuncular.get('ben');if(h.oda&&(!ben||ben.oda!==h.oda))return;const k=v===undefined?v:structuredClone(v);queueMicrotask(()=>(this.L[o]||[]).forEach(f=>f(k)))},sakla:(i,k)=>yaz(kayitAdi(k.ad),k)});
  let son=performance.now();setInterval(()=>{const s=performance.now();let d=Math.min(1,(s-son)/1000);son=s;while(d>0){this.dunya.adim(Math.min(.1,d));d-=.1}},50);
  const kayit=()=>{const o=this.dunya.oyuncular.get('ben');if(o)yaz(kayitAdi(o.k.ad),this.dunya.kayit(o))};setInterval(kayit,5000);addEventListener('pagehide',kayit);document.addEventListener('visibilitychange',()=>document.hidden&&kayit())}
 on(o,f){(this.L[o]=this.L[o]||[]).push(f)}
 emit(o,v){if(o==='oyunaKatil'){const ad=String(v.ad||'').replace(/[^\p{L}\p{N}_]/gu,'').slice(0,16);if(ad.length<2){(this.L.girisHatasi||[]).forEach(f=>f('Karakter adı 2–16 harf veya rakam olmalı.'));return}this.dunya.katil('ben',oku(kayitAdi(ad),null)||yeniKarakter(ad,v.sinif));return}this.dunya.olay('ben',o,v)}
}
function sunucuyaBaglan(){return new Promise(ok=>{if(!/^http/.test(location.protocol))return ok(null);
 const s=document.createElement('script');s.src='/socket.io/socket.io.js';s.onerror=()=>ok(null);s.onload=()=>{if(!window.io)return ok(null);const k=window.io({reconnectionDelayMax:4000});let bitti=false;k.once('connect',()=>{if(!bitti){bitti=true;ok(k)}});setTimeout(()=>{if(!bitti){bitti=true;k.close();ok(null)}},5000)};document.head.append(s)})}

export class Metin2Network{
 constructor(oyunKontrolcu){this.oyun=oyunKontrolcu;this.benimId=null;this.benimVerim=null;this.sonGonderim=0;this.giris=null;
  this.hazir=sunucuyaBaglan().then(k=>{this.socket=k||new YerelBaglanti();this.cevrimici=!this.socket.yerel;this.eventleriDinle();this.oyun.baglantiDurumu(this.cevrimici);return this})}
 gonder(o,v){if(this.socket)this.socket.emit(o,v)}
 oyunaKatil(ad,sinif,kod){const A='diyar_kod_'+ad.toLocaleLowerCase('tr');let a=(kod||'').trim()||oku(A,'');if(!a){a=[...crypto.getRandomValues(new Uint8Array(18))].map(b=>b.toString(16).padStart(2,'0')).join('')}this.kod=a;this.kodYeri=A;this.giris={ad,sinif,anahtar:a};this.gonder('oyunaKatil',this.giris)}
 /* saniyede en çok 20 kez (50 ms) */
 hareketGonder(x,y,z,rotY,anim,zorla){const s=performance.now();if(!zorla&&s-this.sonGonderim<50)return;this.sonGonderim=s;this.gonder('hareketGuncelle',{x:+x.toFixed(3),y,z:+z.toFixed(3),rotY:+rotY.toFixed(3),anim})}
 slotaVur(slotUid){this.gonder('slotaVur',{slotUid})}
 metineVur(metinUid){this.gonder('metineVur',{metinUid})}
 oyuncuyaVur(hedefId){this.gonder('oyuncuyaVur',{hedefId})}
 saldir(rotY){this.gonder('saldir',{rotY})}
 beceriKullan(skillId,rotY,x,z){this.gonder('beceriKullan',{skillId,rotY,x,z})}
 esyaTopla(dropId){this.gonder('esyaTopla',dropId)}
 pvpModuDegistir(m){this.gonder('pvpModuDegistir',m)}
 duelloIstegiGonder(id){this.gonder('duelloIstegi',id)}
 binekDegistir(){this.gonder('binekDegistir')}
 npcSatinAl(npcKodu,urunId,adet=1){this.gonder('npcSatinAl',{npcKodu,urunId,adet})}
 npcEsyaSat(envanterIndex){this.gonder('npcEsyaSat',{envanterIndex})}
 sandikAc(envanterIndex){this.gonder('sandikAc',{envanterIndex})}
 esyaEfsunla(hedefIndex){this.gonder('esyaEfsunla',{hedefIndex})}
 /* envanterIndex: eşyanın kimliği ya da envanter sırası. İkinci değer true (Kutsama Kağıdı) ya da kâğıdın adı */
 esyaArtiBas(envanterIndex,kutsamaKullan=false){this.gonder('esyaArtiBas',{envanterIndex,kutsamaKullan:kutsamaKullan===true,kagit:typeof kutsamaKullan==='string'?kutsamaKullan:null})}
 pazarKur(baslik,esyalar){this.gonder('pazarKur',{baslik,esyalar})}
 pazarKapat(pazarId){this.gonder('pazarKapat',{pazarId})}
 pazardanSatinAl(pazarId,itemId,fiyat){this.gonder('pazardanSatinAl',{pazarId,itemId,fiyat})}
 isinlan(bolgeKodu){this.gonder('isinlan',{bolgeKodu})}
 atGelistir(){this.gonder('atGelistir')}
 atBeceriKullan(skillId,rotY,x,z){this.gonder('atBeceriKullan',{skillId,rotY,x,z})}
 loncaKur(loncaAdi){this.gonder('loncaKur',{loncaAdi})}
 loncaDavetGonder(hedefId){this.gonder('loncaDavetGonder',{hedefId})}
 loncaExpBagisla(){this.gonder('loncaExpBagisla')}
 loncaSavasiIlanEt(hedefLoncaAd){this.gonder('loncaSavasiIlanEt',{hedefLoncaAd})}
 zindanaGir(zindanTuru){this.gonder('zindanaGir',{zindanTuru})}
 zindanHedefineVur(){this.gonder('zindanHedefineVur')}
 zindandanCik(){this.gonder('zindandanCik')}
 sohbetGonder(m){this.gonder('sohbetGonder',m)}
 eventleriDinle(){const s=this.socket,o=this.oyun,oda=v=>{this.benimId=v.benimId;this.benimVerim=v.benimVerim;o.sahneyiBaslat(v.benimVerim,v.oyuncular,v.aktifMetinler,v.yerdekiEsyalar,v)};
  s.on('baslangicVerisi',v=>{yaz(this.kodYeri,this.kod);oda(v)});s.on('odaDegisti',oda);
  s.on('girisHatasi',m=>{this.giris=null;o.girisHatasi(m)});
  s.on('disconnect',()=>o.baglantiKoptu(true));s.on('connect',()=>{o.baglantiKoptu(false);if(this.giris&&this.benimId){this.gonder('oyunaKatil',this.giris)}});
  s.on('karakterGuncelle',v=>{this.benimVerim=v;o.hudGuncelle(true)});
  s.on('canGuncelle',v=>{if(this.benimVerim){Object.assign(this.benimVerim,v);o.hudGuncelle()}});
  s.on('oyuncuKatildi',v=>o.oyuncuEkle(v));s.on('oyuncuGuncellendi',v=>o.oyuncuGuncelle(v));s.on('oyuncuHareketEtti',v=>o.oyuncuKonumGuncelle(v));s.on('oyuncuModGuncellendi',v=>o.oyuncuModGuncelle(v.id,v.pvpModu));s.on('oyuncuAyrildi',id=>o.oyuncuSil(id));s.on('oyuncuVurdu',v=>o.oyuncuVurdu(v));s.on('oyuncuOldu',v=>o.oyuncuOldu(v));
  s.on('konumDuzelt',v=>o.konumDuzelt(v));s.on('isinlandi',v=>o.isinlandi(v));
  s.on('metinHasarAldi',v=>o.metinHasarEfekti(v.uid,v.hp,v.hasar,v.kritik));s.on('metinRespawn',v=>o.metinOlustur(v));s.on('metinDalga',v=>o.metinDalga(v));s.on('metinKirildi',v=>o.metinKirildi(v));s.on('dropBildirimi',v=>o.dropBildirimi(v));
  s.on('slotDogdu',v=>o.slotEkle(v));s.on('slotHareket',v=>o.slotHareket(v));s.on('slotHasarAldi',v=>o.slotHasar(v));s.on('slotOldu',v=>o.slotSil(v.id,true));
  s.on('esyaDustu',v=>o.dropOlustur(v));s.on('esyaToplandi',v=>o.dropSil(v.dropId));s.on('envantereEkle',v=>{if(v.tur==='yang')o.ses.yangSesi();o.sohbetEkle('esya','',v.ad+' aldın.')});
  s.on('oyuncuHasarAldi',v=>{if(v.hedefId===this.benimId&&this.benimVerim){this.benimVerim.hp=v.hp;o.hudGuncelle()}o.oyuncuHasarEfekti(v.hedefId,v.hasar,v.kritik,v.hp)});
  s.on('oyuncuCanlandi',v=>o.oyuncuCanlandir(v.id,v.hp,v.x,v.z));s.on('iksirIcti',v=>o.iksirEfekti(v));s.on('beceriEfektiOynat',v=>o.skill3DEfektiOynat(v.oyuncuId,v.sinif,v.skillId,v));s.on('atBeceriEfekti',v=>o.atBeceriEfekti(v));s.on('seviyeAtladi',v=>o.seviyeEfekti(v));s.on('tecrube',v=>o.tecrubeYazisi(v));
  s.on('duelloTeklifiGeldi',v=>o.sistem.soru('Düello teklifi',`${v.kimdenAd} (Lv.${v.seviye}) sana 1v1 düello teklif etti.`,()=>this.gonder('duelloKabul',v.kimdenId)));s.on('duelloBasladi',v=>{o.duelloRakip=v.rakipId;o.sohbetEkle('sistem','Düello',v.rakipAd+' ile düello başladı!')});s.on('duelloBitti',v=>{o.duelloRakip=null;o.sohbetEkle('sistem','Düello',v.mesaj)});
  s.on('sohbetMesaji',v=>o.sohbetEkle(v.tip,v.gonderen,v.mesaj));s.on('uyariMesaji',m=>o.uyari(m));
  s.on('silahParlamaGuncelle',({id,arti})=>o.silahParlamaEfektiUygula(id,arti));s.on('basmaSonucu',v=>o.sistem.basmaSonucu(v));s.on('pazarKuruldu',v=>o.pazarEkle(v));s.on('pazarGuncellendi',v=>o.pazarEkle(v));s.on('pazarKapandi',v=>o.pazarSil(v.pazarId));s.on('loncaBilgisiGuncelle',v=>o.sistem.loncaGeldi(v));s.on('loncaDavetiGeldi',v=>o.sistem.soru('Lonca daveti',`${v.kimdenAd} seni [${v.loncaAd}] loncasına davet etti.`,()=>this.gonder('loncaDavetKabul',{loncaAd:v.loncaAd})));
  s.on('loncaSavasiTeklifi',v=>o.sistem.soru('Lonca savaşı',`[${v.ilanEdenLonca}] lideri ${v.liderAd} loncana savaş ilan etti. Çevrimiçi üyelerin arenaya ışınlanacak.`,()=>this.gonder('loncaSavasiKabul',{ilanEdenLonca:v.ilanEdenLonca})));s.on('loncaSavasiBasladi',v=>{o.savasDurum(v);o.uyari('Lonca savaşı başladı! İlk 100 puan kazanır.',4000)});s.on('loncaSavasSkorGuncelle',v=>o.savasDurum(v));s.on('loncaSavasiBitti',v=>{o.savasDurum(null);o.uyari(v.kazanan?`[${v.kazanan}] savaşı kazandı!`:'Savaş berabere bitti.',5000)});
  s.on('zindanBasladi',v=>o.zindanSahnesiKur(v));s.on('zindanHedefHasar',v=>o.zindanHedefGuncelle(v));s.on('zindanAsamaGecti',v=>o.zindanBossDogur(v));s.on('zindanBitti',v=>o.zindaniKapat(v.mesaj,v.yeniPos));s.on('zindanDurum',v=>o.zindanDurum(v))}
}
