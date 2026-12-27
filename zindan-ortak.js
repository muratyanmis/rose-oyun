/* Üç zindanın ortak parçası: Rose'daki karakteri getirir, ganimeti Rose'daki çantaya yollar.
   Rose, "Gir"e basılınca karakterin 3B modelini, hareketlerini ve ganimet listesini IndexedDB'ye koyar (index.html, ZND).
   Toplananlar localStorage'daki kutuya yazılır; Rose açıkken ya da o karakterle girilince çantaya geçer. */
import * as THREE from 'three';
export const KUTU='rose-zindan-kutu',GUN='rose-zindan-gun';
const oku=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(_){return d}};
const dbAl=()=>new Promise((ok,no)=>{const q=indexedDB.open('rose-zindan',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>no(q.error);q.onsuccess=()=>{const db=q.result,r=db.transaction('k').objectStore('k').get('ben');r.onsuccess=()=>{ok(r.result||null);db.close()};r.onerror=()=>{no(r.error);db.close()}}});
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
/* Rose kaydı yazarken bu sayfa açılmış olabilir: beklenen damga gelene kadar yokla */
async function benAl(){const t=+localStorage.getItem('rose-zindan-an')||0;for(let i=0;i<50;i++){const b=await dbAl().catch(()=>null);if(b&&b.t>=t)return b;if(!t)return b;await bekle(200)}return null}
const R=Math.random,sec=a=>a[(R()*a.length)|0];
const SITP=[-.4,1.1,.3,0,1.3],_q=new THREE.Quaternion(),_e=new THREE.Euler();
function otur(L){const [hx,hz,kx,fx,kz]=SITP;for(let i=0;i<2;i++){const s=i?-1:1;[[0,hx,-hz*s],[2,kx,kz*s],[4,fx,0]].forEach(([j,x,z])=>{if(L[i+j]){_e.set(x,0,z);_q.setFromEuler(_e);L[i+j].quaternion.multiply(_q)}})}}
/* sayfa: {scene,gl,oy1,P,logla,hasarYaz,sesCal,ad} */
export function zindanOrtak(S){
 const {scene,gl,oy1,P}=S,Z={hazir:false,ben:null,k:1,toplanan:[],altin:0,yerde:[]};let mix=null,act={},base=null,tek=0,at0=0,L=null,sag=null,sol=null,yay=null,kok=null,silah=[];
 /* sayfanın kendi adamı yalnızca gölge olarak hareket eder, görünmez */
 const gizle=()=>oy1.g.traverse(o=>{if(o.isMesh&&!o.userData.ben)o.visible=false});gizle();
 const A=n=>act[n]||null,taban=(n,h)=>{const a=A(n);if(!a)return;if(a!==base){a.reset().setLoop(THREE.LoopRepeat,Infinity).setEffectiveWeight(1).fadeIn(.18).play();if(base)base.fadeOut(.18);base=a}a.setEffectiveTimeScale(h)};
 const vurAnim=(n,s)=>{const a=A(n);if(!a)return;a.reset().setLoop(THREE.LoopOnce,1);a.clampWhenFinished=false;a.setEffectiveTimeScale(a.getClip().duration/s);a.setEffectiveWeight(1).fadeIn(.04).play();if(base&&base!==a)base.fadeOut(.06);base=a;tek=s*.92};
 Z.yukle=(async()=>{const b=await benAl();if(!b||!b.model)return false;const ld=new THREE.ObjectLoader(),m=await ld.parseAsync(b.model);
  /* metal yüzeyler için sade bir ortam yansıması */
  const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(5,16,12),new THREE.MeshBasicMaterial({color:'#4a4458',side:THREE.BackSide})));const ls=new THREE.Mesh(new THREE.BoxGeometry(3,.2,3),new THREE.MeshBasicMaterial({color:new THREE.Color(5,4.4,3.6)}));ls.position.y=3.6;es.add(ls);const pm=new THREE.PMREMGenerator(gl),env=pm.fromScene(es,.04).texture;
  m.traverse(o=>{o.userData.ben=1;if(o.isMesh){o.frustumCulled=false;for(const t of [].concat(o.material))if(t.isMeshStandardMaterial&&(t.metalness>=.3||t.roughness<=.25)){t.envMap=env;t.envMapIntensity=t.metalness>=.6?1.1:.6}}});
  kok=new THREE.Group();kok.userData.ben=1;kok.add(m);oy1.g.add(kok);
  const gn=n=>m.getObjectByName(n)||m.getObjectByName(n.replace('.',''));sag=gn('handslot.r');sol=gn('handslot.l');L=['upperleg.l','upperleg.r','lowerleg.l','lowerleg.r','foot.l','foot.r'].map(gn);silah=[sag,sol].filter(Boolean).flatMap(h=>[...h.children]);
  mix=new THREE.AnimationMixer(m);for(const j of b.anim){const c=THREE.AnimationClip.parse(j);act[c.name]=mix.clipAction(c)}
  /* eldeki parıltılar ve yay, kendi karakterimizin eline geçer */
  const ele=(h,o,sc)=>{if(!h||!o)return;h.updateWorldMatrix(true,false);const w=h.getWorldScale(new THREE.Vector3()).x||1;o.scale.multiplyScalar(sc/w);o.position.multiplyScalar(1/w);h.add(o)};
  if(oy1.w)for(const s of oy1.w.children.filter(o=>o.isSprite))ele(sag,s,1);if(S.yay){yay=S.yay;yay.traverse(o=>{o.userData.ben=1;if(o.isMesh)o.visible=true});yay.position.set(0,0,0);ele(sol,yay,1)}
  Z.ben=b;Z.k=1+Math.max(0,b.lvl-65)*.012;Z.hazir=true;if(S.gelince)S.gelince(b);return true})().catch(e=>{console.warn('karakter getirilemedi',e);return false});
 /* silah artısı ve efsun: vuruşun çarpanı, kritik ve delici. bec: beceri vuruşu. S.tur: yaratığın türü (oni, bst) */
 let becT=-9,gosT=0;const gu=()=>(Z.ben&&Z.ben.guc)||{k:1,bec:1,cr:0,pr:0,hiz:1};Z.hiz=()=>gu().hiz||1;
 Z.vurus=(m,bec)=>{const g=gu(),y=k=>+g[k]||0;let e=y('el');if(m.tip==='metin')e+=y('tas');else e+=y(S.tur);if(m.boss)e+=y('bos');if(bec)becT=sa;if(sa-becT<5)e+=y('sb');
  const kr=R()<Math.min(.95,.2+y('cr')),dl=!kr&&R()<y('pr');return {kr,c:g.k*(bec?g.bec:1)*(1+e/100)*(1+y('mob')/100)*(kr?2:dl?1.2:1)}};
 /* her karede, oyuncuTik'ten sonra */
 Z.tik=dt=>{yerTik(dt);if(gosT){gosT=0;const g=gu(),h=Math.round((g.k*(1+((+g.mob||0)+(+g.el||0)+(+g[S.tur]||0))/100)-1)*100);if(h>0)S.logla('Silah artın ve efsunların: +%'+h+' hasar'+(g.cr>=.01?', +%'+Math.round(g.cr*100)+' kritik':''),'#ffd98a')}if(!mix)return;if(P.at>at0+.05){const a=Z.ben.atk,c=S.yayli&&S.yayli()?'Spellcast_Shoot':a[(S.kombo?S.kombo():0)%a.length]||a[0];vurAnim(c,Math.max(.4,P.at)/Z.hiz())}at0=P.at;if(yay){const y=!!(S.yayli&&S.yayli());for(const o of silah)o.visible=!y}
  const hiz=Math.hypot(P.x-(Z.px??P.x),P.z-(Z.pz??P.z))/Math.max(dt,.001);Z.px=P.x;Z.pz=P.z;Z.hz=(Z.hz||0)+(Math.min(hiz,12)-(Z.hz||0))*Math.min(1,dt*14);tek-=dt;
  if(tek<=0){if(P.binili||P.olu||Z.hz<.5)taban('Idle',1);else if(Z.hz<3)taban('Walking_A',Math.max(.6,Z.hz/2));else taban('Running_A',Math.min(1.4,Math.max(.8,Z.hz/5.4)))}
  mix.update(dt);if(P.binili)otur(L);kok.position.y=P.binili?.02:0};
 /* ---------- ganimet ---------- */
 const yolla=o=>{try{const k=oku(KUTU,[]),L=Array.isArray(k)?k:[];L.push({id:Date.now().toString(36)+R().toString(36).slice(2,8),key:Z.ben.key,...o});localStorage.setItem(KUTU,JSON.stringify(L));return true}catch(_){return false}};Z.yolla=yolla;
 const birik=t=>Z.ben.yigin.includes(t);let bos=null;const yerVar=it=>birik(it.type)||(bos??=Z.ben.bos-oku(KUTU,[]).filter(x=>x.key===Z.ben.key&&x.it&&!birik(x.it.type)).length)>0;
 const dokular=new Map(),doku=u=>{let t=dokular.get(u);if(!t){t=new THREE.TextureLoader().load(u);t.colorSpace=THREE.SRGBColorSpace;dokular.set(u,t)}return t};
 const al=g=>{if(!yerVar(g.it)||!yolla({it:g.it}))return false;if(!birik(g.it.type)){bos--;if(!g.it.t&&Z.ben.yigTur.includes(g.it.type))Z.ben.yigin.push(g.it.type)}Z.toplanan.push(g.ad);S.logla(g.ad+' çantana kondu.','#8aff9a');return true};
 Z.ver=g=>{if(!al(g))S.logla('Çantan dolu: '+g.ad+' alınamadı.','#ff8a7a')};
 const altinAl=(n,x,z)=>{n=Math.round(n);if(n>0&&yolla({g:n})){Z.altin+=n;S.hasarYaz(x,1.9,z,'+'+n.toLocaleString('tr-TR')+' altın',5)}};
 Z.dus=(x,z,g)=>{if(!Z.ben||!g)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:doku(Z.ben.ikon[g.ic]),depthWrite:false}));s.scale.setScalar(.75);const h=new THREE.Mesh(new THREE.RingGeometry(.42,.52,28),new THREE.MeshBasicMaterial({color:'#ffd34d',transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));h.rotation.x=-Math.PI/2;h.position.y=.06;const q=new THREE.Group();q.add(s,h);q.position.set(x,0,z);scene.add(q);Z.yerde.push({g,q,s,x,z,t:0});if(Z.yerde.length>40)kaldir(0)};
 const kaldir=i=>{const e=Z.yerde.splice(i,1)[0];scene.remove(e.q);e.s.material.dispose();e.q.children[1].geometry.dispose();e.q.children[1].material.dispose()};
 Z.temizle=()=>{while(Z.yerde.length)kaldir(0);Z.toplanan=[];Z.altin=0;gosT=1;becT=-9};let uy=-9,sa=0;
 function yerTik(dt){sa+=dt;for(let i=Z.yerde.length-1;i>=0;i--){const e=Z.yerde[i];e.t+=dt;e.s.position.y=.6+Math.sin(sa*4+e.x)*.08+Math.max(0,1-e.t*2.5)*Math.sin(e.t*7)*1.1;if(P.olu||e.t<.5||Math.hypot(e.x-P.x,e.z-P.z)>1.6)continue;
   if(!yerVar(e.g.it)){if(sa-uy>4){uy=sa;S.logla('Çantan dolu: '+e.g.ad+' alınamadı.','#ff8a7a')}continue}
   if(!al(e.g))continue;S.hasarYaz(e.x,1.5,e.z,'+ '+e.g.ad,6);S.sesCal(700,.18,'sine',.07,1300);kaldir(i)}}
 /* tür: 0 sıradan, 1 seçkin, 2 taş/yumurta, 3 patron */
 Z.oldu=(m,tur)=>{const b=Z.ben;if(!b)return;altinAl(b.altin*[1,4,8,60][tur]*(.75+R()*.5),m.x,m.z);const n=tur===3?3:tur===2?1:0;for(let i=0;i<n;i++)Z.dus(m.x+(R()-.5)*4,m.z+(R()-.5)*4+1.5,sec(b.esya));if(!n&&R()<(tur?.35:.1))Z.dus(m.x,m.z,sec(b.esya));if(R()<(tur===3?1:tur?.5:.12))Z.dus(m.x+R()*2-1,m.z+R()*2-1,sec(b.ufak));};
 /* patron sandığı: karakter başına zindan başına günde bir kez büyük sandık, sonra Zindan Sandığı */
 Z.sandik=(ad,x,z)=>{const b=Z.ben;if(!b)return null;const gun=new Date().toISOString().slice(0,10),k=gun+'|'+b.key+'|'+S.ad;let G=oku(GUN,[]);G=Array.isArray(G)?G.filter(q=>q.startsWith(gun)):[];let g=b.sandik.chest;if(b.sandik[ad]&&b.lvl>=65&&!G.includes(k)){g=b.sandik[ad];G.push(k);try{localStorage.setItem(GUN,JSON.stringify(G))}catch(_){}}if(x!=null)Z.dus(x,z,g);return g};
 Z.ozet=()=>{const s=new Map();for(const a of Z.toplanan)s.set(a,(s.get(a)||0)+1);const l=[...s].map(([a,n])=>n>1?n+'× '+a:a);return 'Çantana giden: '+[Z.altin?Z.altin.toLocaleString('tr-TR')+' altın':'',...l].filter(Boolean).join(', ').replace(/^$/,'hiçbir şey')+'.'};
 return Z}
