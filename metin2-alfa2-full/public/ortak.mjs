/* Oyunun bütün kuralları. Çevrimiçiyken server.js, sunucu yokken tarayıcı çalıştırır. */
export const METIN_TASLARI_DB=[
 {vnum:8001,ad:'Üzüntü Metini',seviye:5,idealMinLv:1,idealMaxLv:15,hp:1500,c:'#9b59b6',koruyucular:['Yabani Köpek'],droplar:['Beceri Kitabı','0-15 Lv Zırh/Silah','Kırmızı İksir (K)','Taş (+0/+1)']},
 {vnum:8002,ad:'Dövüş Metini',seviye:10,idealMinLv:1,idealMaxLv:20,hp:2500,c:'#4a90e0',koruyucular:['Aç Kurt'],droplar:['Beceri Kitabı','10-20 Lv Zırh/Silah','Kırmızı İksir (O)','Taş (+0/+2)']},
 {vnum:8003,ad:'Savaş Metini',seviye:15,idealMinLv:5,idealMaxLv:25,hp:4000,c:'#e08a30',koruyucular:['Aç Kurt','Yaban Domuzu'],droplar:['Beceri Kitabı','15-25 Lv Zırh/Silah','Taş (+0/+2)','Gümüş Bilezik']},
 {vnum:8004,ad:'Hırs Metini',seviye:20,idealMinLv:10,idealMaxLv:30,hp:6500,c:'#e0c030',koruyucular:['Siyah Rüzgar Askeri','Yaban Domuzu'],droplar:['Beceri Kitabı','18-26 Lv Zırhlar','Taş (+1/+3)','Altın Kolye']},
 {vnum:8005,ad:'Siyah Metin',seviye:25,idealMinLv:15,idealMaxLv:35,hp:10000,c:'#e74c3c',koruyucular:['Siyah Rüzgar Askeri'],droplar:['Beceri Kitabı','26 Lv Zırhlar','Taş (+1/+3)','Abanoz Küpe']},
 {vnum:8006,ad:'Karanlık Metin',seviye:30,idealMinLv:20,idealMaxLv:40,hp:15000,c:'#5a4ac0',koruyucular:['Siyah Rüzgar Askeri','Siyah Ork'],droplar:['Beceri Kitabı','30 Lv Silahlar (Dolunay/KDP)','34 Lv Zırhlar','Taş (+1/+3)']},
 {vnum:8007,ad:'Kıskançlık Metini',seviye:35,idealMinLv:25,idealMaxLv:45,hp:22000,c:'#50c060',koruyucular:['Siyah Ork'],droplar:['Beceri Kitabı','34 Lv Zırhlar','Taş (+2/+3)','Gözlem Bandı']},
 {vnum:8008,ad:'Ruh Metini',seviye:40,idealMinLv:30,idealMaxLv:50,hp:32000,c:'#4ad0c0',koruyucular:['Hayalet'],droplar:['Beceri Kitabı','Ruh Taşı','42 Lv Zırhlar','Taş (+2/+4)']},
 {vnum:8009,ad:'Gölge Metini',seviye:45,idealMinLv:35,idealMaxLv:55,hp:45000,c:'#7a5ae0',koruyucular:['Gölge Kurt'],droplar:['Beceri Kitabı','Ruh Taşı','42-48 Lv Zırhlar','Taş (+2/+4)','Kutsama Kağıdı']},
 {vnum:8010,ad:'Dayanıklılık Metini',seviye:50,idealMinLv:40,idealMaxLv:60,hp:60000,c:'#e0a030',koruyucular:['Şeytan Askeri'],droplar:['Beceri Kitabı','Ruh Taşı','48-54 Lv Zırhlar','Taş (+3/+4)']},
 {vnum:8011,ad:'Şeytan Metini',seviye:55,idealMinLv:45,idealMaxLv:65,hp:80000,c:'#d02ad0',koruyucular:['Şeytan Askeri','Hayalet'],droplar:['Beceri Kitabı','Ruh Taşı','54 Lv Zırhlar','Taş (+3/+4)','Büyülü Bakır']},
 {vnum:8012,ad:'Lanet Metini',seviye:60,idealMinLv:50,idealMaxLv:70,hp:105000,c:'#6ab030',koruyucular:['Mistik İşkenceci'],droplar:['Beceri Kitabı','Ruh Taşı','54-61 Lv Zırhlar','Taş (+3/+4)']},
 {vnum:8013,ad:'Ölüm Metini',seviye:65,idealMinLv:55,idealMaxLv:75,hp:135000,c:'#9ab0c0',koruyucular:['Ruh Avcısı'],droplar:['Beceri Kitabı','Ruh Taşı','61 Lv Kalkan/Zırh','60 Lv Silahlar','Taş (+3/+4)']},
 {vnum:8014,ad:'Katil Metini',seviye:70,idealMinLv:60,idealMaxLv:80,hp:170000,c:'#ff4500',koruyucular:['Alev Hayaleti'],droplar:['Beceri Kitabı','Ruh Taşı','61 Lv Zırhlar','65 Lv Silahlar','Taş (+3/+4)','Hırsızın Eldiveni']},
 {vnum:8024,ad:'Pung-Ma Metini',seviye:75,idealMinLv:65,idealMaxLv:85,hp:210000,c:'#40a0a0',koruyucular:['Hastalıklı Köpek','Hayalet'],droplar:['Beceri Kitabı','Ruh Taşı','65 Lv Silahlar (Su Perisi vb.)','Taş (+3/+4)']},
 {vnum:8025,ad:'Ma-An Metini',seviye:80,idealMinLv:70,idealMaxLv:90,hp:260000,c:'#b060ff',koruyucular:['Ruh Avcısı','Hayalet'],droplar:['Beceri Kitabı','Ruh Taşı','65 Lv Silahlar','61 Lv Zırhlar','Taş (+3/+4)']},
 {vnum:8026,ad:'Tu-Young Metini',seviye:85,idealMinLv:75,idealMaxLv:95,hp:320000,c:'#ff6a3a',koruyucular:['Kızıl Orman Perisi'],droplar:['Beceri Kitabı','Ruh Taşı','65 Lv Silahlar (Muharebe/Hortlak)','66 Lv Zırhlar (Çelik)','Hırsızın Eldiveni','Tecrübe Yüzüğü']},
 {vnum:8027,ad:'Jeon-Un Metini',seviye:90,idealMinLv:80,idealMaxLv:105,hp:400000,c:'#ff2a6a',koruyucular:['Kızıl Orman Perisi','Kızıl Söğüt'],droplar:['Beceri Kitabı','Ruh Taşı','65 Lv Silahlar (Muharebe/Partizan)','66 Lv Siyah Çelik Zırhlar','Tecrübe Yüzüğü','Hırsızın Eldiveni','Kutsama Kağıdı']}];
export const BETA_VE_BUYULU_ORMAN_METINLERI=[
 {vnum:8051,ad:'Işıksızlık Metini',seviye:95,idealMinLv:90,idealMaxLv:110,hp:550000,c:'#6a4ab0',koruyucular:['Kızıl Hırsız Amazon','Kızıl Hırsız Suikastçı','Kızıl Hırsız Büyücü'],droplar:['Ruh Taşı','Tecrübe Yüzüğü (1 Saat)','Hırsızın Eldiveni (2 Saat)','Cesaret Pelerini','Kutsama Kağıdı','65-70 Lv Silah/Zırh','Büyülü Bakır']},
 {vnum:8052,ad:'Korluğun Metini',seviye:95,idealMinLv:90,idealMaxLv:110,hp:580000,c:'#ff7a30',koruyucular:['Triton','Köpekbalığı Askeri','Müren Askeri'],droplar:['Ruh Taşı','Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','Ejderha Tanrı Kağıdı']},
 {vnum:8053,ad:'Mağrurluğun Metini',seviye:100,idealMinLv:90,idealMaxLv:115,hp:650000,c:'#f0c040',koruyucular:['Kral Yengeç','Zırhlı Yengeç','Akrep Nişancı'],droplar:['Ruh Taşı','Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','Demircinin El Kitabı Malzemeleri']},
 {vnum:8054,ad:'Öfkenin Metini',seviye:100,idealMinLv:90,idealMaxLv:115,hp:680000,c:'#ff3020',koruyucular:['Tepegöz','Lemur Muhafızı','Lemur Prensi'],droplar:['Ruh Taşı','Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','Beceri Kitabı']},
 {vnum:8055,ad:'Felaketin Metini',seviye:105,idealMinLv:95,idealMaxLv:120,hp:780000,c:'#a0e030',koruyucular:['Ogre Savaşçısı','Ogre Kasabı','Ogre Büyücüsü'],droplar:['Ruh Taşı','Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','105 Lv Dönüşüm Parçaları']},
 {vnum:8056,ad:'Namertlik Metini',seviye:105,idealMinLv:95,idealMaxLv:120,hp:820000,c:'#b0a090',koruyucular:['Dev Golem','Taş Golem','Kaya Golemi'],droplar:['Ruh Taşı','Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','105 Lv Dönüşüm Parçaları']},
 {vnum:8057,ad:'Cehennem Ateşi Metini',seviye:100,idealMinLv:95,idealMaxLv:120,hp:900000,c:'#ff5010',koruyucular:['Alev Hayaleti','Savaş Kaplanı','Alev Savaşçısı'],droplar:['Altın Dişli Çark','Ruh Taşı','Kutsama Kağıdı']},
 {vnum:8058,ad:'Ayaz Metini',seviye:100,idealMinLv:95,idealMaxLv:120,hp:900000,c:'#80d8ff',koruyucular:['Ayaz Golemi','Ayaz Yeti','Ayaz Böceği'],droplar:['Buz Anahtarı','Ruh Taşı','Kutsama Kağıdı']},
 {vnum:8059,ad:'Ağaç Yaratığı Metini',seviye:100,idealMinLv:95,idealMaxLv:115,hp:1100000,c:'#40c050',koruyucular:['En-Tai Savaşçısı','En-Tai Askeri','En-Tai Rahibi'],droplar:['Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','Gümüş Yavru Sandık','Mithril']},
 {vnum:8061,ad:'Orman Metini',seviye:120,idealMinLv:105,idealMaxLv:120,hp:1600000,c:'#20ffa0',koruyucular:['Güçlü En-Tai Dövüşçüsü','Güçlü En-Tai Savaşçısı','Güçlü En-Tai Rahibi'],droplar:['Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini','Kutsama Kağıdı','Efsun Nesnesi (B)','Arttırma Kağıdı (B)','Ağaç Zümrüdü']}];
METIN_TASLARI_DB.push(...BETA_VE_BUYULU_ORMAN_METINLERI);

/* Can değerleri 45.000'e kadar tablodaki gibidir; üstü, sıralama korunarak yumuşatılır (yoksa büyük taşlar tek kişiyle yarım saat sürer). */
/* taş koruyucuları: verilen üç taşın değerleri; aradaki seviyeler bu noktalardan hesaplanır */
export const METIN_SLOT_HAVUZU={8001:{ad:'Aç Alfa Kurt',seviye:5,hp:350,hasar:28},8006:{ad:'Yabani Piyade',seviye:30,hp:1800,hasar:95},8027:{ad:'Kızıl Orman Perisi',seviye:90,hp:14000,hasar:380}};
export function koruyucuGuc(sv){const N=Object.values(METIN_SLOT_HAVUZU),i=N[2].seviye<=sv?1:N.findIndex(n=>sv<=n.seviye)-1,a=N[Math.max(0,i)],b=N[Math.max(0,i)+1],f=(Math.log(Math.max(1,sv))-Math.log(a.seviye))/(Math.log(b.seviye)-Math.log(a.seviye)),ara=k=>Math.round(a[k]*Math.pow(b[k]/a[k],f));return {hp:ara('hp'),hasar:ara('hasar')}}
export const metinCan=V=>V.hp<=45000?V.hp:Math.round(45000*Math.sqrt(V.hp/45000)/100)*100;
export const SEVIYE_SON=105,ENV_MAX=45,KOY_R=18,DUNYA_R=185,rastgele=(a,b)=>a+Math.random()*(b-a);
const sans=y=>Math.random()*100<y,sec=L=>L[(Math.random()*L.length)|0],kis=(v,a,b)=>Math.max(a,Math.min(b,v)),sayi=(v,d=0)=>Number.isFinite(+v)?+v:d;

export class MetinDropYoneticisi{
 constructor(){this.metinler=METIN_TASLARI_DB}
 vnumIleGetir(v){return this.metinler.find(m=>m.vnum===v)||null}
 seviyeyeGoreUygunMetinler(sv){return this.metinler.filter(m=>sv>=m.idealMinLv&&sv<=m.idealMaxLv)}
 verim(sv,mSv,eldiven){const f=sv-mSv;if(f>15)return 0;const o=Math.max(10,100-Math.abs(f)*6);return eldiven?Math.min(100,o*1.5):o}
 metinKirildiDropHesapla(sv,vnum,eldiven=false){
  const m=this.vnumIleGetir(vnum);if(!m)return {basarili:false,dropOrani:0,dusenEsyalar:[],mesaj:'Geçersiz Metin VNUM kodu.'};
  const oran=this.verim(sv,m.seviye,eldiven),temel={basarili:true,metinAdi:m.ad,vnum,dropOrani:Math.round(oran)};
  if(!oran)return {...temel,dusenEsyalar:[],mesaj:`Seviyen (${sv}) ${m.ad} (Sv.${m.seviye}) için çok yüksek! Eşya düşmedi.`};
  const L=[],duz=d=>d.replace(/ \(\d+ Saat\)$/,''),ust=m.seviye>=95,OZEL=['Tecrübe Yüzüğü','Hırsızın Eldiveni','Cesaret Pelerini'];
  if(m.seviye>=40&&sans(oran*.25))L.push('Ruh Taşı');
  if(sans(oran*.85))L.push('Beceri Kitabı');
  if(ust){const ham=this.verim(sv,m.seviye,false);for(const d of m.droplar)if(OZEL.includes(duz(d))&&sans(35*ham/100*(eldiven?1.5:1)))L.push(duz(d))}
  if(vnum===8061)for(const d of ['Efsun Nesnesi (B)','Mithril'])if(sans(15))L.push(d);
  const h=m.droplar.filter(d=>d!=='Beceri Kitabı'&&d!=='Ruh Taşı'&&!(ust&&OZEL.includes(duz(d))));
  if(h.length&&sans(oran))L.push(duz(sec(h)));
  return {...temel,dusenEsyalar:L,mesaj:`${m.ad} kırıldı! (Drop Verimi: %${Math.round(oran)})`}}
}
export const dropMotoru=new MetinDropYoneticisi();

/* ---------- eşyalar ---------- */
export const SILAH=[['Uzun Kılıç',1,15],['Geniş Kılıç',10,34],['Gümüş Kılıç',20,60],['Dolunay Kılıcı',30,95],['Orkide Kılıcı',45,140],['Kırmızı Demir Kılıç',55,180],['Muharebe Kılıcı',65,230],['Kin Kılıcı',75,265],['Aslan Kılıcı',75,268],['Şeytan Kanadı Çakram',75,262],['Orkide Çan',75,260],['Havalı Çelik Yay',75,264],['Zehir Kılıcı',75,270],['Triton Kılıcı',105,390]];
export const ZIRH=[['Keşiş Zırhı',1,8],['Demir Zırh',10,18],['Kaplan Zırhı',18,30],['Aslan Zırhı',26,44],['Ölümsüz Zırhı',34,60],['Altın Zırh',42,78],['Ejder Zırhı',54,100],['Mavi Çelik Zırh',61,122],['Siyah Çelik Zırh',66,145],['Siyah Rüzgar Takımı',70,152]];
/* aksesuar: [yuva, seviye, can] */
const AKS={'Gözlem Bandı':['kask',35,300],'Gümüş Bilezik':['bilezik',15,150],'Altın Kolye':['kolye',20,200],'Abanoz Küpe':['kupe',25,250]};
export const YUVA={silah:'Silah',zirh:'Zırh',kask:'Kask',bilezik:'Bilezik',kolye:'Kolye',kupe:'Küpe'};
const YIG={'Kırmızı İksir':['iksir',20],'Mavi İksir':['iksir',20],'Beceri Kitabı':['kitap',500],'Ruh Taşı':['ruh',1500],'Kutsama Kağıdı':['kagit',2500],'Ejderha Tanrı Kağıdı':['kagit',4000],'Demir Cevheri':['mlz',80],'Büyülü Bakır':['mlz',900],'Mithril':['mlz',3000],'Tecrübe Yüzüğü':['sure',3000],'Hırsızın Eldiveni':['sure',3000],'Cesaret Pelerini':['pelerin',800],'Gümüş Yavru Sandık':['sandik',5000],'Azrail Sandığı':['sandik',9000],'Barones Sandığı':['sandik',14000],'75 Lv Silah Sandığı':['sandik',12000],'Efsun Nesnesi':['efsun',2000],'At Yemi':['yem',50]};
export const ACIKLAMA={'Kırmızı İksir':'Canının %45’ini doldurur.','Mavi İksir':'SP’nin %40’ını doldurur.','Beceri Kitabı':'Bir becerini 20. seviyeye kadar geliştirir.','Ruh Taşı':'20. seviyedeki beceriyi 30’a kadar geliştirir.','Kutsama Kağıdı':'Yükseltme tutmazsa eşya kırılmaz, bir seviye düşer; şans +%10.','Ejderha Tanrı Kağıdı':'Yükseltme tutmazsa eşya aynı kalır; şans +%10.','Demir Cevheri':'Değerli maden. Satılır ya da pazara konur.','Büyülü Bakır':'Değerli maden. Satılır ya da pazara konur.','Mithril':'Çok değerli maden. Satılır ya da pazara konur.','Tecrübe Yüzüğü':'1 saat boyunca tecrübe +%50.','Hırsızın Eldiveni':'2 saat boyunca Metin drop verimi 1,5 kat.','Cesaret Pelerini':'Çevredeki slotları üstüne çeker.','Gümüş Yavru Sandık':'Açınca rastgele değerli bir eşya çıkar.','Azrail Sandığı':'Zehir Kılıcı, Kin Kılıcı, Siyah Çelik Zırh, 3 Efsun Nesnesi, Ruh Taşı ya da 100.000 Yang çıkar.','Barones Sandığı':'Aslan Kılıcı, Şeytan Kanadı Çakram, Siyah Rüzgar Takımı, 5 Efsun Nesnesi, 2 Kutsama Kağıdı ya da 250.000 Yang çıkar.','75 Lv Silah Sandığı':'Zehir Kılıcı, Orkide Çan, Havalı Çelik Yay ya da 2 Efsun Nesnesi çıkar.','Efsun Nesnesi':'Silaha ya da zırha 4 farklı efsun yazar; eski efsunlar silinir.','At Yemi':'Atına 5 tecrübe verir.'};
/* sandıklar: her ödülün şansı eşit. Sayı = Yang, [ad, adet] = yığın */
export const SANDIK_HAVUZLARI={'Gümüş Yavru Sandık':['Mithril','Kutsama Kağıdı','Ruh Taşı','65 Lv Silahlar','66 Lv Siyah Çelik Zırhlar'],'Azrail Sandığı':['Zehir Kılıcı','Kin Kılıcı','Siyah Çelik Zırh',['Efsun Nesnesi',3],'Ruh Taşı',100000],'Barones Sandığı':['Aslan Kılıcı','Şeytan Kanadı Çakram','Siyah Rüzgar Takımı',['Efsun Nesnesi',5],['Kutsama Kağıdı',2],250000],'75 Lv Silah Sandığı':['Zehir Kılıcı','Orkide Çan','Havalı Çelik Yay',['Efsun Nesnesi',2]]};
/* eşyada e.ef=[[kod,değer]×4] olarak durur; bonus yalnız eşya takılıyken geçerlidir */
export const EFSUN_HAVUZU=[{kod:'STR',ad:'Güç',min:4,max:12,birim:''},{kod:'YARI',ad:'Yarı İnsanlara Karşı Güçlü',min:5,max:10,birim:'%'},{kod:'KRITIK',ad:'Kritik Vuruş Şansı',min:5,max:10,birim:'%'},{kod:'HP',ad:'Max. HP',min:500,max:2000,birim:''},{kod:'ORT',ad:'Ortalama Zarar',min:15,max:45,birim:'%'}];
export const efsunYaz=([k,v])=>{const E=EFSUN_HAVUZU.find(e=>e.kod===k);return E?`${E.ad} +${v}${E.birim}`:''};
const efsunTop=(k,kod)=>[k.giyili.silah,k.giyili.zirh].reduce((a,e)=>a+(e&&e.ef||[]).reduce((b,x)=>b+(x[0]===kod?x[1]:0),0),0);
let eSay=0;const kimlik=()=>'e'+Date.now().toString(36)+(eSay++).toString(36)+((Math.random()*1296)|0).toString(36);
export const adYaz=e=>e.ad+(e.arti?' +'+e.arti:'')+(e.adet>1?' ×'+e.adet:'');
const donat=(tur,L,a)=>({id:kimlik(),tur,ad:L[0],sv:L[1],guc:L[2],arti:a||0,adet:1});
export function yigin(ad,adet=1){const y=YIG[ad];return y?{id:kimlik(),tur:y[0],ad,adet}:null}
export function silahYap(ad,a){const L=SILAH.find(x=>x[0]===ad);return L?donat('silah',L,a):null}
export function zirhYap(ad,a){const L=ZIRH.find(x=>x[0]===ad);return L?donat('zirh',L,a):null}
/* drop tablosundaki adı gerçek eşyaya çevirir */
export function esyaYap(ad){
 const a=sans(25)?(sans(30)?2:1):0,enIyi=(T,lv)=>T.filter(x=>x[1]<=lv).pop();let m;
 if(YIG[ad])return yigin(ad);
 if(AKS[ad])return donat(AKS[ad][0],[ad,AKS[ad][1],AKS[ad][2]],a);
 if(m=ad.match(/^Kırmızı İksir/))return yigin('Kırmızı İksir',/K/.test(ad.slice(13))?5:10);
 if(m=ad.match(/^Taş \(\+(\d)(?:\/\+(\d))?/)){const p=+m[1],q=+(m[2]||m[1]),v=p+((Math.random()*(q-p+1))|0);return {id:kimlik(),tur:'tas',ad:'Taş (+'+v+')',guc:v,adet:1}}
 if(/^30 Lv Silah/.test(ad))return silahYap('Dolunay Kılıcı',a);
 if(/^65 Lv Silah/.test(ad))return silahYap(sans(65)?'Muharebe Kılıcı':'Zehir Kılıcı',a);
 if(/Siyah Çelik/.test(ad))return zirhYap('Siyah Çelik Zırh',a);
 if(/Dönüşüm|Demircinin/.test(ad))return yigin('Mithril',1);
 if(m=ad.match(/^(\d+)(?:-(\d+))? Lv (.+)/)){const lv=+(m[2]||m[1]),z=/Zırh|Kalkan/.test(m[3]),w=/Silah/.test(m[3]);return w&&(!z||sans(50))?donat('silah',enIyi(SILAH,lv),a):donat('zirh',enIyi(ZIRH,lv),a)}
 return yigin({'Efsun Nesnesi (B)':'Efsun Nesnesi','Arttırma Kağıdı (B)':'Kutsama Kağıdı','Ağaç Zümrüdü':'Ruh Taşı','Altın Dişli Çark':'Mithril','Buz Anahtarı':'Mithril'}[ad]||'Demir Cevheri')}
export const degeri=e=>YIG[e.ad]?YIG[e.ad][1]*e.adet:e.tur==='tas'?200*(e.guc+1):Math.round((60+e.sv*45)*(1+e.arti*.7));

/* ---------- yükseltme (+basma) ---------- */
/* anahtar: eşyanın şu anki artısı. Tutmazsa eşya yanar (koruma kağıdı yoksa). */
export const ARTI_BASMA_ORANLARI={0:{sans:100,yang:1000},1:{sans:90,yang:2000},2:{sans:80,yang:4000},3:{sans:70,yang:8000},4:{sans:60,yang:15000},5:{sans:50,yang:30000},6:{sans:40,yang:60000},7:{sans:30,yang:120000},8:{sans:20,yang:250000}};
/* kâğıtla (Kutsama ya da Ejderha Tanrı) basınca şansa eklenir */
export const KAGIT_SANS=10;

/* +7 cyan, +8 parlak mavi, +9 kırmızı */
export const PARLAMA=a=>a>=9?'#ff2a1a':a===8?'#00b4ff':a===7?'#5ff0ff':null;

/* ---------- sınıflar ve beceriler ---------- */
/* bec: [ad, tür, çarpan, menzil, SP, bekleme sn, vuruş sayısı]
   tür: alan (çevre) | coklu (çevreye art arda darbe) | tekli (tek hedef) | heal (can) | guc (süreli ana statü artışı; çarpan = puan) | ofke (süreli vuruş ve yürüme hızı) */
export const OFKE_HIZ=1.35,VURUS_ARA=o=>o?.32:.42;
export const SINIF={
 Savasci:{ad:'Savaşçı',ana:'STR',renk:'#b3261e',st:{VIT:6,INT:3,STR:6,DEX:3},menzil:3.4,krit:0,becKrit:.3,bec:[['Hava Kılıcı','guc',25,0,34,35,1],['Öfke','ofke',0,0,30,30,1],['Kılıç Çevirme','alan',2.8,8.5,28,8,1],['Üç Yönlü Kesme','coklu',1.1,6.5,22,6,3]]},
 Ninja:{ad:'Ninja',ana:'DEX',renk:'#2a3a78',st:{VIT:3,INT:3,STR:4,DEX:8},menzil:3.2,krit:.12,becKrit:.4,bec:[['Suikast','tekli',3.5,6,20,8,1],['Bıçak Çevirme','alan',1.2,6.5,24,7,3],['Zehirli Bulut','alan',2.6,10,30,9,1],['Hızlı Saldırı','alan',2.4,8.5,24,6.5,1]]},
 Sura:{ad:'Sura',ana:'STR',renk:'#5a2a7a',st:{VIT:4,INT:5,STR:6,DEX:3},menzil:3.4,krit:0,becKrit:.25,bec:[['Büyülü Keskinlik','guc',30,0,36,35,1],['Ateş Hayaleti','alan',2.2,9,24,5,1],['Karanlık Küre','tekli',3.6,13,34,10,1],['Parmak Darbesi','alan',2.5,6.5,26,7,1]]},
 Saman:{ad:'Şaman',ana:'INT',renk:'#e0d6c0',st:{VIT:3,INT:8,STR:3,DEX:4},menzil:3.6,krit:0,becKrit:.25,bec:[['Ejderha Yardımı','guc',22,0,38,35,1],['İyileştirme','heal',.45,0,40,6,1],['Ejderha Kükremesi','alan',2.9,9.5,34,8.5,1],['Şimşek Çağırma','alan',2.7,12,32,7.5,1]]}};
/* at becerileri: [ad, at seviyesi, çarpan, menzil, bekleme sn, vuruş] */
export const AT_BECERI=[['At Hücum',21,2.4,9,8,1],['Güç Dalgası',21,2.1,9,12,1],['Ok Fırtınası',21,.65,14,15,3]];
export const atBedel=sv=>5000*sv;
export const STATLAR=['VIT','INT','STR','DEX'],xpGerek=l=>Math.floor(70*Math.pow(l,1.7));
/* at 1–21 seviye arasıdır; yeni karakter AT_BASLANGIC ile başlar (Seyis'te Yang ile, at üstünde avda ve At Yemi ile gelişir) */
export const AT_SON=21,AT_BASLANGIC=1,BINEK_HIZ=1.6,atGerek=sv=>5+sv*4,atAd=sv=>sv>=21?'Asker Atı':sv>=11?'Zırhlı At':'Acemi At';

export function yeniKarakter(ad,sinif){const S=SINIF[sinif]?sinif:'Savasci';
 return {ad,sinif:S,seviye:1,xp:0,yang:2000,stat:{...SINIF[S].st},puan:0,bec:[1,1,1,1],giyili:{silah:silahYap('Uzun Kılıç',0),zirh:zirhYap('Keşiş Zırhı',0)},env:[yigin('Kırmızı İksir',30),yigin('Mavi İksir',20)],at:{sv:AT_BASLANGIC,xp:0},sure:{},pvp:{o:0,l:0},x:0,z:6}}
export function hesap(k){const S=SINIF[k.sinif],g=k.giyili,s=k.stat,ar=(e,v)=>e?e.guc*(1+e.arti*.13)*(v||1):0,tas=e=>e&&e.tas?e.tas.reduce((a,b)=>a+1+b*1.5,0)/100:0,aks=['kask','bilezik','kolye','kupe'].reduce((a,y)=>a+ar(g[y]),0);
 return {mhp:Math.round(300+k.seviye*40+s.VIT*30+aks+efsunTop(k,'HP')),msp:Math.round(110+k.seviye*12+s.INT*14),atk:Math.round((k.seviye*4+(s[S.ana]+efsunTop(k,'STR'))*3+ar(g.silah))*(1+tas(g.silah))),def:Math.round((k.seviye+s.VIT+ar(g.zirh))*(1+tas(g.zirh))),krit:Math.min(.45,.05+s.DEX*.0015+S.krit+efsunTop(k,'KRITIK')/100),ort:efsunTop(k,'ORT')/100,yari:efsunTop(k,'YARI')/100}}

/* ---------- slotlar ---------- */
const VAHSI=[['Yabani Köpek',1],['Aç Kurt',6],['Yaban Domuzu',12],['Siyah Rüzgar Askeri',20],['Siyah Ork',32],['Gölge Kurt',42],['Şeytan Askeri',52],['Hayalet',62],['Alev Hayaleti',72],['Ogre Savaşçısı',84],['Taş Golem',96],['Güçlü En-Tai Savaşçısı',110]];
export const metinYaricap=sv=>25+sv*1.15,bolgeSv=d=>kis(Math.round((d-25)/1.15),1,115);
/* Işınlanma Yüzüğü: yer, seviyeye en yakın taşın yanıdır (dünya merkezden uzaklaştıkça zorlaşır) */
export const BOLGE_CONFIG={KOY1:{ad:'1. Köy (Yongan Meydanı)',lv:1,yang:0},KOY2:{ad:'2. Köy (Bakura Bölgesi)',lv:20,yang:500,tas:30},VADI:{ad:'Seungryong Vadisi',lv:30,yang:1500,tas:40},COL:{ad:'Yongbi Çölü',lv:40,yang:3000,tas:55},KIZIL:{ad:'Kızıl Orman Sonu',lv:75,yang:10000,tas:90}};
export const ZINDAN_R=34;
export const ZINDAN_CONFIG={
 KULE:{ad:'Şeytan Kulesi (9. Kat)',kisa:'Şeytan Kulesi',minLv:40,sure:900,metinAd:'Katil Metini (Kule)',metinHp:18000,bossAd:'Lusifer',bossHp:45000,slot:['Şeytan Askeri','Şeytan Okçusu'],oduller:['Azrail Sandığı','Ruh Taşı','Kutsama Kağıdı',25000]},
 ORUMCEK:{ad:'Örümcek Zindanı (Barones Yuvası)',kisa:'Örümcek Zindanı',minLv:50,sure:900,metinAd:'Örümcek Yumurtası',metinHp:25000,bossAd:'Örümcek Barones',bossHp:65000,slot:['Zehirli Örümcek','Kızıl Örümcek'],oduller:['Barones Sandığı','75 Lv Silah Sandığı','Ruh Taşı',50000]}};

export class Dunya{
 /* cikis(hedef, olay, veri): hedef = {id} tek oyuncu, {oda, haric} odadakiler, {} herkes */
 constructor({cikis,sakla,pazarlar,pazarYaz,yangEkle,islem,loncalar,loncaYaz}={}){this.cikis=cikis||(()=>{});this.sakla=sakla||(()=>{});this.oyuncular=new Map();this.metinler=[];this.slotlar=new Map();this.yer={};this.pazarlar=pazarlar||[];this.pazarYaz=pazarYaz||(()=>{});this.loncalar=loncalar||[];this.loncaYaz=loncaYaz||(()=>{});this.savaslar=new Map();this.yangEkle=yangEkle||(()=>{});this.islem=islem||(f=>f());this.zindanlar=new Map();this.t=0;this.say=0;this.bekleyen=[];this.yayT=0;
  const yer=[[8001,15,-20],[8006,-35,40],[8027,80,95]],var_=new Set(yer.map(y=>y[0]));let i=0;
  const koy=v=>{const m=dropMotoru.vnumIleGetir(v),d=Math.min(DUNYA_R-12,metinYaricap(m.seviye));for(let k=0;k<80;k++){const a=(i++)*2.39996+.7,x=Math.cos(a)*d,z=Math.sin(a)*d;if(yer.every(q=>Math.hypot(q[1]-x,q[2]-z)>13)){yer.push([v,x,z]);return}}};
  for(const m of METIN_TASLARI_DB)if(!var_.has(m.vnum)&&m.vnum!==8057&&m.vnum!==8058)koy(m.vnum);
  for(const v of [8001,8002,8003,8004,8005,8007])koy(v);
  for(const [v,x,z] of yer)this.metinKoy(v,x,z,'dunya');
  this.bolge={};for(const k in BOLGE_CONFIG){const t=BOLGE_CONFIG[k].tas,L=this.metinler.filter(m=>Math.abs(Math.hypot(m.x,m.z)-metinYaricap(m.seviye))<16);if(!t){this.bolge[k]=[0,6];continue}const m=L.reduce((a,b)=>Math.abs(b.seviye-t)<Math.abs(a.seviye-t)?b:a),d=Math.hypot(m.x,m.z);this.bolge[k]=[m.x*(1-8/d),m.z*(1-8/d)]}
  for(let n=0;n<64;n++)this.vahsi(n)}
 uid(p){return p+'_'+(++this.say)}
 vahsi(n){const d=26+Math.pow((n+.5)/64,.8)*(DUNYA_R-34),a=n*2.39996,sv=kis(bolgeSv(d)+((Math.random()*3)|0)-1,1,115),t=VAHSI.filter(v=>v[1]<=sv).slice(-2),s=this.slotKoy(sec(t)[0],sv,Math.cos(a)*d+rastgele(-3,3),Math.sin(a)*d+rastgele(-3,3),'dunya');s.vahsi=n;return s}
 metinKoy(vnum,x,z,oda,ek={}){const m=dropMotoru.vnumIleGetir(vnum),hp=metinCan(m),s={uid:this.uid('metin'),vnum,ad:m.ad,seviye:m.seviye,c:m.c,hp,maxHp:hp,x:+x.toFixed(2),z:+z.toFixed(2),oda,dalga:[.75,.5,.25],...ek};this.metinler.push(s);return s}
 slotKoy(ad,sv,x,z,oda,o={}){const L=o.lider?3:1,hp=o.hp||Math.round((60+sv*20+sv*sv*.5)*L),s={id:this.uid('slot'),ad,sv,x,z,ex:x,ez:z,hp,mhp:hp,atk:o.atk||(8+sv*3.1)*(o.lider?1.4:1)*(o.guc||1),oda,lider:!!o.lider,boss:!!o.boss,koruyucu:!!o.koruyucu,metin:o.metin||null,hedef:null,cd:1};this.slotlar.set(s.id,s);this.cikis({oda},'slotDogdu',this.slotAcik(s));return s}
 slotAcik(s){return {id:s.id,ad:s.ad,sv:s.sv,x:+s.x.toFixed(2),z:+s.z.toFixed(2),hp:s.hp,mhp:s.mhp,lider:s.lider,boss:s.boss,koruyucu:!!s.koruyucu}}
 metinAcik(m){return {uid:m.uid,vnum:m.vnum,ad:m.ad,seviye:m.seviye,c:m.c,hp:m.hp,maxHp:m.maxHp,x:m.x,z:m.z,droplar:dropMotoru.vnumIleGetir(m.vnum).droplar}}
 acik(o){const k=o.k,g=k.giyili;return {id:o.id,ad:k.ad,sinif:k.sinif,loncaAd:k.loncaAd||null,seviye:k.seviye,x:o.x,y:0,z:o.z,rotY:o.rotY,anim:o.anim,silah:g.silah?g.silah.ad:null,silahArti:g.silah?g.silah.arti:0,zirh:g.zirh?g.zirh.ad:null,zirhArti:g.zirh?g.zirh.arti:0,binekteMi:o.atta,atSeviyesi:k.at.sv,pazarda:o.pazarda,gucKalan:Math.max(0,o.guc-this.t),hp:Math.round(o.hp),mhp:o.h.mhp,pvpModu:o.pk?'SERBEST':'BARIS',olu:o.olu}}
 odaVerisi(o){const oy={};for(const p of this.oyuncular.values())if(p.oda===o.oda)oy[p.id]=this.acik(p);const yer={};for(const i in this.yer)if(this.yer[i].oda===o.oda)yer[i]=this.yer[i];return {benimId:o.id,benimVerim:this.karakter(o),oda:o.oda,oyuncular:oy,aktifMetinler:this.metinler.filter(m=>m.oda===o.oda&&m.hp>0).map(m=>this.metinAcik(m)),yerdekiEsyalar:yer,slotlar:[...this.slotlar.values()].filter(s=>s.oda===o.oda).map(s=>this.slotAcik(s)),zindan:this.zindanAcik(o.oda),savas:this.savaslar.get(o.oda)||null,aktifPazarlar:o.oda==='dunya'?this.pazarlar:[]}}

 /* ---------- giriş / çıkış ---------- */
 katil(id,k){const h=hesap(k),o={id,k,h,x:k.x||0,z:k.z||6,rotY:0,anim:'idle',oda:'dunya',hp:k.hp>0?Math.min(k.hp,h.mhp):h.mhp,sp:k.sp>=0?Math.min(k.sp,h.msp):h.msp,atta:false,pk:false,pazarda:false,olu:false,cd:{},vurT:-9,kombo:0,guc:0,ofke:0,hareketT:this.t,kirli:false,sohbetT:-9,savasT:-9};
  this.oyuncular.set(id,o);{const l=this.loncalar.find(l=>l.uyeler.includes(k.ad));k.loncaAd=l?l.ad:null}
  this.cikis({id},'baslangicVerisi',this.odaVerisi(o));{const l=this.loncaBul(k.loncaAd);if(l)this.loncaYay(l)}
  this.cikis({oda:o.oda,haric:id},'oyuncuKatildi',this.acik(o));this.cikis({},'sohbetMesaji',{tip:'sistem',gonderen:'Sistem',mesaj:k.ad+' oyuna bağlandı.'});return o}
 kayit(o){const k=o.k;if(o.oda==='dunya'){k.x=+o.x.toFixed(1);k.z=+o.z.toFixed(1)}k.hp=Math.round(o.hp);k.sp=Math.round(o.sp);return k}
 ayril(id){const o=this.oyuncular.get(id);if(!o)return;if(o.duello)this.duelloBitir(o,'Rakibin oyundan ayrıldı.');this.sakla(id,this.kayit(o));this.zindanSil(o);this.oyuncular.delete(id);{const l=this.loncaBul(o.k.loncaAd);if(l)this.loncaYay(l)}for(const s of this.slotlar.values())if(s.hedef===id)s.hedef=null;this.cikis({},'oyuncuAyrildi',id)}
 karakter(o){return {id:o.id,...o.k,x:o.x,z:o.z,hp:Math.round(o.hp),sp:Math.round(o.sp),h:o.h,maxHp:o.h.mhp,binekteMi:o.atta,atSeviyesi:o.k.at.sv,pazarda:o.pazarda,pvpModu:o.pk?'SERBEST':'BARIS',duello:o.duello,olu:o.olu,gucKalan:Math.max(0,o.guc-this.t),ofkeKalan:Math.max(0,o.ofke-this.t),simdi:Date.now()}}
 uyari(o,m){this.cikis({id:o.id},'uyariMesaji',m)}
 guncelle(o,gorunum){o.h=hesap(o.k);o.hp=Math.min(o.hp,o.h.mhp);o.sp=Math.min(o.sp,o.h.msp);o.kirli=true;if(gorunum)this.cikis({oda:o.oda},'oyuncuGuncellendi',this.acik(o))}

 /* ---------- istemciden gelen olaylar ---------- */
 olay(id,ad,v){const o=this.oyuncular.get(id);if(!o)return;if(!Object.prototype.hasOwnProperty.call(OLAY,ad))return;if(o.olu&&!SERBEST.has(ad)||o.pazarda&&!PAZARDA.has(ad))return;OLAY[ad].call(this,o,v===undefined||v===null?{}:v)}
 hizi(o){return 7*(o.atta?BINEK_HIZ:1)*(o.ofke>this.t?OFKE_HIZ:1)}

 /* ---------- savaş ---------- */
 hasar(o,carpan,savunma,krit){let a=(o.h.atk+(o.guc>this.t?o.gucV*3:0))*carpan*(o.atta?1+o.k.at.sv*.01:1)*rastgele(.88,1.12);const kr=Math.random()<Math.max(o.h.krit,krit||0);if(kr)a*=1.8;return [Math.max(1,Math.round(Math.max(a*.25,a-savunma))),kr]}
 vurAlan(o,carpan,test,max,krit){let n=0;
  for(const s of [...this.slotlar.values()]){if(n>=max)break;if(s.oda!==o.oda||!test(s.x,s.z,s.boss?1.6:s.lider?.7:.3))continue;n++;const [h,kr]=this.hasar(o,carpan,s.sv*1.2,krit);this.slotVur(o,s,h,kr)}
  for(const m of [...this.metinler]){if(n>=max)break;if(m.oda!==o.oda||m.hp<=0||!test(m.x,m.z,1.2))continue;n++;const [h,kr]=this.hasar(o,carpan,m.seviye*1.5,krit);this.metinVur(o,m,h,kr)}
  if(o.pk||o.duello||this.savaslar.has(o.oda))for(const p of [...this.oyuncular.values()]){if(n>=max)break;if(p===o||p.oda!==o.oda||p.olu||!test(p.x,p.z,.3)||!this.pvpOlur(o,p))continue;n++;const [h,kr]=this.hasar(o,carpan*.45*(1+o.h.yari),p.h.def*.6,krit);this.oyuncuVur(p,h,o,kr)}
  if(n)o.savasT=this.t;return n}
 pvpOlur(o,p){if(o.duello||p.duello)return o.duello===p.id&&p.duello===o.id;const ayni=o.k.loncaAd&&o.k.loncaAd===p.k.loncaAd;if(ayni)return false;if(this.savaslar.has(o.oda))return true;return o.pk&&o.oda==='dunya'&&o.k.seviye>=15&&p.k.seviye>=15&&Math.hypot(o.x,o.z)>KOY_R&&Math.hypot(p.x,p.z)>KOY_R}
 saldir(o,rotY){if(this.t-o.vurT<VURUS_ARA(o.ofke>this.t))return 0;o.kombo=this.t-o.vurT<1.3?(o.kombo+1)%4:0;o.vurT=this.t;if(Number.isFinite(rotY))o.rotY=rotY;const r=SINIF[o.k.sinif].menzil+(o.atta?.8:0);
  this.cikis({oda:o.oda,haric:o.id},'oyuncuVurdu',{id:o.id,kombo:o.kombo,rotY:o.rotY});return this.vurAlan(o,(o.kombo===3?1.6:1)*(1+o.h.ort),this.koni(o,r,1.15),6)}
 koni(o,r,yari){return (x,z,b)=>{const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d>r+b)return false;if(d<1.2)return true;let a=Math.atan2(dx,dz)-o.rotY;a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<yari}}
 slotVur(o,s,h,kr){s.hp-=h;s.hedef=s.koruyucu?o.id:s.hedef||o.id;this.cikis({oda:s.oda},'slotHasarAldi',{id:s.id,hp:Math.max(0,s.hp),hasar:h,kritik:kr,vuranId:o.id});if(s.boss)this.cikis({oda:s.oda},'zindanHedefHasar',{uid:s.id,hp:Math.max(0,s.hp),maxHp:s.mhp,hasar:h,kritik:kr});if(s.hp<=0)this.slotOl(o,s);else if(s.boss&&!s.kizdi&&s.hp<s.mhp/2){const z=this.zindanlar.get(s.oda);s.kizdi=true;s.atk*=1.25;if(z){for(let i=0;i<4;i++)this.slotKoy(ZINDAN_CONFIG[z.tur].slot[i%2],z.sv,s.x+Math.cos(i*1.57)*4,s.z+Math.sin(i*1.57)*4,s.oda).hedef=o.id;this.cikis({oda:s.oda},'uyariMesaji',s.ad+' öfkelendi ve yardım çağırdı!')}}}
 slotOl(o,s){this.slotlar.delete(s.id);this.cikis({oda:s.oda},'slotOldu',{id:s.id});const f=s.sv-o.k.seviye,kat=f<-15?0:f<-8?.3:1;
  /* taş koruyucusu: seviye × 18 tecrübe, seviye × 65 Yang (lider 3 katı); Yang doğrudan hesaba geçer */
  const kr=s.koruyucu?s.lider?3:1:0;if(kr&&kat){const y=Math.round(s.sv*65*kr*kat);o.k.yang+=y;o.kirli=true}
  this.xpVer(o,(kr?s.sv*18*kr:(14+s.sv*9)*(s.lider?4:1)*(s.boss?6:1))*(f<-10?.15:Math.min(1.4,1+Math.max(0,f)*.04)));this.atXp(o,1);
  if(kat){if(!kr&&sans(75))this.yangDus(o,s,(6+s.sv*4)*rastgele(.7,1.3)*(s.lider?5:1)*(s.boss?20:1));if(sans(12*kat))this.dusur(o,s,yigin(sans(65)?'Kırmızı İksir':'Mavi İksir',2));if(sans((s.lider?100:14)*kat))this.dusur(o,s,yigin('Demir Cevheri',s.lider?2:1));if(sans((s.lider?25:2.5)*kat))this.dusur(o,s,esyaYap(s.sv+' Lv Zırh/Silah'));if(o.k.at.sv<AT_SON&&sans(5*kat))this.dusur(o,s,yigin('At Yemi'));if(s.lider&&sans(15*kat))this.dusur(o,s,yigin('Büyülü Bakır'))}
  if(s.vahsi!==undefined)this.bekleyen.push({t:this.t+rastgele(9,16),f:()=>this.vahsi(s.vahsi)});if(s.oda!=='dunya')this.zindanIlerle(s.oda,s)}
 metinVur(o,m,h,kr){const gercek=Math.min(h,m.hp,50000);m.hp-=gercek;this.cikis({oda:m.oda},'metinHasarAldi',{uid:m.uid,hp:m.hp,maxHp:m.maxHp,vuranId:o.id,hasar:h,kritik:kr});if(this.zindanlar.has(m.oda))this.cikis({oda:m.oda},'zindanHedefHasar',{uid:m.uid,hp:m.hp,maxHp:m.maxHp,hasar:h,kritik:kr});
  while(m.hp>0&&m.dalga.length&&m.hp/m.maxHp<=m.dalga[0]){m.dalga.shift();const Z=METIN_SLOT_HAVUZU[m.vnum],K=m.koruyucular||(Z?[Z.ad]:dropMotoru.vnumIleGetir(m.vnum).koruyucular),son=!m.dalga.length,G=m.oda==='dunya'&&!m.koruyucular?koruyucuGuc(m.seviye):null;for(let i=0;i<3+(son?1:0);i++){const a=i/4*6.28+rastgele(0,1),s=this.slotKoy(K[i%K.length],m.seviye,m.x+Math.cos(a)*3.4,m.z+Math.sin(a)*3.4,m.oda,{metin:m.uid,lider:i===3,...(G&&{hp:G.hp*(i===3?3:1),atk:G.hasar*(i===3?1.4:1),koruyucu:true})});s.hedef=o.id}this.cikis({oda:m.oda},'metinDalga',{uid:m.uid,ad:m.ad,koruyucular:[...new Set(K)],lider:son})}
  if(m.hp<=0)this.metinKir(o,m)}
 metinKir(o,m){const d=dropMotoru.metinKirildiDropHesapla(o.k.seviye,m.vnum,(o.k.sure.eldiven||0)>Date.now()),ILK=dropMotoru.vnumIleGetir(m.vnum).ad,L=d.dusenEsyalar.map(esyaYap).filter(Boolean),f=m.seviye-o.k.seviye;
  if(d.dropOrani){if(sans(60))L.push(yigin('Demir Cevheri',1+((Math.random()*3)|0)));if(m.seviye>=100&&sans(5))L.push(silahYap('Triton Kılıcı',0));this.yangDus(o,m,(150+m.seviye*60)*rastgele(.8,1.2))}
  L.forEach(e=>this.dusur(o,m,e));this.xpVer(o,(120+m.seviye*75)*(f<-10?.15:1));this.atXp(o,3);
  this.cikis({oda:m.oda},'metinKirildi',{uid:m.uid,ad:m.ad,x:m.x,z:m.z,c:m.c,kiranId:o.id,kiran:o.k.ad});this.cikis({id:o.id},'dropBildirimi',{metinAdi:m.ad,dropOrani:d.dropOrani,mesaj:d.mesaj.replace(ILK,m.ad),dusenEsyalar:L.map(adYaz)});
  if(m.oda==='dunya')this.bekleyen.push({t:this.t+30,f:()=>{m.hp=m.maxHp;m.dalga=[.75,.5,.25];this.cikis({oda:m.oda},'metinRespawn',this.metinAcik(m))}});else{this.metinler=this.metinler.filter(q=>q!==m);this.zindanIlerle(m.oda,m)}}
 yangDus(o,q,n){this.dusur(o,q,{tur:'yang',ad:'Yang',adet:Math.max(1,Math.round(n))})}
 dusur(o,q,e){if(!e)return;const id=this.uid('drop'),a=Math.random()*6.28,r=rastgele(1.2,3),d={id,ad:e.tur==='yang'?e.adet.toLocaleString('tr-TR')+' Yang':adYaz(e),tur:e.tur,arti:e.arti||0,x:+(q.x+Math.cos(a)*r).toFixed(2),z:+(q.z+Math.sin(a)*r).toFixed(2),sahipId:o.id,sahip:o.k.ad,olusturmaZamani:Date.now(),oda:o.oda};
  Object.defineProperty(d,'esya',{value:e,enumerable:false});Object.defineProperty(d,'t',{value:this.t,enumerable:false});this.yer[id]=d;this.cikis({oda:o.oda},'esyaDustu',d)}
 ekle(o,e){const E=o.k.env;if(e.tur==='yang'){o.k.yang+=e.adet;o.kirli=true;return true}if(YIG[e.ad]){const v=E.find(x=>x.ad===e.ad);if(v){v.adet+=e.adet;o.kirli=true;return true}}if(E.length>=ENV_MAX)return false;E.push(e);o.kirli=true;return true}
 harca(o,ad,n){const e=o.k.env.find(x=>x.ad===ad);if(!e||e.adet<n)return false;e.adet-=n;if(e.adet<=0)o.k.env.splice(o.k.env.indexOf(e),1);o.kirli=true;return true}
 xpVer(o,x){const k=o.k;if(k.seviye>=SEVIYE_SON){k.xp=0;return}x=Math.round(x*((k.sure.tecrube||0)>Date.now()?1.5:1));k.xp+=x;o.kirli=true;this.cikis({id:o.id},'tecrube',x);let a=0;while(k.seviye<SEVIYE_SON&&k.xp>=xpGerek(k.seviye)){k.xp-=xpGerek(k.seviye);k.seviye++;k.puan+=3;a++}if(k.seviye>=SEVIYE_SON)k.xp=0;if(a){this.guncelle(o,true);o.hp=o.h.mhp;o.sp=o.h.msp;this.cikis({oda:o.oda},'seviyeAtladi',{id:o.id,seviye:k.seviye})}}
 atXp(o,n){const a=o.k.at;if(!o.atta||a.sv>=AT_SON)return;this.atEkle(o,n)}
 atEkle(o,n){const a=o.k.at;a.xp+=n;let y=0;while(a.sv<AT_SON&&a.xp>=atGerek(a.sv)){a.xp-=atGerek(a.sv);a.sv++;y=1}if(a.sv>=AT_SON)a.xp=0;o.kirli=true;if(y){const m=`Tebrikler! Atın ${a.sv}. seviyeye (${atAd(a.sv)}${a.sv>=AT_SON?', beceriler açık':''}) yükseldi!`;this.uyari(o,m);this.cikis({id:o.id},'sohbetMesaji',{tip:'bagirma',gonderen:'Seyis',mesaj:m});this.guncelle(o,true)}}
 oyuncuVur(p,h,kim,kr){if(p.olu)return;p.hp-=h;p.savasT=this.t;p.kirli=true;this.cikis({oda:p.oda},'oyuncuHasarAldi',{hedefId:p.id,hp:Math.max(0,Math.round(p.hp)),mhp:p.h.mhp,hasar:h,kritik:!!kr,vuranId:kim.k?kim.id:null});
  if(p.hp<=0&&kim.k&&p.duello===kim.id){p.hp=Math.round(p.h.mhp*.3);this.duelloBitir(p,kim.k.ad+' düelloyu kazandı!');kim.k.pvp.o++;p.k.pvp.l++;this.cikis({oda:p.oda},'oyuncuCanlandi',{id:p.id,hp:p.hp,x:p.x,z:p.z});return}
  if(p.hp<=0){p.hp=0;p.olu=true;if(p.duello)this.duelloBitir(p,'Düello sona erdi.');p.atta=false;p.guc=p.ofke=0;for(const s of this.slotlar.values())if(s.hedef===p.id)s.hedef=null;if(!kim.k)this.cikis({id:p.id},'sohbetMesaji',{tip:'sistem',gonderen:'Sistem',mesaj:`${kim.ad} tarafından öldürüldün!`});if(!kim.k)p.k.xp=Math.max(0,p.k.xp-Math.round(xpGerek(p.k.seviye)*.02));else{kim.k.pvp.o++;p.k.pvp.l++;kim.kirli=true;this.loncaSavasiSkorKontrol(kim,p);this.cikis({},'sohbetMesaji',{tip:'sistem',gonderen:'PvP',mesaj:kim.k.ad+', '+p.k.ad+' adlı oyuncuyu yendi.'})}this.cikis({oda:p.oda},'oyuncuOldu',{id:p.id,kim:kim.k?kim.k.ad:kim.ad})}}

 /* ---------- lonca ---------- */
 duyur(tip,gonderen,mesaj){this.cikis({},'sohbetMesaji',{tip,gonderen,mesaj})}
 loncaBul(ad){if(typeof ad!=='string')return null;const a=ad.trim().toLocaleLowerCase('tr');return this.loncalar.find(l=>l.ad.toLocaleLowerCase('tr')===a)||null}
 loncaUyeleri(ad){return [...this.oyuncular.values()].filter(q=>q.k.loncaAd===ad)}
 loncaYay(l){const U=this.loncaUyeleri(l.ad),v={...l,uyeler:[...l.uyeler],cevrimici:U.map(q=>q.k.ad),gerek:l.seviye*500};for(const q of U)this.cikis({id:q.id},'loncaBilgisiGuncelle',v)}
 /* lonca ve karakter tek işlemde yazılır: sunucu çökerse biri diğerinden geride kalmaz */
 loncaKaydet(o,l){this.islem(()=>{this.loncaYaz(l);this.sakla(o.id,this.kayit(o))})}
 loncaDegis(o,ad){o.k.loncaAd=ad;o.kirli=true;this.cikis({oda:o.oda},'oyuncuGuncellendi',this.acik(o));if(!ad)this.cikis({id:o.id},'loncaBilgisiGuncelle',null)}
 /* savaş kendi odasında (arena) yapılır; her yenme 10 puan, 100 puan kazandırır */
 savasYeri(z,o){return [o.k.loncaAd===z.lonca1?-18:18,rastgele(-6,6)]}
 savasBitir(oda,kazanan){const z=this.savaslar.get(oda);if(!z)return;this.savaslar.delete(oda);const kaybeden=kazanan&&(kazanan===z.lonca1?z.lonca2:z.lonca1);if(kazanan)for(const [ad,al] of [[kazanan,'kazanma'],[kaybeden,'kaybetme']]){const l=this.loncaBul(ad);if(l){l[al]++;this.loncaYaz(l);this.loncaYay(l)}}
  this.cikis({oda},'loncaSavasiBitti',{kazanan,kaybeden});this.duyur('bagirma','Lonca Savaşı Sonucu',kazanan?`[${kazanan}] loncası, [${kaybeden}] karşısında savaşı kazandı! (${Math.max(z.skor1,z.skor2)} - ${Math.min(z.skor1,z.skor2)})`:`[${z.lonca1}] ile [${z.lonca2}] savaşı berabere bitti.`);
  for(const q of [...this.oyuncular.values()])if(q.oda===oda){q.olu=false;q.hp=q.h.mhp;this.odaDegis(q,'dunya',rastgele(-4,4),rastgele(4,8));this.yeniOda(q)}}
 loncaSavasiSkorKontrol(olduren,olen){const z=this.savaslar.get(olduren.oda);if(!z||olen.oda!==olduren.oda)return;if(olduren.k.loncaAd===z.lonca1)z.skor1+=10;else z.skor2+=10;this.cikis({oda:olduren.oda},'loncaSavasSkorGuncelle',z);if(z.skor1>=100||z.skor2>=100){const oda=olduren.oda;this.bekleyen.push({t:this.t+1.5,f:()=>this.savasBitir(oda,z.skor1>=100?z.lonca1:z.lonca2)})}}
 pazarSil(p,o){this.pazarlar.splice(this.pazarlar.indexOf(p),1);p.esyalar=[];this.islem(()=>{if(o)this.sakla(o.id,this.kayit(o));this.pazarYaz(p)});this.cikis({oda:'dunya'},'pazarKapandi',{pazarId:p.pazarId})}
 duelloBitir(o,m){const p=this.oyuncular.get(o.duello);for(const q of [o,p])if(q){q.duello=null;q.kirli=true;this.cikis({id:q.id},'duelloBitti',{mesaj:m})}}

 /* ---------- zindanlar: her oyuncuya özel oda, 2 aşama, 15 dakika ---------- */
 zindanAcik(oda){const z=this.zindanlar.get(oda);return z?{tur:z.tur,ad:ZINDAN_CONFIG[z.tur].kisa,asama:z.asama,hedef:z.hedef,sure:Math.max(0,Math.round(z.bitis-this.t)),bitti:z.asama>2}:null}
 /* o anki hedef: 1. aşamada taş, 2. aşamada boss */
 zindanHedef(z){const m=this.metinler.find(q=>q.oda===z.oda&&q.hp>0);if(m)return {uid:m.uid,ad:m.ad,tip:'METIN',hp:m.hp,maxHp:m.maxHp,x:m.x,z:m.z};const b=[...this.slotlar.values()].find(q=>q.oda===z.oda&&q.boss);return b?{uid:b.id,ad:b.ad,tip:'BOSS',hp:b.hp,maxHp:b.mhp,x:b.x,z:b.z}:null}
 zindanAsama(z){z.asama++;const C=ZINDAN_CONFIG[z.tur];let mesaj;
  if(z.asama===1){const m=METIN_TASLARI_DB.reduce((a,b)=>Math.abs(b.seviye-z.sv)<=Math.abs(a.seviye-z.sv)?b:a);z.hedef=C.metinAd+'’ni yok et ve slotları temizle';this.metinKoy(m.vnum,0,-12,z.oda,{ad:C.metinAd,seviye:z.sv,hp:C.metinHp,maxHp:C.metinHp,koruyucular:C.slot,c:z.tur==='ORUMCEK'?'#7fce5a':'#991111'});for(let i=0;i<6;i++){const a=i/6*6.28;this.slotKoy(C.slot[i%2],z.sv,Math.cos(a)*9,Math.sin(a)*9-10,z.oda)}}
  else if(z.asama===2){z.hedef=C.bossAd+'’i yen';this.slotKoy(C.bossAd,z.sv+2,0,-16,z.oda,{boss:true,hp:C.bossHp,guc:1.7});mesaj=C.bossAd+' uyandı! Onu yok et!'}
  else{const o=this.oyuncular.get(z.sahip),bonus=C.oduller[1+((Math.random()*(C.oduller.length-1))|0)];z.hedef='Zindan tamamlandı!';z.bitis=this.t+20;if(o){this.dusur(o,{x:o.x,z:o.z},yigin(C.oduller[0]));if(typeof bonus==='number')this.yangDus(o,{x:o.x,z:o.z},bonus);else this.dusur(o,{x:o.x,z:o.z},yigin(bonus));mesaj='Zindan tamamlandı! Ödüller yerde, 20 saniye sonra köye dönersin.';this.cikis({},'sohbetMesaji',{tip:'bagirma',gonderen:'Zindan Duyurusu',mesaj:`${o.k.ad}, ${C.ad} zindanını tamamladı ve ${C.oduller[0]} kazandı!`})}}
  if(mesaj)this.cikis({oda:z.oda},'zindanAsamaGecti',{asama:z.asama,mesaj,hedef:this.zindanHedef(z)});this.cikis({oda:z.oda},'zindanDurum',this.zindanAcik(z.oda))}
 zindanIlerle(oda,s){const z=this.zindanlar.get(oda);if(!z||z.asama>2)return;const bos=![...this.slotlar.values()].some(q=>q.oda===oda);if(z.asama===1?bos&&!this.metinler.some(m=>m.oda===oda&&m.hp>0):s.boss)this.zindanAsama(z)}
 zindanSil(o){const z=this.zindanlar.get(o.oda);if(!z)return;this.zindanlar.delete(o.oda);this.metinler=this.metinler.filter(m=>m.oda!==z.oda);for(const s of [...this.slotlar.values()])if(s.oda===z.oda)this.slotlar.delete(s.id);for(const i in this.yer)if(this.yer[i].oda===z.oda)delete this.yer[i];this.bekleyen=this.bekleyen.filter(b=>b.oda!==z.oda)}
 odaDegis(o,oda,x,z){if(o.duello)this.duelloBitir(o,'Düello sona erdi.');const eski=o.oda;if(eski!==oda){this.zindanSil(o);this.cikis({oda:eski,haric:o.id},'oyuncuAyrildi',o.id)}for(const s of this.slotlar.values())if(s.hedef===o.id)s.hedef=null;o.oda=oda;o.x=x;o.z=z;o.hareketT=this.t}

 /* ---------- zaman ---------- */
 adim(dt){dt=Math.min(dt,.25);this.t+=dt;
  if(this.bekleyen.length){const H=this.bekleyen.filter(b=>b.t<=this.t);if(H.length){this.bekleyen=this.bekleyen.filter(b=>b.t>this.t);H.forEach(b=>b.f())}}
  for(const o of this.oyuncular.values()){if(!o.olu){const r=this.t-o.savasT>6?.025:.004;if(o.hp<o.h.mhp){o.hp=Math.min(o.h.mhp,o.hp+o.h.mhp*r*dt);o.canT=1}if(o.sp<o.h.msp){o.sp=Math.min(o.h.msp,o.sp+o.h.msp*.02*dt);o.canT=1}}}
  for(const s of this.slotlar.values())this.slotAdim(s,dt);
  for(const [oda,z] of [...this.zindanlar])if(this.t>z.bitis){const o=this.oyuncular.get(z.sahip);if(o){OLAY.zindandanCik.call(this,o,null,z.asama>2?'Zindan tamamlandı, köye döndün.':'Süre doldu! Köy meydanına ışınlandın.')}else this.zindanlar.delete(oda)}
  for(const [oda,z] of [...this.savaslar]){const S=[0,0];for(const q of this.oyuncular.values())if(q.oda===oda)S[q.k.loncaAd===z.lonca1?0:1]++;z.bos=S[0]&&S[1]?0:(z.bos||0)+dt;if(z.bos>15)this.savasBitir(oda,S[0]?z.lonca1:S[1]?z.lonca2:null);else if(this.t>z.bitis)this.savasBitir(oda,z.skor1===z.skor2?null:z.skor1>z.skor2?z.lonca1:z.lonca2)}
  for(const i in this.yer)if(this.t-this.yer[i].t>90){const d=this.yer[i];delete this.yer[i];this.cikis({oda:d.oda},'esyaToplandi',{dropId:i,toplayanId:null})}
  this.yayT+=dt;if(this.yayT>=.1){this.yayT=0;const G={};for(const s of this.slotlar.values())if(s.oyn){s.oyn=false;(G[s.oda]=G[s.oda]||[]).push([s.id,+s.x.toFixed(2),+s.z.toFixed(2),s.vurdu?1:0]);s.vurdu=false}for(const oda in G)this.cikis({oda},'slotHareket',G[oda]);
   for(const o of this.oyuncular.values()){if(o.kirli){o.kirli=false;this.cikis({id:o.id},'karakterGuncelle',this.karakter(o))}else if(o.canT){o.canT=0;o.canS=(o.canS||0)+1;if(o.canS%4===0)this.cikis({id:o.id},'canGuncelle',{hp:Math.round(o.hp),sp:Math.round(o.sp)})}}}}
 slotAdim(s,dt){s.cd-=dt;let h=s.hedef&&this.oyuncular.get(s.hedef);const koy=s.oda==='dunya';
  /* taş koruyucusu: hedefi ölür ya da çıkarsa 20 birim içindeki başka oyuncuya döner; hedef 35’ten uzağa kaçarsa ya da 40 sn kimse kalmazsa kaybolur */
  if(s.koruyucu){const uy=o=>o&&!o.olu&&o.oda===s.oda&&Math.hypot(o.x,o.z)>=KOY_R,u=o=>Math.hypot(o.x-s.x,o.z-s.z);if(!uy(h)){h=null;s.hedef=null;let en=20;for(const o of this.oyuncular.values())if(uy(o)&&u(o)<en){en=u(o);h=o}if(h)s.hedef=h.id}
   s.bos=h?0:(s.bos||0)+dt;if(h&&u(h)>35||s.bos>40){this.slotlar.delete(s.id);this.cikis({oda:s.oda},'slotOldu',{id:s.id});return}}
  if(h&&(h.olu||h.oda!==s.oda||koy&&Math.hypot(h.x,h.z)<KOY_R||!s.koruyucu&&Math.hypot(s.x-s.ex,s.z-s.ez)>38)){s.hedef=null;h=null;s.don=1}
  if(!h&&!s.don&&!s.koruyucu&&(s.metin||s.sv>=20||!koy)){s.araT=(s.araT||Math.random())-dt;if(s.araT<=0){s.araT=.5;const m=koy?5.5:9;for(const o of this.oyuncular.values())if(o.oda===s.oda&&!o.olu&&Math.hypot(o.x-s.x,o.z-s.z)<m&&(!koy||Math.hypot(o.x,o.z)>KOY_R)&&o.k.seviye-s.sv<20){s.hedef=o.id;h=o;break}}}
  let tx,tz,v=4.8,dur=.4;
  if(h){tx=h.x;tz=h.z;dur=s.boss?2.8:1.9;const d=Math.hypot(tx-s.x,tz-s.z);if(d<=dur+.35){if(s.cd<=0){s.cd=s.boss?1.8:1.5;s.vurdu=true;s.oyn=true;const a=s.atk*rastgele(.85,1.15);this.oyuncuVur(h,Math.max(1,Math.round(Math.max(a*.2,a-h.h.def*.6))),s)}return}}
  else if(s.don){tx=s.ex;tz=s.ez;v=7;if(Math.hypot(tx-s.x,tz-s.z)<.8){s.don=0;s.hp=s.mhp;s.oyn=true;this.cikis({oda:s.oda},'slotHasarAldi',{id:s.id,hp:s.hp,hasar:0});return}}
  else{s.gez=(s.gez===undefined?Math.random()*6:s.gez)-dt;if(s.gez<=0){s.gez=rastgele(4,10);s.gx=s.ex+rastgele(-4,4);s.gz=s.ez+rastgele(-4,4)}if(s.gx===undefined)return;tx=s.gx;tz=s.gz;v=1.4}
  const dx=tx-s.x,dz=tz-s.z,d=Math.hypot(dx,dz);if(d<=dur)return;const m=Math.min(v*dt,d-dur*.9);s.x+=dx/d*m;s.z+=dz/d*m;if(koy){const r=Math.hypot(s.x,s.z);if(r<KOY_R+1){s.x*=(KOY_R+1)/(r||1);s.z*=(KOY_R+1)/(r||1)}}s.oyn=true}
}

const SERBEST=new Set(['dogus','sohbetGonder']),PAZARDA=new Set(['sohbetGonder','pazarBirak','pazarKapat','loncaExpBagisla']);
const KOYDE=o=>o.oda==='dunya'&&Math.hypot(o.x,o.z)<KOY_R,bul=(o,id)=>o.k.env.find(e=>e.id===id);
const cikar=(o,e,n=1)=>{if(e.adet>n)e.adet-=n;else o.k.env.splice(o.k.env.indexOf(e),1);o.kirli=true};
const OLAY={
 hareketGuncelle(o,v){const x=sayi(v.x,o.x),z=sayi(v.z,o.z),dt=Math.min(1,this.t-o.hareketT),d=Math.hypot(x-o.x,z-o.z),S=o.oda==='dunya'?DUNYA_R:ZINDAN_R;
  /* hız sınırı: izin verilenden uzağa atlayan istemci geri çekilir */
  if(d>this.hizi(o)*(dt+.12)*1.35+.6||Math.hypot(x,z)>S+1){this.cikis({id:o.id},'konumDuzelt',{x:o.x,z:o.z});o.hareketT=this.t;return}
  o.hareketT=this.t;o.x=x;o.z=z;o.rotY=sayi(v.rotY,o.rotY);o.anim=typeof v.anim==='string'?v.anim.slice(0,12):'idle';this.cikis({oda:o.oda,haric:o.id},'oyuncuHareketEtti',{id:o.id,x,y:0,z,rotY:o.rotY,anim:o.anim})},
 saldir(o,v){this.saldir(o,sayi(v.rotY,NaN))},
 /* istemcinin yolladığı hasar değeri kullanılmaz; hasarı sunucu hesaplar */
 slotaVur(o,v){const s=this.slotlar.get(v.slotUid);if(!s||s.oda!==o.oda||Math.hypot(s.x-o.x,s.z-o.z)>7.5)return;this.saldir(o,Math.atan2(s.x-o.x,s.z-o.z))},
 metineVur(o,v){const m=this.metinler.find(q=>q.uid===v.metinUid&&q.oda===o.oda&&q.hp>0);if(!m||Math.hypot(m.x-o.x,m.z-o.z)>8)return;this.saldir(o,Math.atan2(m.x-o.x,m.z-o.z))},
 /* skillId: 1–4 */
 beceriKullan(o,v){const n=(v.skillId|0)-1,B=SINIF[o.k.sinif].bec[n];if(!B||(o.cd[n]||0)>this.t)return;const [ad,tur,c,r,sp,cd,vurus]=B,sv=o.k.bec[n],mal=Math.round(sp*(1+sv*.03));if(o.sp<mal){this.uyari(o,'SP yetersiz.');return}
  o.sp-=mal;o.cd[n]=this.t+cd*.97;o.kirli=true;if(Number.isFinite(+v.rotY))o.rotY=+v.rotY;const kat=c*(1+sv*.045),oda=o.oda,krit=SINIF[o.k.sinif].becKrit;let hx=o.x,hz=o.z,bilgi;
  if(tur==='guc'){o.guc=this.t+30;o.gucV=Math.round(c*(1+(sv-1)*.03));bilgi=`${ad} aktif! (+${o.gucV} ${SINIF[o.k.sinif].ana})`}
  else if(tur==='ofke'){o.ofke=this.t+25;bilgi=ad+' aktif! Saldırı ve hareket hızı arttı.'}
  else if(tur==='heal')o.hp=Math.min(o.h.mhp,o.hp+o.h.mhp*c*(1+sv*.02));
  else if(tur==='tekli'){const x=sayi(v.x,o.x),z=sayi(v.z,o.z),d=Math.hypot(x-o.x,z-o.z)||1,u=Math.min(d,r);hx=o.x+(x-o.x)/d*u;hz=o.z+(z-o.z)/d*u;this.vurAlan(o,kat,(a,b,e)=>Math.hypot(a-hx,b-hz)<1.6+e,1,krit)}
  else{const vur=()=>{if(!o.olu&&o.oda===oda&&this.oyuncular.has(o.id))this.vurAlan(o,kat,(a,b,e)=>Math.hypot(a-o.x,b-o.z)<r+e,10,krit)};vur();for(let i=1;i<vurus;i++)this.bekleyen.push({t:this.t+i*.22,f:vur})}
  if(bilgi)this.cikis({id:o.id},'sohbetMesaji',{tip:'sistem',gonderen:'Beceri',mesaj:bilgi});
  this.cikis({oda},'beceriEfektiOynat',{oyuncuId:o.id,sinif:o.k.sinif,skillId:n+1,tur,ad,sure:tur==='guc'?30:0,x:hx,z:hz,r,rotY:o.rotY})},
 atBeceriKullan(o,v){const n=(v.skillId|0)-1,B=AT_BECERI[n];if(!B)return;if(!o.atta){this.uyari(o,'At becerileri at üstünde kullanılır.');return}const [ad,lv,c,r,cd,vurus]=B;if(o.k.at.sv<lv){this.uyari(o,`Asker At becerileri için ${lv}. seviye atın üzerinde olmalısın!`);return}if((o.cd['at'+n]||0)>this.t)return;o.cd['at'+n]=this.t+cd*.97;if(Number.isFinite(+v.rotY))o.rotY=+v.rotY;const oda=o.oda,sx=Math.sin(o.rotY),cz=Math.cos(o.rotY),bx=o.x,bz=o.z;let hx=o.x,hz=o.z;
  if(n===0){this.vurAlan(o,c,(x,z,e)=>{const dx=x-bx,dz=z-bz,i=dx*sx+dz*cz;return i>-1-e&&i<r+1+e&&Math.abs(dx*cz-dz*sx)<2+e},10);const S=DUNYA_R-1;hx=bx+sx*r;hz=bz+cz*r;const d=Math.hypot(hx,hz);if(d>S){hx*=S/d;hz*=S/d}o.x=hx;o.z=hz;o.hareketT=this.t;this.cikis({oda,haric:o.id},'oyuncuHareketEtti',{id:o.id,x:hx,y:0,z:hz,rotY:o.rotY,anim:'run'})}
  else if(n===1)this.vurAlan(o,c,(x,z,e)=>Math.hypot(x-bx,z-bz)<r+e,10);
  else{const x=sayi(v.x,o.x),z=sayi(v.z,o.z),d=Math.hypot(x-o.x,z-o.z)||1,u=Math.min(d,r);hx=o.x+(x-o.x)/d*u;hz=o.z+(z-o.z)/d*u;const vur=()=>{if(!o.olu&&o.oda===oda&&this.oyuncular.has(o.id))this.vurAlan(o,c,(a,b,e)=>Math.hypot(a-hx,b-hz)<5+e,10)};vur();for(let i=1;i<vurus;i++)this.bekleyen.push({t:this.t+i*.25,f:vur})}
  this.cikis({oda},'atBeceriEfekti',{oyuncuId:o.id,skillId:n+1,bx,bz,x:hx,z:hz,r:n===2?5:r,rotY:o.rotY})},
 atGelistir(o){const a=o.k.at;if(a.sv>=AT_SON){this.uyari(o,'Atın zaten maksimum (21. seviye, Asker Atı) seviyede!');return}const f=atBedel(a.sv);if(o.k.yang<f){this.uyari(o,`Yetersiz Yang! Gereken: ${f.toLocaleString('tr-TR')} Yang`);return}o.k.yang-=f;this.atEkle(o,atGerek(a.sv)-a.xp)},
 esyaTopla(o,v){const id=typeof v==='string'?v:v.dropId,d=Object.prototype.hasOwnProperty.call(this.yer,id)?this.yer[id]:null;if(!d||d.oda!==o.oda||Math.hypot(d.x-o.x,d.z-o.z)>6)return;if(d.sahip!==o.k.ad&&this.t-d.t<15){this.uyari(o,'Bu eşya henüz sana ait değil!');return}
  if(!this.ekle(o,d.esya)){this.uyari(o,'Envanterin dolu!');return}delete this.yer[id];this.cikis({oda:o.oda},'esyaToplandi',{dropId:id,toplayanId:o.id});this.cikis({id:o.id},'envantereEkle',{ad:d.ad,tur:d.tur})},
 sohbetGonder(o,v){if(typeof v!=='string'||!v.trim())return;const b=v.startsWith('!'),m=(b?v.slice(1):v).trim().slice(0,160);if(!m)return;if(this.t-o.sohbetT<(b?4:.8)){this.uyari(o,'Çok hızlı yazıyorsun.');return}o.sohbetT=this.t;this.cikis(b?{}:{oda:o.oda},'sohbetMesaji',{tip:b?'bagirma':'normal',id:o.id,gonderen:`[Lv.${o.k.seviye}] ${o.k.ad}`,mesaj:m})},
 kusan(o,v){const e=bul(o,v.id);if(!e||!YUVA[e.tur])return;if(e.sv>o.k.seviye){this.uyari(o,'Bunun için '+e.sv+'. seviye gerekli.');return}const es=o.k.giyili[e.tur];o.k.env.splice(o.k.env.indexOf(e),1,...(es?[es]:[]));o.k.giyili[e.tur]=e;this.guncelle(o,true)},
 cikarGiyili(o,v){const y=v.yuva;if(!Object.prototype.hasOwnProperty.call(YUVA,y)||!o.k.giyili[y])return;if(o.k.env.length>=ENV_MAX){this.uyari(o,'Envanterin dolu!');return}o.k.env.push(o.k.giyili[y]);delete o.k.giyili[y];this.guncelle(o,true)},
 /* envanterIndex / hedefIndex: envanter sırası ya da eşyanın kimliği. Pencereler kimlik yollar; sıra kayınca yanlış eşya seçilmez */
 sandikAc(o,v){const e=bul(o,v.envanterIndex)||o.k.env[v.envanterIndex],H=e&&SANDIK_HAVUZLARI[e.ad];if(!H)return;if(o.k.env.length>=ENV_MAX&&e.adet>1){this.uyari(o,'Envanterin dolu!');return}cikar(o,e);const q=sec(H);let n;
  if(typeof q==='number'){o.k.yang+=q;n=q.toLocaleString('tr-TR')+' Yang'}else{const y=Array.isArray(q)?yigin(q[0],q[1]):silahYap(q,0)||zirhYap(q,0)||esyaYap(q);n=adYaz(y);if(!this.ekle(o,y))this.dusur(o,o,y)}
  o.kirli=true;const m=`${e.ad} açıldı! Kazanılan ödül: ${n}`;this.uyari(o,m);this.cikis({id:o.id},'sohbetMesaji',{tip:'bagirma',gonderen:'Sandık',mesaj:m})},
 esyaEfsunla(o,v){const e=bul(o,v.hedefIndex)||Object.values(o.k.giyili).find(x=>x&&x.id===v.hedefIndex)||o.k.env[v.hedefIndex];if(!e)return;const n=o.k.env.find(x=>x.ad==='Efsun Nesnesi');if(!n){this.uyari(o,'Envanterinde Efsun Nesnesi yok!');return}if(e.tur!=='silah'&&e.tur!=='zirh'){this.uyari(o,'Sadece silah ve zırhlara efsun atılabilir!');return}
  cikar(o,n);const H=[...EFSUN_HAVUZU];e.ef=Array.from({length:4},()=>{const E=H.splice((Math.random()*H.length)|0,1)[0];return [E.kod,E.min+((Math.random()*(E.max-E.min+1))|0)]});
  o.kirli=true;this.guncelle(o);o.hp=Math.min(o.hp,o.h.mhp);this.cikis({id:o.id},'sohbetMesaji',{tip:'sistem',gonderen:'Efsun Başarılı',mesaj:`${adYaz(e)} yeni efsunları: ${e.ef.map(efsunYaz).join(' | ')}`})},
 kullan(o,v){const e=bul(o,v.id)||o.k.env.find(x=>x.ad===v.ad);if(!e)return;const k=o.k;
  if(e.tur==='iksir'){if((o.cd.iksir||0)>this.t)return;o.cd.iksir=this.t+.7;if(e.ad==='Kırmızı İksir')o.hp=Math.min(o.h.mhp,o.hp+o.h.mhp*.45);else o.sp=Math.min(o.h.msp,o.sp+o.h.msp*.4);cikar(o,e);this.cikis({oda:o.oda},'iksirIcti',{id:o.id,ad:e.ad,hp:Math.round(o.hp),mhp:o.h.mhp})}
  else if(e.tur==='kitap'||e.tur==='ruh'){const n=v.beceri|0,ruh=e.tur==='ruh';if(n<0||n>3)return;if(ruh?k.bec[n]<20||k.bec[n]>=30:k.bec[n]>=20){this.uyari(o,ruh?'Ruh Taşı 20–29. seviyedeki becerilerde kullanılır.':'Bu beceri 20. seviyede; artık Ruh Taşı gerekir.');return}cikar(o,e);if(sans(ruh?60:75)){k.bec[n]++;this.uyari(o,SINIF[k.sinif].bec[n][0]+' '+k.bec[n]+'. seviyeye yükseldi!')}else this.uyari(o,'Okuma başarısız oldu.')}
  else if(e.tur==='sure'){const y=e.ad==='Tecrübe Yüzüğü';k.sure[y?'tecrube':'eldiven']=Math.max(Date.now(),k.sure[y?'tecrube':'eldiven']||0)+(y?36e5:72e5);cikar(o,e);this.uyari(o,e.ad+' etkin.')}
  else if(e.tur==='pelerin'){let n=0;for(const s of this.slotlar.values())if(n<12&&s.oda===o.oda&&!s.boss&&Math.hypot(s.x-o.x,s.z-o.z)<16){s.hedef=o.id;s.don=0;n++}if(!n){this.uyari(o,'Yakında slot yok.');return}cikar(o,e);this.uyari(o,n+' slot üstüne geliyor!')}
  else if(e.tur==='yem'){if(k.at.sv>=AT_SON){this.uyari(o,'Atın son seviyede.');return}cikar(o,e);this.atEkle(o,5)}
  else if(e.tur==='sandik')OLAY.sandikAc.call(this,o,{envanterIndex:e.id})
  else if(e.tur==='tas'){const h=k.giyili[v.yuva==='zirh'?'zirh':'silah'];if(!h){this.uyari(o,'Önce eşyayı kuşan.');return}h.tas=h.tas||[];if(h.tas.length>=3){this.uyari(o,'Taş yuvaları dolu.');return}cikar(o,e);if(sans(70)){h.tas.push(e.guc);this.uyari(o,'Taş takıldı.')}else this.uyari(o,'Taş kırıldı.');this.guncelle(o)}},
 binekDegistir(o){if(o.oda!=='dunya'&&!o.atta){this.uyari(o,'Zindanda ata binilmez.');return}if(!o.atta&&(o.cd.at||0)>this.t)return;o.cd.at=this.t+1;o.atta=!o.atta;this.guncelle(o,true)},
 statVer(o,v){if(!STATLAR.includes(v.stat)||o.k.puan<1)return;const n=kis(v.adet|0||1,1,o.k.puan);if(o.k.stat[v.stat]+n>220)return;o.k.stat[v.stat]+=n;o.k.puan-=n;this.guncelle(o)},
 dogus(o){if(!o.olu)return;o.olu=false;o.hp=o.h.mhp*.5;o.sp=o.h.msp*.5;const z=this.savaslar.get(o.oda);if(z){o.hp=o.h.mhp;this.odaDegis(o,o.oda,...this.savasYeri(z,o))}else{const zn=this.zindanlar.has(o.oda);this.odaDegis(o,'dunya',rastgele(-4,4),rastgele(4,8));if(zn)this.cikis({id:o.id},'zindanBitti',{mesaj:'Zindanda yenildin, köye döndün.',yeniPos:{x:o.x,z:o.z}})}this.yeniOda(o);this.cikis({oda:o.oda},'oyuncuCanlandi',{id:o.id,hp:Math.round(o.hp),x:o.x,z:o.z})},
 pvpModuDegistir(o,v){const s=v==='SERBEST';if(s===o.pk)return;if(s&&o.k.seviye<15){this.uyari(o,'Serbest mod 15. seviyede açılır.');o.kirli=true;return}if(!s&&this.t-o.savasT<8){this.uyari(o,'Savaş sırasında mod değiştirilemez.');o.kirli=true;return}o.pk=s;o.kirli=true;this.cikis({oda:o.oda},'oyuncuModGuncellendi',{id:o.id,pvpModu:s?'SERBEST':'BARIS'})},
 oyuncuyaVur(o,v){const p=this.oyuncular.get(v.hedefId);if(!p||p===o||p.oda!==o.oda||p.olu||Math.hypot(p.x-o.x,p.z-o.z)>8)return;if(!this.pvpOlur(o,p)){this.uyari(o,'Bu oyuncuya vuramazsın (Serbest mod, köy dışı ve iki taraf da Sv.15+ ya da düello gerekir).');return}this.saldir(o,Math.atan2(p.x-o.x,p.z-o.z))},
 duelloIstegi(o,v){const p=this.oyuncular.get(v);if(!p||p===o||p.oda!==o.oda)return;if(o.duello||p.duello){this.uyari(o,'Oyunculardan biri zaten düelloda.');return}if((o.cd.duello||0)>this.t)return;o.cd.duello=this.t+4;p.teklif=p.teklif||{};p.teklif[o.id]=this.t;this.uyari(o,p.k.ad+' adlı oyuncuya düello teklif edildi.');this.cikis({id:p.id},'duelloTeklifiGeldi',{kimdenId:o.id,kimdenAd:o.k.ad,seviye:o.k.seviye})},
 duelloKabul(o,v){const p=this.oyuncular.get(v);if(!p||!o.teklif||!(this.t-o.teklif[v]<30)||o.duello||p.duello||p.oda!==o.oda||p.olu)return;delete o.teklif[v];o.duello=p.id;p.duello=o.id;for(const [a,b] of [[o,p],[p,o]]){a.hp=a.h.mhp;a.kirli=true;this.cikis({id:a.id},'duelloBasladi',{rakipAd:b.k.ad,rakipId:b.id})}},
 /* v: {id, kagit} ya da {envanterIndex, kutsamaKullan} */
 esyaArtiBas(o,v){const no=v.id??v.envanterIndex,e=bul(o,no)||Object.values(o.k.giyili).find(x=>x&&x.id===no)||o.k.env[no];if(!e||(e.tur!=='silah'&&e.tur!=='zirh'))return;const de=(mesaj,tip='sistem')=>this.cikis({id:o.id},'sohbetMesaji',{tip,gonderen:'Demirci',mesaj});if(v.kutsamaKullan)v={...v,kagit:'Kutsama Kağıdı'};
  if(e.arti>=9){this.uyari(o,'Bu eşya zaten maksimum (+9) seviyede!');return}const b=ARTI_BASMA_ORANLARI[e.arti],kg=['Kutsama Kağıdı','Ejderha Tanrı Kağıdı'].includes(v.kagit)&&b.sans<100?v.kagit:null;
  if(o.k.yang<b.yang){this.uyari(o,`Yetersiz Yang! Gereken: ${b.yang.toLocaleString('tr-TR')} Yang`);return}if(kg&&!o.k.env.some(x=>x.ad===kg)){this.uyari(o,`Envanterinde ${kg} bulunmuyor!`);return}
  o.k.yang-=b.yang;if(kg)this.harca(o,kg,1);const ok=sans(b.sans+(kg?KAGIT_SANS:0));let sonuc='oldu';const elde=o.k.giyili.silah===e;
  if(ok)e.arti++;else if(kg==='Ejderha Tanrı Kağıdı')sonuc='tutmadi';else if(kg){e.arti--;sonuc='dustu'}else{sonuc='kirildi';if(o.k.env.includes(e))o.k.env.splice(o.k.env.indexOf(e),1);else delete o.k.giyili[e.tur]}
  de({oldu:`Tebrikler! ${e.ad} +${e.arti} seviyesine yükseldi!`,tutmadi:`Başarısız! Ejderha Tanrı Kağıdı eşyayı korudu, seviyesi +${e.arti} kaldı.`,dustu:`Başarısız! Kutsama Kağıdı eşyayı korudu, seviyesi +${e.arti} oldu.`,kirildi:`Başarısız! ${adYaz(e)} yandı ve yok oldu!`}[sonuc],sonuc==='kirildi'?'bagirma':'sistem');
  this.guncelle(o,true);if(elde)this.cikis({oda:o.oda},'silahParlamaGuncelle',{id:o.id,arti:sonuc==='kirildi'?0:e.arti});this.cikis({id:o.id},'basmaSonucu',{sonuc,ad:adYaz(e),arti:e.arti,id:e.id});if(ok&&e.arti>=7)this.cikis({},'sohbetMesaji',{tip:'sistem',gonderen:'Demirci',mesaj:o.k.ad+', '+adYaz(e)+' yaptı!'})},
 npcSatinAl(o,v){if(o.oda!=='dunya'){this.uyari(o,'Zindanda alışveriş yapılamaz.');return}const N=Object.prototype.hasOwnProperty.call(DUKKAN,v.npcKodu)?DUKKAN[v.npcKodu]:null,L=N&&N[1].find(d=>d[2]===v.urunId);if(!L)return;const n=L[3]||(YIG[L[0]]?kis(v.adet|0||1,1,100):1),f=L[1]*(L[3]?1:n),de=m=>this.cikis({id:o.id},'sohbetMesaji',{tip:'sistem',gonderen:N[0],mesaj:m});
  if(o.k.yang<f){this.uyari(o,`Yetersiz Yang! Gereken: ${f.toLocaleString('tr-TR')} Yang`);return}const e=yigin(L[0],n)||silahYap(L[0],0)||zirhYap(L[0],0),ad=adYaz(e);if(!this.ekle(o,e)){this.uyari(o,'Envanterin dolu!');return}o.k.yang-=f;o.kirli=true;de(`${ad} satın alındı! (-${f.toLocaleString('tr-TR')} Yang)`)},
 npcEsyaSat(o,v){OLAY.sat.call(this,o,{id:v.envanterIndex})},
 sat(o,v){if(o.oda!=='dunya'){this.uyari(o,'Zindanda satış yapılamaz.');return}const e=bul(o,v.id)||o.k.env[v.id];if(!e||!e.id)return;const f=Math.round(degeri(e)*.4);o.k.env.splice(o.k.env.indexOf(e),1);o.k.yang+=f;o.kirli=true;this.uyari(o,adYaz(e)+' '+f.toLocaleString('tr-TR')+' Yang’a satıldı.');this.cikis({id:o.id},'sohbetMesaji',{tip:'sistem',gonderen:'Satıcı',mesaj:`${adYaz(e)} satıldı (+${f.toLocaleString('tr-TR')} Yang).`})},
 yereAt(o,v){const e=bul(o,v.id);if(!e)return;o.k.env.splice(o.k.env.indexOf(e),1);o.kirli=true;this.dusur(o,{x:o.x,z:o.z},e)},
 /* Pazar masası: satıcı oyundan çıksa da durur; satılanın Yang'ı satıcının hesabına geçer */
 pazarKur(o,v){if(!KOYDE(o)){this.uyari(o,'Pazar yalnız köy meydanında kurulur.');return}if(this.pazarlar.some(p=>p.saticiAd===o.k.ad)){this.uyari(o,'Zaten açık bir pazarın var.');return}if(o.atta||o.duello)return this.uyari(o,'Önce attan in ve düelloyu bitir.');
  if(this.pazarlar.some(p=>Math.hypot(p.x-o.x,p.z-o.z)<2.4)||Math.hypot(o.x,o.z)<2.5){this.uyari(o,'Burada yer yok, biraz uzaklaş.');return}
  const L=[],G=new Set();for(const q of (Array.isArray(v.esyalar)?v.esyalar:[]).slice(0,16)){const e=q&&bul(o,q.id),f=Math.floor(sayi(q&&q.fiyat));if(!e||G.has(e.id)||f<1||f>2e9)continue;G.add(e.id);L.push({id:e.id,fiyat:f,esya:e})}if(!L.length){this.uyari(o,'En az bir eşya seçip fiyatını yaz.');return}
  const p={pazarId:kimlik(),saticiAd:o.k.ad,baslik:String(typeof v.baslik==='string'&&v.baslik.trim()||o.k.ad+' Pazarı').replace(/[\u0000-\u001f]/g,'').trim().slice(0,24),x:+o.x.toFixed(2),z:+o.z.toFixed(2),esyalar:L};
  o.k.env=o.k.env.filter(e=>!G.has(e.id));o.pazarda=true;o.kirli=true;this.pazarlar.push(p);this.islem(()=>{this.sakla(o.id,this.kayit(o));this.pazarYaz(p)});this.cikis({oda:'dunya'},'pazarKuruldu',p);this.cikis({},'sohbetMesaji',{tip:'sistem',gonderen:'Pazar',mesaj:`${o.k.ad} "${p.baslik}" adlı çevrimdışı pazarını kurdu!`});this.cikis({oda:o.oda},'oyuncuGuncellendi',this.acik(o))},
 pazarBirak(o){if(!o.pazarda)return;o.pazarda=false;o.kirli=true;this.cikis({oda:o.oda},'oyuncuGuncellendi',this.acik(o))},
 /* yalnız kendi pazarını kapatır */
 pazarKapat(o,v){const p=this.pazarlar.find(q=>q.saticiAd===o.k.ad);if(!p||v&&v.pazarId!==undefined&&v.pazarId!==p.pazarId)return;if(p.esyalar.filter(q=>!YIG[q.esya.ad]).length+o.k.env.length>ENV_MAX){this.uyari(o,'Kalan eşyalar için envanterinde yer aç.');return}p.esyalar.forEach(q=>this.ekle(o,q.esya));this.uyari(o,'Pazar kapatıldı, kalan eşyalar envanterine döndü.');o.pazarda=false;o.kirli=true;this.pazarSil(p,o);this.cikis({oda:o.oda},'oyuncuGuncellendi',this.acik(o))},
 pazardanSatinAl(o,v){if(!KOYDE(o)){this.uyari(o,'Alışveriş için köy meydanına gel.');return}const p=this.pazarlar.find(q=>q.pazarId===v.pazarId),q=p&&p.esyalar.find(e=>e.id===v.itemId);if(!q){this.uyari(o,'Bu eşya artık satılık değil.');return}if(p.saticiAd===o.k.ad){this.uyari(o,'Kendi pazarından alamazsın.');return}
  if(v.fiyat!==undefined&&+v.fiyat!==q.fiyat)return;if(o.k.yang<q.fiyat){this.uyari(o,'Yang yetersiz.');return}if(!this.ekle(o,q.esya)){this.uyari(o,'Envanterin dolu!');return}
  o.k.yang-=q.fiyat;p.esyalar.splice(p.esyalar.indexOf(q),1);const s=[...this.oyuncular.values()].find(x=>x.k.ad===p.saticiAd);
  this.islem(()=>{if(s){s.k.yang+=q.fiyat;this.sakla(s.id,this.kayit(s))}else this.yangEkle(p.saticiAd,q.fiyat);this.sakla(o.id,this.kayit(o));this.pazarYaz(p)});
  if(s){s.kirli=true;this.cikis({id:s.id},'sohbetMesaji',{tip:'bagirma',gonderen:'Pazar Satışı',mesaj:adYaz(q.esya)+' satıldı! +'+q.fiyat.toLocaleString('tr-TR')+' Yang kazandın.'})}this.uyari(o,adYaz(q.esya)+' satın alındı.');
  if(p.esyalar.length)this.cikis({oda:'dunya'},'pazarGuncellendi',p);else{this.pazarSil(p);if(s&&s.pazarda){s.pazarda=false;this.uyari(s,'Pazarındaki her şey satıldı.');this.cikis({oda:s.oda},'oyuncuGuncellendi',this.acik(s))}}},
 loncaKur(o,v){const U=m=>this.uyari(o,m),ad=typeof v.loncaAdi==='string'?v.loncaAdi.replace(/[^\p{L}\p{N} ]/gu,'').replace(/ +/g,' ').trim().slice(0,16):'';if(ad.length<2)return U('Lonca adı 2–16 harf veya rakam olmalı.');if(o.k.loncaAd)return U('Zaten bir loncadasın!');if(o.k.seviye<25||o.k.yang<50000)return U('Lonca kurmak için en az 25. seviye ve 50.000 Yang gerekir!');if(this.loncaBul(ad))return U('Bu lonca adı zaten kullanılıyor!');
  o.k.yang-=50000;const l={ad,liderAd:o.k.ad,seviye:1,exp:0,kazanma:0,kaybetme:0,uyeler:[o.k.ad]};this.loncalar.push(l);this.loncaDegis(o,ad);this.loncaKaydet(o,l);this.loncaYay(l);this.duyur('bagirma','Lonca Duyurusu',`${o.k.ad}, [${ad}] loncasını kurdu!`)},
 loncaDavetGonder(o,v){const p=this.oyuncular.get(v.hedefId),l=this.loncaBul(o.k.loncaAd);if(!p||!l||p===o)return;if(p.k.loncaAd){this.uyari(o,'Bu oyuncu zaten bir loncaya üye!');return}if(l.uyeler.length>=30){this.uyari(o,'Lonca dolu (30 üye).');return}if((o.cd.davet||0)>this.t)return;o.cd.davet=this.t+3;p.davet=p.davet||{};p.davet[l.ad]=this.t;this.uyari(o,p.k.ad+' loncaya davet edildi.');this.cikis({id:p.id},'loncaDavetiGeldi',{loncaAd:l.ad,kimdenAd:o.k.ad})},
 loncaDavetKabul(o,v){const l=this.loncaBul(v.loncaAd);if(!l||o.k.loncaAd||!o.davet||!(this.t-o.davet[l.ad]<60)||l.uyeler.length>=30)return;o.davet={};l.uyeler.push(o.k.ad);this.loncaDegis(o,l.ad);this.loncaKaydet(o,l);this.loncaYay(l);this.duyur('sistem','Lonca',`${o.k.ad}, [${l.ad}] loncasına katıldı!`)},
 loncadanAyril(o){const l=this.loncaBul(o.k.loncaAd);if(!l)return;if(this.savaslar.has(o.oda)){this.uyari(o,'Savaş sırasında loncadan ayrılamazsın.');return}l.uyeler=l.uyeler.filter(a=>a!==o.k.ad);if(!l.uyeler.length)this.loncalar.splice(this.loncalar.indexOf(l),1);else if(l.liderAd===o.k.ad)l.liderAd=l.uyeler[0];this.loncaDegis(o,null);this.loncaKaydet(o,l);this.loncaYay(l);this.duyur('sistem','Lonca',`${o.k.ad}, [${l.ad}] loncasından ayrıldı.`)},
 loncaExpBagisla(o){const l=this.loncaBul(o.k.loncaAd);if(!l)return;if(o.k.xp<100){this.uyari(o,'Bağış için en az 100 EXP gerekir.');return}o.k.xp-=100;o.kirli=true;l.exp+=100;if(l.exp>=l.seviye*500){l.exp-=l.seviye*500;l.seviye++;this.duyur('sistem','Lonca',`[${l.ad}] loncası ${l.seviye}. seviyeye ulaştı!`)}this.loncaKaydet(o,l);this.loncaYay(l)},
 loncaSavasiIlanEt(o,v){const U=m=>this.uyari(o,m),b=this.loncaBul(o.k.loncaAd),r=this.loncaBul(v.hedefLoncaAd);if(!b)return;if(b.liderAd!==o.k.ad)return U('Sadece lonca lideri savaş ilan edebilir!');if(!r||r===b)return U('Böyle bir rakip lonca yok.');const L=[...this.oyuncular.values()].find(q=>q.k.ad===r.liderAd);if(!L)return U('Rakip lonca lideri şu an çevrimiçi değil!');if([...this.savaslar.values()].some(z=>[z.lonca1,z.lonca2].some(a=>a===b.ad||a===r.ad)))return U('Loncalardan biri zaten savaşta.');if((o.cd.savasI||0)>this.t)return;o.cd.savasI=this.t+5;L.savasT_={ad:b.ad,t:this.t};U('Savaş teklifi gönderildi.');this.cikis({id:L.id},'loncaSavasiTeklifi',{ilanEdenLonca:b.ad,liderAd:o.k.ad})},
 loncaSavasiKabul(o,v){const T=o.savasT_,b=this.loncaBul(o.k.loncaAd),r=T&&this.loncaBul(T.ad);if(!r||!b||r===b||b.liderAd!==o.k.ad||T.ad!==v.ilanEdenLonca||this.t-T.t>60||[...this.savaslar.values()].some(z=>[z.lonca1,z.lonca2].some(a=>a===b.ad||a===r.ad)))return;o.savasT_=null;const oda='s_'+(++this.say),z={savasId:oda,lonca1:r.ad,lonca2:b.ad,skor1:0,skor2:0,bitis:this.t+900};this.savaslar.set(oda,z);
  for(const q of [...this.loncaUyeleri(r.ad),...this.loncaUyeleri(b.ad)]){if(q.pazarda)continue;q.olu=false;q.atta=false;q.hp=q.h.mhp;q.sp=q.h.msp;this.odaDegis(q,oda,...this.savasYeri(z,q));this.yeniOda(q);this.cikis({id:q.id},'loncaSavasiBasladi',z)}this.duyur('bagirma','Lonca Savaşı',`[${r.ad}] vs [${b.ad}] lonca savaşı başladı! İlk 100 puana ulaşan kazanır!`)},
 isinlan(o,v){OLAY.bolgeyeIsinlan.call(this,o,{bolge:v.bolgeKodu})},
 bolgeyeIsinlan(o,v){const b=v.bolge,C=Object.prototype.hasOwnProperty.call(BOLGE_CONFIG,b)?BOLGE_CONFIG[b]:null;if(!C)return;if(o.oda!=='dunya'){this.uyari(o,'Zindanda yüzük çalışmaz.');return}if(o.k.seviye<C.lv){this.uyari(o,`${C.ad} için en az ${C.lv}. seviye olmalısın!`);return}if(o.duello||this.t-o.savasT<5){this.uyari(o,'Savaştayken ışınlanamazsın.');return}if((o.cd.isin||0)>this.t){this.uyari(o,'Yüzük '+Math.ceil(o.cd.isin-this.t)+' saniye sonra hazır.');return}if(o.k.yang<C.yang){this.uyari(o,`Yetersiz Yang! Işınlanma ücreti: ${C.yang.toLocaleString('tr-TR')} Yang`);return}
  /* ±2 birim dağılır: aynı anda gelenler üst üste binmez */
  o.k.yang-=C.yang;o.cd.isin=this.t+10;const x=+(this.bolge[b][0]+rastgele(-2,2)).toFixed(2),z=+(this.bolge[b][1]+rastgele(-2,2)).toFixed(2);this.odaDegis(o,'dunya',x,z);o.kirli=true;this.cikis({id:o.id},'isinlandi',{x,z,ad:C.ad});this.cikis({oda:'dunya',haric:o.id},'oyuncuHareketEtti',{id:o.id,x,y:0,z,rotY:o.rotY,anim:'idle'})},
 zindanaGir(o,v){if(o.oda!=='dunya')return;const tur=v.zindanTuru,C=Object.prototype.hasOwnProperty.call(ZINDAN_CONFIG,tur)?ZINDAN_CONFIG[tur]:null;if(!C)return;if(o.k.seviye<C.minLv){this.uyari(o,`${C.ad} için en az ${C.minLv}. seviye olmalısın!`);return}if((o.cd.zindan||0)>this.t){this.uyari(o,'Zindana '+Math.ceil(o.cd.zindan-this.t)+' saniye sonra girebilirsin.');return}o.cd.zindan=this.t+60;o.atta=false;const oda='z_'+(++this.say),z={oda,tur,sahip:o.id,sv:Math.min(o.k.seviye,C.minLv+30),asama:0,hedef:'',bitis:this.t+C.sure};this.odaDegis(o,oda,0,14);this.zindanlar.set(oda,z);this.zindanAsama(z);this.yeniOda(o);this.cikis({id:o.id},'zindanBasladi',{ad:C.ad,asama:1,bitisZamani:Date.now()+C.sure*1000,oyuncuPos:{x:o.x,z:o.z},hedef:this.zindanHedef(z)})},
 zindandanCik(o,v,mesaj){if(!this.zindanlar.has(o.oda))return;this.odaDegis(o,'dunya',rastgele(-4,4),7);this.yeniOda(o);this.cikis({id:o.id},'zindanBitti',{mesaj:mesaj||'Zindandan ayrıldın.',yeniPos:{x:o.x,z:o.z}})},
 zindanHedefineVur(o){const z=this.zindanlar.get(o.oda),h=z&&this.zindanHedef(z);if(h&&Math.hypot(h.x-o.x,h.z-o.z)<=8.5)this.saldir(o,Math.atan2(h.x-o.x,h.z-o.z))}
};
Dunya.prototype.yeniOda=function(o){this.guncelle(o);this.cikis({id:o.id},'odaDegisti',this.odaVerisi(o));this.cikis({oda:o.oda,haric:o.id},'oyuncuKatildi',this.acik(o))};
/* satır: [eşya, fiyat, ürün kodu, paket adedi]. Paketi olmayan yığın eşyadan tek seferde 1–100 alınabilir */
export const DUKKAN={SATICI:['Satıcı (Genel Market)',[['Kırmızı İksir',80,'pot_k_1'],['Kırmızı İksir',1500,'pot_k_20',20],['Kırmızı İksir',3500,'pot_k_50',50],['Mavi İksir',40,'pot_m_1'],['Efsun Nesnesi',25000,'efsun_1'],['Kutsama Kağıdı',40000,'kutsama_1'],['Cesaret Pelerini',10000,'pelerin',20]]],
 SILAHCI:['Silahçı',[['Uzun Kılıç',300,'kilic_0'],['Geniş Kılıç',1000,'kilic_1'],['Gümüş Kılıç',9000,'kilic_20'],['Dolunay Kılıcı',35000,'kilic_30'],['Muharebe Kılıcı',250000,'kilic_65']]],
 ZIRHCI:['Zırhçı',[['Keşiş Zırhı',1000,'zirh_1'],['Demir Zırh',2500,'zirh_10'],['Kaplan Zırhı',8000,'zirh_18'],['Aslan Zırhı',18000,'zirh_26'],['Ölümsüz Zırhı',30000,'zirh_34'],['Siyah Çelik Zırh',300000,'zirh_66']]]};
