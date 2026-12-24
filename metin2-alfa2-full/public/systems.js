/* Pencereler: envanter, karakter, demirci, pazar, dükkân, zindan, düello */
import {YUVA,SINIF,STATLAR,ACIKLAMA,ARTI_BASMA_ORANLARI,DUKKAN,ENV_MAX,ZINDAN_CONFIG,BOLGE_CONFIG,SILAH,ZIRH,adYaz,efsunYaz,degeri,atAd,atGerek,AT_SON,PARLAMA} from './ortak.mjs';
export const el=(t,o={},...c)=>{const e=document.createElement(t);for(const k in o)k==='class'?e.className=o[k]:k.startsWith('on')?e.addEventListener(k.slice(2),o[k]):k in e?e[k]=o[k]:e.setAttribute(k,o[k]);e.append(...c.filter(x=>x!==null&&x!==undefined));return e};
const N=n=>Math.round(n).toLocaleString('tr-TR'),$=i=>document.getElementById(i);
const TURAD={...YUVA,iksir:'İksir',kitap:'Kitap',ruh:'Taş',kagit:'Kağıt',mlz:'Malzeme',sure:'Süreli eşya',pelerin:'Pelerin',sandik:'Sandık',yem:'Yem',efsun:'Efsun malzemesi',tas:'Yuva taşı'};

export class Sistemler{
 constructor(oyun){this.oyun=oyun;this.acik=null;this.secili=null;this.kagit='';this.basma='';this.fiyatlar={}}
 get v(){return this.oyun.net.benimVerim}get net(){return this.oyun.net}
 pencere(ad,baslik,ic,veri){this.kapat();const P=el('section',{class:'pencere',role:'dialog','aria-label':baslik},el('header',{},el('span',{},baslik),el('button',{'aria-label':'Kapat',onclick:()=>this.kapat()},'×')),el('div',{class:'ic'}));$('hud').append(P);this.acik={ad,P,ic,veri};this.ciz()}
 kapat(){if(this.acik)this.acik.P.remove();this.acik=null}
 degistir(ad){if(this.acik&&this.acik.ad===ad)return this.kapat();this[ad]()}
 /* odaklı yazı alanı varken yeniden çizme */
 ciz(){const a=this.acik;if(!a||!this.v)return;const I=a.P.querySelector('.ic');if(I.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;const y=I.scrollTop;I.replaceChildren(...[].concat(a.ic.call(this,a.veri)).filter(Boolean));I.scrollTop=y}
 yenile(){this.ciz();this.liste();$('masaKutu').hidden=!this.v.pazarda}

 /* ---------- sağ üst liste ---------- */
 liste(){const v=this.v,D=$('envanterListesi'),sat=(e,g)=>{const d=e.tur==='silah'||e.tur==='zirh',s=this.efOnay===e.id,B=el('span',{class:'dugmeler'});
   if(e.tur==='sandik')B.append(el('button',{class:'bas-btn ac',onclick:()=>this.net.sandikAc(e.id)},'Aç'));
   if(d)B.append(el('button',{class:'bas-btn efs',onclick:()=>this.efBas(e)},s?'Eskisi silinsin mi?':'Efsunla'));
   if(d&&e.arti<9)B.append(el('button',{class:'bas-btn',onclick:()=>this.basTikla(e)},'+Bas'));
   return el('div',{class:'oyuncu-satir'},el('span',{style:PARLAMA(e.arti)?'color:'+PARLAMA(e.arti):''},'• '+adYaz(e)+(g?' (takılı)':'')),B.childElementCount?B:null,e.ef?el('div',{class:'ef-yazi'},'['+e.ef.map(efsunYaz).join(' | ')+']'):null)};
  const y=v.giyili,k=JSON.stringify([y,v.env,this.efOnay]);if(k===this.sonListe)return;this.sonListe=k;D.replaceChildren(...Object.values(y).filter(Boolean).map(e=>sat(e,true)),...v.env.map(e=>sat(e,false)))}
 /* eşyada efsun varsa ilk basış sorar, 5 sn içindeki ikinci basış yazar */
 efBas(e){const t=performance.now();if(t<(this.efKilit||0))return;this.efKilit=t+350;clearTimeout(this.efT);const nesne=this.v.env.some(x=>x.ad==='Efsun Nesnesi');
  if(e.ef&&nesne&&this.efOnay!==e.id){this.efOnay=e.id;this.efT=setTimeout(()=>{this.efOnay=null;this.ciz();this.liste()},5000)}else{this.efOnay=null;this.net.esyaEfsunla(e.id)}this.ciz();this.liste()}
 /* +0 → +1 kesin tutar: doğrudan basılır. Sonrası yanabildiği için şansı gösteren pencere açılır. */
 basTikla(e){this.secili=e.id;if(!e.arti){this.net.esyaArtiBas(e.id,null);return}this.demirci()}

 /* ---------- envanter ---------- */
 envanter(){this.pencere('envanter','Envanter',()=>{const v=this.v,g=[];
  g.push(el('div',{class:'buton-satir',style:'margin:0 0 8px'},...Object.keys(YUVA).map(y=>{const e=v.giyili[y];return el('button',{class:'mini-btn'+(e&&this.secili===e.id?' aktif':''),disabled:!e,onclick:()=>{this.secili=e.id;this.ciz()}},e?adYaz(e):YUVA[y]+' —')})));
  g.push(el('div',{class:'izgara'},...Array.from({length:ENV_MAX},(_,i)=>{const e=v.env[i];return e?el('button',{class:'goz'+(this.secili===e.id?' sec':''),style:'color:'+(PARLAMA(e.arti)||'#e8dcc0'),onclick:()=>{this.secili=e.id;this.ciz()}},e.ad+(e.arti?' +'+e.arti:''),e.adet>1?el('b',{},''+e.adet):null):el('div',{class:'goz'})})));
  const t=Object.values(v.giyili).find(e=>e&&e.id===this.secili),e=t||v.env.find(e=>e.id===this.secili),D=el('div',{class:'detay'});g.push(D);if(!e){D.append(el('p',{class:'not'},'Bir eşya seç.'));return g}
  D.append(el('b',{},adYaz(e)),el('div',{class:'not'},[TURAD[e.tur],e.sv?'Sv.'+e.sv:'',e.tur==='silah'?'Saldırı '+Math.round(e.guc*(1+e.arti*.13)):e.tur==='zirh'?'Savunma '+Math.round(e.guc*(1+e.arti*.13)):YUVA[e.tur]?'Can +'+Math.round(e.guc*(1+e.arti*.13)):'',e.tas&&e.tas.length?'Taşlar: '+e.tas.map(x=>'+'+x).join(' '):'',ACIKLAMA[e.ad]||''].filter(Boolean).join(' · ')));if(e.ef)D.append(...e.ef.map(x=>el('div',{style:'color:#7fd6ff;font-size:12px'},'✦ '+efsunYaz(x))));
  const B=el('div',{class:'buton-satir'}),b=(ad,f,c)=>B.append(el('button',{class:'mini-btn'+(c||''),onclick:f},ad)),G=(o,x)=>this.net.gonder(o,{id:e.id,...x});
  if(t)b('Çıkar',()=>this.net.gonder('cikarGiyili',{yuva:e.tur}));else if(YUVA[e.tur])b('Kuşan',()=>G('kusan'));
  if((e.tur==='silah'||e.tur==='zirh')&&e.arti<9)b('+Bas',()=>this.demirci());
  const en=v.env.find(x=>x.ad==='Efsun Nesnesi');if(en&&(e.tur==='silah'||e.tur==='zirh')){const s=this.efOnay===e.id;b(s?'Eskiler silinecek, onayla':'Efsunla ('+en.adet+')',()=>this.efBas(e),s?' aktif':'')}
  if(!t){if(e.tur==='kitap'||e.tur==='ruh')b('Oku…',()=>this.karakter());else if(e.tur==='tas'){b('Silaha tak',()=>G('kullan',{yuva:'silah'}));b('Zırha tak',()=>G('kullan',{yuva:'zirh'}))}else if(e.tur==='sandik')b('Sandığı aç',()=>this.net.sandikAc(e.id));else if(['iksir','sure','pelerin','yem'].includes(e.tur))b('Kullan',()=>G('kullan'));
   b('Sat ('+N(degeri(e)*.4)+')',()=>G('sat'));b('Yere at',()=>G('yereAt'))}
  D.append(B);return g})}

 /* ---------- karakter ---------- */
 karakter(){this.pencere('karakter','Karakter',()=>{const v=this.v,h=v.h,A={VIT:'Can ve savunma',INT:'SP',STR:'Güç',DEX:'Kritik'},K=v.env.find(e=>e.tur==='kitap'),R=v.env.find(e=>e.tur==='ruh');A[SINIF[v.sinif].ana]+=' · saldırı';
  return [el('div',{},`${v.ad} · ${SINIF[v.sinif].ad} · Sv.${v.seviye}`),el('p',{class:'not'},`Saldırı ${N(h.atk)} · Savunma ${N(h.def)} · Kritik %${Math.round(h.krit*100)} · PvP ${v.pvp.o}/${v.pvp.l}`),
   el('p',{class:'not'},`${atAd(v.at.sv)} Sv.${v.at.sv}`+(v.at.sv<AT_SON?` (${v.at.xp}/${atGerek(v.at.sv)})`:'')+(v.sure.tecrube>Date.now()?' · Tecrübe Yüzüğü etkin':'')+(v.sure.eldiven>Date.now()?' · Hırsızın Eldiveni etkin':'')),
   el('div',{class:'liste-baslik'},'Statü puanı: '+v.puan),...STATLAR.map(s=>el('div',{class:'satir'},el('span',{},`${s} ${v.stat[s]} — ${A[s]}`),el('span',{},el('button',{class:'kck',disabled:v.puan<1,onclick:()=>this.net.gonder('statVer',{stat:s,adet:1})},'+1'),' ',el('button',{class:'kck',disabled:v.puan<1,onclick:()=>this.net.gonder('statVer',{stat:s,adet:10})},'+10')))),
   el('div',{class:'liste-baslik'},'Beceriler'),...SINIF[v.sinif].bec.map((b,i)=>{const ruh=v.bec[i]>=20,e=ruh?R:K;return el('div',{class:'satir'},el('span',{},`${i+1}. ${b[0]} — ${v.bec[i]}/30`),v.bec[i]<30?el('button',{class:'kck',disabled:!e,onclick:()=>this.net.gonder('kullan',{id:e.id,beceri:i})},(ruh?'Ruh Taşı':'Kitap')+' ('+(e?e.adet:0)+')'):null)}),
   this.net.cevrimici?el('div',{class:'satir'},el('span',{},'Kayıt kodun (başka cihazdan girmek için)'),el('button',{class:'kck',onclick:x=>{x.target.replaceWith(el('input',{readOnly:true,value:this.net.kod,onfocus:q=>q.target.select()}))}},'Göster')):null]})}

 /* ---------- demirci ---------- */
 demirci(){this.basma='';this.pencere('demirci','Demirci · Yükseltme',()=>{const v=this.v,T=[...Object.values(v.giyili).filter(Boolean),...v.env].filter(e=>e.tur==='silah'||e.tur==='zirh'),e=T.find(x=>x.id===this.secili)||T[0];if(!e)return el('p',{class:'not'},'Yükseltilecek silah ya da zırhın yok.');this.secili=e.id;
  const S=el('select',{'aria-label':'Eşya',onchange:q=>{this.secili=q.target.value;this.basma='';this.ciz()}},...T.map(x=>el('option',{value:x.id,selected:x===e},adYaz(x)+(v.giyili[x.tur]===x?' (takılı)':''))));if(e.arti>=9)return [S,el('p',{class:'not'},'Bu eşya zaten +9.'),el('b',{},this.basma)];
  const b=ARTI_BASMA_ORANLARI[e.arti],var0=ad=>(v.env.find(x=>x.ad===ad)||{adet:0}).adet,KG=['Kutsama Kağıdı','Ejderha Tanrı Kağıdı'].filter(var0);if(!KG.includes(this.kagit))this.kagit='';const s=Math.min(100,b.sans+(this.kagit[0]==='E'?10:0)),tam=v.yang>=b.yang;
  return [S,el('div',{class:'satir'},el('span',{},`+${e.arti} → +${e.arti+1}`),el('b',{style:'color:#ffd700'},'Şans %'+s)),el('div',{class:'satir'},el('span',{},'Yang'),el('span',{style:v.yang<b.yang?'color:#ff7b6b':''},N(b.yang)+' / '+N(v.yang))),
   el('div',{class:'satir'},el('span',{},'Koruma'),el('select',{style:'width:auto;margin:0','aria-label':'Koruma',onchange:q=>{this.kagit=q.target.value;this.ciz()}},el('option',{value:''},'Yok'),...KG.map(k=>el('option',{value:k,selected:k===this.kagit},k+' ('+var0(k)+')')))),
   el('p',{class:'not'},this.kagit[0]==='E'?'Tutmazsa eşya aynı kalır.':this.kagit?'Tutmazsa bir seviye düşer, kırılmaz.':b.sans>=100?'Kesin tutar.':'Dikkat: tutmazsa eşya YANAR ve yok olur.'),el('button',{class:'btn ana',style:'width:100%',disabled:!tam,onclick:()=>this.net.esyaArtiBas(e.id,this.kagit||null)},'Yükselt'),el('p',{style:'margin-top:8px;text-align:center;font-weight:700'},this.basma)]})}
 basmaSonucu(v){const m={oldu:v.ad+' başarılı!',tutmadi:'Yükseltme tutmadı.',dustu:'Tutmadı, eşya bir seviye düştü: '+v.ad,kirildi:v.ad+' yükseltilirken yandı ve yok oldu!'}[v.sonuc];this.basma=m;this.oyun.uyari(m);this.oyun.ses.demirciSonuc(v.sonuc==='oldu');this.oyun.basmaEfekti(v.sonuc==='oldu',v.arti);this.ciz()}

 /* ---------- pazar ---------- */
 pazarKur(baslik=''){const v=this.v;if(this.oyun.pazarlar&&Object.values(this.oyun.pazarlar).some(p=>p.saticiAd===v.ad))return this.pazarlarim();this.baslik=baslik;this.fiyatlar={};
  this.pencere('pazarKur','Pazar kur',()=>[el('input',{placeholder:'Pazar başlığı (örn: +9 Dolunay & BK)',maxLength:24,value:this.baslik,'aria-label':'Pazar başlığı',oninput:e=>this.baslik=e.target.value}),el('p',{class:'not'},'Satmak istediklerine Yang fiyatı yaz, boş kalanlar sende kalır. En çok 16 eşya.'),...this.v.env.map(e=>el('div',{class:'satir'},el('span',{},adYaz(e)),el('input',{type:'number',min:1,inputMode:'numeric',placeholder:'Fiyat','aria-label':adYaz(e)+' fiyatı',value:this.fiyatlar[e.id]||'',oninput:q=>this.fiyatlar[e.id]=q.target.value}))),
   el('button',{class:'btn ana',style:'width:100%;margin-top:10px',onclick:()=>{const L=Object.entries(this.fiyatlar).filter(x=>+x[1]>0).slice(0,16).map(([id,f])=>({id,fiyat:+f}));if(!L.length)return this.oyun.uyari('En az bir eşyaya fiyat yaz.');this.net.pazarKur(this.baslik,L);this.kapat()}},'Pazarı aç')])}
 pazarlarim(){this.pazarlar()}
 pazarlar(){this.pencere('pazarlar','Pazar listesi',()=>{const L=Object.values(this.oyun.pazarlar),b=L.some(p=>p.saticiAd===this.v.ad);return [...(L.length?L:[]).map(p=>el('div',{class:'satir'},el('span',{},p.baslik,el('div',{class:'not',style:'margin:0'},p.saticiAd+' · '+p.esyalar.length+' eşya')),el('button',{class:'kck',onclick:()=>this.pazarBak(p.pazarId)},'Bak'))),L.length?null:el('p',{class:'not'},'Şu an açık pazar yok.'),b?el('button',{class:'btn',style:'margin-top:10px',onclick:()=>{this.net.gonder('pazarKapat');this.kapat()}},'Pazarımı kapat'):el('button',{class:'btn ana',style:'margin-top:10px',onclick:()=>this.pazarKur()},'Pazar kur')]})}
 pazarBak(id){const p=this.oyun.pazarlar[id];if(!p)return;this.pencere('pazarBak',p.baslik,()=>{const p=this.oyun.pazarlar[id];if(!p)return el('p',{class:'not'},'Bu pazar kapandı.');const ben=p.saticiAd===this.v.ad;return [el('p',{class:'not'},'Satıcı: '+p.saticiAd+' · Yang’ın: '+N(this.v.yang)),...p.esyalar.map(q=>el('div',{class:'satir'},el('span',{},adYaz(q.esya)+(q.esya.sv?' (Sv.'+q.esya.sv+')':''),q.esya.ef?el('div',{class:'not',style:'margin:0'},q.esya.ef.map(efsunYaz).join(' · ')):null,el('div',{style:'color:#ffd700'},N(q.fiyat)+' Yang')),ben?null:el('button',{class:'btn',disabled:this.v.yang<q.fiyat,onclick:()=>this.net.pazardanSatinAl(id,q.id,q.fiyat)},'Satın al'))),ben?el('button',{class:'btn',style:'margin-top:10px',onclick:()=>{this.net.gonder('pazarKapat');this.kapat()}},'Pazarı kapat, kalanları geri al'):null]})}

 /* ---------- dükkân, zindan, menü ---------- */
 npcPenceresiAc(tip='SATICI'){this.pencere('market',DUKKAN[tip][0],()=>[el('div',{class:'npc-sekme-bar'},...[['SATICI','Satıcı'],['SILAHCI','Silahçı'],['ZIRHCI','Zırhçı']].map(([k,a])=>el('button',{class:'mini-btn'+(k===tip?' aktif':''),onclick:()=>this.npcPenceresiAc(k)},a))),el('p',{class:'not'},'Yang: '+N(this.v.yang)+' · Eşya satmak için envanterden “Sat”a bas.'),
  ...DUKKAN[tip][1].map(([ad,f])=>{const q=SILAH.find(x=>x[0]===ad)||ZIRH.find(x=>x[0]===ad),y=!q,al=n=>el('button',{class:'kck',disabled:this.v.yang<f*n,onclick:()=>this.net.gonder('satinAl',{ad,adet:n})},n>1?n+' al':'Al');return el('div',{class:'urun-satir'},el('span',{},ad+(q?` (Sv.${q[1]})`:''),el('div',{style:'color:#ffd700'},N(f)+' Yang'),el('div',{class:'not',style:'margin:0'},q?(tip==='SILAHCI'?'Saldırı ':'Savunma ')+q[2]:ACIKLAMA[ad])),el('span',{style:'flex:none'},al(1),y?' ':null,y?al(10):null))})])}
 market(){this.npcPenceresiAc()}silahci(){this.npcPenceresiAc('SILAHCI')}zirhci(){this.npcPenceresiAc('ZIRHCI')}
 zindan(){this.pencere('zindan','Zindan Takip Sistemi',()=>[...Object.entries(ZINDAN_CONFIG).map(([k,z])=>el('div',{class:'zindan-kart'},el('div',{},el('b',{style:'color:'+(k==='KULE'?'#ffd700':'#ff6b81')},z.ad),el('div',{class:'not',style:'margin:2px 0 0'},`Min Lv: ${z.minLv} | Boss: ${z.bossAd}`)),el('button',{class:'btn',disabled:this.v.seviye<z.minLv||this.oyun.oda!=='dunya',onclick:()=>this.oyun.zindanBaslat(k)},'Işınlan'))),el('p',{class:'not'},'Oda yalnız sana özeldir. 1. aşama: taşı kır, slotları temizle. 2. aşama: boss. Süre 15 dakika.')])}
 isinlanma(){this.pencere('isinlanma','Işınlanma Yüzüğü',()=>Object.entries(BOLGE_CONFIG).map(([k,b])=>el('button',{class:'bolge-btn',disabled:this.v.seviye<b.lv||this.v.yang<b.yang,onclick:()=>this.oyun.bolgeyeIsinlan(k)},el('span',{},b.ad),el('span',{style:'color:'+(k==='KOY1'?'#4cd137':k==='KIZIL'?'#ff6b81':'#ffd700')},`Lv.${b.lv} | ${b.yang?N(b.yang)+' Yang':'Ücretsiz'}`))))}
 menu(){const S=this.oyun.ses;this.pencere('menu','Menü',()=>el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:8px'},...[['Envanter (I)','envanter'],['Karakter (C)','karakter'],['Demirci','demirci'],['Market','market'],['Pazar listesi','pazarlar'],['Zindanlar','zindan'],['Lonca','lonca'],['Işınlanma (T)','isinlanma']].map(([a,f])=>el('button',{class:'btn',style:'padding:11px',onclick:()=>this[f]()},a)),...[['Müzik',()=>S.muzikDurumDegistir(),()=>S.muzikAcik],['Sesler',()=>S.sesDurumDegistir(),()=>S.sesAcik]].map(([a,f,d])=>el('button',{class:'btn',style:'padding:11px',onclick:()=>{f();this.ciz()}},a+': '+(d()?'Açık':'Kapalı')))))}
 soru(baslik,metin,kabul){this.pencere('soru',baslik,()=>[el('p',{style:'margin-bottom:10px;line-height:1.4'},metin),el('button',{class:'btn ana',onclick:()=>{this.kapat();kabul()}},'Kabul et'),' ',el('button',{class:'btn',onclick:()=>this.kapat()},'Reddet')])}

 /* ---------- lonca ---------- */
 loncaGeldi(l){this.loncam=l;if(this.acik&&this.acik.ad==='lonca')this.ciz();this.oyun.oyuncuListesiGuncelle()}
 lonca(){let ad='',rakip='',ayril=0;this.pencere('lonca','Lonca Sistemi',()=>{const v=this.v,l=this.loncam;if(!l)return [el('p',{class:'not'},'Gereksinim: 25. seviye ve 50.000 Yang'),el('input',{placeholder:'Lonca adı girin…',maxLength:16,value:ad,'aria-label':'Lonca adı',oninput:e=>ad=e.target.value}),el('button',{class:'btn ana',style:'width:100%',disabled:v.seviye<25||v.yang<50000,onclick:()=>{document.activeElement.blur();this.net.loncaKur(ad)}},'Lonca kur (50.000 Yang)')];
  const lider=l.liderAd===v.ad;return [el('b',{style:'color:#f5c542'},`[${l.ad}] Sv.${l.seviye}`),el('p',{class:'not'},`Lider: ${l.liderAd} · EXP ${N(l.exp)}/${N(l.gerek)} · Savaş: ${l.kazanma} galibiyet, ${l.kaybetme} yenilgi`),el('p',{class:'not'},`Üyeler (${l.uyeler.length}/30): `+l.uyeler.map(a=>a+(l.cevrimici.includes(a)?' ●':'')).join(', ')),
   el('button',{class:'btn',style:'width:100%;margin-bottom:8px',disabled:v.xp<100,onclick:()=>this.net.loncaExpBagisla()},'EXP bağışla (100 EXP)'),el('p',{class:'not'},'Davet için sağdaki oyuncu listesinde “Davet”e bas.'),
   lider?el('div',{style:'display:flex;gap:6px'},el('input',{placeholder:'Rakip lonca adı',maxLength:16,style:'margin:0;flex:1;min-width:0',value:rakip,'aria-label':'Rakip lonca adı',oninput:e=>rakip=e.target.value}),el('button',{class:'btn',onclick:()=>{document.activeElement.blur();this.net.loncaSavasiIlanEt(rakip)}},'Savaş ilan et')):null,
   el('button',{class:'btn',style:'margin-top:12px',onclick:e=>{if(ayril++)this.net.gonder('loncadanAyril');else e.target.textContent='Emin misin? Tekrar bas'}},'Loncadan ayrıl')]})}
}
