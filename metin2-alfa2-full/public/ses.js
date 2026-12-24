/* Ses dosyası kullanmayan ses motoru (Web Audio) */
export class Metin2SesMotoru{
 constructor(){this.ctx=null;this.muzikTimer=null;const o=k=>{try{return localStorage.getItem(k)!=='0'}catch{return true}};this.muzikAcik=o('diyar_muzik');this.sesAcik=o('diyar_ses');document.addEventListener('visibilitychange',()=>{if(this.ctx)document.hidden?this.ctx.suspend():this.ctx.resume()})}
 /* tarayıcı sesi ancak ilk dokunuştan sonra açar */
 baslat(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A()}if(this.ctx.state==='suspended')this.ctx.resume();if(this.muzikAcik&&!this.muzikTimer)this.koyMuzigiBaslat()}
 tonCal(frekans,tip,sure,hacim=.15,gecikme=0,muzik=false){if(!this.ctx||!(muzik?this.muzikAcik:this.sesAcik)||document.hidden)return;const b=this.ctx.currentTime+gecikme,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=tip;o.frequency.setValueAtTime(frekans,b);g.gain.setValueAtTime(hacim,b);g.gain.exponentialRampToValueAtTime(.001,b+sure);o.connect(g);g.connect(this.ctx.destination);o.start(b);o.stop(b+sure)}
 kilicVurusu(kritik=false){const s=performance.now();if(s-(this.sonV||0)<70)return;this.sonV=s;this.tonCal(kritik?520:320,'sawtooth',.12,.07);this.tonCal(kritik?180:120,'triangle',.18,.14,.03)}
 metinKirildi(){[140,110,85,65].forEach((f,i)=>this.tonCal(f,'sawtooth',.35,.18,i*.06))}
 demirciSonuc(ok){if(ok)[523.25,659.25,783.99,1046.5].forEach((n,i)=>this.tonCal(n,'triangle',.25,.18,i*.09));else [311.13,277.18,220].forEach((n,i)=>this.tonCal(n,'sawtooth',.3,.13,i*.12))}
 iksirSesi(){this.tonCal(440,'sine',.12,.12);this.tonCal(660,'sine',.15,.12,.07)}
 yangSesi(){this.tonCal(1200,'sine',.08,.09);this.tonCal(1600,'sine',.14,.09,.05)}
 seviyeSesi(){[392,523.25,659.25,783.99].forEach((n,i)=>this.tonCal(n,'triangle',.3,.16,i*.1))}
 koyMuzigiBaslat(){const M=[293.66,329.63,392,440,523.25,440,392,329.63];let a=0;this.muzikTimer=setInterval(()=>{const n=M[a%M.length];this.tonCal(n,'sine',.85,.045,0,true);if(a%4===0)this.tonCal(n/2,'triangle',1.4,.035,0,true);a++},950)}
 muzikDurumDegistir(){this.muzikAcik=!this.muzikAcik;try{localStorage.setItem('diyar_muzik',this.muzikAcik?'1':'0')}catch{}this.baslat();return this.muzikAcik}
 sesDurumDegistir(){this.sesAcik=!this.sesAcik;try{localStorage.setItem('diyar_ses',this.sesAcik?'1':'0')}catch{}return this.sesAcik}
}
