/* Rose web sürümü: çok oyunculu bağlantı katmanı.
   Hesap gerektirmeyen genel bir MQTT sunucusu üzerinden oyuncu konumlarını (presence)
   ve lonca / sıralama verilerini taşır. Oyun, claude.ai sürümündeki window.claude.use()
   arayüzünü kullandığı için aynı arayüz burada taklit edilir. */
(()=>{'use strict';
const qs=new URLSearchParams(location.search);
/* GitHub Pages'te genel sunucu, kendi sunucumuzda (sunucu/kur.sh) aynı adresteki /mqtt kullanılır */
const GENEL=/(^|\.)github\.io$/.test(location.hostname)||!/^https?:$/.test(location.protocol);
const URLS=[qs.get('mq')||(GENEL?'wss://broker.emqx.io:8084/mqtt':location.protocol.replace('http','ws')+'//'+location.host+'/mqtt')];
const NS='rose-oyun/w1/';
const rid=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,6);
let UID=null;try{UID=localStorage.getItem('rose-web-uid');if(!UID){UID='w'+rid();localStorage.setItem('rose-web-uid',UID)}}catch(_){UID='w'+rid()}
const PEER='p'+rid();
const te=new TextEncoder(),td=new TextDecoder();

/* ---- küçük MQTT 3.1.1 istemcisi (WebSocket üzerinden, QoS 0) ---- */
const enc=s=>{const b=te.encode(s);return [b.length>>8,b.length&255,...b]};
const vlen=n=>{const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d)}while(n>0);return o};
const pkt=(h,body)=>{const a=new Uint8Array(1+vlen(body.length).length+body.length);const v=vlen(body.length);a[0]=h;a.set(v,1);a.set(body,1+v.length);return a};
function Mq(){const M={ws:null,on:false,buf:new Uint8Array(0),subs:[],h:{},pid:1,ping:null,retry:0,will:null,closed:false};
 M.emit=(k,...a)=>{(M.h[k]||[]).forEach(f=>{try{f(...a)}catch(e){console.error(e)}})};
 M.onx=(k,f)=>{(M.h[k]=M.h[k]||[]).push(f)};
 M.send=a=>{if(M.ws&&M.ws.readyState===1){M.ws.send(a);return true}return false};
 M.pub=(t,p,ret)=>M.on&&M.send(pkt(0x30|(ret?1:0),[...enc(t),...(typeof p==='string'?te.encode(p):p)]));
 M.sub=t=>{M.subs.push(t);if(M.on)M.sendSub(t)};
 M.sendSub=t=>{const id=M.pid++&0xffff||1;M.send(pkt(0x82,[id>>8,id&255,...enc(t),0]))};
 M.connect=()=>{if(M.closed)return;let ws;try{ws=new WebSocket(URLS[M.retry%URLS.length],['mqtt'])}catch(e){return M.later()}ws.binaryType='arraybuffer';M.ws=ws;M.buf=new Uint8Array(0);
  ws.onopen=()=>{const w=M.will;const flags=0x02|(w?0x04:0);const body=[...enc('MQTT'),4,flags,0,30,...enc('rose_'+PEER+'_'+(M.retry&0xff))];if(w)body.push(...enc(w.t),...(()=>{const b=te.encode(w.p);return [b.length>>8,b.length&255,...b]})());ws.send(pkt(0x10,body))};
  ws.onmessage=e=>{const n=new Uint8Array(e.data),b=new Uint8Array(M.buf.length+n.length);b.set(M.buf);b.set(n,M.buf.length);M.buf=b;M.parse()};
  ws.onclose=()=>{const was=M.on;M.on=false;clearInterval(M.ping);if(M.ws===ws)M.ws=null;if(was)M.emit('conn',false);M.later()};
  ws.onerror=()=>{try{ws.close()}catch(_){}}};
 M.later=()=>{if(M.closed)return;M.retry++;setTimeout(M.connect,Math.min(15000,800*Math.pow(1.6,Math.min(M.retry,8))))};
 M.parse=()=>{for(;;){const b=M.buf;if(b.length<2)return;let mul=1,len=0,i=1,d;do{if(i>=b.length)return;d=b[i++];len+=(d&127)*mul;mul*=128}while(d&128);if(b.length<i+len)return;
  const type=b[0]>>4,fl=b[0]&15,body=b.subarray(i,i+len);M.buf=b.slice(i+len);
  if(type===2){if(body[1]!==0){try{M.ws.close()}catch(_){}return}M.on=true;M.retry=0;M.subs.forEach(M.sendSub);clearInterval(M.ping);M.ping=setInterval(()=>M.send(new Uint8Array([0xc0,0])),20000);M.emit('conn',true)}
  else if(type===3){const tl=(body[0]<<8)|body[1];const t=td.decode(body.subarray(2,2+tl));let o=2+tl;const q=(fl>>1)&3;if(q>0){const id=[body[o],body[o+1]];o+=2;if(q===1)M.send(new Uint8Array([0x40,2,...id]))}M.emit('msg',t,td.decode(body.subarray(o)),!!(fl&1))}
  else if(type===9)M.emit('suback')}};
 return M}

/* ---- yardımcılar ---- */
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const ek=k=>encodeURIComponent(k).replace(/\./g,'%2E');
const dk=k=>decodeURIComponent(k);
function leaves(o,pre,out){for(const k in o){const v=o[k],p=pre?pre+'/'+ek(k):ek(k);if(isObj(v)&&Object.keys(v).length)leaves(v,p,out);else out.push([p,v])}return out}
function setPath(o,parts,v){let c=o;for(let i=0;i<parts.length-1;i++){const k=parts[i];if(!isObj(c[k]))c[k]={};c=c[k]}c[parts[parts.length-1]]=v}
function delPath(o,parts){const st=[];let c=o;for(let i=0;i<parts.length-1;i++){if(!isObj(c[parts[i]]))return;st.push([c,parts[i]]);c=c[parts[i]]}delete c[parts[parts.length-1]];for(let i=st.length-1;i>=0;i--){const [p,k]=st[i];if(isObj(p[k])&&!Object.keys(p[k]).length)delete p[k]}}
const clone=v=>v==null?v:JSON.parse(JSON.stringify(v));

const M=Mq();
const T={pres:NS+'p/',hello:NS+'h',db:NS+'d/'};
M.will={t:T.pres+PEER,p:''};

/* ---- oda (presence) ---- */
const peers=new Map();let mine=null,lastSent=0,sendTm=null,peersCb=[],connCb=[],peTm=null;
const meRow=()=>({peer:PEER,presence:mine||{},kind:'viewer',sameTab:true,isMe:true,guest:false,by:UID,updatedAt:Date.now()});
const firePeers=()=>{if(peTm)return;peTm=setTimeout(()=>{peTm=null;const list=[meRow(),...peers.values()];peersCb.forEach(f=>f({peers:list,joined:[],left:[],updated:[]}))},60)};
const sendPres=()=>{sendTm=null;if(!mine)return;lastSent=Date.now();M.pub(T.pres+PEER,JSON.stringify({by:UID,q:mine}))};
const queuePres=()=>{if(sendTm)return;const w=Math.max(0,140-(Date.now()-lastSent));sendTm=setTimeout(sendPres,w)};
setInterval(()=>{if(M.on&&mine&&Date.now()-lastSent>2500)sendPres();const now=Date.now();let ch=false;for(const [k,p] of peers)if(now-p.updatedAt>9000){peers.delete(k);ch=true}if(ch)firePeers()},1000);
let helloTm=null;
M.onx('msg',(t,p,ret)=>{
 if(t.startsWith(T.pres)){const id=t.slice(T.pres.length);if(id===PEER)return;if(!p){if(peers.delete(id))firePeers();return}
  let d;try{d=JSON.parse(p)}catch(_){return}if(!d||typeof d!=='object'||!isObj(d.q))return;
  peers.set(id,{peer:id,presence:d.q,kind:'viewer',sameTab:false,isMe:false,guest:false,by:typeof d.by==='string'?d.by.slice(0,40):null,updatedAt:Date.now()});firePeers();return}
 if(t===T.hello){if(!helloTm)helloTm=setTimeout(()=>{helloTm=null;sendPres()},150+Math.random()*400);return}
 if(t.startsWith(T.db))dbMsg(t.slice(T.db.length),p)});
M.onx('conn',on=>{connCb.forEach(f=>f(on));if(on){M.pub(T.hello,'1');if(mine)sendPres()}else{peers.clear();firePeers()}});
const room={
 presence:async q=>{mine=clone(q);queuePres();firePeers()},
 onPeers:f=>{peersCb.push(f);firePeers();return()=>{peersCb=peersCb.filter(x=>x!==f)}},
 onConnection:f=>{connCb.push(f);setTimeout(()=>f(M.on),0);return()=>{connCb=connCb.filter(x=>x!==f)}}};

/* ---- veritabanı (her alan ayrı kalıcı mesaj: aynı belgeye aynı anda yazılan farklı alanlar birbirini ezmez) ---- */
const docs=new Map();/* "koleksiyon/id" -> nesne */
const lv=new Map();/* "koleksiyon/id" -> Set(alan yolu) */
let dbReady=false;const readyW=[];const colCb=new Map();const dirty=new Set();let dTm=null;
function dbMsg(rest,p){const parts=rest.split('/');if(parts.length<3)return;const key=dk(parts[0])+'/'+dk(parts[1]);const path=parts.slice(2);const dpath=path.map(dk);
 let o=docs.get(key);if(!o){o={};docs.set(key,o)}let s=lv.get(key);if(!s){s=new Set();lv.set(key,s)}const pj=path.join('/');
 if(!p){delPath(o,dpath);s.delete(pj)}else{let v;try{v=JSON.parse(p)}catch(_){return}
  for(const q of [...s])if(q!==pj&&(q.startsWith(pj+'/')||pj.startsWith(q+'/'))){delPath(o,q.split('/').map(dk));s.delete(q)}
  setPath(o,dpath,v);s.add(pj)}
 if(!s.size){docs.delete(key);lv.delete(key)}
 dirty.add(dk(parts[0]));if(dbReady&&!dTm)dTm=setTimeout(flush,80)}
const snapOf=c=>{const out=[];for(const [k,v] of docs){const i=k.indexOf('/');if(k.slice(0,i)!==c)continue;const id=k.slice(i+1),d=clone(v);out.push({id,exists:true,data:()=>clone(d),metadata:{fromCache:false}})}return {docs:out,size:out.length,empty:!out.length,metadata:{fromCache:false,hasPendingWrites:false}}};
function flush(){dTm=null;for(const c of dirty){const fs=colCb.get(c);if(fs){const sn=snapOf(c);fs.forEach(f=>{try{f(sn)}catch(e){console.error(e)}})}}dirty.clear()}
let subN=0;
M.onx('suback',()=>{subN++;if(dbReady||subN!==M.subs.length)return;setTimeout(()=>{dbReady=true;for(const c of colCb.keys())dirty.add(c);flush();readyW.splice(0).forEach(f=>f())},1500)});
const whenReady=()=>dbReady?Promise.resolve():new Promise((res,rej)=>{readyW.push(res);setTimeout(()=>rej({code:'unavailable',message:'Sunucuya ulaşılamadı'}),20000)});
const okKey=s=>typeof s==='string'&&s.length>0&&s.length<120;
const topicOf=(c,id,p)=>T.db+ek(c)+'/'+ek(id)+'/'+p;
function writeLeaves(c,id,obj){for(const [p,v] of leaves(obj,'',[])){if(v===null||v===undefined)clearUnder(c,id,p);else{clearUnder(c,id,p,true);M.pub(topicOf(c,id,p),JSON.stringify(v),true);dbMsg(ek(c)+'/'+ek(id)+'/'+p,JSON.stringify(v))}}}
function clearUnder(c,id,p,onlyConflicts){const key=c+'/'+id,s=lv.get(key);if(!s)return;for(const q of [...s]){const hit=onlyConflicts?(q!==p&&(q.startsWith(p+'/')||p.startsWith(q+'/'))):(q===p||q.startsWith(p+'/'));if(hit){M.pub(topicOf(c,id,q),'',true);dbMsg(ek(c)+'/'+ek(id)+'/'+q,'')}}}
function clearDoc(c,id){const s=lv.get(c+'/'+id);if(!s)return;for(const q of [...s]){M.pub(topicOf(c,id,q),'',true);dbMsg(ek(c)+'/'+ek(id)+'/'+q,'')}}
const need=()=>{if(!M.on)throw {code:'unavailable',message:'Çevrimiçi bağlantı yok'}};
function docRef(c,id){return {id,
 get:async()=>{await whenReady();const v=docs.get(c+'/'+id);const d=clone(v);return {id,exists:!!v,data:()=>v?clone(d):undefined}},
 set:async(v,o)=>{need();await whenReady();if(!isObj(v))throw {code:'invalid-argument'};if(!(o&&o.merge))clearDoc(c,id);writeLeaves(c,id,v)},
 update:async v=>{need();await whenReady();if(!docs.has(c+'/'+id))throw {code:'not-found',message:'Belge yok'};if(!isObj(v))throw {code:'invalid-argument'};writeLeaves(c,id,v)},
 delete:async()=>{need();await whenReady();clearDoc(c,id)},
 onSnapshot:(f,err)=>{const w=sn=>{const x=sn.docs.find(d=>d.id===id);f(x||{id,exists:false,data:()=>undefined,metadata:{fromCache:false}})};const fs=colCb.get(c)||[];fs.push(w);colCb.set(c,fs);if(dbReady)w(snapOf(c));return()=>{colCb.set(c,(colCb.get(c)||[]).filter(x=>x!==w))}}}}
const db={
 doc:p=>{const [c,id]=String(p).split('/');if(!okKey(c)||!okKey(id))throw {code:'invalid-argument'};return docRef(c,id)},
 collection:c=>({doc:id=>docRef(c,okKey(id)?id:'g'+rid()),
  onSnapshot:(f,err)=>{const fs=colCb.get(c)||[];fs.push(f);colCb.set(c,fs);if(dbReady)setTimeout(()=>f(snapOf(c)),0);return()=>{colCb.set(c,(colCb.get(c)||[]).filter(x=>x!==f))}}})};

const user={id:async()=>UID,isOwner:async()=>false};
let started=false;const start=()=>{if(started)return;started=true;M.sub(T.pres+'+');M.sub(T.hello);M.sub(T.db+'#');M.connect()};
window.claude={use:async n=>{start();return n==='room'?room:n==='db'?db:n==='user'?user:null}};
/* cihaz eşleme (index.html, ES): şifreli kayıt tek bir kalıcı mesajda durur */
const es={on:()=>M.on,sub:(id,f)=>{const t=NS+'es/'+id;M.onx('msg',(k,p)=>{if(k===t)f(p)});M.sub(t);start()},conn:f=>M.onx('conn',f),pub:(id,p,ret)=>!!M.pub(NS+'es/'+id,p,ret)};
window.roseMp={es,peer:PEER,uid:UID,state:()=>({on:M.on,peers:peers.size,docs:docs.size,ready:dbReady})};
addEventListener('pagehide',()=>{if(M.on){M.pub(T.pres+PEER,'');M.send(new Uint8Array([0xe0,0]))}});
})();
