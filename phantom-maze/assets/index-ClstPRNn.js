(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=.6,t=.3,n=.2,r=1100,i=12e3,a=.07,o=.35,s=.6,c=.07,l=.8,u=.16,d=1250,f=.6,p=[523.25,659.25,783.99,1046.5],m=.11,h=.22,g=[[0,7,14,15],[-4,3,12,19],[3,10,17,19],[-2,5,12,17]],_=[7,null,12,3,null,10,5,null],v=.16,y=.2,b=1.5,x=1800,S=.08,C=.03,w=16e3,T=4e3,E=.8,D=.08,O=.5,k=.2,A=.024,j=.45,M=.04,N=1e4,P=3500,F=.5,I=.7,ee=.8,te=2.2,ne=.7,re=9e3,ie=2500,ae=.45,oe=.05,se=.05,ce=.3,le=.035,ue=6e3,de=2e3,fe=.25,pe=3.1,me=.5,he=.6,ge=.6,_e=.14,ve=.25,ye=1400,be=.35,xe=1.75,L=1.2,Se=.5,Ce=.9,we=.55,R=.16,Te=.7,z=.5,B=.4,Ee=.6,De=.25,Oe=3e3,ke=1320,Ae=.22,je=.5,Me=.7,Ne=.3,Pe=.7,Fe=1.5,Ie=1.5,Le=.5,Re=.25,ze=.3,Be=.2,Ve=.05,He={background:1184314,dots:[7167231,3900150,11032055,16757596,2282478],marble:16774368,marbleShade:7167231},Ue={base:855595,dots:[7167231,3900150,11032055,16757596,2282478,16020150]},We=1.5,Ge=.5,Ke=1.5,qe=.2,Je=.3,Ye=.2,Xe=.04,Ze=1200,Qe=.1,$e=.22,et=.35,tt=.7,nt=.22,rt=.7,it=.1,at=.5,ot=1500,st=4e3,ct=[30,60,30],lt=1.5,ut=.8,dt=.7,ft=.8,pt=2.5,mt=.42,ht=.12,gt=.75,_t=.6,vt=.05,yt=.35,bt=.35,xt=1.6,St=1.2,Ct=.35,wt=.01,Tt=1e-6,Et=1200,Dt=.8,Ot=1e3,kt=.45,At=.24,jt=.7,Mt=.35,Nt=.6,Pt=.75,Ft=.1,It=.4,Lt=.2,Rt=1300,zt=.6,Bt=.72,Vt=1.6,Ht=.6,Ut=1500,Wt=3e3,Gt=.1,Kt=.4,qt=.2,Jt=.3,Yt=.35,Xt=.6,Zt=.1,Qt=.35,$t=.2,en=.8,tn=.22,nn=.25,rn=.2,an=.16,on=.92,sn=.1,cn=.55,ln=[-.45,-.55,1],un=.45,dn=.06,fn=1500,pn=.3,mn=.2,hn=.3,gn=.25,_n=.05,vn=.1,yn=12.7,bn=9.26,xn=96/25.4,Sn=1.5,Cn=.05,wn=`wall-eyed`,Tn=.05,En=20261116,Dn=.5,On=1.6,kn=.22,An=.35,jn=`phantom-maze-`,Mn={progress:`${jn}progress`,settings:`${jn}settings`,tuning:`${jn}tuning`,debug:`${jn}debug`},Nn={progress:1,settings:1,tuning:2,debug:1},Pn=.3,Fn=.35,In=.8,Ln=.21,Rn=.5,zn=.2,Bn=.2,Vn=.05,Hn={debug:!0,normal:!1},Un={debug:!0,normal:!1},Wn={debug:!0,normal:!1},Gn={debug:!0,normal:!1},Kn={debug:!0,normal:!1},qn=`debug`,Jn=[`marbleDome`],Yn={farPx:{min:20,max:320,step:1},nearPx:{min:10,max:318,step:1},sizeScale:{min:1,max:4,step:.05},marbleSpeed:{min:.25,max:12,step:.25},marbleDome:{min:.1,max:5,step:.1},marbleRadius:{min:.1,max:.95,step:.05},noiseGrainPx:{min:1,max:24,step:1},eyeSeparation:{min:0,max:1.5,step:.05}},Xn=.5,Zn=.4,Qn=2e3;function $n(){let n=null,r=null,i=null,a=[],o={sfxOn:!1,musicOn:!1},s=()=>{r&&(r.gain.value=o.sfxOn?e:0),i&&(i.gain.value=o.musicOn?t:0)},c=()=>{if(n){n.state===`suspended`&&!document.hidden&&n.resume();return}try{n=new AudioContext}catch{return}r=n.createGain(),i=n.createGain();let e=n.createDynamicsCompressor();e.threshold.value=-8,e.ratio.value=12,r.connect(e),i.connect(e),e.connect(n.destination),s(),a.forEach(e=>e())};return window.addEventListener(`pointerdown`,c,{capture:!0}),window.addEventListener(`keydown`,c,{capture:!0}),document.addEventListener(`visibilitychange`,()=>{n&&(document.hidden?n.suspend():n.resume())}),{get context(){return n},get sfx(){return r},get music(){return i},setSfxOn(e){o.sfxOn=e,s()},setMusicOn(e){o.musicOn=e,s()},onReady:e=>n?e():a.push(e)}}function er(e){let t=null,n=(e,t)=>{let n=e.createOscillator();n.type=`sawtooth`,n.frequency.value=38;let r=e.createOscillator();r.frequency.value=pe;let i=e.createGain();i.gain.value=9,r.connect(i).connect(n.frequency);let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=720,a.Q.value=9;let o=e.createGain();return o.gain.value=0,n.connect(a).connect(o).connect(t),n.start(),r.start(),o};return{set(r){let{context:i,sfx:a}=e;if(i&&a){if(!t){if(r<=0)return;t=n(i,a)}t.gain.setTargetAtTime(me*Math.min(1,Math.max(0,r)),i.currentTime,c)}}}}function tr(){return`vibrate`in navigator}function nr(e){let t={wall:0,switch:0,pit:0,win:0,lift:0,crumble:0,teleport:0,seesaw:0,push:0},n=(n,r)=>{if(e()&&(t[n]++,tr()))try{navigator.vibrate(typeof r==`number`?r:[...r])}catch{}};return{asked:t,wall:()=>n(`wall`,10),switch:()=>n(`switch`,25),pit:()=>n(`pit`,60),win:()=>n(`win`,ct),lift:()=>n(`lift`,15),crumble:()=>n(`crumble`,12),teleport:()=>n(`teleport`,800),seesaw:()=>n(`seesaw`,15),push:()=>n(`push`,20)}}function rr(e){let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;return t}function ir(e){let t=null,n=(e,t)=>{let n=e.createBufferSource();n.buffer=rr(e),n.loop=!0;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=900,r.Q.value=L;let i=e.createGain();i.gain.value=1-Se/2;let a=e.createOscillator();a.type=`square`,a.frequency.value=9;let o=e.createGain();o.gain.value=Se/2,a.connect(o).connect(i.gain);let s=e.createGain();return s.gain.value=0,n.connect(r).connect(i).connect(s).connect(t),n.start(),a.start(),s};return{set(r){let{context:i,sfx:a}=e;if(i&&a){if(!t){if(r<=0)return;t=n(i,a)}t.gain.setTargetAtTime(Ce*Math.min(1,Math.max(0,r)),i.currentTime,c)}}}}var ar=e=>110*2**(e/12),or=24,sr=1e-4;function cr(e){let t=null,n=0,r=0,i=(t,n,r,i,a,o,s)=>{let{context:c,music:l}=e;if(!c||!l)return;let u=c.createOscillator(),d=c.createGain();u.type=t,u.frequency.value=n,d.gain.setValueAtTime(sr,i),d.gain.linearRampToValueAtTime(r,i+a),d.gain.setValueAtTime(r,i+Math.max(a,o)),d.gain.exponentialRampToValueAtTime(sr,i+o+s),u.connect(d).connect(l),u.start(i),u.stop(i+o+s+.1)},a=()=>{let t=e.context;if(t&&t.state===`running`)for(r<t.currentTime&&(r=t.currentTime+.1);r<t.currentTime+b;){if(n%2==0){let e=g[n/2%g.length];for(let t of e)i(`sine`,ar(t),v,r,3,8,4)}let e=_[n%_.length];e!=null&&i(`triangle`,ar(e+or),y,r+2,.02,.02,3.2),n++,r+=4}};return{setPlaying(n){n!==(t!==null)&&(n?(e.onReady(()=>{t!==null&&a()}),t=window.setInterval(a,500)):t!==null&&(window.clearInterval(t),t=null))}}}function lr(e){let t=null,l=null,u=null,d=(e,t)=>{let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=i;let r=e.createDelay(1);r.delayTime.value=a;let s=e.createGain();s.gain.value=o;let c=e.createGain();return c.gain.value=0,n.connect(t),n.connect(r).connect(s).connect(r),r.connect(c).connect(t),{filter:n,echo:c}},f=(e,t,n)=>{let r=e.createBufferSource();r.buffer=t,r.loop=!0;let i=e.createBiquadFilter();i.type=`lowpass`;let a=e.createGain();return a.gain.value=0,r.connect(i).connect(a).connect(n),r.start(),{filter:i,gain:a}};return{set(a,o,p=!1){let{context:m,sfx:h}=e;if(!m||!h)return;if(!t||!l){if(a<=0&&!o)return;let e=rr(m);u=d(m,h),t=f(m,e,u.filter),l=f(m,e,h),l.filter.frequency.value=240}let g=m.currentTime,_=Math.min(1,Math.max(0,a));t.gain.gain.setTargetAtTime(n*_,g,c),t.filter.frequency.setTargetAtTime(300+(r-300)*_,g,c),u.filter.frequency.setTargetAtTime(p?380:i,g,c),u.echo.gain.setTargetAtTime(p?s:0,g,c),l.gain.gain.setTargetAtTime(o?2:0,g,c)}}}var ur=1e-4,dr=.004;function fr(e){let t=null,n=(n,r,i,a,o,s)=>{let{context:c,sfx:l}=e;if(!c||!l||i<=ur)return;t??=rr(c);let u=c.currentTime+o,d=c.createBufferSource();d.buffer=t;let f=c.createBiquadFilter();f.type=`lowpass`,f.frequency.setValueAtTime(n,u),f.frequency.exponentialRampToValueAtTime(r,u+a);let p=c.createGain();p.gain.setValueAtTime(ur,u),p.gain.exponentialRampToValueAtTime(i,u+dr),p.gain.exponentialRampToValueAtTime(ur,u+a),d.connect(f).connect(p).connect(l),d.start(u,s*t.duration*.9),d.stop(u+a+.05)};return{crack(e){n(re,ie,ae*e,oe,0,.61)},rattle(e){let t=0;for(let r=0;r<14;r++){let i=1-r/14,a=r%2?de:ue;n(a,a/2,ce*i*e,le,t,r*.29%1),t+=se*(r%3==1?1.5:r%3?.6:1)}}}}function pr(e,t){let n=Math.round(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++){let r=1-e/n;t[e]=(Math.random()*2-1)*r**3}}return r}function mr(e,t,n,r){let i=e.createConvolver();i.buffer=pr(e,n);let a=e.createGain();return a.gain.value=r,i.connect(a).connect(t),i}var hr=1e-4,gr=.01;function _r(e){let t=null,n=null,r=(e,n,r,i,a)=>{t??=mr(e,n,te,ne);let o=e.createGain();return o.gain.setValueAtTime(hr,a),o.gain.exponentialRampToValueAtTime(r,a+gr),o.gain.exponentialRampToValueAtTime(hr,a+i),o.connect(n),o.connect(t),o};return()=>{let{context:t,sfx:i}=e;if(!t||!i)return;let a=t.currentTime,o=a+I+.05,s=t.createOscillator();s.type=`sawtooth`,s.frequency.setValueAtTime(55,a),s.frequency.exponentialRampToValueAtTime(38.5,a+I);let c=t.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(420,a),c.frequency.exponentialRampToValueAtTime(120,a+I),s.connect(c).connect(r(t,i,F,I,a)),s.start(a),s.stop(o),n??=rr(t);let l=t.createBufferSource();l.buffer=n;let u=t.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(500,a),u.frequency.exponentialRampToValueAtTime(80,a+I/3),l.connect(u).connect(r(t,i,ee,I/3,a)),l.start(a),l.stop(o)}}var vr=1e-4,yr=.012;function br(e){return(t,n)=>{let{context:r,sfx:i}=e;if(!r||!i)return;let a=r.currentTime,o=a+Me,s=440*(ke/440)**t,c=Ae+(je-Ae)*t,l=r.createGain();l.gain.setValueAtTime(vr,a),l.gain.exponentialRampToValueAtTime(c,a+yr),l.gain.exponentialRampToValueAtTime(vr,o);let u=r.createStereoPanner();u.pan.value=n*Pe,l.connect(u).connect(i);for(let[e,t]of[[1,1],[2,Ne]]){let n=r.createOscillator();n.type=`sine`,n.frequency.value=s*e;let i=r.createGain();i.gain.value=t,n.connect(i).connect(l),n.start(a),n.stop(o+.05)}}}var xr=1e-4,Sr=.02,Cr=.3;function wr(e){return t=>{let{context:n,sfx:r}=e;if(!n||!r)return;let i=n.currentTime,a=i+800/1e3*xe,o=n.createGain();o.gain.setValueAtTime(xr,i),o.gain.exponentialRampToValueAtTime(be,i+Sr),o.gain.exponentialRampToValueAtTime(xr,a);let s=n.createGain();s.gain.value=.75;let c=n.createOscillator();c.frequency.value=18;let l=n.createGain();l.gain.value=.25,c.connect(l).connect(s.gain),s.connect(o).connect(r);for(let[e,r]of[[1,1],[2,Cr]]){let o=n.createOscillator();o.type=`sine`;let[c,l]=t?[ye,480]:[480,ye];o.frequency.setValueAtTime(c*e,i),o.frequency.exponentialRampToValueAtTime(l*e,a);let u=n.createGain();u.gain.value=r,o.connect(u).connect(s),o.start(i),o.stop(a+.05)}c.start(i),c.stop(a+.05)}}var Tr=1e-4,Er=.008;function Dr(e){let t=null,n=0,r=_r(e),i=fr(e),a=wr(e),o=br(e),s={thud:0,click:0,chime:0,tick:0,smash:0,dock:0,crack:0,rattle:0,whooshDown:0,whooshUp:0,knock:0,blockThud:0,blockDrop:0,ping:0},c=(t,n,r,i)=>{let a=t.createGain();return a.gain.setValueAtTime(Tr,i),a.gain.exponentialRampToValueAtTime(Math.max(n,Tr),i+Er),a.gain.exponentialRampToValueAtTime(Tr,i+r),a.connect(e.sfx),a},g=(t,n,r,i,a=0,o=n)=>{let{context:s,sfx:l}=e;if(!s||!l)return;let u=s.currentTime+a,d=s.createOscillator();d.type=t,d.frequency.setValueAtTime(n,u),d.frequency.exponentialRampToValueAtTime(o,u+i),d.connect(c(s,r,i,u)),d.start(u),d.stop(u+i+.05)},_=(n,r,i,a,o=0,s=0)=>{let{context:l,sfx:u}=e;if(!l||!u)return;t??=rr(l);let d=l.currentTime+o,f=l.createBufferSource();f.buffer=t;let p=l.createBiquadFilter();p.type=`lowpass`,p.frequency.setValueAtTime(n,d),p.frequency.exponentialRampToValueAtTime(r,d+a),f.connect(p).connect(c(l,i,a,d)),f.start(d,s*t.duration*.9),f.stop(d+a+.05)};return{asked:s,ping(e,t){s.ping++,o(e,t)},thud(e){let t=performance.now();if(t-n<120)return;n=t,s.thud++;let r=l*Math.min(1,Math.max(.15,e));g(`triangle`,170,r,u,0,85),_(680,170,r*2,u/2)},click(){s.click++,g(`triangle`,d,f,.05),g(`sine`,d/2,f,.09,.03)},chime(){s.chime++,p.forEach((e,t)=>{let n=t*m;g(`sine`,e,h,1.1,n),g(`sine`,e*2,h/4,.6,n)})},tick(){s.tick++,g(`sine`,x,S,C)},dock(){s.dock++,r()},crack(e){s.crack++,i.crack(e)},rattle(e){s.rattle++,i.rattle(e)},whooshDown(){s.whooshDown++,a(!0)},whooshUp(){s.whooshUp++,a(!1)},knock(e){s.knock++;let t=ge*e;g(`triangle`,260,t,_e,0,260*he),_(1560,520,t,_e/2)},blockThud(e){s.blockThud++;let t=Te*e;g(`triangle`,190,t,R,0,190*we),_(760,190,t,R)},blockDrop(e){s.blockDrop++;let t=Ee*e;g(`sawtooth`,110,t,B,0,110*z),_(660,220,t*2,B)},smash(){s.smash++,_(w,T,E,D),g(`sawtooth`,130,O,k,0,65);let e=D/2;for(let t=0;t<10;t++){let n=1-t/10,r=t%2?P:N;_(r,r/2,j*n,M,e,t*.37%1),e+=A*(t%3==1?1.6:t%3?.7:1)}}}}function Or(e){let t=e,n=$n(),r=cr(n),i=()=>{n.setSfxOn(t.sound),n.setMusicOn(t.music),r.setPlaying(t.music)};return i(),{sounds:Dr(n),roll:lr(n),creak:er(n),scrape:ir(n),haptics:nr(()=>t.vibration),set(e){t=e,i()}}}function kr(e,t){try{let n=localStorage.getItem(e);if(!n)return null;let r=JSON.parse(n);return r.version!==t||typeof r.values!=`object`||r.values===null?null:r.values}catch{return null}}function Ar(e,t,n){try{localStorage.setItem(e,JSON.stringify({version:t,values:n}))}catch{}}function jr(){return kr(Mn.debug,Nn.debug)?.on===!0}function Mr(e){Ar(Mn.debug,Nn.debug,{on:e})}function Nr(){let e=new URL(window.location.href),t=e.searchParams.get(qn);if(t===null||(e.searchParams.delete(qn),history.replaceState(history.state,``,e),t!==`true`&&t!==`false`))return jr();let n=t===`true`;return Mr(n),n}var Pr=Nr();function Fr(e){return Pr?e.debug:e.normal}function Ir(){Mr(!Pr)}var Lr={version:1,id:`001`,name:`First Light`,grid:[`####################`,`#S.....#...........#`,`#......#...........#`,`#......#....####...#`,`#......#....#..#...#`,`#...........#..#...#`,`#...........#..#...#`,`#######.....#..#...#`,`#...........#....E.#`,`#...........#......#`,`####################`],switches:[],gates:[],movers:[],tips:[`Hold the phone at reading distance.`,`Look through the screen, as if at something far behind it.`,`Make the two dots into three.`,`Walls rise towards you; the floor is further away.`]},Rr={version:1,id:`002`,name:`Winding Way`,grid:[`####################`,`#S.#.....#.....#...#`,`#..#.....#.....#.E.#`,`#..#..#..#..#..#...#`,`#..#..#..#..#..#...#`,`#..#..#..#..#..#...#`,`#..#..#..#..#..#...#`,`#..#..#..#..#..#...#`,`#.....#.....#......#`,`#.....#.....#......#`,`####################`],switches:[],gates:[],movers:[],tips:[`Make the two dots into three.`,`Corridors are the low, far parts. Follow them.`,`Lost the picture? Stop, look at the dots, relax your eyes again.`]},zr={version:1,id:`003`,name:`Dark Hollows`,idea:`pits`,grid:[`####################`,`#S....oo...........#`,`#.....oo....ooo....#`,`#.....oo....ooo....#`,`#...........ooo....#`,`#..ooo......ooo..oo#`,`#..ooo...........oo#`,`#........oo........#`,`#oo......oo.....E..#`,`#oo......oo........#`,`####################`],switches:[],gates:[],movers:[],tips:[]},Br={version:1,id:`004`,name:`High Road`,idea:`ramps`,grid:[`####################`,`#S....#============#`,`#.....#============#`,`#.....#==########==#`,`#.....#==#......#==#`,`#.....#==#......#==#`,`#.....#^^#..E...#^^#`,`#........#......#..#`,`#........#.........#`,`#........#.........#`,`####################`],switches:[],gates:[],movers:[],tips:[`The middle height is a platform. Roll up the slope to get onto it.`]},Vr={version:1,id:`005`,name:`Sinking Wall`,idea:`switches`,grid:[`####################`,`#S.......#.........#`,`#........#.........#`,`#........#..####...#`,`#####....#..#......#`,`#...#.......#..E...#`,`#...#.......#......#`,`#........#..####...#`,`#........#.........#`,`#........#.........#`,`####################`],switches:[{at:[2,6],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[9,5],[9,6]],open:!1}],movers:[],tips:[`Roll over the small bump. It sinks a wall somewhere.`]},Hr={version:1,id:`006`,name:`Two Keys`,idea:`switches`,grid:[`####################`,`#S.....#...........#`,`#..................#`,`#..................#`,`#......#...........#`,`#......#############`,`#......#....#......#`,`#...............E..#`,`#..................#`,`#......#....#......#`,`####################`],switches:[{at:[2,8],toggles:[`g1`,`g2`]},{at:[14,2],toggles:[`g2`,`g3`]}],gates:[{id:`g1`,cells:[[7,2],[7,3]],open:!1},{id:`g2`,cells:[[7,7],[7,8]],open:!0},{id:`g3`,cells:[[12,7],[12,8]],open:!1}],movers:[],tips:[`A bump can sink one wall and raise another.`]},Ur={version:1,id:`007`,name:`Ferry`,idea:`movers`,grid:[`####################`,`#S....ooooooo......#`,`#.....ooooooo......#`,`#.....ooooooo......#`,`#.....ooooooo......#`,`##############.....#`,`#.....oooooooo.....#`,`#..E..oooooooo.....#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[6,1],to:[10,1],size:[3,4],height:`floor`},{id:`m2`,from:[11,6],to:[6,6],size:[3,3],height:`floor`}],tips:[`Wait for the sliding slab, roll onto it and stop. It carries you across.`]},Wr={version:1,id:`008`,name:`Phantom Run`,grid:[`####################`,`#S.oo..>===========#`,`#..oo..>===========#`,`#......>===========#`,`#......#############`,`#......#..oooooo...#`,`#..oo.....oooooo...#`,`#..oo.....oooooo.E.#`,`#......#..oooooo...#`,`#......#..oooooo...#`,`####################`],switches:[{at:[17,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[7,6],[7,7]],open:!1}],movers:[{id:`m1`,from:[10,6],to:[13,6],size:[3,3],height:`floor`}],tips:[]},Gr={version:1,id:`009`,name:`Stepping Stones`,idea:`ramps`,grid:[`####################`,`#S...oooooooooo....#`,`#....o======ooo....#`,`#....o======ooo....#`,`#....o==oo==ooo....#`,`#....o==oo==ooo.E..#`,`#....o==oo==ooo....#`,`#....>==oo====<....#`,`#....>==oo====<....#`,`#....oooooooooo....#`,`####################`],switches:[],gates:[],movers:[],tips:[`The raised path crosses the pits. Keep to the middle height.`]},Kr={version:1,id:`010`,name:`Upper Deck`,idea:`switches`,grid:[`####################`,`#=====oo======oo===#`,`#=====oo======oo===#`,`#=========oo=======#`,`#=========oo=======#`,`##^^################`,`#............#.....#`,`#...............E..#`,`#..................#`,`#S...........#.....#`,`####################`],switches:[{at:[17,3],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[13,7],[13,8]],open:!1}],movers:[],tips:[`Bumps work up on platforms too.`]},qr={version:1,id:`011`,name:`High Ferry`,idea:`movers`,grid:[`####################`,`#S...#===oooooo====#`,`#....>===oooooo====#`,`#....>===oooooo====#`,`#....#===oooooo====#`,`################^^##`,`#.....oooooooo.....#`,`#..E..oooooooo.....#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[9,2],to:[12,2],size:[3,3],height:`platform`},{id:`m2`,from:[11,7],to:[6,7],size:[3,3],height:`floor`}],tips:[`A slab at the middle height is boarded from a platform.`]},Jr={version:1,id:`012`,name:`Round Trip`,idea:`movers`,grid:[`####################`,`#S....oooooooo.....#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`##..################`,`#.....oooooooo.....#`,`#.....oooooooo..E..#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`####################`],switches:[{at:[16,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[2,5],[3,5]],open:!1}],movers:[{id:`m1`,from:[6,1],to:[11,1],size:[3,4],height:`floor`},{id:`m2`,from:[6,7],to:[11,7],size:[3,3],height:`floor`}],tips:[`A slab that took you over will bring you back.`]},Yr={version:1,id:`013`,name:`Four Rooms`,idea:`switches`,grid:[`####################`,`#S.......#.........#`,`#..................#`,`#..................#`,`#........#.........#`,`####..##############`,`#........#.........#`,`#..............E...#`,`#..................#`,`#........#.........#`,`####################`],switches:[{at:[2,3],toggles:[`ac`]},{at:[14,2],toggles:[`cd`,`ac`]},{at:[2,8],toggles:[`ab`]}],gates:[{id:`ab`,cells:[[9,2],[9,3]],open:!1},{id:`cd`,cells:[[9,7],[9,8]],open:!1},{id:`ac`,cells:[[4,5],[5,5]],open:!1}],movers:[],tips:[`A bump may close a wall you opened. Some need a second press.`]},Xr={version:1,id:`014`,name:`Island Stop`,idea:`switches`,grid:[`####################`,`#S....oooooooooo...#`,`#.....oooooooooo...#`,`#.....oooooooooo...#`,`#.....ooo...oooo...#`,`#.....ooo...oooo...#`,`#.....ooo...oooo...#`,`#.....oooooooooo...#`,`#.....oooooooooo.E.#`,`#.....oooooooooo...#`,`####################`],switches:[{at:[10,5],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[16,5],[17,5],[18,5]],open:!1}],movers:[{id:`m1`,from:[6,1],to:[13,1],size:[3,3],height:`floor`}],tips:[`You can step off a slab partway, onto ground beside its track.`]},Zr={version:1,id:`015`,name:`Night Watch`,grid:[`####################`,`#S.....#===ooooo===#`,`#......>===ooooo===#`,`#..oo..>===ooooo===#`,`#..oo..#===ooooo===#`,`################^^##`,`#......ooooooo.....#`,`#..E...ooooooo.....#`,`#......ooooooo.....#`,`#......ooooooo.....#`,`####################`],switches:[{at:[17,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[14,6],[14,7],[14,8],[14,9]],open:!1}],movers:[{id:`m1`,from:[11,2],to:[13,2],size:[3,3],height:`platform`},{id:`m2`,from:[11,7],to:[7,7],size:[3,3],height:`floor`}],tips:[]},Qr={version:1,id:`016`,name:`Phantom Deep`,grid:[`####################`,`#......#====#......#`,`#......>====<......#`,`#......>====<......#`,`#S.....#====#......#`,`##..#########..#####`,`#.....oooooo...#...#`,`#.....oooooo.....E.#`,`#.....oooooo.......#`,`#.....oooooo...#...#`,`####################`],switches:[{at:[2,2],toggles:[`db`]},{at:[16,2],toggles:[`bf`,`fe`]},{at:[2,8],toggles:[`ac`,`db`]}],gates:[{id:`ac`,cells:[[2,5],[3,5]],open:!1},{id:`db`,cells:[[13,2],[13,3]],open:!1},{id:`bf`,cells:[[13,5],[14,5]],open:!1},{id:`fe`,cells:[[15,7],[15,8]],open:!0}],movers:[{id:`m1`,from:[6,7],to:[9,7],size:[3,3],height:`floor`}],tips:[]},$r={version:1,id:`017`,name:`First Lift`,idea:`lifts`,grid:[`####################`,`#.....#========ooo##`,`#.S...#========ooo##`,`#.....#========ooo##`,`#.....#===#####....#`,`#.....#===#####....#`,`#......ooo#####....#`,`#......ooo#####.E..#`,`#......ooo#####....#`,`#......########....#`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[7,6],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[15,1],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],tips:[`A square with a dot is a lift. Roll fully onto it and stop: it carries you up.`]},ei={version:1,id:`018`,name:`Rising Bridge`,idea:`lifts`,grid:[`####################`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`#.S..ooo....ooo..E.#`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`#....ooo....ooo....#`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[5,4],size:[3,3],low:`pit`,high:`floor`,mode:`auto`,starts:`high`},{id:`l2`,at:[12,4],size:[3,3],low:`pit`,high:`floor`,mode:`auto`,starts:`low`}],tips:[`Some lifts sink into the pit. Cross while one is up, or ride it down and back.`]},ti={version:1,id:`019`,name:`Raise It`,idea:`lifts`,grid:[`####################`,`#....ooo===========#`,`#.E..ooo===========#`,`#....ooo===========#`,`#....########======#`,`#############======#`,`#.S..ooo.....======#`,`#....ooo.....ooo####`,`#....ooo.....ooo####`,`#....ooo.....ooo####`,`####################`],switches:[{at:[2,8],toggles:[`l1`]},{at:[11,7],toggles:[`l2`]}],gates:[],movers:[],lifts:[{id:`l1`,at:[5,7],size:[3,3],low:`pit`,high:`floor`,mode:`switch`,starts:`low`},{id:`l2`,at:[13,7],size:[3,3],low:`floor`,high:`platform`,mode:`switch`,starts:`low`},{id:`l3`,at:[5,1],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],tips:[`A bump can send a lift. It ticks, then moves: roll on quickly to ride it.`]},ni={version:1,id:`020`,name:`Deep Shaft`,idea:`lifts`,grid:[`####################`,`#....===ooo====#####`,`#.S..===ooo====#####`,`#....===ooo====#####`,`#....===ooo====ooo##`,`#....===ooo====ooo##`,`#....===ooo====ooo##`,`#....ooo###====....#`,`#....ooo###====.E..#`,`#....ooo###====....#`,`####################`],switches:[{at:[12,5],toggles:[`l3`]}],gates:[],movers:[],lifts:[{id:`l1`,at:[5,7],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[8,1],size:[3,3],low:`pit`,high:`platform`,mode:`auto`,starts:`low`},{id:`l3`,at:[15,4],size:[3,3],low:`floor`,high:`platform`,mode:`switch`,starts:`high`}],tips:[`A lift can sink right into the pit. Step on only when it is level with you.`]},ri={version:1,id:`021`,name:`Climb and Cross`,idea:`lifts`,grid:[`####################`,`#=========ooo======#`,`#=========ooo======#`,`#=========ooo======#`,`#=========ooo#ooo###`,`##^^######ooo#ooo###`,`#.........ooo#ooo###`,`#.........ooo#.....#`,`#.S.......ooo#..E..#`,`#.........ooo#.....#`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[10,1],size:[3,3],low:`pit`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[14,4],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],tips:[]},ii={version:1,id:`022`,name:`Lift and Gate`,idea:`lifts`,grid:[`####################`,`#==================#`,`#==================#`,`#==================#`,`#########===########`,`#........ooo#......#`,`#........ooo#......#`,`#........ooo#...E..#`,`#.S................#`,`#..................#`,`####################`],switches:[{at:[6,6],toggles:[`l1`]},{at:[8,2],toggles:[`g1`,`l1`]}],gates:[{id:`g1`,cells:[[12,8],[12,9]],open:!1}],movers:[],lifts:[{id:`l1`,at:[9,5],size:[3,3],low:`floor`,high:`platform`,mode:`switch`,starts:`low`}],tips:[`A bump can move a lift and a wall together.`]},ai={version:1,id:`023`,name:`Ferry Lift`,idea:`lifts`,grid:[`####################`,`#....ooo==oooooo===#`,`#.S..ooo==oooooo===#`,`#....ooo==oooooo===#`,`#....###########ooo#`,`#....###########ooo#`,`################ooo#`,`#.....oooooo.......#`,`#.E...oooooo.......#`,`#.....oooooo.......#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[10,1],to:[13,1],size:[3,3],height:`platform`},{id:`m2`,from:[9,7],to:[6,7],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[5,1],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[16,4],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],tips:[]},oi={version:1,id:`024`,name:`Phantom Rise`,grid:[`####################`,`#......ooo===ooo===#`,`#.S....ooo===ooo===#`,`#......ooo===ooo===#`,`#......###===ooo===#`,`#############ooo^^##`,`#...#...oooooo.....#`,`#.E.#...oooooo.....#`,`#.......oooooo.....#`,`#.......######.....#`,`####################`],switches:[{at:[4,3],toggles:[`l1`,`g1`]},{at:[17,8],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[4,8],[4,9]],open:!0}],movers:[{id:`m1`,from:[11,6],to:[8,6],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[7,1],size:[3,3],low:`floor`,high:`platform`,mode:`switch`,starts:`low`},{id:`l2`,at:[13,1],size:[3,3],low:`pit`,high:`platform`,mode:`auto`,starts:`low`}],tips:[]},si={version:1,id:`025`,name:`First Beat`,idea:`pistons`,grid:[`####################`,`#.....##.....##....#`,`#.S...##.....##....#`,`#.....##.....##....#`,`#..................#`,`#..................#`,`#.....##.....##....#`,`#.....##.....##..E.#`,`#.....##.....##....#`,`#.....##.....##....#`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`p1`,at:[6,4],size:2,top:`wall`,down:4,up:1,phase:0},{id:`p2`,at:[13,4],size:2,top:`wall`,down:4,up:1,phase:5}],tips:[`A round post with a cross is a piston. Wait until it sinks, then roll over it.`]},ci={version:1,id:`026`,name:`Wave`,idea:`pistons`,grid:[`####################`,`#..................#`,`#.S................#`,`#...############...#`,`################...#`,`#..................#`,`#..................#`,`#...################`,`#.E.################`,`#...################`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`a1`,at:[4,1],size:2,top:`wall`,down:4,up:.5,phase:6},{id:`a2`,at:[6,1],size:2,top:`wall`,down:4,up:.5,phase:5},{id:`a3`,at:[8,1],size:2,top:`wall`,down:4,up:.5,phase:4},{id:`a4`,at:[10,1],size:2,top:`wall`,down:4,up:.5,phase:3},{id:`a5`,at:[12,1],size:2,top:`wall`,down:4,up:.5,phase:2},{id:`a6`,at:[14,1],size:2,top:`wall`,down:4,up:.5,phase:1},{id:`b1`,at:[14,5],size:2,top:`wall`,down:4,up:.5,phase:6},{id:`b2`,at:[12,5],size:2,top:`wall`,down:4,up:.5,phase:5},{id:`b3`,at:[10,5],size:2,top:`wall`,down:4,up:.5,phase:4},{id:`b4`,at:[8,5],size:2,top:`wall`,down:4,up:.5,phase:3},{id:`b5`,at:[6,5],size:2,top:`wall`,down:4,up:.5,phase:2},{id:`b6`,at:[4,5],size:2,top:`wall`,down:4,up:.5,phase:1}],tips:[`Pistons in a row rise one after another. Follow the gap as it moves along.`]},li={version:1,id:`027`,name:`Piston Lift`,idea:`pistons`,grid:[`####################`,`#....###====###....#`,`#.S..###====###....#`,`#....###====###....#`,`#.......====.......#`,`#.......====.......#`,`#.......====.......#`,`#....###====###....#`,`#....###====###..E.#`,`#....###====###....#`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`p1`,at:[5,4],size:3,top:`platform`,down:3,up:0,phase:0},{id:`p2`,at:[12,4],size:3,top:`platform`,down:3,up:0,phase:2}],tips:[`Some pistons pause briefly at the middle height, going up and coming down. Roll off straight onto the deck before it rises on.`]},ui={version:1,id:`028`,name:`Upper Beat`,idea:`pistons`,grid:[`####################`,`#==================#`,`#==================#`,`#^^##############^^#`,`#....##########....#`,`#....##########....#`,`#.S..###########..##`,`#....###########..##`,`#....##########..E.#`,`#....##########....#`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`p1`,at:[5,1],size:2,top:`wall`,down:2.5,up:.5,phase:4.5},{id:`p2`,at:[9,1],size:2,top:`wall`,down:2.5,up:.5,phase:3},{id:`p3`,at:[13,1],size:2,top:`wall`,down:2.5,up:.5,phase:1.5},{id:`p4`,at:[16,6],size:2,top:`wall`,down:3,up:1,phase:0}],tips:[]},di={version:1,id:`029`,name:`Gate Rhythm`,idea:`pistons`,grid:[`####################`,`#..................#`,`#.S................#`,`#....##########....#`,`#....##########....#`,`###############....#`,`#....##########..###`,`#....##########..###`,`#.E..............###`,`#................###`,`####################`],switches:[{at:[17,3],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[8,8],[9,8],[8,9],[9,9]],open:!1}],movers:[],pistons:[{id:`p1`,at:[6,1],size:2,top:`wall`,down:3,up:1,phase:0},{id:`p2`,at:[10,1],size:2,top:`wall`,down:3,up:1,phase:2},{id:`p3`,at:[15,6],size:2,top:`wall`,down:3,up:1,phase:4},{id:`p4`,at:[12,8],size:2,top:`wall`,down:3,up:1,phase:6}],tips:[]},fi={version:1,id:`030`,name:`Piston and Lift`,idea:`pistons`,grid:[`####################`,`#....###====ooo....#`,`#.S..###====ooo....#`,`#....###====ooo....#`,`#.......====###....#`,`#.......====####..##`,`#.......====####..##`,`#....###====###....#`,`#....###====###..E.#`,`#....###====###....#`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[12,1],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],pistons:[{id:`p1`,at:[5,4],size:3,top:`platform`,down:3,up:0,phase:0},{id:`p2`,at:[16,5],size:2,top:`wall`,down:3,up:1,phase:0}],tips:[`Pistons and lifts meet like any ground: ride the piston up, then take the lift down.`]},pi={version:1,id:`031`,name:`Ferry Beat`,idea:`pistons`,grid:[`####################`,`#...################`,`#.S.################`,`#........oooooo...##`,`#........oooooo...##`,`#........oooooo...##`,`#...###########..###`,`#...###########..###`,`#...#########....E.#`,`#...#########......#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[9,3],to:[12,3],size:[3,3],height:`floor`}],pistons:[{id:`p1`,at:[4,3],size:3,top:`wall`,down:3,up:1,phase:0},{id:`p2`,at:[15,6],size:2,top:`wall`,down:3,up:1,phase:3}],tips:[]},mi={version:1,id:`032`,name:`Phantom Pulse`,grid:[`####################`,`#........ooo...>===#`,`#.E......ooo...>===#`,`#........ooo...>===#`,`#################==#`,`#...#############==#`,`#...#########======#`,`#.S..........======#`,`#............======#`,`#............======#`,`####################`],switches:[{at:[14,7],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[4,1],[4,2],[4,3]],open:!1}],movers:[],lifts:[{id:`l1`,at:[9,1],size:[3,3],low:`pit`,high:`floor`,mode:`auto`,starts:`high`}],pistons:[{id:`p1`,at:[5,7],size:3,top:`wall`,down:3,up:1,phase:0},{id:`p2`,at:[10,7],size:3,top:`platform`,down:3,up:0,phase:1},{id:`p3`,at:[17,4],size:2,top:`wall`,down:2.5,up:.5,phase:2}],tips:[]},hi={version:1,id:`033`,name:`Underpass`,idea:`tunnels`,grid:[`####################`,`#.......====.......#`,`#.S.....====.......#`,`#.......====.......#`,`#.......====.......#`,`#.......====.......#`,`#.......====.....E.#`,`#.......====.......#`,`#.......====.......#`,`#.......====.......#`,`####################`],switches:[],gates:[],movers:[],tunnels:[{id:`t1`,at:[8,4],size:[4,3],axis:`EW`}],tips:[`Slots along a platform mark a tunnel under it. Roll in from the floor: the marble goes under, seen through the slots, and comes out the far end.`]},gi={version:1,id:`034`,name:`Over and Under`,idea:`tunnels`,grid:[`####################`,`#.S....>===#########`,`#......>===#########`,`########===#########`,`#.......===........#`,`#..E....===........#`,`#.......===........#`,`########===<.......#`,`########===<.......#`,`###########........#`,`####################`],switches:[],gates:[],movers:[],tunnels:[{id:`t1`,at:[8,4],size:[3,3],axis:`EW`}],tips:[`A tunnel's top is ordinary ground. Cross over it first, then find the way back in underneath.`]},_i={version:1,id:`035`,name:`Wrong Burrow`,idea:`tunnels`,grid:[`####################`,`#......======......#`,`#.S....======......#`,`#......======......#`,`#......======......#`,`#......======#######`,`#......======......#`,`#......======....E.#`,`#......======......#`,`#......======......#`,`####################`],switches:[],gates:[],movers:[],tunnels:[{id:`t1`,at:[7,2],size:[6,2],axis:`EW`},{id:`t2`,at:[7,7],size:[6,2],axis:`EW`}],tips:[`Follow the slots with your eyes before you roll in: they show where a tunnel comes out.`]},vi={version:1,id:`036`,name:`Figure Eight`,idea:`tunnels`,grid:[`####################`,`#S.>===######===<..#`,`#..>===######===<..#`,`####===######===#..#`,`#...===..#...===...#`,`#...===..#.E.===...#`,`#...===..#...===...#`,`#..#===..####===####`,`#..>===.....>===####`,`#..>===.....>===####`,`####################`],switches:[],gates:[],movers:[],tunnels:[{id:`t1`,at:[4,4],size:[3,3],axis:`EW`},{id:`t2`,at:[13,4],size:[3,3],axis:`EW`}],tips:[]},yi={version:1,id:`037`,name:`Hidden Door`,idea:`tunnels`,grid:[`####################`,`#......>===#########`,`#......>===#########`,`#.......===........#`,`#.......===....E...#`,`#.......===........#`,`#.......===#########`,`#.......===#.......#`,`#.S.....===<.......#`,`#.......===<.......#`,`####################`],switches:[{at:[15,8],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[11,3],[11,4],[11,5]],open:!1}],movers:[],tunnels:[{id:`t1`,at:[8,3],size:[3,3],axis:`EW`}],tips:[`A wall in a tunnel's mouth can sink like any other. Find the bump that opens it.`]},bi={version:1,id:`038`,name:`Lift Burrow`,idea:`tunnels`,grid:[`####################`,`#......#......######`,`#....E.#....S.######`,`#.vv...#......######`,`#================###`,`#================###`,`#================###`,`########......ooo###`,`########......ooo###`,`########......ooo###`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[14,7],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],tunnels:[{id:`t1`,at:[8,4],size:[3,3],axis:`NS`}],tips:[]},xi={version:1,id:`039`,name:`Burrow Beat`,idea:`tunnels`,grid:[`####################`,`#........###.......#`,`#.....S..###..E....#`,`#........###....vv.#`,`#==========ooooo===#`,`#==========ooooo===#`,`#==========ooooo===#`,`##...####^^#########`,`##.........#########`,`##.........#########`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[11,4],to:[13,4],size:[3,3],height:`platform`}],pistons:[{id:`p1`,at:[6,8],size:2,top:`wall`,down:4,up:1,phase:0}],tunnels:[{id:`t1`,at:[2,4],size:[3,3],axis:`NS`}],tips:[]},Si={version:1,id:`040`,name:`Phantom Burrow`,grid:[`####################`,`#......#.....#######`,`#....S.#...E.#######`,`#......#.....#######`,`#============oooo==#`,`#============oooo==#`,`#============oooo==#`,`#....^^#...##...ooo#`,`#......#........ooo#`,`#......#........ooo#`,`####################`],switches:[{at:[2,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[13,7],[13,8],[13,9]],open:!1}],movers:[{id:`m1`,from:[13,4],to:[15,4],size:[2,3],height:`platform`}],lifts:[{id:`l1`,at:[16,7],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],pistons:[{id:`p1`,at:[11,8],size:2,top:`wall`,down:4,up:1,phase:0}],tunnels:[{id:`t1`,at:[2,4],size:[3,3],axis:`NS`},{id:`t2`,at:[8,4],size:[3,3],axis:`NS`}],tips:[]},Ci={version:1,id:`041`,name:`First Crack`,idea:`crumbling`,grid:[`####################`,`#.......oooo.......#`,`#.S.....oooo.......#`,`#.......oooo.......#`,`#..................#`,`#..................#`,`#..................#`,`#.......oooo.......#`,`#.......oooo....E..#`,`#.......oooo.......#`,`####################`],switches:[],gates:[],movers:[],crumbles:[{id:`c1`,at:[8,4],size:[2,3]},{id:`c2`,at:[10,4],size:[2,3]}],tips:[`Cracked paving crumbles. Once you roll off it, it dips and falls away: cross it only once.`]},wi={version:1,id:`042`,name:`Forked Path`,idea:`crumbling`,grid:[`####################`,`#.....oooooooo######`,`#.....oooo....######`,`#.....oooo....######`,`#...........oo######`,`#..S........oo.....#`,`#.....oooo.........#`,`#.....oooo.......E.#`,`#.....oooooooo.....#`,`#.....oooooooo.....#`,`####################`],switches:[],gates:[],movers:[],crumbles:[{id:`c1`,at:[6,4],size:[2,2]},{id:`c2`,at:[8,4],size:[2,2]},{id:`c3`,at:[10,4],size:[2,2]},{id:`c4`,at:[10,2],size:[2,2]},{id:`c5`,at:[12,2],size:[2,2]},{id:`c6`,at:[10,6],size:[2,2]},{id:`c7`,at:[12,6],size:[2,2]}],tips:[`Look before you cross: tiles fall away behind you, so take the path that leads on.`]},Ti={version:1,id:`043`,name:`Switchback`,idea:`crumbling`,grid:[`####################`,`#..................#`,`#..................#`,`#..#...............#`,`#..#oooooo..ooooooo#`,`#..#oooooo..ooooooo#`,`#..#.........#.....#`,`#..#...............#`,`#.......S.......E..#`,`#............#.....#`,`####################`],switches:[{at:[15,2],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[13,7],[13,8]],open:!1},{id:`g2`,cells:[[3,1],[3,2]],open:!1}],movers:[],crumbles:[{id:`c1`,at:[10,4],size:[2,2]}],tips:[`A bump beyond a crumbling bridge: the bridge will be gone, so look for another way back.`]},Ei={version:1,id:`044`,name:`Brittle Road`,idea:`crumbling`,grid:[`####################`,`#=======ooooooooooo#`,`#=======ooooooooooo#`,`#===oo==oooo===oooo#`,`#===oo===========oo#`,`#o^^oo===========oo#`,`#....#ooooooooo^^oo#`,`#....#.............#`,`#.S..#..E..........#`,`#....#.............#`,`####################`],switches:[{at:[13,3],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[11,7],[11,8],[11,9]],open:!1}],movers:[],crumbles:[{id:`c1`,at:[4,1],size:[4,2]},{id:`c2`,at:[6,3],size:[2,3]},{id:`c3`,at:[8,4],size:[4,2]},{id:`c4`,at:[15,4],size:[2,2]}],tips:[]},Di={version:1,id:`045`,name:`Two Returns`,idea:`crumbling`,grid:[`####################`,`#.....#....#.......#`,`#..................#`,`#..................#`,`#o..oooo..oo..ooooo#`,`#o..oooo..oo..ooooo#`,`#.............##...#`,`#..................#`,`#..S.............E.#`,`#.............##...#`,`####################`],switches:[{at:[2,2],toggles:[`g1`,`gA`]},{at:[16,2],toggles:[`g2`,`gB`]}],gates:[{id:`gA`,cells:[[6,2],[6,3]],open:!1},{id:`gB`,cells:[[11,2],[11,3]],open:!1},{id:`g1`,cells:[[14,7],[14,8]],open:!1},{id:`g2`,cells:[[15,7],[15,8]],open:!1}],movers:[],crumbles:[{id:`c1`,at:[2,4],size:[2,2]},{id:`c2`,at:[12,4],size:[2,2]}],tips:[]},Oi={version:1,id:`046`,name:`Lift and Leave`,idea:`crumbling`,grid:[`####################`,`#...#==============#`,`#.S.#==============#`,`#...#==============#`,`#....ooo######ooo###`,`#....ooo######ooo###`,`#....ooo######ooo###`,`#...####...........#`,`#........E.........#`,`#...........#......#`,`####################`],switches:[{at:[8,2],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[12,7],[12,8]],open:!1},{id:`g2`,cells:[[7,8],[7,9]],open:!1}],movers:[],lifts:[{id:`l1`,at:[5,4],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[14,4],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],crumbles:[{id:`c1`,at:[4,4],size:[1,3]}],tips:[]},ki={version:1,id:`047`,name:`Ferry Ruins`,idea:`crumbling`,grid:[`####################`,`#.....##oooooooo...#`,`#.....##oooooooo...#`,`#.....##oooooooo...#`,`#...........oooo...#`,`#.S.........oooo.E.#`,`#.....##oooooooo...#`,`#.....##oooooooo...#`,`#.....##oooooooo...#`,`#.....##oooooooo...#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[12,3],to:[14,3],size:[2,3],height:`floor`}],pistons:[{id:`p1`,at:[6,4],size:2,top:`wall`,down:4,up:1,phase:0}],crumbles:[{id:`c1`,at:[8,4],size:[2,2]},{id:`c2`,at:[10,4],size:[2,2]}],tips:[]},Ai={version:1,id:`048`,name:`Phantom Ruins`,grid:[`####################`,`#.....=============#`,`#..E..=============#`,`#.....====####oo===#`,`##..##====####oo^^##`,`#.....====....oo...#`,`#.....====....oo...#`,`#.S...^^###........#`,`#.........#........#`,`#.........#...oo...#`,`####################`],switches:[{at:[17,8],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[2,4],[3,4]],open:!1},{id:`g2`,cells:[[16,5],[17,5]],open:!1}],movers:[],tunnels:[{id:`t1`,at:[6,5],size:[4,2],axis:`EW`}],crumbles:[{id:`c1`,at:[14,7],size:[2,2]}],tips:[]},ji={version:1,id:`049`,name:`First Stroke`,idea:`crumbling`,grid:[`#######################`,`#oooooo..............##`,`#oooooo..............##`,`#==oooo..o..oooo..o..##`,`#===oo............o..##`,`#===oo............o..##`,`#==oooo..oooo..o..o..##`,`#==ooo...oooo..o..o..##`,`#==ooo...oooo..o..o..##`,`#==oooo..oooo..o..o...#`,`#==<......S....oooo.E.#`,`#==<...........oooo...#`,`#######################`],switches:[{at:[2,3],toggles:[`d1`,`g1`]},{at:[6,7],toggles:[`d2`]},{at:[16,9],toggles:[`g1`]}],gates:[{id:`d1`,cells:[[19,3],[20,3]],open:!1},{id:`d2`,cells:[[19,4],[20,4]],open:!1},{id:`g1`,cells:[[7,9],[8,9]],open:!1},{id:`g2`,cells:[[12,1],[12,2]],open:!1}],movers:[{id:`m1`,from:[10,6],to:[10,8],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[4,4],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[16,3],size:[2,1]},{id:`c2`,at:[16,6],size:[2,1]},{id:`c3`,at:[13,6],size:[2,1]},{id:`c4`,at:[12,4],size:[1,2]},{id:`c5`,at:[15,1],size:[1,2]},{id:`c6`,at:[9,10],size:[1,2]},{id:`c7`,at:[10,3],size:[2,1]},{id:`c8`,at:[7,6],size:[2,1]},{id:`c9`,at:[9,1],size:[1,2]},{id:`c10`,at:[1,6],size:[2,1]},{id:`c11`,at:[6,4],size:[1,2]},{id:`c12`,at:[3,4],size:[1,2]},{id:`c13`,at:[18,1],size:[1,2]}],tips:[`The maze is bigger than the screen. Each bump opens one door to the exit; cracked bridges hold only once.`]},Mi={version:1,id:`050`,name:`Long Shadow`,idea:`crumbling`,grid:[`##########################`,`#===========<...........##`,`#===========<...........##`,`#==oooo==o==ovvo..o..o..##`,`#======oooooo==o.....o..##`,`#======oooooo==o.....o..##`,`#oooooo..o..oooo..o..o..##`,`#........oS..........o..##`,`#........o...........o..##`,`#..o..o..oooo..oooo..o...#`,`#..............oooo..o.E.#`,`#..............oooo..o...#`,`##########################`],switches:[{at:[8,6],toggles:[`d1`,`g1`]},{at:[7,3],toggles:[`d2`,`g2`]},{at:[6,5],toggles:[`g2`]}],gates:[{id:`d1`,cells:[[22,3],[23,3]],open:!1},{id:`d2`,cells:[[22,4],[23,4]],open:!1},{id:`g1`,cells:[[18,7],[18,8]],open:!1},{id:`g2`,cells:[[6,10],[6,11]],open:!1}],movers:[{id:`m1`,from:[15,10],to:[17,10],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[10,4],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[16,3],size:[2,1]},{id:`c2`,at:[15,7],size:[1,2]},{id:`c3`,at:[15,1],size:[1,2]},{id:`c4`,at:[18,4],size:[1,2]},{id:`c5`,at:[6,1],size:[1,2]},{id:`c6`,at:[19,6],size:[2,1]},{id:`c7`,at:[13,9],size:[2,1]},{id:`c8`,at:[7,9],size:[2,1]},{id:`c9`,at:[3,4],size:[1,2]},{id:`c10`,at:[4,9],size:[2,1]},{id:`c11`,at:[3,7],size:[1,2]},{id:`c12`,at:[3,10],size:[1,2]},{id:`c13`,at:[10,6],size:[2,1]},{id:`c14`,at:[10,3],size:[2,1]},{id:`c15`,at:[21,1],size:[1,2]}],tips:[]},Ni={version:1,id:`051`,name:`Split Level`,idea:`crumbling`,grid:[`##########################`,`#oooooooooooooooooo.....##`,`#oooooooooooooooooo.....##`,`#ooo..oooo==o==oooovvo..##`,`#.....oooo========o==o..##`,`#.....oooo========o==o..##`,`#..o..ooooooo==o==o==o..##`,`#............ooo=====o..##`,`#............ooo=====o..##`,`#..ooooooo..ooooooo^^o..##`,`#..o...S....oooo.....o..##`,`#..o........oooo.....o..##`,`#..oooo..o..oooo..o..o...#`,`#.................oooo.E.#`,`#.................oooo...#`,`##########################`],switches:[{at:[5,3],toggles:[`d1`,`g1`]},{at:[19,12],toggles:[`d2`]},{at:[14,3],toggles:[`d3`,`g2`]},{at:[11,3],toggles:[`g2`]}],gates:[{id:`d1`,cells:[[22,3],[23,3]],open:!1},{id:`d2`,cells:[[22,4],[23,4]],open:!1},{id:`d3`,cells:[[22,5],[23,5]],open:!1},{id:`g1`,cells:[[3,4],[3,5]],open:!1},{id:`g2`,cells:[[9,10],[9,11]],open:!1}],movers:[{id:`m1`,from:[12,10],to:[14,10],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[13,7],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[18,7],size:[1,2]},{id:`c2`,at:[12,4],size:[1,2]},{id:`c3`,at:[16,12],size:[2,1]},{id:`c4`,at:[10,12],size:[2,1]},{id:`c5`,at:[9,13],size:[1,2]},{id:`c6`,at:[9,7],size:[1,2]},{id:`c7`,at:[6,10],size:[1,2]},{id:`c8`,at:[3,7],size:[1,2]},{id:`c9`,at:[6,13],size:[1,2]},{id:`c10`,at:[3,13],size:[1,2]},{id:`c11`,at:[1,9],size:[2,1]},{id:`c12`,at:[1,6],size:[2,1]},{id:`c13`,at:[4,6],size:[2,1]},{id:`c14`,at:[12,7],size:[1,2]},{id:`c15`,at:[13,6],size:[2,1]},{id:`c16`,at:[21,1],size:[1,2]}],tips:[]},Pi={version:1,id:`052`,name:`Lift and Fall`,idea:`crumbling`,grid:[`#############################`,`#oooooo....................##`,`#oooooo....................##`,`#oooooo..o..oooovvo..oooo..##`,`#ooo........oooo==o..>==o..##`,`#ooo........oooo==o..>==o..##`,`#ooo..o..o..oooooooooo==o..##`,`#ooooo.S.......o========o..##`,`#ooooo.........o========o..##`,`#ooooooooo..o..o==o==oooo..##`,`#oooooooo.......ooo=====o..##`,`#oooooooo.......ooo=====o..##`,`#ooooooooo..ooooooo==o==o...#`,`#ooooooooo..oooooooooo==o.E.#`,`#ooooooooo..oooooooooo==o...#`,`#############################`],switches:[{at:[19,12],toggles:[`d1`]},{at:[6,7],toggles:[`d2`]},{at:[9,10],toggles:[`d3`,`g2`]},{at:[4,6],toggles:[`g2`]}],gates:[{id:`d1`,cells:[[25,3],[26,3]],open:!1},{id:`d2`,cells:[[25,4],[26,4]],open:!1},{id:`d3`,cells:[[25,5],[26,5]],open:!1},{id:`g1`,cells:[[10,3],[11,3]],open:!0},{id:`g2`,cells:[[12,10],[12,11]],open:!0}],movers:[{id:`m1`,from:[13,3],to:[13,5],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[16,10],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[21,1],size:[1,2]},{id:`c2`,at:[15,1],size:[1,2]},{id:`c3`,at:[19,3],size:[2,1]},{id:`c4`,at:[12,1],size:[1,2]},{id:`c5`,at:[7,3],size:[2,1]},{id:`c6`,at:[9,4],size:[1,2]},{id:`c7`,at:[21,7],size:[1,2]},{id:`c8`,at:[21,10],size:[1,2]},{id:`c9`,at:[10,6],size:[2,1]},{id:`c10`,at:[9,7],size:[1,2]},{id:`c11`,at:[7,6],size:[2,1]},{id:`c12`,at:[6,4],size:[1,2]},{id:`c13`,at:[12,7],size:[1,2]},{id:`c14`,at:[10,9],size:[2,1]},{id:`c15`,at:[18,7],size:[1,2]},{id:`c16`,at:[15,10],size:[1,2]},{id:`c17`,at:[16,9],size:[2,1]},{id:`c18`,at:[24,1],size:[1,2]}],tips:[]},Fi={version:1,id:`053`,name:`Ferry Crossing`,idea:`crumbling`,grid:[`################################`,`#oooooooooooo========oooo.....##`,`#oooooooooooo========oooo.....##`,`#oooooooooooo==o==o==o==ovvo..##`,`#ooo......oooooo========o==o..##`,`#ooo......oooooo========o==o..##`,`#ooo..o..o..oooo==o==o==o==o..##`,`#ooo........ooooooo=====o==o..##`,`#ooo........ooooooo=====o==o..##`,`#oooooo..o..oooo..oooo==o==o..##`,`#oooooo.....oooo.....o=====o..##`,`#oooooo.....oooo.....o=====o..##`,`#ooooooooo..ooooooo..oooo^^o...#`,`#ooooooooo...S.............o.E.#`,`#ooooooooo.................o...#`,`################################`],switches:[{at:[11,6],toggles:[`d1`,`g1`]},{at:[23,3],toggles:[`d2`]},{at:[9,5],toggles:[`d3`,`g2`]},{at:[13,3],toggles:[`g1`]}],gates:[{id:`d1`,cells:[[28,3],[29,3]],open:!1},{id:`d2`,cells:[[28,4],[29,4]],open:!1},{id:`d3`,cells:[[28,5],[29,5]],open:!1},{id:`g1`,cells:[[6,7],[6,8]],open:!1},{id:`g2`,cells:[[9,7],[9,8]],open:!1}],movers:[{id:`m1`,from:[12,10],to:[14,10],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[16,7],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[24,10],size:[1,2]},{id:`c2`,at:[22,9],size:[2,1]},{id:`c3`,at:[19,6],size:[2,1]},{id:`c4`,at:[21,7],size:[1,2]},{id:`c5`,at:[19,3],size:[2,1]},{id:`c6`,at:[21,13],size:[1,2]},{id:`c7`,at:[16,3],size:[2,1]},{id:`c8`,at:[18,10],size:[1,2]},{id:`c9`,at:[15,1],size:[1,2]},{id:`c10`,at:[18,13],size:[1,2]},{id:`c11`,at:[15,13],size:[1,2]},{id:`c12`,at:[12,13],size:[1,2]},{id:`c13`,at:[9,10],size:[1,2]},{id:`c14`,at:[10,9],size:[2,1]},{id:`c15`,at:[18,4],size:[1,2]},{id:`c16`,at:[6,4],size:[1,2]},{id:`c17`,at:[16,9],size:[2,1]},{id:`c18`,at:[16,6],size:[2,1]},{id:`c19`,at:[27,1],size:[1,2]}],tips:[]},Ii={version:1,id:`054`,name:`Four Doors`,idea:`crumbling`,grid:[`################################`,`#.............................##`,`#.............................##`,`#..o..o..ooooooo..oooo..oooo..##`,`#.........ooo......oo...oooo..##`,`#.........ooo......oo...oooo..##`,`#ooo..oooooooooo..oooo..oooo..##`,`#oo.S.ooooooo==<..o==<.....o..##`,`#oo...ooooooo==<..o==<.....o..##`,`#ooo..ooooooo==oooooooooo..o..##`,`#ooo...oo===============o..o..##`,`#ooo...oo===============o..o..##`,`#oooooooooooo==oooo==oooo..o..##`,`#ooooooooooo===oooo=====o..o..##`,`#ooooooooooo===oooo=====o..o..##`,`#ooooooooooooooooooooo==o..o...#`,`#ooooooooooooooooooooo==o..o.E.#`,`#ooooooooooooooooooooo==o..o...#`,`################################`],switches:[{at:[21,4],toggles:[`d1`,`g2`]},{at:[9,5],toggles:[`d2`]},{at:[3,7],toggles:[`d3`,`g2`]},{at:[18,5],toggles:[`d4`]},{at:[12,13],toggles:[`g1`]}],gates:[{id:`d1`,cells:[[28,3],[29,3]],open:!1},{id:`d2`,cells:[[28,4],[29,4]],open:!1},{id:`d3`,cells:[[28,5],[29,5]],open:!1},{id:`d4`,cells:[[28,6],[29,6]],open:!1},{id:`g1`,cells:[[6,4],[6,5]],open:!0},{id:`g2`,cells:[[1,3],[2,3]],open:!1}],movers:[{id:`m1`,from:[25,3],to:[25,5],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[7,10],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[22,3],size:[2,1]},{id:`c2`,at:[21,1],size:[1,2]},{id:`c3`,at:[16,3],size:[2,1]},{id:`c4`,at:[16,6],size:[2,1]},{id:`c5`,at:[24,7],size:[1,2]},{id:`c6`,at:[13,9],size:[2,1]},{id:`c7`,at:[13,12],size:[2,1]},{id:`c8`,at:[12,1],size:[1,2]},{id:`c9`,at:[15,10],size:[1,2]},{id:`c10`,at:[9,1],size:[1,2]},{id:`c11`,at:[25,15],size:[2,1]},{id:`c12`,at:[6,1],size:[1,2]},{id:`c13`,at:[19,12],size:[2,1]},{id:`c14`,at:[3,1],size:[1,2]},{id:`c15`,at:[4,3],size:[2,1]},{id:`c16`,at:[3,4],size:[1,2]},{id:`c17`,at:[21,13],size:[1,2]},{id:`c18`,at:[7,3],size:[2,1]},{id:`c19`,at:[6,10],size:[1,2]},{id:`c20`,at:[9,10],size:[1,2]},{id:`c21`,at:[27,1],size:[1,2]}],tips:[]},Li={version:1,id:`055`,name:`Shattered Grid`,idea:`crumbling`,grid:[`###################################`,`#ooo.............................##`,`#ooo.............................##`,`#ooo..o..o..ooooooo..oooo..oooo..##`,`#oooooo........oooooooooo..oooo..##`,`#oooooo........oooooooooo..oooo..##`,`#ooooooooo..ooooooooooooovvoooo..##`,`#oooooo............oooooo==oooo..##`,`#oooooo............oooooo==oooo..##`,`#oooooo..o..o..o..o==oooo==oooo..##`,`#oooooo..o........o========oooo..##`,`#oooooo..o........o========oooo..##`,`#ooooooooo..o..ooooooo==o==oooo..##`,`#ooooooooo..oS.oooo==o========o..##`,`#ooooooooo..o..oooo==o========o..##`,`#ooooooooo..o..o==o==oooo==oooo...#`,`#oooooooo......>========ooooooo.E.#`,`#oooooooo......>========ooooooo...#`,`###################################`],switches:[{at:[17,15],toggles:[`d1`]},{at:[19,3],toggles:[`d2`,`g1`]},{at:[9,16],toggles:[`d3`]},{at:[25,15],toggles:[`d4`,`g2`]},{at:[4,3],toggles:[`g1`]}],gates:[{id:`d1`,cells:[[31,3],[32,3]],open:!1},{id:`d2`,cells:[[31,4],[32,4]],open:!1},{id:`d3`,cells:[[31,5],[32,5]],open:!1},{id:`d4`,cells:[[31,6],[32,6]],open:!1},{id:`g1`,cells:[[15,10],[15,11]],open:!1},{id:`g2`,cells:[[12,16],[12,17]],open:!0}],movers:[{id:`m1`,from:[16,3],to:[16,5],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[19,7],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[25,3],size:[2,1]},{id:`c2`,at:[24,1],size:[1,2]},{id:`c3`,at:[15,1],size:[1,2]},{id:`c4`,at:[10,6],size:[2,1]},{id:`c5`,at:[25,9],size:[2,1]},{id:`c6`,at:[9,1],size:[1,2]},{id:`c7`,at:[24,10],size:[1,2]},{id:`c8`,at:[12,4],size:[1,2]},{id:`c9`,at:[7,3],size:[2,1]},{id:`c10`,at:[10,9],size:[2,1]},{id:`c11`,at:[15,7],size:[1,2]},{id:`c12`,at:[22,12],size:[2,1]},{id:`c13`,at:[10,15],size:[2,1]},{id:`c14`,at:[25,12],size:[2,1]},{id:`c15`,at:[6,1],size:[1,2]},{id:`c16`,at:[9,7],size:[1,2]},{id:`c17`,at:[13,9],size:[2,1]},{id:`c18`,at:[18,16],size:[1,2]},{id:`c19`,at:[12,10],size:[1,2]},{id:`c20`,at:[9,4],size:[1,2]},{id:`c21`,at:[18,7],size:[1,2]},{id:`c22`,at:[19,9],size:[2,1]},{id:`c23`,at:[30,1],size:[1,2]}],tips:[]},Ri={version:1,id:`056`,name:`Phantom Stroke`,idea:`crumbling`,grid:[`######################################`,`#oooooooooooooooooo..>=====o........##`,`#oooooooooooooooooo..>=====o........##`,`#oooooo..oooooooooo..o==o==ovvoooo..##`,`#oooooo.....oooo..o..o===========o..##`,`#oooooo.....oooo..o..o===========o..##`,`#oooooo..o..oooo..o..oooo==oooo==o..##`,`#oooooo...S..........oooo==oooo==o..##`,`#oooooo..............oooo==oooo==o..##`,`#ooooooooo..o..o..ooooooo==o==oooo..##`,`#ooooooooo.........oooooo==o==oooo..##`,`#ooooooooo.........oooooo==o==oooo..##`,`#ooooooooo..oooo..o..oooo==o==oooo..##`,`#ooooooooo..oooo.....ooo======oooo..##`,`#ooooooooo..oooo.....ooo======oooo..##`,`#ooooooooooooooo..o..o..o==ooooooo..##`,`#oooooooooooooooooo.....o=====oooo..##`,`#oooooooooooooooooo.....o=====oooo..##`,`#ooooooooooooooooooooo..o==ooooooo...#`,`#ooooooooooooooooooooo..o==ooooooo.E.#`,`#ooooooooooooooooooooo..o==ooooooo...#`,`######################################`],switches:[{at:[16,15],toggles:[`d1`,`g1`]},{at:[18,11],toggles:[`d2`,`g2`]},{at:[20,12],toggles:[`d3`,`g1`]},{at:[8,3],toggles:[`d4`]},{at:[29,9],toggles:[`g2`]}],gates:[{id:`d1`,cells:[[34,3],[35,3]],open:!1},{id:`d2`,cells:[[34,4],[35,4]],open:!1},{id:`d3`,cells:[[34,5],[35,5]],open:!1},{id:`d4`,cells:[[34,6],[35,6]],open:!1},{id:`g1`,cells:[[10,9],[11,9]],open:!1},{id:`g2`,cells:[[9,7],[9,8]],open:!1}],movers:[{id:`m1`,from:[12,13],to:[14,13],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[22,13],size:[2,2],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[30,4],size:[1,2]},{id:`c2`,at:[27,4],size:[1,2]},{id:`c3`,at:[31,6],size:[2,1]},{id:`c4`,at:[25,6],size:[2,1]},{id:`c5`,at:[24,4],size:[1,2]},{id:`c6`,at:[25,9],size:[2,1]},{id:`c7`,at:[25,12],size:[2,1]},{id:`c8`,at:[28,12],size:[2,1]},{id:`c9`,at:[19,6],size:[2,1]},{id:`c10`,at:[16,9],size:[2,1]},{id:`c11`,at:[15,7],size:[1,2]},{id:`c12`,at:[25,3],size:[2,1]},{id:`c13`,at:[25,18],size:[2,1]},{id:`c14`,at:[12,10],size:[1,2]},{id:`c15`,at:[12,7],size:[1,2]},{id:`c16`,at:[10,6],size:[2,1]},{id:`c17`,at:[16,12],size:[2,1]},{id:`c18`,at:[18,13],size:[1,2]},{id:`c19`,at:[21,16],size:[1,2]},{id:`c20`,at:[27,16],size:[1,2]},{id:`c21`,at:[9,4],size:[1,2]},{id:`c22`,at:[22,15],size:[2,1]},{id:`c23`,at:[24,13],size:[1,2]},{id:`c24`,at:[33,1],size:[1,2]}],tips:[]},zi={version:1,id:`057`,name:`First Echo`,idea:`teleports`,grid:[`####################`,`#..........#.......#`,`#.S........#.......#`,`#..........#.......#`,`#..........#.......#`,`#..........#.......#`,`#..........#.......#`,`#..........#.......#`,`#..........#.....E.#`,`#..........#.......#`,`####################`],switches:[],gates:[],movers:[],teleports:[{id:`r1`,rings:[[7,5],[14,5]]}],tips:[`Two low rings round a dip are a teleport. Roll into the middle: you come out of its twin, at rest.`]},Bi={version:1,id:`058`,name:`Which Ring`,idea:`teleports`,grid:[`####################`,`#.....#......#.....#`,`#.S...#......#.....#`,`#.....#......#.....#`,`#.....#......#.....#`,`#.....#......#.....#`,`#.....#......#.....#`,`#.....#......#.....#`,`#.....#......#..E..#`,`#.....#......#.....#`,`####################`],switches:[],gates:[],movers:[],teleports:[{id:`r1`,rings:[[2,6],[8,2]]},{id:`r2`,rings:[[10,6],[15,2]]}],tips:[`Rings come in pairs that look alike. The one you came out of leads back.`]},Vi={version:1,id:`059`,name:`Island Hop`,idea:`teleports`,grid:[`####################`,`#......ooooo.......#`,`#.S....ooooo.......#`,`#......ooooo.......#`,`#oooooooooooooooooo#`,`#oooooooooooooooooo#`,`#oooooooooooooooooo#`,`#.......oooo.......#`,`#.......oooo....E..#`,`#.......oooo.......#`,`####################`],switches:[],gates:[],movers:[],teleports:[{id:`r1`,rings:[[4,1],[12,2]]},{id:`r2`,rings:[[16,1],[1,8]]},{id:`r3`,rings:[[5,7],[12,8]]}],tips:[`Rings work over pits too. You arrive at rest, so set off gently.`]},Hi={version:1,id:`060`,name:`Echo Deck`,idea:`teleports`,grid:[`####################`,`#.......#==========#`,`#.S.....#==========#`,`#.......#==========#`,`#.......#==========#`,`#.......#######^^###`,`#.......#..........#`,`#.......#..........#`,`#.......#..E.......#`,`#.......#..........#`,`####################`],switches:[],gates:[],movers:[],teleports:[{id:`r1`,rings:[[4,4],[10,3]]}],tips:[]},Ui={version:1,id:`061`,name:`Echo Gate`,idea:`teleports`,grid:[`####################`,`#.......#..........#`,`#.S.....#..........#`,`#.......#..........#`,`#.......############`,`#..................#`,`#..................#`,`#.......#..........#`,`#.......#.......E..#`,`#.......#..........#`,`####################`],switches:[{at:[15,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[8,5],[8,6]],open:!1}],movers:[],teleports:[{id:`r1`,rings:[[4,5],[11,2]]}],tips:[]},Wi={version:1,id:`062`,name:`Echo Lift`,idea:`teleports`,grid:[`####################`,`#......##....#=====#`,`#.S....##....#=====#`,`#......##....#=====#`,`#............###ooo#`,`#............###ooo#`,`#......##....###ooo#`,`#......##....#.....#`,`#......##....#.E...#`,`#......##....#.....#`,`####################`],switches:[],gates:[],movers:[],lifts:[{id:`l1`,at:[16,4],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],pistons:[{id:`p1`,at:[7,4],size:2,top:`wall`,down:4,up:1,phase:0}],teleports:[{id:`r1`,rings:[[10,7],[15,1]]}],tips:[]},Gi={version:1,id:`063`,name:`Echo Ruins`,idea:`teleports`,grid:[`####################`,`#.......ooo........#`,`#.S................#`,`#..................#`,`#.......ooo........#`,`#.......o###########`,`#.......o#.........#`,`#.......o#.........#`,`#.......o#......E..#`,`#.......o#.........#`,`####################`],switches:[{at:[16,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[14,6],[14,7],[14,8],[14,9]],open:!1}],movers:[],crumbles:[{id:`c1`,at:[8,2],size:[3,2]}],teleports:[{id:`r1`,rings:[[13,3],[10,7]]}],tips:[]},Ki={version:1,id:`064`,name:`Phantom Echo`,grid:[`################################`,`#########........ooo...........#`,`#########......................#`,`#########......................#`,`#########........ooo...........#`,`#########........ooo...........#`,`############..##################`,`############..##################`,`#.......#........###############`,`#.......#........#.....oooo....#`,`#.......#........#.....oooo....#`,`#.......#.vv.....#.....oooo....#`,`#.......#========#.....oooo..E.#`,`#.S.....#========#.....oooo....#`,`#.......#========#.....oooo....#`,`################################`],switches:[{at:[22,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[22,9],[22,10],[22,11],[22,12],[22,13],[22,14]],open:!1}],movers:[{id:`m1`,from:[23,11],to:[25,11],size:[2,2],height:`floor`}],pistons:[{id:`p1`,at:[12,6],size:2,top:`wall`,down:4,up:1,phase:0}],crumbles:[{id:`c1`,at:[17,2],size:[3,2]}],teleports:[{id:`r1`,rings:[[4,9],[27,3]]},{id:`r2`,rings:[[14,12],[19,12]]}],tips:[]},qi={version:1,id:`065`,name:`First Current`,idea:`conveyors`,grid:[`####################`,`#S.......##........#`,`#..................#`,`#..............E...#`,`#..................#`,`#........##........#`,`#..................#`,`#..................#`,`#..................#`,`#........##........#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[8,2],size:[4,3],dir:`W`,strength:`oneway`},{id:`v2`,at:[8,6],size:[4,3],dir:`E`,strength:`oneway`}],tips:[`Arrow strips push the marble. Fast arrows go one way only: see which way they point.`]},Ji={version:1,id:`066`,name:`Upstream`,idea:`conveyors`,grid:[`####################`,`#S.................#`,`#..................#`,`#..................#`,`#.....##....##.....#`,`#.....##....##.....#`,`#.....##....##.....#`,`#...........##.....#`,`#...........##..E..#`,`#...........##.....#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[6,1],size:[2,3],dir:`W`,strength:`oneway`},{id:`v2`,at:[8,3],size:[4,5],dir:`S`,strength:`assist`},{id:`v3`,at:[14,4],size:[5,3],dir:`N`,strength:`assist`}],tips:[`Slow arrows only slow you: roll on against them. Fast arrows will not let you through.`]},Yi={version:1,id:`067`,name:`Crosswind`,idea:`conveyors`,grid:[`####################`,`#S........oooooo...#`,`#.........oooooo...#`,`#.........oooooo.E.#`,`#...ooo...oooooo...#`,`#...ooo...oooooo...#`,`#...ooo...oooooo...#`,`#...ooo............#`,`#...ooo............#`,`#...ooo............#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[5,1],size:[2,3],dir:`S`,strength:`assist`},{id:`v2`,at:[7,4],size:[3,2],dir:`W`,strength:`assist`},{id:`v3`,at:[11,7],size:[3,3],dir:`N`,strength:`assist`}],tips:[`A strip can push you sideways. Steer against it to stay on the path.`]},Xi={version:1,id:`068`,name:`One Way Round`,idea:`conveyors`,grid:[`####################`,`#..................#`,`#..S...............#`,`#.....##....##.....#`,`#.....##....##.....#`,`##...####..####...##`,`#.....##....##.....#`,`#..................#`,`#...............E..#`,`#.....##....##.....#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[2,4],size:[3,3],dir:`S`,strength:`oneway`},{id:`v2`,at:[6,7],size:[2,2],dir:`E`,strength:`oneway`},{id:`v3`,at:[9,4],size:[2,3],dir:`N`,strength:`oneway`},{id:`v4`,at:[12,1],size:[2,2],dir:`E`,strength:`oneway`},{id:`v5`,at:[6,1],size:[2,2],dir:`W`,strength:`oneway`},{id:`v6`,at:[15,4],size:[3,3],dir:`S`,strength:`oneway`},{id:`v7`,at:[12,7],size:[2,2],dir:`W`,strength:`oneway`}],tips:[]},Zi={version:1,id:`069`,name:`Turnabout`,idea:`conveyors`,grid:[`####################`,`#.......##.........#`,`#.S................#`,`#..................#`,`#..................#`,`#.......##.........#`,`##...#####.........#`,`#.......##.........#`,`#..E....##.........#`,`#.......##.........#`,`####################`],switches:[{at:[15,7],toggles:[`v1`,`g1`]}],gates:[{id:`g1`,cells:[[2,6],[3,6],[4,6]],open:!1}],movers:[],conveyors:[{id:`v1`,at:[8,2],size:[2,3],dir:`E`,strength:`oneway`}],tips:[]},Qi={version:1,id:`070`,name:`High Current`,idea:`conveyors`,grid:[`####################`,`#..................#`,`#......E...........#`,`#..............vv..#`,`##================##`,`##================##`,`##================##`,`##^^...............#`,`#S.................#`,`#..................#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[4,4],size:[10,3],dir:`E`,strength:`oneway`},{id:`v2`,at:[14,4],size:[3,3],dir:`N`,strength:`assist`}],tips:[]},$i={version:1,id:`071`,name:`Hand-off`,idea:`conveyors`,grid:[`####################`,`#S....ooooooo......#`,`#.....ooooooo......#`,`#.....ooooooo......#`,`####################`,`################...#`,`#.......ooo====<...#`,`#.......ooo====<...#`,`#.......ooo====<.E.#`,`#.......###====#...#`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[6,1],to:[10,1],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[8,6],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],teleports:[{id:`r1`,rings:[[15,2],[1,7]]}],conveyors:[{id:`v1`,at:[3,1],size:[3,3],dir:`E`,strength:`assist`},{id:`v2`,at:[4,6],size:[4,3],dir:`E`,strength:`oneway`},{id:`v3`,at:[13,1],size:[2,3],dir:`E`,strength:`oneway`}],tips:[]},ea={version:1,id:`072`,name:`Phantom Current`,grid:[`##############################`,`#.....##..oo..##.............#`,`#.S..........................#`,`#............................#`,`#.........oo..##.............#`,`#.....##..oo..##..........vv.#`,`###=========================##`,`###=========================##`,`###=========================##`,`###^^##########......#...#...#`,`#........oooooo......#.......#`,`#........oooooo......#.....E.#`,`#........oooooo......#.......#`,`#........######......#...#...#`,`##############################`],switches:[{at:[20,3],toggles:[`v3`,`g1`]}],gates:[{id:`g1`,cells:[[25,10],[25,11],[25,12]],open:!1}],movers:[{id:`m1`,from:[9,10],to:[12,10],size:[3,3],height:`floor`}],pistons:[{id:`p1`,at:[14,2],size:2,top:`wall`,down:4,up:1,phase:0}],crumbles:[{id:`c1`,at:[10,2],size:[2,2]}],teleports:[{id:`r1`,rings:[[17,10],[22,10]]}],conveyors:[{id:`v1`,at:[6,2],size:[2,3],dir:`E`,strength:`oneway`},{id:`v3`,at:[5,6],size:[20,3],dir:`E`,strength:`oneway`}],tips:[]},ta={version:1,id:`073`,name:`First Tilt`,idea:`seesaws`,grid:[`####################`,`#......oooooo......#`,`#......oooooo......#`,`#......oooooo......#`,`#S.....oooooo......#`,`#......oooooo...E..#`,`#......oooooo......#`,`#......oooooo......#`,`#......oooooo......#`,`#......oooooo......#`,`####################`],switches:[],gates:[],movers:[],seesaws:[{id:`w1`,at:[7,4],size:[6,2],down:`W`}],tips:[`A plank with a groove across its middle is a seesaw. It tips towards your side of the groove.`,`Roll on where it is down. Stop near the far end and wait for it to land, then roll off.`]},na={version:1,id:`074`,name:`Way Down`,idea:`seesaws`,grid:[`####################`,`#=======oooooo.....#`,`#=======oooooo.....#`,`#=======oooooo.....#`,`#=======oooooo..E..#`,`#=======oooooo.....#`,`##^^####oooooo.....#`,`#......#oooooo.....#`,`#S.....#oooooo.....#`,`#......#oooooo.....#`,`####################`],switches:[],gates:[],movers:[],seesaws:[{id:`w1`,at:[8,2],size:[6,2],down:`E`}],tips:[`Seesaws take you down, never up. Roll on from the deck where the plank is level with you, and ride it down.`]},ra={version:1,id:`075`,name:`Tipped Away`,idea:`seesaws`,grid:[`####################`,`#...oooooo.........#`,`#...oooooo.........#`,`#.E.oooooo.........#`,`####oooooo.........#`,`##########.........#`,`#S........#........#`,`#.........#........#`,`#..................#`,`#..................#`,`####################`],switches:[],gates:[],movers:[],seesaws:[{id:`w1`,at:[4,2],size:[6,2],down:`E`}],tips:[`This seesaw is down at the far end. Go round and roll on there.`]},ia={version:1,id:`076`,name:`Wrong Way Down`,idea:`seesaws`,grid:[`####################`,`#.....oooooo=======#`,`#..E..oooooo=======#`,`#.....oooooo=======#`,`######oooooo=======#`,`#.....oooooo=======#`,`#.....oooooo=======#`,`#.....oooooo###^^###`,`#S....oooooo.......#`,`#.....oooooo.......#`,`####################`],switches:[],gates:[],movers:[],seesaws:[{id:`w1`,at:[6,1],size:[6,2],down:`W`},{id:`w2`,at:[6,5],size:[6,2],down:`W`},{id:`w3`,at:[6,8],size:[6,2],down:`W`}],tips:[]},aa={version:1,id:`077`,name:`Island Switch`,idea:`seesaws`,grid:[`####################`,`#....ooooooooooo...#`,`#....oooo...oooo.E.#`,`#....oooo...oooo...#`,`#....oooo...oooo...#`,`#....oooo...oooo...#`,`#....oooo...oooo...#`,`#....###########...#`,`#..............#...#`,`#S.............#...#`,`####################`],switches:[{at:[10,3],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[16,4],[17,4],[18,4]],open:!1}],movers:[],seesaws:[{id:`w1`,at:[5,5],size:[4,2],down:`W`},{id:`w2`,at:[12,5],size:[4,2],down:`W`}],tips:[]},oa={version:1,id:`078`,name:`Lift and Tilt`,idea:`seesaws`,grid:[`####################`,`#.......oooooo=====#`,`#..E....oooooo=====#`,`#.......oooooo=====#`,`#.......oooooo=====#`,`###########...=====#`,`#....oooooo...ooo###`,`#S...oooooo...ooo###`,`#....oooooo...ooo###`,`#....######...######`,`####################`],switches:[],gates:[],movers:[{id:`m1`,from:[5,6],to:[8,6],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[14,6],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],seesaws:[{id:`w1`,at:[8,2],size:[6,2],down:`W`}],tips:[]},sa={version:1,id:`079`,name:`Balancing Act`,idea:`seesaws`,grid:[`####################`,`#....##.....########`,`#S..........########`,`#...........########`,`#....##.....########`,`####################`,`#.....oooo...##....#`,`#.....oooo.....E...#`,`#.....oooo.........#`,`#.....oooo...##....#`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`p1`,at:[5,2],size:2,top:`wall`,down:4,up:1,phase:0}],teleports:[{id:`r1`,rings:[[9,2],[2,7]]}],conveyors:[{id:`v1`,at:[13,7],size:[2,2],dir:`E`,strength:`oneway`}],seesaws:[{id:`w1`,at:[6,7],size:[4,2],down:`W`}],tips:[]},ca={version:1,id:`080`,name:`Phantom Balance`,grid:[`#####################################`,`#....#......oooooo==========###.....#`,`#....#......oooooo==========ooo.....#`,`#....#......oooooo==========ooo.....#`,`#..E.#......oooooo==========ooo.....#`,`#....#......oooooo==========###.....#`,`#################################..##`,`#################################..##`,`#################################..##`,`#....oooo....oooooo...oooooo...##...#`,`#............oooooo...oooooo........#`,`#.S..........oooooo...oooooo........#`,`#....oooo....oooooo...oooooo...##...#`,`#....oooo....oooooo...oooooo...##...#`,`#####################################`],switches:[{at:[34,12],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[9,1],[9,2],[9,3],[9,4],[9,5]],open:!1}],movers:[{id:`m1`,from:[22,10],to:[25,10],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[28,2],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],pistons:[{id:`p1`,at:[31,10],size:2,top:`wall`,down:4,up:1,phase:0}],crumbles:[{id:`c1`,at:[5,10],size:[4,2]}],teleports:[{id:`r1`,rings:[[6,2],[1,2]]}],conveyors:[{id:`v1`,at:[33,7],size:[2,2],dir:`N`,strength:`oneway`}],seesaws:[{id:`w1`,at:[13,10],size:[6,2],down:`W`},{id:`w2`,at:[12,2],size:[6,2],down:`W`}],tips:[]},la={version:1,id:`081`,name:`First Push`,idea:`push`,grid:[`####################`,`#S.......##........#`,`#........##........#`,`#........##........#`,`#........##........#`,`#..................#`,`#..................#`,`#........##........#`,`#........##.....E..#`,`#........##........#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[9,5]}],tips:[`A raised square with an X on top is a block. Roll into the middle of its side and it moves along with you.`,`It stops when you stop. Push it out of the doorway, then go round it.`]},ua={version:1,id:`082`,name:`Fill the Gap`,idea:`push`,grid:[`####################`,`#S.......oo........#`,`#........oo........#`,`#........oo........#`,`#........oo........#`,`#........oo........#`,`#........oo.....E..#`,`#........oo........#`,`#........oo........#`,`#........oo........#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[5,4]}],tips:[`Push the block into the pit: it drops in and fills it, level with the floor. Then roll across.`]},da={version:1,id:`083`,name:`Dead Corner`,idea:`push`,grid:[`####################`,`#S..........########`,`#...........####...#`,`#...........####.E.#`,`#...........####...#`,`#...........oooo...#`,`#...........oooo...#`,`#...........####...#`,`#...........####...#`,`#...........########`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[4,3]},{id:`b2`,at:[8,3]}],tips:[`Blocks cannot be pulled. One pushed against a wall stays on it: press Reset if a block gets stuck.`]},fa={version:1,id:`084`,name:`Store Room`,idea:`push`,grid:[`####################`,`#S.....##....##....#`,`#......##....##....#`,`#......##....oo....#`,`#......##....oo....#`,`#......oo....##....#`,`#......oo....##.E..#`,`#......##....##....#`,`#......##....##....#`,`#......##....##....#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[3,3]},{id:`b2`,at:[5,3]},{id:`b3`,at:[3,7]}],tips:[]},pa={version:1,id:`085`,name:`Heavy Switch`,idea:`push`,grid:[`####################`,`###..######..#.....#`,`###..######........#`,`###..######........#`,`###..######..#.....#`,`#............#.....#`,`#............#.E...#`,`#............#.....#`,`#............#.....#`,`#S.......##..#.....#`,`####################`],switches:[{at:[3,2],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[13,2],[13,3]],open:!1},{id:`g2`,cells:[[9,5],[10,5],[9,6],[10,6],[9,7],[10,7],[9,8],[10,8]],open:!0}],movers:[],blocks:[{id:`b1`,at:[3,3]},{id:`b2`,at:[5,7]}],tips:[]},ma={version:1,id:`086`,name:`Conveyor Freight`,idea:`push`,grid:[`####################`,`#S.......###########`,`#..............#####`,`#..............#####`,`#........####..#####`,`#........####..#...#`,`#........####..#.E.#`,`#........####..#...#`,`#........####oo....#`,`#........####oo....#`,`####################`],switches:[],gates:[],movers:[],conveyors:[{id:`v1`,at:[9,2],size:[4,2],dir:`E`,strength:`assist`},{id:`v2`,at:[13,2],size:[2,6],dir:`S`,strength:`oneway`}],blocks:[{id:`b1`,at:[5,2]}],tips:[]},ha={version:1,id:`087`,name:`Rubble`,idea:`push`,grid:[`####################`,`#==================#`,`#==================#`,`#.^^....#######ooo##`,`#.............#ooo##`,`#.............#ooo##`,`#.......##....#....#`,`#.......##....#....#`,`#.......##....#.E..#`,`#S......##....#....#`,`####################`],switches:[{at:[12,8],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[2,4],[3,4]],open:!1}],movers:[],lifts:[{id:`l1`,at:[15,3],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`high`}],crumbles:[{id:`c1`,at:[8,4],size:[2,2]}],blocks:[{id:`b1`,at:[10,6]}],tips:[]},ga={version:1,id:`088`,name:`Phantom Shift`,grid:[`####################################`,`#.........oo####..#####......oo....#`,`#.........oo####..#####......oo....#`,`#.........oo####..#####..####......#`,`#.........oo####..#####..####......#`,`#.........oo........###..########vv#`,`#.........oo........###..####======#`,`#.........oo........###..####======#`,`#.........oo........###..###########`,`#.........oo........#......##......#`,`###..#######........#......##......#`,`###..#######...............##......#`,`#.........##...............##....E.#`,`#S........##........#......##......#`,`####################################`],switches:[{at:[16,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[20,11],[20,12]],open:!1}],movers:[],pistons:[{id:`p1`,at:[3,10],size:2,top:`wall`,down:4,up:1,phase:0}],teleports:[{id:`r1`,rings:[[29,6],[30,10]]}],conveyors:[{id:`v1`,at:[23,3],size:[2,6],dir:`N`,strength:`oneway`},{id:`v2`,at:[23,1],size:[6,2],dir:`E`,strength:`assist`}],blocks:[{id:`b1`,at:[6,5]},{id:`b2`,at:[16,3]},{id:`b3`,at:[23,9]}],tips:[]},_a={version:1,id:`089`,name:`Short Stack`,idea:`push`,grid:[`####################`,`################...#`,`#....S.##....###.E.#`,`#......##....###...#`,`###..........oo##..#`,`###..........oo##..#`,`#......##....oo##..#`,`#......##....oo##..#`,`#..........##oo....#`,`#..........##oo....#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[3,4]},{id:`b2`,at:[7,4]},{id:`b3`,at:[9,4]}],solution:[`b1 S 1`,`b3 S 1`,`b2 W 2`,`b3 N 1`,`b3 E 1`,`b3 S 1`,`b3 E 1`,`b1 E 1`,`b2 S 1`,`b1 N 1`,`b2 E 1`,`b1 E 4`,`b2 N 1`,`b2 E 3`,`b2 S 1`,`b2 E 1`,`b2 S 1`],tips:[]},va={version:1,id:`090`,name:`Cul-de-sac`,idea:`push`,grid:[`####################`,`#oo..##....oo..ooS.#`,`#oo..##....oo..oo..#`,`#..................#`,`#..................#`,`#..........####..###`,`#..........####..###`,`###..##....#...oo###`,`###..##....#.E.oo###`,`############...#####`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[13,1]},{id:`b2`,at:[5,3]},{id:`b3`,at:[15,3]},{id:`b4`,at:[7,5]}],solution:[`b3 W 4`,`b4 W 1`,`b3 S 1`,`b2 W 2`,`b2 N 1`,`b3 N 1`,`b4 W 1`,`b4 E 1`,`b3 E 1`,`b3 N 1`,`b3 E 1`,`b1 E 1`,`b4 E 2`,`b4 N 1`,`b4 E 3`,`b4 S 2`],tips:[]},ya={version:1,id:`091`,name:`No Spares`,idea:`push`,grid:[`####################`,`###...##############`,`###.E.###..##oo..oo#`,`###...###..##oo..oo#`,`#....####..........#`,`#....####..........#`,`#..####..........###`,`#..####..........###`,`#oo..oo......##..S.#`,`#oo..oo......##....#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[15,2]},{id:`b2`,at:[11,4]},{id:`b3`,at:[13,6]},{id:`b4`,at:[15,6]}],solution:[`b4 N 1`,`b3 W 2`,`b3 E 1`,`b2 E 1`,`b3 N 1`,`b2 N 1`,`b1 E 1`,`b4 W 1`,`b4 S 1`,`b4 W 2`,`b4 E 1`,`b3 E 2`,`b3 W 1`,`b4 W 1`,`b4 S 1`,`b4 W 2`,`b3 S 1`,`b3 W 2`,`b3 S 1`,`b3 W 4`],tips:[]},ba={version:1,id:`092`,name:`Shell Game`,idea:`push`,grid:[`####################`,`#............##....#`,`#............##....#`,`#......##....oo..oo#`,`#......##....oo..oo#`,`###..........####..#`,`###..........####..#`,`#....S.##....#...oo#`,`#......##....#.E.oo#`,`##############...###`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[7,1]},{id:`b2`,at:[3,5]},{id:`b3`,at:[5,5]},{id:`b4`,at:[9,5]}],solution:[`b2 N 1`,`b3 E 1`,`b1 E 2`,`b4 N 1`,`b3 W 2`,`b4 S 1`,`b4 E 1`,`b4 N 1`,`b4 E 1`,`b2 E 1`,`b3 N 1`,`b2 S 1`,`b3 E 1`,`b2 E 3`,`b2 N 1`,`b2 E 3`,`b3 S 1`,`b3 E 3`,`b3 N 1`,`b3 E 3`,`b3 S 2`],tips:[]},xa={version:1,id:`093`,name:`Round the Back`,idea:`push`,grid:[`####################`,`###...##############`,`#...E.#....##......#`,`#.....#....##......#`,`#oo####............#`,`#oo####............#`,`#......oo..##......#`,`#......oo..##......#`,`#..oooo....##....S.#`,`#..oooo....##......#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[11,4]},{id:`b2`,at:[13,4]},{id:`b3`,at:[15,4]},{id:`b4`,at:[9,6]}],solution:[`b2 S 1`,`b1 W 2`,`b1 S 1`,`b3 S 1`,`b4 N 1`,`b4 E 3`,`b4 W 4`,`b4 S 2`,`b4 W 1`,`b3 N 1`,`b3 W 4`,`b3 S 2`,`b3 W 2`,`b2 N 1`,`b2 W 3`,`b2 S 1`,`b2 W 3`,`b2 N 1`],tips:[]},Sa={version:1,id:`094`,name:`Logjam`,idea:`push`,grid:[`####################`,`#......##S.....oooo#`,`#......##......oooo#`,`###..........oo....#`,`###..........oo....#`,`#..............##oo#`,`#..............##oo#`,`#......####..###...#`,`#......####..###.E.#`,`################...#`,`####################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[5,3]},{id:`b2`,at:[9,3]},{id:`b3`,at:[11,3]},{id:`b4`,at:[7,5]}],solution:[`b3 S 1`,`b2 W 1`,`b4 W 2`,`b4 E 2`,`b1 S 1`,`b2 E 3`,`b1 N 1`,`b1 E 6`,`b4 W 1`,`b4 N 1`,`b4 E 3`,`b3 W 3`,`b3 N 1`,`b3 E 1`,`b4 E 1`,`b4 N 1`,`b4 E 1`,`b3 E 3`,`b3 N 1`,`b3 E 2`,`b1 S 1`],tips:[]},Ca={version:1,id:`095`,name:`Lock and Block`,idea:`push`,grid:[`########################`,`#####........####....###`,`#####........####....###`,`#..........##........###`,`#..........##........###`,`#........####........###`,`#........####........###`,`#....S.......oo..##....#`,`#............oo..##....#`,`###oo##..............###`,`###oo##..............###`,`#.....#########......###`,`#...E.#########......###`,`###...##################`,`########################`],switches:[{at:[19,12],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[13,3],[14,3],[13,4],[14,4]],open:!1},{id:`g2`,cells:[[17,5],[18,5],[17,6],[18,6]],open:!0}],movers:[],blocks:[{id:`b1`,at:[15,3]},{id:`b2`,at:[15,7]},{id:`b3`,at:[11,9]},{id:`b4`,at:[19,9]}],solution:[`b3 E 3`,`b4 N 3`,`b3 W 4`,`b2 S 1`,`b2 W 1`,`b4 S 2`,`b1 E 1`,`b1 S 1`,`b1 W 2`,`b1 S 1`,`b4 N 2`,`b2 E 1`,`b2 N 2`,`b2 W 1`,`b2 S 1`,`b2 W 5`,`b2 S 1`],tips:[]},wa={version:1,id:`096`,name:`Thin Ground`,idea:`push`,grid:[`########################`,`#####...################`,`#.....E.#..............#`,`#.......#..............#`,`#..##..####....####....#`,`#..##..####....####....#`,`#oooo....##............#`,`#oooo....##............#`,`#####oo..####..####....#`,`#####oo..####..####....#`,`#..............S.......#`,`#......................#`,`#......####....####....#`,`#......####....####....#`,`########################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[5,6]},{id:`b2`,at:[13,6]},{id:`b3`,at:[7,8]},{id:`b4`,at:[17,10]}],solution:[`b2 N 1`,`b4 W 7`,`b4 E 1`,`b4 N 1`,`b1 N 1`,`b3 S 1`,`b3 E 4`,`b3 W 6`,`b3 E 1`,`b3 N 2`,`b3 W 1`,`b2 S 3`,`b2 W 5`,`b2 E 1`,`b2 N 2`,`b2 W 2`],tips:[],crumbles:[{id:`c1`,at:[11,2],size:[2,2]},{id:`c2`,at:[19,2],size:[2,2]},{id:`c3`,at:[21,10],size:[2,2]}]},Ta={version:1,id:`097`,name:`Double Back`,idea:`push`,grid:[`########################`,`########################`,`#..........##..........#`,`#..........##..........#`,`#..S.......##..........#`,`#..........##..........#`,`#######......####....###`,`###...#......####....###`,`#...E.#........##......#`,`#.....#........##......#`,`###..####............###`,`###..####............###`,`#..oooo......####......#`,`#..oooo......####......#`,`########################`],switches:[{at:[8,8],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[17,8],[18,8],[17,9],[18,9]],open:!0},{id:`g2`,cells:[[9,10],[10,10],[9,11],[10,11]],open:!1}],movers:[],blocks:[{id:`b1`,at:[19,2]},{id:`b2`,at:[11,8]},{id:`b3`,at:[11,10]},{id:`b4`,at:[13,10]}],solution:[`b2 E 1`,`b3 N 1`,`b4 E 3`,`b4 N 2`,`b3 S 1`,`b3 E 4`,`b1 W 2`,`b4 N 1`,`b3 N 2`,`b4 W 1`,`b4 S 3`,`b4 N 1`,`b3 N 1`,`b3 W 1`,`b4 S 1`,`b4 W 4`,`b4 S 1`,`b4 W 2`,`b3 S 3`,`b3 W 4`,`b3 S 1`,`b3 W 3`],tips:[]},Ea={version:1,id:`098`,name:`Breakdown`,idea:`push`,grid:[`############################`,`############...#############`,`#oo..####..#.E.##..........#`,`#oo..####..#...##..........#`,`#....####oo##..##......##..#`,`#....####oo##..##......##..#`,`###........oooo##....#######`,`###........oooo##....#######`,`###..####........##........#`,`###..####........##........#`,`###........######....#######`,`###........######....#######`,`###....##..................#`,`###....##..................#`,`#......##........##S.......#`,`#......##........##........#`,`############################`],switches:[{at:[18,2],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[3,10],[4,10],[3,11],[4,11]],open:!0},{id:`g2`,cells:[[13,12],[14,12],[13,13],[14,13]],open:!1}],movers:[],blocks:[{id:`b1`,at:[5,10]},{id:`b2`,at:[9,10]},{id:`b3`,at:[3,12]},{id:`b4`,at:[11,12]},{id:`b5`,at:[19,12]}],solution:[`b5 N 4`,`b5 S 4`,`b5 E 1`,`b2 N 3`,`b4 E 1`,`b1 E 1`,`b3 N 3`,`b1 W 2`,`b1 S 1`,`b4 W 2`,`b4 N 2`,`b5 W 6`,`b5 N 1`,`b4 E 1`,`b5 N 1`,`b5 E 2`],tips:[],crumbles:[{id:`c1`,at:[3,6],size:[2,2]},{id:`c2`,at:[9,14],size:[2,2]}],conveyors:[{id:`v1`,at:[9,12],size:[2,2],dir:`N`,strength:`assist`},{id:`v2`,at:[15,14],size:[2,2],dir:`N`,strength:`assist`}]},Da={version:1,id:`099`,name:`Freight Yard`,idea:`push`,grid:[`##########################`,`##########################`,`###........##S.######....#`,`###........##..######....#`,`###....####..............#`,`###....####..............#`,`#..##......oo..##oo##....#`,`#..##......oo..##oo##....#`,`#........................#`,`#........................#`,`#..........######..####..#`,`#..........#...##..####..#`,`#....##....#.E.oo........#`,`#....##....#...oo........#`,`##########################`],switches:[],gates:[],movers:[],blocks:[{id:`b1`,at:[13,4]},{id:`b2`,at:[17,4]},{id:`b3`,at:[9,8]},{id:`b4`,at:[5,10]}],solution:`b1 S 1.b2 E 3.b2 S 2.b3 W 1.b4 W 1.b3 S 1.b4 N 1.b4 E 1.b3 E 2.b3 N 2.b3 E 1.b1 N 1.b1 E 3.b1 S 2.b2 N 1.b1 W 2.b1 N 1.b2 S 1.b4 S 1.b4 E 2.b4 N 2.b4 E 2.b4 N 1.b4 E 3.b4 S 2.b2 N 1.b4 W 2.b4 S 2.b4 W 1`.split(`.`),tips:[],conveyors:[{id:`v1`,at:[11,4],size:[2,2],dir:`E`,strength:`assist`},{id:`v2`,at:[15,4],size:[2,2],dir:`E`,strength:`assist`},{id:`v3`,at:[7,8],size:[2,2],dir:`W`,strength:`assist`},{id:`v4`,at:[15,8],size:[2,2],dir:`W`,strength:`assist`}]},Oa={version:1,id:`100`,name:`Phantom Gridlock`,idea:`push`,grid:[`##################################`,`######################...#########`,`###....###############.E...#######`,`###....###############.....#######`,`#......##......##########..oo....#`,`#......##......##########..oo....#`,`#............##....######....#####`,`#............##....######....#####`,`#....####........####....##..#####`,`#....####........####....##..#####`,`#S...##............####..##..#####`,`#....##............####..##..#####`,`#####........oo..oo........oo....#`,`#####........oo..oo........oo....#`,`#......##############..####..#####`,`#......##############..####..#####`,`##################################`],switches:[{at:[11,4],toggles:[`g1`,`g2`,`g3`]}],gates:[{id:`g1`,cells:[[27,6],[28,6],[27,7],[28,7]],open:!1},{id:`g2`,cells:[[9,8],[10,8],[9,9],[10,9]],open:!1},{id:`g3`,cells:[[15,12],[16,12],[15,13],[16,13]],open:!0}],movers:[],blocks:[{id:`b1`,at:[3,4]},{id:`b2`,at:[3,6]},{id:`b3`,at:[5,6]},{id:`b4`,at:[27,10]},{id:`b5`,at:[9,12]}],solution:`b1 E 1.b2 S 1.b3 E 3.b3 S 1.b3 W 1.b5 E 2.b3 S 1.b3 E 2.b2 N 1.b2 E 4.b2 S 1.b2 W 1.b2 S 1.b2 E 1.b2 S 1.b1 S 1.b1 E 3.b1 S 1.b1 W 1.b1 S 1.b1 E 1.b2 E 2.b1 S 1.b1 E 3.b3 S 1.b3 E 6.b4 N 3`.split(`.`),tips:[],crumbles:[{id:`c1`,at:[25,4],size:[2,2]},{id:`c2`,at:[19,12],size:[2,2]}],conveyors:[{id:`v1`,at:[13,8],size:[2,2],dir:`S`,strength:`assist`},{id:`v2`,at:[11,10],size:[2,2],dir:`E`,strength:`assist`}]},ka={version:1,id:`101`,name:`First Lantern`,idea:`lantern`,grid:[`####################`,`#.....#............#`,`#.S...#............#`,`#.....#....####....#`,`#.....#....####....#`,`#.....#....####....#`,`#..........####....#`,`#..........####....#`,`#..........####..E.#`,`#..........####....#`,`####################`],switches:[],gates:[],movers:[],lantern:{radius:5},tips:[`Your marble carries a lantern: the maze rises only near it, and lies flat in the dark beyond.`,`The exit's ring always shows. With sound on, a note grows higher as you get nearer.`]},Aa={version:1,id:`102`,name:`Feel Your Way`,idea:`lantern`,grid:[`####################`,`#.S.#..............#`,`#...#..............#`,`#...#...####...#...#`,`#.......#......#...#`,`#.......#......#...#`,`#...#####..#########`,`#.......#..........#`,`#.......#........E.#`,`#.......#..........#`,`####################`],switches:[],gates:[],movers:[],lantern:{radius:4.5},tips:[`The dark closes behind you. Remember the way you came.`]},ja={version:1,id:`103`,name:`Dark Keys`,idea:`switches`,grid:[`####################`,`#..................#`,`#..................#`,`#..................#`,`#..................#`,`#########..#########`,`#..................#`,`#.S..............E.#`,`#..................#`,`#..................#`,`####################`],switches:[{at:[17,2],toggles:[`g2`]},{at:[2,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[11,6],[11,7],[11,8],[11,9]],open:!1},{id:`g2`,cells:[[8,1],[8,2],[8,3],[8,4]],open:!1}],movers:[],lantern:{radius:4},tips:[`Only the exit shines in the dark. Switches have to be found.`]},Ma={version:1,id:`104`,name:`Black Water`,idea:`pits`,grid:[`####################`,`#......oooooooooooo#`,`#.S....oo.....ooooo#`,`#......oo.....oo...#`,`#......oo..o..oo...#`,`#..........o.......#`,`#..........o.......#`,`#......oo..o..oo...#`,`#......oo..ooooo.E.#`,`#......ooooooooo...#`,`####################`],switches:[],gates:[],movers:[],lantern:{radius:4},tips:[`There are pits in the dark now. The straight way to the exit is not the safe one.`]},Na={version:1,id:`105`,name:`Blind Ledge`,idea:`ramps`,grid:[`####################`,`#===========<......#`,`#===========<......#`,`#^^###==######.....#`,`#.....==.....###..##`,`#.....==.....#.....#`,`#.....==.....#.....#`,`#.S...==.....#..E..#`,`#.....==.....#.....#`,`#.....==.....#.....#`,`####################`],switches:[{at:[10,7],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[16,4],[17,4]],open:!1}],movers:[],tunnels:[{id:`t1`,at:[6,6],size:[2,2],axis:`EW`}],lantern:{radius:3.5},tips:[]},Pa={version:1,id:`106`,name:`Night Pulse`,grid:[`####################`,`#..........#.......#`,`#..........#.......#`,`#...#####..#...#...#`,`#...#..........#...#`,`#...#..........#...#`,`#...#...#..#####...#`,`#...#...#...ooo#...#`,`#.S.#...#...ooo#.E.#`,`#...#...#...ooo#...#`,`####################`],switches:[],gates:[],movers:[],pistons:[{id:`p1`,at:[5,1],size:2,top:`wall`,down:3,up:1,phase:0},{id:`p2`,at:[9,4],size:2,top:`wall`,down:3,up:1,phase:2},{id:`p3`,at:[13,1],size:2,top:`wall`,down:2.5,up:1,phase:1}],lantern:{radius:3.5},tips:[`Stand still at the edge of the light and watch: what moves there keeps its rhythm.`]},Fa={version:1,id:`107`,name:`Once in the Dark`,idea:`crumbling`,grid:[`####################`,`#......ooooo.......#`,`#..................#`,`#.S................#`,`#......ooooo..######`,`#......ooooo.......#`,`#######ooooo.......#`,`#..................#`,`#..E...............#`,`#.....#ooooo.......#`,`####################`],switches:[{at:[17,2],toggles:[`g2`]},{at:[17,8],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[6,7],[6,8]],open:!1},{id:`g2`,cells:[[12,4],[13,4]],open:!1}],movers:[],crumbles:[{id:`c1`,at:[7,2],size:[3,2]},{id:`c2`,at:[10,2],size:[2,2]},{id:`c3`,at:[7,7],size:[3,2]},{id:`c4`,at:[10,7],size:[2,2]}],lantern:{radius:3},tips:[`The floor falls away behind you here. Look round before you take the last bridge.`]},Ia={version:1,id:`108`,name:`Phantom Lantern`,grid:[`################################`,`#.........#..oooo....#.........#`,`#..ooooo..#..oooo....#......E..#`,`#..ooooo.............#...oooooo#`,`#....................#...oooooo#`,`#.........#..oooo....#.........#`,`#.........#..oooo....#.........#`,`####..####################..####`,`#.........#...ooooo..#.........#`,`#.........#...ooooo..#.........#`,`######....#...ooooo.....ooooooo#`,`#.........#...ooooo.....ooooooo#`,`#..S......#...ooooo..#..ooooooo#`,`#.........#...ooooo..#..ooooooo#`,`#.........#...ooooo..#..ooooooo#`,`################################`],switches:[{at:[19,2],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[21,10],[21,11]],open:!1}],movers:[{id:`m1`,from:[14,10],to:[17,10],size:[2,2],height:`floor`}],pistons:[{id:`p1`,at:[26,7],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[13,3],size:[2,2]},{id:`c2`,at:[15,3],size:[2,2]}],teleports:[{id:`r1`,rings:[[18,5],[11,12]]}],lantern:{radius:3},tips:[]},La={version:1,id:`109`,name:`Special Delivery`,grid:[`###############################`,`#........#############........#`,`#........#############........#`,`#....................#........#`,`#....................#........#`,`#........#######.....#.....E..#`,`#.S......#######.....#........#`,`#........#############........#`,`###...#################...#####`,`###...###############.....#####`,`#.........oooo...#oooo........#`,`#.........oooo....oooo........#`,`#.........oo..................#`,`#.........oo..................#`,`#.........oooo...#oooo........#`,`#.........oooo...#oooo........#`,`###############################`],switches:[{at:[16,4],toggles:[`g1`]},{at:[28,13],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[3,8],[4,8],[5,8]],open:!1},{id:`g2`,cells:[[23,8],[24,8],[25,8]],open:!1}],movers:[],pistons:[{id:`p1`,at:[15,11],size:3,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[12,12],size:[2,2]},{id:`c2`,at:[19,12],size:[2,2]}],conveyors:[{id:`v1`,at:[9,3],size:[6,2],dir:`E`,strength:`oneway`}],blocks:[{id:`b1`,at:[5,3]},{id:`b2`,at:[4,12]}],tips:[]},Ra={version:1,id:`110`,name:`Two Ferries`,grid:[`##############################`,`#################...........##`,`#################.........E.##`,`#################...........##`,`#########ooooooo####..########`,`##=======ooooooo=========#...#`,`##=======ooooooo=========<...#`,`##=======ooooooo=========<...#`,`##=======ooooooo=========#...#`,`##=======ooooooo=========#...#`,`###^^####ooooooo####..####...#`,`#....#...ooooooo..#......#...#`,`#....#...ooooooo..#......#...#`,`#....#...ooooooo.........#...#`,`#..S.#...ooooooo.............#`,`#....#...ooooooo..#..........#`,`#....####ooooooo..#......#...#`,`##############################`],switches:[{at:[23,8],toggles:[`g1`]},{at:[7,14],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[18,13],[18,14]],open:!1},{id:`g2`,cells:[[23,1],[23,2],[23,3]],open:!1}],movers:[{id:`m1`,from:[9,6],to:[13,6],size:[3,3],height:`platform`},{id:`m2`,from:[13,12],to:[9,12],size:[3,3],height:`floor`}],tunnels:[{id:`t1`,at:[20,5],size:[2,5],axis:`NS`}],crumbles:[{id:`c1`,at:[25,14],size:[1,2]}],tips:[]},za={version:1,id:`111`,name:`Lamp Relay`,grid:[`##############################`,`#.....................##.....#`,`#.....................##..E..#`,`#........ooooo........##.....#`,`###..#########........###..###`,`###..#########........##.....#`,`#........######..#######.....#`,`#........#####.......###.....#`,`#........#####.......####vv###`,`#..S........##.......###=====#`,`#...........############=====#`,`#........#########...ooo=====#`,`#############....#...ooo=====#`,`#############........ooo=====#`,`#....................###=====#`,`#....................###=====#`,`#.........###....#...###=====#`,`##############################`],switches:[{at:[19,8],toggles:[`g1`]},{at:[26,15],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[17,13],[17,14],[17,15]],open:!1},{id:`g2`,cells:[[25,4],[26,4]],open:!1}],movers:[],lifts:[{id:`l1`,at:[21,11],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],crumbles:[{id:`c1`,at:[9,1],size:[5,2]}],teleports:[{id:`r1`,rings:[[20,4],[2,14]]}],lantern:{radius:4},tips:[]},Ba={version:1,id:`112`,name:`Flyover`,grid:[`#######################`,`########......##.....##`,`########.........E...##`,`########.............##`,`########......##.....##`,`########oo..oo#########`,`##=============oooo...#`,`##=============oooo...#`,`##^^####oo..oo#####...#`,`##..####......##......#`,`##..####......##......#`,`#.....##..............#`,`#.....................#`,`#..S..........##......#`,`#.....##......##......#`,`#######################`],switches:[{at:[9,2],toggles:[`g1`]},{at:[18,12],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[2,9],[3,9],[2,10],[3,10]],open:!1},{id:`g2`,cells:[[14,2],[15,2],[14,3],[15,3]],open:!1}],movers:[],tunnels:[{id:`t1`,at:[10,6],size:[2,2],axis:`NS`}],conveyors:[{id:`v1`,at:[14,11],size:[2,2],dir:`W`,strength:`oneway`}],seesaws:[{id:`w1`,at:[15,6],size:[4,2],down:`E`}],tips:[]},Va={version:1,id:`113`,name:`Ring Road`,grid:[`################################`,`#........##############........#`,`#.S............................#`,`#..............................#`,`#........##############........#`,`#........##############........#`,`####..#..#################..####`,`####..#....ooooooo......##..####`,`####..#....ooooooo....E.##..####`,`####..#....ooooooo......##..####`,`####..#....###############..####`,`####..####################..####`,`#........##############........#`,`#........##############........#`,`#..............................#`,`#..............................#`,`#........##############........#`,`################################`],switches:[{at:[28,3],toggles:[`v4`,`v1`]},{at:[25,15],toggles:[`v4`,`g1`]},{at:[3,14],toggles:[`g2`,`v2`,`g1`]}],gates:[{id:`g1`,cells:[[7,6],[8,6]],open:!0},{id:`g2`,cells:[[20,7],[20,8],[20,9]],open:!1}],movers:[{id:`m1`,from:[11,7],to:[15,7],size:[3,3],height:`floor`}],pistons:[{id:`p1`,at:[26,12],size:2,top:`wall`,down:3,up:1,phase:0}],conveyors:[{id:`v1`,at:[9,2],size:[14,2],dir:`E`,strength:`oneway`},{id:`v2`,at:[26,6],size:[2,6],dir:`S`,strength:`oneway`},{id:`v3`,at:[9,14],size:[14,2],dir:`W`,strength:`oneway`},{id:`v4`,at:[4,6],size:[2,6],dir:`N`,strength:`oneway`}],tips:[]},Ha={version:1,id:`114`,name:`Weathervane`,grid:[`################################`,`####................############`,`####..E.............############`,`####.......####oo###############`,`###############oo###############`,`###############oo###############`,`###############oo###############`,`##.......####======####.......##`,`##.......####======####.......##`,`##.......oooo======oooo.......##`,`##.......oooo======oooo.......##`,`##.......####======####.......##`,`##.......####======####.......##`,`##...#########ooo##########...##`,`##...#########ooo##########...##`,`##...#########ooo##########...##`,`##...oooooo..........######...##`,`##...oooooo...................##`,`##...oooooo.......S...........##`,`##...oooooo..........######...##`,`################################`],switches:[{at:[4,9],toggles:[`g1`]},{at:[28,9],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[25,7],[25,8],[25,9],[25,10],[25,11],[25,12]],open:!1},{id:`g2`,cells:[[11,1],[11,2]],open:!1}],movers:[{id:`m1`,from:[5,16],to:[8,16],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[14,13],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],conveyors:[{id:`v1`,at:[2,13],size:[3,2],dir:`S`,strength:`oneway`},{id:`v2`,at:[23,17],size:[2,2],dir:`W`,strength:`oneway`}],seesaws:[{id:`w1`,at:[9,9],size:[4,2],down:`W`},{id:`w2`,at:[19,9],size:[4,2],down:`E`},{id:`w3`,at:[15,3],size:[2,4],down:`N`}],tips:[]},Ua={version:1,id:`115`,name:`Night Freight`,grid:[`############################`,`#.....##..........##########`,`#...E.............##########`,`#.................##########`,`#.....##..........####..####`,`###########..#########..####`,`#.....>==========<..##..####`,`#.....>==========<..##..####`,`#.....#####..#####..##..####`,`###########..#####.........#`,`#.........#..#####.........#`,`#.............oo...........#`,`#...S.........oo...........#`,`#.........########.........#`,`#.........########.........#`,`############################`],switches:[{at:[22,5],toggles:[`g1`]},{at:[3,7],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[18,8],[19,8]],open:!1},{id:`g2`,cells:[[6,2],[7,2],[6,3],[7,3]],open:!1}],movers:[],tunnels:[{id:`t1`,at:[11,6],size:[2,2],axis:`NS`}],conveyors:[{id:`v1`,at:[22,7],size:[2,2],dir:`N`,strength:`oneway`}],blocks:[{id:`b1`,at:[8,11]},{id:`b2`,at:[22,11]}],lantern:{radius:4.5},tips:[]},Wa={version:1,id:`116`,name:`Four Ways`,grid:[`##############################`,`#......##...........##########`,`#...................##########`,`#...................##########`,`##..###########..#############`,`##..###########..#############`,`#....####.........##.........#`,`#....oooo....................#`,`#.........................E..#`,`#.................##.........#`,`#.S..oooo.........############`,`#........................#####`,`#........................#####`,`#....#####.....######....#####`,`###########..########....#####`,`###########..#################`,`###########..#################`,`######.............###########`,`######.............###########`,`######.............###########`,`##############################`],switches:[{at:[14,2],toggles:[`g2`]},{at:[7,18],toggles:[`g1`]}],gates:[{id:`g1`,cells:[[22,7],[22,8]],open:!1},{id:`g2`,cells:[[11,14],[12,14]],open:!1}],movers:[],pistons:[{id:`p1`,at:[11,15],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[2,4],size:[2,2]},{id:`c2`,at:[5,8],size:[4,2]},{id:`c3`,at:[5,11],size:[4,2]}],teleports:[{id:`r1`,rings:[[22,12],[16,18]]}],conveyors:[{id:`v1`,at:[15,4],size:[2,2],dir:`N`,strength:`oneway`},{id:`v2`,at:[18,11],size:[2,2],dir:`W`,strength:`oneway`},{id:`v3`,at:[11,17],size:[2,2],dir:`S`,strength:`oneway`}],tips:[]},Ga={version:1,id:`117`,name:`Dark Exchange`,grid:[`####################################`,`#.........######........###......###`,`#.........##oooo........###......###`,`#..S....................###......###`,`#.......................###......###`,`#.........##oooo........###......###`,`#.........######........###......###`,`#.........######........###......###`,`###########################......###`,`#####################.....#......###`,`#####################.....#..#######`,`#........#####......#...E.#..#######`,`#........ooooo......#.....#..#######`,`#........ooooo......#######..#######`,`#........ooooo......####...........#`,`#........ooooo.....................#`,`#........ooooo.....................#`,`#........#####......####...........#`,`#........#####......####...........#`,`####################################`],switches:[{at:[31,7],toggles:[`g1`,`g3`]},{at:[26,17],toggles:[`g2`]},{at:[16,12],toggles:[`g4`]}],gates:[{id:`g1`,cells:[[10,3],[11,3],[10,4],[11,4]],open:!1},{id:`g2`,cells:[[27,13],[28,13]],open:!1},{id:`g3`,cells:[[30,14],[30,15],[30,16],[30,17],[30,18]],open:!0},{id:`g4`,cells:[[20,15],[20,16]],open:!1}],movers:[{id:`m1`,from:[9,13],to:[11,13],size:[3,3],height:`floor`}],pistons:[{id:`p1`,at:[27,10],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[12,3],size:[4,2]}],teleports:[{id:`r1`,rings:[[29,2],[7,5]]},{id:`r2`,rings:[[21,2],[2,12]]},{id:`r3`,rings:[[21,9],[32,16]]}],conveyors:[{id:`v1`,at:[21,15],size:[3,2],dir:`E`,strength:`oneway`}],lantern:{radius:3.5},tips:[]},Ka={version:1,id:`118`,name:`Two Laps`,grid:[`##################################`,`####........######=======#########`,`####..E.....oooooo=======#########`,`####........oooooo=======#########`,`####........######=======#########`,`#####################ooo##########`,`#####################ooo##########`,`#####################ooo#####....#`,`#......###===============####....#`,`#......###===============####....#`,`#......ooo===oooooooo====####....#`,`#......ooo===oooooooo====####....#`,`#......ooo===oooooooo====####....#`,`#......###===============oooo....#`,`#..S...###===============oooo....#`,`#......######################....#`,`#......######################....#`,`###..########################....#`,`#................................#`,`#................................#`,`#.............##.............#####`,`##################################`],switches:[{at:[23,11],toggles:[`g1`]},{at:[31,9],toggles:[`l2`]}],gates:[{id:`g1`,cells:[[3,17],[4,17]],open:!1}],movers:[],lifts:[{id:`l1`,at:[7,10],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`},{id:`l2`,at:[21,5],size:[3,3],low:`pit`,high:`platform`,mode:`switch`,starts:`low`}],pistons:[{id:`p1`,at:[14,18],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[16,8],size:[2,2]},{id:`c2`,at:[16,13],size:[2,2]}],conveyors:[{id:`v1`,at:[19,18],size:[4,3],dir:`W`,strength:`oneway`}],seesaws:[{id:`w1`,at:[25,13],size:[4,2],down:`E`},{id:`w2`,at:[12,2],size:[6,2],down:`W`}],tips:[]},qa={version:1,id:`119`,name:`Long Way Home`,grid:[`########################################`,`#.......#####.......###======####......#`,`#...................ooo======####......#`,`#...................ooo======oooo......#`,`#.......#####.......ooo======oooo......#`,`#.......#####.......###======####......#`,`##..#########.......###======####......#`,`##..###################======#####o..o##`,`#......###########################o..o##`,`#......##.....########.......#####o..o##`,`#..S..........########.......####......#`,`#..........E..########.................#`,`#......##.....########.................#`,`#......###############..#########......#`,`###..#################..###########..###`,`###..##########.........ooooooo####..###`,`#.......................ooooooo........#`,`#.......................ooooooo........#`,`#..........####.........ooooooo........#`,`#..........####.........ooooooo........#`,`########################################`],switches:[{at:[36,18],toggles:[`g2`]},{at:[26,10],toggles:[`g1`,`g2`,`g3`]}],gates:[{id:`g1`,cells:[[7,10],[8,10],[7,11],[8,11]],open:!1},{id:`g2`,cells:[[22,13],[23,13],[22,14],[23,14]],open:!1},{id:`g3`,cells:[[30,11],[31,11],[30,12],[31,12]],open:!1}],movers:[{id:`m1`,from:[24,16],to:[28,16],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[20,2],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],pistons:[{id:`p1`,at:[12,16],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[35,7],size:[2,3]}],conveyors:[{id:`v1`,at:[8,2],size:[5,2],dir:`E`,strength:`oneway`},{id:`v2`,at:[3,14],size:[2,2],dir:`N`,strength:`oneway`}],seesaws:[{id:`w1`,at:[29,3],size:[4,2],down:`E`}],tips:[]},Ja={version:1,id:`120`,name:`Four Corners`,grid:[`##################################`,`#........###......#######........#`,`#...E.............ooooooo........#`,`#.................ooooooo........#`,`#........###......ooooooo........#`,`############......#######........#`,`################..################`,`#........###..........#######====#`,`#........###..........#...ooo====#`,`#.........................ooo====#`,`#..S......................ooo====#`,`#........###..........#...###====#`,`#........###..........#######====#`,`################..################`,`#........###........##############`,`#...................####.........#`,`#...................####.........#`,`#........###........####.........#`,`#........###........####.........#`,`##################################`],switches:[{at:[30,3],toggles:[`g2`]},{at:[31,11],toggles:[`g3`,`g4`]},{at:[26,17],toggles:[`g1`,`g2`]}],gates:[{id:`g1`,cells:[[16,6],[17,6]],open:!1},{id:`g2`,cells:[[22,9],[22,10]],open:!0},{id:`g3`,cells:[[16,13],[17,13]],open:!0},{id:`g4`,cells:[[9,2],[10,2],[11,2],[9,3],[10,3],[11,3]],open:!1}],movers:[{id:`m1`,from:[18,2],to:[22,2],size:[3,3],height:`floor`}],lifts:[{id:`l1`,at:[26,8],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],pistons:[{id:`p1`,at:[10,15],size:2,top:`wall`,down:3,up:1,phase:0}],teleports:[{id:`r1`,rings:[[2,15],[30,16]]}],conveyors:[{id:`v1`,at:[9,9],size:[3,2],dir:`E`,strength:`oneway`}],tips:[]},Ya={version:1,id:`121`,name:`Blackout Harbour`,grid:[`####################################`,`#............#========######.......#`,`#............>========oooooo.......#`,`#...S........>========oooooo.......#`,`#............#========######.......#`,`#............###############.......#`,`##..##########################o..o##`,`##..##########################o..o##`,`#.........oooooooooooooo.....#.....#`,`#.........oooooooooooooo.....#.....#`,`#.........oooooooooooooo.....#.....#`,`#.........oooooooooooooo.....#.....#`,`#.........oooooooooooooo.....##..###`,`#.........oooooooooooooo.....##..###`,`###############################..###`,`#........#===============#.........#`,`#........>===============<.........#`,`#..E.....>===============<.........#`,`#........#===============#.........#`,`####################################`],switches:[{at:[18,2],toggles:[`g1`]},{at:[26,11],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[2,6],[3,6]],open:!1},{id:`g2`,cells:[[28,15],[28,16],[28,17],[28,18]],open:!1}],movers:[{id:`m1`,from:[10,8],to:[21,8],size:[3,3],height:`floor`}],pistons:[{id:`p1`,at:[31,12],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[31,6],size:[2,2]}],seesaws:[{id:`w1`,at:[22,2],size:[6,2],down:`E`}],lantern:{radius:3.5},tips:[]},Xa={version:1,id:`122`,name:`Freight Loop`,grid:[`####################################`,`#..............######..#############`,`#..............######..#############`,`#..............######..#############`,`#..............######..#############`,`###..################..#############`,`###..################..####........#`,`###..#############.................#`,`#.........########.................#`,`#.............oo.........##........#`,`#..S..........oo.........####ooo####`,`#.........########.......####ooo####`,`##################.......####ooo####`,`##################.......##========#`,`###########################========#`,`#........###...........oooo========#`,`#..E...................oooo========#`,`#......................####========#`,`#........###...........####========#`,`####################################`],switches:[{at:[22,1],toggles:[`g1`]},{at:[12,2],toggles:[`g2`]}],gates:[{id:`g1`,cells:[[3,5],[4,5],[3,6],[4,6],[3,7],[4,7]],open:!1},{id:`g2`,cells:[[25,7],[26,7],[25,8],[26,8]],open:!1}],movers:[],lifts:[{id:`l1`,at:[29,10],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],pistons:[{id:`p1`,at:[9,16],size:2,top:`wall`,down:3,up:1,phase:0}],crumbles:[{id:`c1`,at:[6,1],size:[3,2]},{id:`c2`,at:[6,3],size:[3,2]}],conveyors:[{id:`v1`,at:[21,3],size:[2,4],dir:`N`,strength:`oneway`}],seesaws:[{id:`w1`,at:[23,15],size:[4,2],down:`W`}],blocks:[{id:`b1`,at:[6,9]},{id:`b2`,at:[21,9]}],tips:[]},Za={version:1,id:`123`,name:`Two Floors`,grid:[`#####################################`,`#####..........####................##`,`#####..........####................##`,`#####..............................##`,`#####.......................###oo####`,`#####..........####.........###oo####`,`#####..........####.........###oo####`,`##########..###########..######oo####`,`#===######..###=====###..#####====###`,`#=================================###`,`#=================================###`,`#===######..###=====###..#####====###`,`#===######..###########..#####ooo####`,`#===##.........####...........ooo####`,`#===<..........####...........ooo####`,`#===<..........####.........#########`,`#===##.........####.........#.......#`,`######..S......####.........#.......#`,`######.........####.........#.....E.#`,`######.........####.........#.......#`,`#####################################`],switches:[{at:[17,9],toggles:[`g2`]},{at:[21,5],toggles:[`g1`]},{at:[25,17],toggles:[`g5`,`g3`,`g2`]},{at:[7,3],toggles:[`g4`]}],gates:[{id:`g1`,cells:[[16,3],[17,3],[16,4],[17,4]],open:!1},{id:`g2`,cells:[[23,7],[24,7]],open:!1},{id:`g3`,cells:[[28,13],[29,13],[28,14],[29,14]],open:!1},{id:`g4`,cells:[[5,14],[5,15]],open:!1},{id:`g5`,cells:[[32,16],[32,17],[32,18],[32,19]],open:!1}],movers:[],lifts:[{id:`l1`,at:[30,12],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],tunnels:[{id:`t1`,at:[10,9],size:[2,2],axis:`NS`},{id:`t2`,at:[23,9],size:[2,2],axis:`NS`}],crumbles:[{id:`c1`,at:[20,9],size:[2,2]}],teleports:[{id:`r1`,rings:[[12,17],[29,17]]}],seesaws:[{id:`w1`,at:[31,4],size:[2,4],down:`N`}],tips:[]},Qa={version:1,id:`124`,name:`Phantom Labyrinth`,grid:[`####################################`,`#......####......###======####.....#`,`#................ooo======oooo.....#`,`#..S.............ooo======oooo.....#`,`#......####......ooo======####.....#`,`#......####......###======####.....#`,`###########..##################o..##`,`###########..##################o..##`,`#......####......###.....#####.....#`,`#................oo.......oooo.....#`,`#................oo.......oooo.....#`,`#......####......==<.....#####.....#`,`#......####......==<.....#####.....#`,`###..######..####==#############..##`,`###..######..####==#############..##`,`#......####......==.......####.....#`,`#......####......==.......####...E.#`,`#......####......==#......####.....#`,`#......####......==#......####.....#`,`####################################`],switches:[{at:[33,3],toggles:[`g1`]},{at:[18,18],toggles:[`g4`]},{at:[5,17],toggles:[`g3`]},{at:[23,17],toggles:[`g2`,`g1`]}],gates:[{id:`g1`,cells:[[8,9],[8,10]],open:!1},{id:`g2`,cells:[[32,14],[33,14]],open:!1},{id:`g3`,cells:[[11,14],[12,14]],open:!1},{id:`g4`,cells:[[25,9],[25,10]],open:!1}],movers:[{id:`m1`,from:[26,9],to:[28,9],size:[2,2],height:`floor`}],lifts:[{id:`l1`,at:[17,2],size:[3,3],low:`floor`,high:`platform`,mode:`auto`,starts:`low`}],pistons:[{id:`p1`,at:[3,13],size:2,top:`wall`,down:3,up:1,phase:0}],tunnels:[{id:`t1`,at:[17,15],size:[2,2],axis:`EW`}],crumbles:[{id:`c1`,at:[32,6],size:[2,2]}],teleports:[{id:`r1`,rings:[[2,16],[12,16]]}],conveyors:[{id:`v1`,at:[7,2],size:[4,2],dir:`E`,strength:`oneway`}],seesaws:[{id:`w1`,at:[26,2],size:[4,2],down:`E`}],blocks:[{id:`b1`,at:[13,9]}],tips:[]},$a={chapters:[{name:`Dusk`,levels:[`001`,`002`,`003`,`004`,`005`,`006`,`007`,`008`]},{name:`Midnight`,levels:[`009`,`010`,`011`,`012`,`013`,`014`,`015`,`016`]},{name:`Rising`,levels:[`017`,`018`,`019`,`020`,`021`,`022`,`023`,`024`]},{name:`Pulse`,levels:[`025`,`026`,`027`,`028`,`029`,`030`,`031`,`032`]},{name:`Burrow`,levels:[`033`,`034`,`035`,`036`,`037`,`038`,`039`,`040`]},{name:`Ruins`,levels:[`041`,`042`,`043`,`044`,`045`,`046`,`047`,`048`]},{name:`Fault Lines`,levels:[`049`,`050`,`051`,`052`,`053`,`054`,`055`,`056`]},{name:`Echoes`,levels:[`057`,`058`,`059`,`060`,`061`,`062`,`063`,`064`]},{name:`Currents`,levels:[`065`,`066`,`067`,`068`,`069`,`070`,`071`,`072`]},{name:`Balance`,levels:[`073`,`074`,`075`,`076`,`077`,`078`,`079`,`080`]},{name:`Shift`,levels:[`081`,`082`,`083`,`084`,`085`,`086`,`087`,`088`]},{name:`Gridlock`,levels:[`089`,`090`,`091`,`092`,`093`,`094`,`095`,`096`,`097`,`098`,`099`,`100`]},{name:`Lamplight`,levels:[`101`,`102`,`103`,`104`,`105`,`106`,`107`,`108`]},{name:`Crossroads`,levels:[`109`,`110`,`111`,`112`,`113`,`114`,`115`,`116`]},{name:`Labyrinth`,levels:[`117`,`118`,`119`,`120`,`121`,`122`,`123`,`124`]}]},eo=Object.assign({"/levels/001.json":Lr,"/levels/002.json":Rr,"/levels/003.json":zr,"/levels/004.json":Br,"/levels/005.json":Vr,"/levels/006.json":Hr,"/levels/007.json":Ur,"/levels/008.json":Wr,"/levels/009.json":Gr,"/levels/010.json":Kr,"/levels/011.json":qr,"/levels/012.json":Jr,"/levels/013.json":Yr,"/levels/014.json":Xr,"/levels/015.json":Zr,"/levels/016.json":Qr,"/levels/017.json":$r,"/levels/018.json":ei,"/levels/019.json":ti,"/levels/020.json":ni,"/levels/021.json":ri,"/levels/022.json":ii,"/levels/023.json":ai,"/levels/024.json":oi,"/levels/025.json":si,"/levels/026.json":ci,"/levels/027.json":li,"/levels/028.json":ui,"/levels/029.json":di,"/levels/030.json":fi,"/levels/031.json":pi,"/levels/032.json":mi,"/levels/033.json":hi,"/levels/034.json":gi,"/levels/035.json":_i,"/levels/036.json":vi,"/levels/037.json":yi,"/levels/038.json":bi,"/levels/039.json":xi,"/levels/040.json":Si,"/levels/041.json":Ci,"/levels/042.json":wi,"/levels/043.json":Ti,"/levels/044.json":Ei,"/levels/045.json":Di,"/levels/046.json":Oi,"/levels/047.json":ki,"/levels/048.json":Ai,"/levels/049.json":ji,"/levels/050.json":Mi,"/levels/051.json":Ni,"/levels/052.json":Pi,"/levels/053.json":Fi,"/levels/054.json":Ii,"/levels/055.json":Li,"/levels/056.json":Ri,"/levels/057.json":zi,"/levels/058.json":Bi,"/levels/059.json":Vi,"/levels/060.json":Hi,"/levels/061.json":Ui,"/levels/062.json":Wi,"/levels/063.json":Gi,"/levels/064.json":Ki,"/levels/065.json":qi,"/levels/066.json":Ji,"/levels/067.json":Yi,"/levels/068.json":Xi,"/levels/069.json":Zi,"/levels/070.json":Qi,"/levels/071.json":$i,"/levels/072.json":ea,"/levels/073.json":ta,"/levels/074.json":na,"/levels/075.json":ra,"/levels/076.json":ia,"/levels/077.json":aa,"/levels/078.json":oa,"/levels/079.json":sa,"/levels/080.json":ca,"/levels/081.json":la,"/levels/082.json":ua,"/levels/083.json":da,"/levels/084.json":fa,"/levels/085.json":pa,"/levels/086.json":ma,"/levels/087.json":ha,"/levels/088.json":ga,"/levels/089.json":_a,"/levels/090.json":va,"/levels/091.json":ya,"/levels/092.json":ba,"/levels/093.json":xa,"/levels/094.json":Sa,"/levels/095.json":Ca,"/levels/096.json":wa,"/levels/097.json":Ta,"/levels/098.json":Ea,"/levels/099.json":Da,"/levels/100.json":Oa,"/levels/101.json":ka,"/levels/102.json":Aa,"/levels/103.json":ja,"/levels/104.json":Ma,"/levels/105.json":Na,"/levels/106.json":Pa,"/levels/107.json":Fa,"/levels/108.json":Ia,"/levels/109.json":La,"/levels/110.json":Ra,"/levels/111.json":za,"/levels/112.json":Ba,"/levels/113.json":Va,"/levels/114.json":Ha,"/levels/115.json":Ua,"/levels/116.json":Wa,"/levels/117.json":Ga,"/levels/118.json":Ka,"/levels/119.json":qa,"/levels/120.json":Ja,"/levels/121.json":Ya,"/levels/122.json":Xa,"/levels/123.json":Za,"/levels/124.json":Qa});function to(){let e=0;return $a.chapters.map(t=>{let n={name:t.name,firstIndex:e,count:t.levels.length};return e+=t.levels.length,n})}function no(){return $a.chapters.flatMap(e=>e.levels).map(e=>{let t=eo[`/levels/${e}.json`];if(!t)throw Error(`levels/index.json lists ${e}, but ${e}.json is missing`);return t})}function ro(){return window.devicePixelRatio}function io(){return xn*ro()}function ao(e){return Math.max(1,Math.round(e*io()))}function oo(e,t){return Math.max(1,Math.round(e.get().farPx*t.get().sizeScale))/ro()}function so(){document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen({navigationUI:`hide`}).catch(()=>{})}var co={N:`S`,E:`W`,S:`N`,W:`E`};function lo(e){return co[e]}var uo={kind:`wall`},fo={kind:`floor`},po={kind:`platform`},mo={kind:`pit`},ho={"#":{kind:`wall`},".":{kind:`floor`},S:{kind:`floor`},E:{kind:`floor`},o:{kind:`pit`},"=":{kind:`platform`},">":{kind:`ramp`,rise:`E`},"<":{kind:`ramp`,rise:`W`},v:{kind:`ramp`,rise:`S`},"^":{kind:`ramp`,rise:`N`}};function go(e){let t=e.grid.map(e=>[...e].map(e=>ho[e]??ho[`#`]));return{width:e.grid[0]?.length??0,depth:e.grid.length,cells:t}}function _o(e,t,n){return e.cells[n]?.[t]??uo}function vo(e){switch(e.kind){case`wall`:return 2;case`platform`:return 1;case`pit`:return-1;case`ramp`:return 1/2;case`floor`:case`tunnel`:return 0}}var yo={kind:`pit`};function bo(e){return e===`pit`?-1:+(e===`platform`)}function xo(e){return e===`pit`?yo:e===`platform`?po:fo}var So=1e3,Co=e=>e/Xt*So;function wo(e,t){let[n,r]=e.at,i=t.cells[r]?.[n]?.kind===`platform`?`platform`:`floor`,a=+(i===`platform`),o=e.top===`platform`?1:null,s=e.down*So,c=e.up*So,l=a-Zt,u=o===null?0:500,d=Co(2-l)+u,f=Co(2-a)+u,p=o===null?0:s+Co(o-l)+u,m=o===null?0:s+d+c+Co(2-o)+u;return{id:e.id,rect:{x0:n,z0:r,x1:n+e.size,z1:r+e.size},cx:n+e.size/2,cz:r+e.size/2,radius:e.size/2,base:i,baseHeight:a,topHeight:2,stopHeight:o,stopEndMs:p,sinkStopEndMs:m,downMs:s,riseMs:d,upMs:c,sinkMs:f,cycleMs:s+d+c+f,phaseMs:e.phase*So}}function To(e,t){return(t+e.phaseMs)%e.cycleMs}function Eo(e,t){let{downMs:n,riseMs:r,upMs:i,stopHeight:a}=e;return t<n?e.baseHeight:t>=n+r+i?a!==null&&t<e.sinkStopEndMs?a:e.baseHeight:a!==null&&t<e.stopEndMs?a:e.topHeight}function Do(e,t){let{downMs:n,riseMs:r,upMs:i,baseHeight:a,topHeight:o}=e,s=Xt/So;if(t<n)return a;if(t<n+r){let r=a-Zt+(t-n)*s,i=e.stopHeight;return i!==null&&r>i&&(r=t<e.stopEndMs?i:i+(t-e.stopEndMs)*s),Math.min(o,Math.max(a,r))}if(t<n+r+i)return o;let c=o-(t-n-r-i)*s,l=e.stopHeight;return l!==null&&c<l&&(c=t<e.sinkStopEndMs?l:l-(t-e.sinkStopEndMs)*s),Math.max(a,c)}function Oo(e){return e.map(e=>({id:e.id,x:e.at[0],z:e.at[1]}))}function ko(e,t){return{x0:e,z0:t,x1:e+2,z1:t+2}}function Ao(e){let t=[];for(let n=e.z0;n<e.z1;n++)for(let r=e.x0;r<e.x1;r++)t.push([r,n]);return t}function jo(e){let{x0:t,z0:n,x1:r,z1:i}=e.rect;return e.axis===`EW`?[{x0:t-1,z0:n,x1:t,z1:i},{x0:r,z0:n,x1:r+1,z1:i}]:[{x0:t,z0:n-1,x1:r,z1:n},{x0:t,z0:i,x1:r,z1:i+1}]}function Mo(e,t){let n=Array(e.width*e.depth).fill(!1),r=([t,r])=>{t>=0&&r>=0&&t<e.width&&r<e.depth&&(n[r*e.width+t]=!0)};r(t.exit);for(let e of t.rects)Ao(e).forEach(r);for(let e of t.tunnels)for(let t of jo(e))Ao(t).forEach(r);return n}function No(e){return e===`W`||e===`N`?-1:1}function Po(e,t,n){return e.map((e,r)=>{let[i,a]=e.at,[o,s]=e.size,c={x0:i,z0:a,x1:i+o,z1:a+s};for(let e=a;e<c.z1;e++)for(let a=i;a<c.x1;a++)a<t.width&&e<t.depth&&(n[e*t.width+a]=r);let l=o>=s?`EW`:`NS`;return{id:e.id,rect:c,axis:l,length:l===`EW`?o:s,startLean:No(e.down)}})}var Fo={N:{x:0,z:-1},E:{x:1,z:0},S:{x:0,z:1},W:{x:-1,z:0}};function Io(e,t){for(let n=0;n<e.grid.length;n++){let r=e.grid[n].indexOf(t);if(r>=0)return[r,n]}throw Error(`level ${e.id} has no "${t}" cell`)}function Lo(e,t,n){return n*e.width+t}function Ro(e){let t=go(e),n=Array(t.width*t.depth).fill(-1),r=Array(t.width*t.depth).fill(-1),i=e.gates.map((e,r)=>{for(let[i,a]of e.cells)n[Lo(t,i,a)]=r;return{id:e.id,cells:e.cells,startsOpen:e.open}}),a=Array(t.width*t.depth).fill(-1),o=(e.lifts??[]).map((e,n)=>{let[r,i]=e.at,o={x0:r,z0:i,x1:r+e.size[0],z1:i+e.size[1]};for(let e=i;e<o.z1;e++)for(let i=r;i<o.x1;i++)a[Lo(t,i,e)]=n;return{id:e.id,rect:o,low:e.low,high:e.high,lowHeight:bo(e.low),highHeight:bo(e.high),mode:e.mode,startsHigh:e.starts===`high`}}),s=Array(t.width*t.depth).fill(-1),c=(e.pistons??[]).map((e,n)=>{let r=wo(e,t),{rect:i}=r;for(let e=i.z0;e<i.z1;e++)for(let r=i.x0;r<i.x1;r++)s[Lo(t,r,e)]=n;return r}),l=Array(t.width*t.depth).fill(-1),u=(e.tunnels??[]).map((e,n)=>{let[r,i]=e.at,a={x0:r,z0:i,x1:r+e.size[0],z1:i+e.size[1]};for(let e=i;e<a.z1;e++)for(let i=r;i<a.x1;i++)l[Lo(t,i,e)]=n;return{id:e.id,rect:a,axis:e.axis}}),d=Array(t.width*t.depth).fill(-1),f=(e.crumbles??[]).map((e,n)=>{let[r,i]=e.at,a={x0:r,z0:i,x1:r+e.size[0],z1:i+e.size[1]};for(let e=i;e<a.z1;e++)for(let i=r;i<a.x1;i++)d[Lo(t,i,e)]=n;let o=t.cells[i]?.[r]?.kind===`platform`?`platform`:`floor`;return{id:e.id,rect:a,base:o}}),p=Array(t.width*t.depth).fill(-1),m=(e.teleports??[]).flatMap((e,n)=>e.rings.map(([e,r],i)=>{let a=n*2+i,o={x0:e,z0:r,x1:e+2,z1:r+2};for(let n=r;n<o.z1;n++)for(let r=e;r<o.x1;r++)p[Lo(t,r,n)]=a;let s=t.cells[r]?.[e]?.kind===`platform`?`platform`:`floor`;return{pair:n,partner:n*2+1-i,rect:o,base:s,midX:e+1,midZ:r+1}})),h=Array(t.width*t.depth).fill(-1),g=(e.conveyors??[]).map((e,n)=>{let[r,i]=e.at,a={x0:r,z0:i,x1:r+e.size[0],z1:i+e.size[1]};for(let e=i;e<a.z1;e++)for(let i=r;i<a.x1;i++)h[Lo(t,i,e)]=n;let o=t.cells[i]?.[r]?.kind===`platform`?`platform`:`floor`,s=Fo[e.dir];return{id:e.id,rect:a,base:o,dir:e.dir,stepX:s.x,stepZ:s.z,strength:e.strength,speed:e.strength===`oneway`?4:We}}),_=Array(t.width*t.depth).fill(-1),v=Po(e.seesaws??[],t,_),y=e.switches.map((e,n)=>{r[Lo(t,e.at[0],e.at[1])]=n;let a=t=>e.toggles.map(e=>t.findIndex(t=>t.id===e)).filter(e=>e>=0);return{at:e.at,gates:a(i),lifts:a(o),conveyors:a(g)}}),b=e.movers.map(e=>{let t=e.to[0]-e.from[0],n=e.to[1]-e.from[1];return{id:e.id,from:e.from,stepX:Math.sign(t),stepZ:Math.sign(n),length:Math.abs(t)+Math.abs(n),width:e.size[0],depth:e.size[1],height:e.height}}),x=Io(e,`S`),S=Io(e,`E`),C=b.map(e=>{let t=e.from[0]+e.stepX*e.length,n=e.from[1]+e.stepZ*e.length;return{x0:Math.min(e.from[0],t),z0:Math.min(e.from[1],n),x1:Math.max(e.from[0],t)+e.width,z1:Math.max(e.from[1],n)+e.depth}}),w=Mo(t,{exit:S,rects:[...o.map(e=>e.rect),...c.map(e=>e.rect),...m.map(e=>e.rect),...u.map(e=>e.rect),...v.map(e=>e.rect),...C],tunnels:u});return{id:e.id,grid:t,start:x,exit:S,switches:y,gates:i,movers:b,lifts:o,liftAt:a,pistons:c,pistonAt:s,tunnels:u,tunnelAt:l,crumbles:f,crumbleAt:d,rings:m,ringAt:p,conveyors:g,conveyorAt:h,seesaws:v,seesawAt:_,blocks:Oo(e.blocks??[]),blockBarred:w,lanternRadius:e.lantern?e.lantern.radius??3.5:null,gateAt:n,switchAt:r}}function zo(e,t){return{x0:e,z0:t,x1:e+1,z1:t+1}}function Bo(e,t,n){return t>=e.x0&&t<e.x1&&n>=e.z0&&n<e.z1}function Vo(e,t,n){let r=t-Math.min(e.x1,Math.max(e.x0,t)),i=n-Math.min(e.z1,Math.max(e.z0,n));return Math.hypot(r,i)}function Ho(e,t){return t.high?e.highHeight:e.lowHeight}function Uo(e,t){return t.height===e.lowHeight?e.low:t.height===e.highHeight?e.high:null}function Wo(e,t){let n=Uo(e,t);return n?xo(n):uo}function Go(e,t){return e.mode===`switch`&&Uo(e,t)!==null&&t.height!==Ho(e,t)?Gt:0}function Ko(e,t){return t.height-Go(e,t)}function qo(e,t,n){return Vo(e,t.x,t.z)>=n-1e-6?`off`:t.x-n>=e.x0-1e-6&&t.x+n<=e.x1+1e-6&&t.z-n>=e.z0-1e-6&&t.z+n<=e.z1+1e-6?`fully`:`partly`}function Jo(e,t,n){for(let r of e.switches[n].lifts){let n=e.lifts[r],i=t.lifts[r];i.high=!i.high,i.height===Ho(n,i)?i.waitMs=0:Uo(n,i)!==null&&(i.waitMs=Wt)}}function Yo(e,t,n,r){let i=qo(e.rect,n.marble,r);return i===`partly`||e.mode===`switch`&&i===`fully`&&Ho(e,t)===-1}function Xo(e,t,n,r,i,a,o){if(t.height===Ho(e,t)){if(e.mode===`switch`||t.pauseMs>0){t.pauseMs=Math.max(0,t.pauseMs-i);return}t.high=!t.high}if(Uo(e,t)!==null){if(t.waitMs>0){let e=Math.ceil(t.waitMs/500);if(t.waitMs=Math.max(0,t.waitMs-i),Math.ceil(t.waitMs/500)<e&&o.push({type:`liftTick`,liftIndex:n}),t.waitMs>0)return}if(Yo(e,t,r,a))return;t.height-=Go(e,t)}let s=Ho(e,t),c=Ht*i/1e3;Math.abs(s-t.height)<=c?(t.height=s,e.mode===`auto`&&(t.pauseMs=Ut),o.push({type:`liftStopped`,liftIndex:n})):t.height+=Math.sign(s-t.height)*c}function Zo(e,t,n,r,i){e.lifts.forEach((e,a)=>Xo(e,t.lifts[a],a,t,n,r,i))}function Qo(e){return+(e.base===`platform`)}var $o=1e-6;function es(){return{stage:`whole`,ms:0,leftX:0,leftZ:0}}function ts(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.crumbleAt[Lo(r,t,n)]}function ns(e){return e.stage===`sinking`||e.stage===`gone`}function rs(e,t,n,r){let i=ts(e,n,r);return i>=0&&ns(t.crumbles[i])}function is(e,t){return ns(t)?-1:t.stage===`waiting`?Qo(e)-Qe:null}function as(e,t){let{marble:n}=t;if(t.riding>=0||t.lift>=0||t.piston>=0||!Bo(e.rect,n.x,n.z))return!1;let r=Qo(e);return Math.abs(n.height-r)<=Qe+$o}function os(e,t,n,r,i,a,o){let s=r.phase===`playing`;switch(t.stage){case`whole`:s&&(as(e,r)||vs(r,e.rect))&&(t.stage=`marked`);return;case`marked`:{let{marble:i}=r;if(!s||qo(e.rect,i,a)!==`off`||vs(r,e.rect))return;let{rect:c}=e;t.stage=`waiting`,t.ms=0,t.leftX=Math.min(c.x1,Math.max(c.x0,i.x)),t.leftZ=Math.min(c.z1,Math.max(c.z0,i.z)),o.push({type:`crumbleCracked`,crumbleIndex:n});return}case`waiting`:if(t.ms+=i,t.ms<600)return;t.stage=`sinking`,t.ms=0,o.push({type:`crumbleSinking`,crumbleIndex:n});return;case`sinking`:t.ms+=i,t.ms>=1200&&(t.stage=`gone`);return;case`gone`:return}}function ss(e,t,n,r,i){e.crumbles.forEach((e,a)=>os(e,t.crumbles[a],a,t,n,r,i))}function cs(e){return e.crumbles.some(e=>e.stage===`waiting`||e.stage===`sinking`)}var ls=1e-6;function us({x:e,z:t}){return{stage:`standing`,x:e,z:t,fromX:e,fromZ:t,ms:0,moved:0,stillMs:300,carried:!1,stopped:!1}}function ds(e){return e.stage!==`sunk`}function fs(e){let t=e.stage===`dropping`?1-Math.min(1,e.ms/400):0;return ko(e.x+(e.fromX-e.x)*t,e.z+(e.fromZ-e.z)*t)}function ps(e){return e.stage===`sunk`?0:e.stage===`standing`?1:1-Math.min(1,e.ms/400)*1}function ms(e){return e.moved/(8/1e3)}function hs(e){return e.blocks.some(e=>e.stage===`dropping`||e.moved>0)}function gs(e,t,n){return e.blocks.some(e=>e.stage===`sunk`&&Bo(ko(e.x,e.z),t+.5,n+.5))}function _s(e,t){let n=Math.min(e.x1,t.x1)-Math.max(e.x0,t.x0),r=Math.min(e.z1,t.z1)-Math.max(e.z0,t.z0);return Math.max(0,n)*Math.max(0,r)}function vs(e,t){return e.blocks.some(e=>ds(e)&&_s(fs(e),t)>1e-6)}function ys(e,t,n){let{x:r,z:i}=e.marble;return Vo(t,r,i)<n-Tt}function bs(e,t,n,r){let{grid:i}=e;if(n<0||r<0||n>=i.width||r>=i.depth||e.blockBarred[Lo(i,n,r)])return`wall`;if(gs(t,n,r))return`open`;let a=ts(e,n,r);if(a>=0){let n=e.crumbles[a],{stage:r}=t.crumbles[a];return n.base===`floor`?r===`gone`?`pit`:r===`whole`||r===`marked`?`open`:`wall`:`wall`}let o=e.gateAt[Lo(i,n,r)];if(o>=0)return t.gates[o].raised===0?`open`:`wall`;let s=_o(i,n,r).kind;return s===`floor`?`open`:s===`pit`?`pit`:`wall`}function xs(e,t){return e===`EW`?t===`E`||t===`W`:t===`N`||t===`S`}function Ss(e,t){switch(e.kind){case`floor`:return`floor`;case`platform`:return`platform`;case`ramp`:return t===e.rise?`platform`:t===lo(e.rise)?`floor`:null;case`tunnel`:return xs(e.axis,t)?`floor`:null;default:return null}}function Cs(e,t){switch(e.kind){case`floor`:return`floor`;case`platform`:return`platform`;case`pit`:return`any`;case`ramp`:return t===e.rise?`floor`:t===lo(e.rise)?`platform`:null;case`tunnel`:return xs(e.axis,t)?`floor`:null;case`wall`:return null}}function ws(e,t,n){if(e===null)return!1;let r=Cs(t,n);return r===`any`||r===e}function Ts(e,t,n){return e.kind===`ramp`&&t.kind===`ramp`&&e.rise===t.rise&&n!==e.rise&&n!==lo(e.rise)}function Es(e,t){return e.kind===`tunnel`&&t.kind===`tunnel`}function Ds(e,t,n){return Ts(e,t,n)||Es(e,t)||ws(Ss(e,n),t,n)}function Os(e){return{height:Do(e,To(e,0)),dip:0}}function ks(e){return e.height-e.dip}var As=Xt*8/1e3;function js(e,t){return t.height>=e.topHeight-As/2}function Ms(e,t){return t.height===e.baseHeight||t.height===e.stopHeight||t.height===e.topHeight}function Ns(e,t,n){let r=Math.hypot(t.x-e.cx,t.z-e.cz);return r>=e.radius+n-1e-6?`off`:r+n<=e.radius+1e-6?`fully`:`partly`}function Ps(e,t,n){return Bo(e.rect,t,n)?Math.hypot(t-e.cx,n-e.cz)<e.radius||Math.abs(t-e.cx)<=.25||Math.abs(n-e.cz)<=.25:!1}function Fs(e,t){let n=To(e,t);return n<e.downMs&&n>=e.downMs-1e3}function Is(e,t,n,r,i){let a=Eo(e,To(e,r)),o=t.height===e.baseHeight;if(t.height===a){t.dip=o&&Fs(e,r)?Zt:0;return}o&&(t.height-=t.dip,i.push({type:`pistonRising`,pistonIndex:n})),t.dip=0;let s=As;Math.abs(a-t.height)<=s?t.height=a:t.height+=Math.sign(a-t.height)*s}function Ls(e,t,n){let r=t.steps*8;e.pistons.forEach((e,i)=>Is(e,t.pistons[i],i,r,n))}var Rs=1e-9,zs=1/2,Bs=1/2;function Vs(e){return{lean:e.startLean,target:e.startLean}}function Hs(e,t,n){return e.axis===`EW`?t-e.rect.x0:n-e.rect.z0}function Us(e,t,n){let r=Math.min(e.length,Math.max(0,n));return zs+t*Bs*(1-2*r/e.length)}function Ws(e,t,n,r){return Us(e,t.lean,Hs(e,n,r))}function Gs(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.seesawAt[n*r.width+t]}function Ks(e,t,n){let r=Gs(e,Math.floor(t),Math.floor(n));return r>=0&&Bo(e.seesaws[r].rect,t,n)?r:-1}function qs(e){return e.lean!==e.target}function Js(e,t,n,r){let i=Hs(e,n,r)-e.length/2;return i<-.5?-1:i>.5?1:t.target}function Ys(e,t,n,r){let i=2*n/fn;e.seesaws.forEach((e,n)=>{let a=t.seesaws[n];if(t.seesaw===n&&t.phase===`playing`&&(a.target=Js(e,a,t.marble.x,t.marble.z)),!qs(a))return;let o=Math.sign(a.target-a.lean),s=a.lean+o*i;(a.target-s)*o>Rs?a.lean=s:(a.lean=a.target,r.push({type:`seesawLanded`,seesawIndex:n,withMarble:t.seesaw===n}))})}var Xs=1e-6,Zs=fo;function Qs(e,t,n){let{rect:r}=e;return e.axis===`EW`?t<r.x0||t>=r.x1:n<r.z0||n>=r.z1}function $s(e,t,n,r){return Us(e,t,Hs(e,n+.5,r+.5)<e.length/2?0:e.length)}function ec(e){return e.kind===`floor`||e.kind===`platform`}function tc(e,t,n,r,i,a,o){let s=Gs(e,n,r);if(s<0)return null;if(s===t.dropSeesaw)return o;let c=e.seesaws[s];return Qs(c,i,a)&&$s(c,t.seesaws[s].lean,i,a)<=t.marble.height+Xs?o:uo}function nc(e,t,n,r,i){let a=t.seesaw;if(Gs(e,n,r)===a)return Zs;if(i.kind===`pit`)return mo;if(!ec(i))return uo;let o=e.seesaws[a],s=t.seesaws[a].lean,c=vo(i);return t.dropSeesaw===a&&Math.abs(c-t.dropFrom)<Xs||Qs(o,n,r)&&c<=$s(o,s,n,r)+Xs?Zs:uo}var rc={EW:{kind:`tunnel`,axis:`EW`},NS:{kind:`tunnel`,axis:`NS`}};function ic(e){return rc[e]}function ac(e){return e<Xn}function oc(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.tunnelAt[Lo(r,t,n)]}function sc(e,t,n,r,i){if(!ac(i))return t;let a=oc(e,n,r);return a<0?t:ic(e.tunnels[a].axis)}function cc(e,t,n,r){return ac(r)?e.tunnels.findIndex(e=>Bo(e.rect,t,n)):-1}function lc(e){return+(e===`platform`)}function uc(e){return e===`platform`?po:fo}function dc(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.gateAt[Lo(r,t,n)]}function fc(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.liftAt[Lo(r,t,n)]}function pc(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.pistonAt[Lo(r,t,n)]}function mc(e,t,n){let r=pc(e,Math.floor(t),Math.floor(n));return r<0?-1:Ps(e.pistons[r],t,n)?r:-1}function hc(e,t,n,r){if(gs(t,n,r))return fo;let i=fc(e,n,r);if(i>=0)return Wo(e.lifts[i],t.lifts[i]);if(Gs(e,n,r)>=0)return uo;if(rs(e,t,n,r))return mo;let a=dc(e,n,r);return a<0?_o(e.grid,n,r):t.gates[a].raised<.5?fo:uo}function gc(e,t,n){let r=e.movers[n],i=t.movers[n].travelled,a=r.from[0]+r.stepX*i,o=r.from[1]+r.stepZ*i;return{x0:a,z0:o,x1:a+r.width,z1:o+r.depth}}function _c(e,t,n,r){for(let i=0;i<e.movers.length;i++)if(Bo(gc(e,t,i),n,r))return i;return-1}function vc(e,t,n){let r=t-Math.floor(t),i=n-Math.floor(n);return 0+{E:r,W:1-r,S:i,N:1-i}[e.rise]*1}function yc(e,t,n,r){let i=_c(e,t,n,r);if(i>=0)return lc(e.movers[i].height);let a=Math.floor(n),o=Math.floor(r),s=fc(e,a,o);if(s>=0)return Ko(e.lifts[s],t.lifts[s]);let c=mc(e,n,r);if(c>=0)return ks(t.pistons[c]);let l=Ks(e,n,r);if(l>=0)return Ws(e.seesaws[l],t.seesaws[l],n,r);if(gs(t,a,o))return 0;let u=dc(e,a,o);if(u>=0)return 0+t.gates[u].raised*2;let d=ts(e,a,o);if(d>=0){let n=is(e.crumbles[d],t.crumbles[d]);if(n!==null)return n}let f=sc(e,_o(e.grid,a,o),a,o,t.marble.height);return f.kind===`ramp`?vc(f,n,r):vo(f)}var bc=1e-6;function xc(e){return e.kind===`floor`||e.kind===`platform`}function Sc(e,t){return(xc(e)||e.kind===`pit`)&&vo(e)<t-bc}var Cc={1:`E`,[-1]:`W`},wc={1:`S`,[-1]:`N`};function Tc(e,t){if(t.lift>=0)return Uo(e.lifts[t.lift],t.lifts[t.lift])===null;if(t.piston<0)return!1;let n=e.pistons[t.piston],r=t.pistons[t.piston];return!Ms(n,r)||r.height===n.topHeight}function Ec(e,t){return t.lift>=0?Ko(e.lifts[t.lift],t.lifts[t.lift]):t.piston>=0?ks(t.pistons[t.piston]):null}function Dc(e){return e.riding<0&&e.marble.height<=-1+bc}function Oc(e,t){if(t.riding>=0)return uc(e.movers[t.riding].height);if(Dc(t))return uc(`floor`);if(t.seesaw>=0)return Zs;if(t.lift>=0){let n=Uo(e.lifts[t.lift],t.lifts[t.lift]);return n?xo(n):uc(`floor`)}if(t.piston>=0){let n=e.pistons[t.piston],r=t.pistons[t.piston];return r.height===n.baseHeight?uc(n.base):r.height===n.stopHeight?uc(`platform`):uc(`floor`)}let{x:n,z:r,height:i}=t.marble,a=Math.floor(n),o=Math.floor(r);return sc(e,hc(e,t,a,o),a,o,i)}function kc(e){return e.kind===`floor`||e.kind===`pit`}function Ac(e,t,n,r,i,a){if(!(a&&kc(t))&&!Ds(e,t,r))return!1;let o=a&&kc(n);return o&&(t.kind===`ramp`||t.kind===`platform`)?!0:t.kind===`pit`?o||ws(Ss(e,r),n,i):Ds(t,n,i)}function jc(e,t,n,r){if(e.kind!==`ramp`)return Ss(e,`N`);let i=(r.x0+r.x1)/2-(t+.5),a=(r.z0+r.z1)/2-(n+.5);return{E:i,W:-i,S:a,N:-a}[e.rise]>0?`platform`:`floor`}var Mc={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};function Nc(e,t,n,r){if(e.kind!==`ramp`)return r;let[i,a]=Mc[e.rise],o=t*i+n*a;return o>0?lc(`platform`):o<0?lc(`floor`):r}function Pc(e,t){let n=Math.floor(t.marble.x),r=Math.floor(t.marble.z),i=Oc(e,t),a=Tc(e,t),o=Dc(t),s=t.lift>=0,c=Ec(e,t),l=c!==null,u=t.dropLift>=0||t.dropPiston>=0,d=!s&&t.piston<0&&!o&&(i.kind===`ramp`||i.kind===`platform`||t.seesaw>=0),f=(d,f)=>{let p=n+d,m=r+f,h=fc(e,p,m);if(s&&h===t.lift)return i;if(o)return hc(e,t,p,m).kind===`pit`?i:uo;if(!s&&u&&h>=0&&h===t.dropLift)return i;if(t.seesaw>=0)return nc(e,t,p,m,sc(e,hc(e,t,p,m),p,m,t.marble.height));let g=tc(e,t,p,m,n,r,i);if(g)return g;let _=pc(e,p,m);if(_>=0){if(_===t.piston)return i;let n=e.pistons[_].baseHeight,r=ks(t.pistons[_]);if(t.marble.height>n+bc&&r<=t.marble.height+bc)return i}if(!s&&h>=0&&xc(i)){let n=Ko(e.lifts[h],t.lifts[h]);if(Uo(e.lifts[h],t.lifts[h])!==`pit`&&n<t.marble.height-bc)return i}let v=sc(e,hc(e,t,p,m),p,m,Nc(i,d,f,t.marble.height));return l&&Sc(v,c)||t.piston>=0&&xc(v)&&vo(v)<=c+.1+bc||l&&u&&xc(v)&&Math.abs(vo(v)-t.dropFrom)<bc?i:a?uo:v},p=[];for(let e of[-1,0,1])for(let t of[-1,0,1]){if(t===0&&e===0)continue;let a=Cc[t],o=wc[e],s;if(a&&o)s=Ac(i,f(t,0),f(t,e),a,o,d)&&Ac(i,f(0,e),f(t,e),o,a,d);else{let n=a??o,r=f(t,e);s=d&&kc(r)||Ds(i,r,n)}s||p.push(zo(n+t,r+e))}for(let e of t.blocks)ds(e)&&p.push(fs(e));for(let a=0;a<e.movers.length&&!o;a++){if(a===t.riding)continue;let o=gc(e,t,a),s=e.movers[a].height;!(l&&lc(s)<c-bc)&&jc(i,n,r,o)!==s&&p.push(o)}return p}var Fc={x:0,z:0},Ic=1e-6;function Lc(){return{reversed:!1,shift:0}}function Rc(e){return+(e.base===`platform`)}function zc(e){return e.strength===`oneway`?3:Ge}function Bc(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.conveyorAt[Lo(r,t,n)]}function Vc(e){return e.reversed?-1:1}function Hc(e,t,n){e.conveyors.forEach((e,r)=>{let i=t.conveyors[r],a=Ke;i.shift=((i.shift+Vc(i)*zc(e)*n/1e3)%a+a)%a})}function Uc(e,t,n){for(let r of e.switches[n].conveyors){let e=t.conveyors[r];e.reversed=!e.reversed}}function Wc(e,t){if(e.conveyors.length===0||t.riding>=0||t.lift>=0||t.piston>=0||Dc(t))return Fc;let{marble:n}=t,r=Bc(e,Math.floor(n.x),Math.floor(n.z));if(r<0)return Fc;let i=e.conveyors[r];if(Math.abs(n.height-Rc(i))>Ic)return Fc;let a=i.speed*Vc(t.conveyors[r]);return{x:i.stepX*a,z:i.stepZ*a}}var Gc={x:0,z:0};function Kc(e,t,n,r=3,i=Fc){let a=r/3,o=Math.hypot(t.x,t.z),s=o>=wt,c=s?r/Math.max(1,o):0,l=i.x!==0||i.z!==0,u=t.x*c+i.x*a,d=t.z*c+i.z*a,f=l?4*a:r,p=Math.hypot(u,d);p>f&&(u*=f/p,d*=f/p);let m=Math.hypot(e.vx,e.vz),h=u-e.vx,g=d-e.vz,_=Math.hypot(h,g),v=(s?12:8)*a*n;_<=v?(e.vx+=h,e.vz+=g):(e.vx+=h/_*v,e.vz+=g/_*v);let y=Math.max(f,m),b=Math.hypot(e.vx,e.vz);b>y&&(e.vx*=y/b,e.vz*=y/b)}function qc(e,t){let n=Math.min(1,Math.hypot(e,t));if(n<.12)return Gc;let r=(n-ht)/(1-ht)/Math.hypot(e,t);return{x:e*r,z:t*r}}function Jc(e,t){let n=null,r=0,i=0;e.addEventListener(`pointerdown`,t=>{n!==null||t.pointerType===`mouse`&&t.button!==0||(n=t.pointerId,r=t.clientX,i=t.clientY,e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,e=>{e.pointerId===n&&(t(e.clientX-r,e.clientY-i),r=e.clientX,i=e.clientY)});let a=e=>{e.pointerId===n&&(n=null)};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a)}var Yc={ArrowLeft:{x:-1,z:0},ArrowRight:{x:1,z:0},ArrowUp:{x:0,z:-1},ArrowDown:{x:0,z:1}};function Xc(e){let t=new Set,n=()=>{let n=0,r=0;for(let e of t)n+=Yc[e].x,r+=Yc[e].z;e(n===0&&r===0?Gc:{x:n,z:r})};window.addEventListener(`keydown`,e=>{e.key in Yc&&(e.preventDefault(),t.has(e.key)||(t.add(e.key),n()))}),window.addEventListener(`keyup`,e=>{t.delete(e.key)&&n()}),window.addEventListener(`blur`,()=>{t.size!==0&&(t.clear(),n())})}var Zc=1e3,Qc=1001,$c=1002,el=1003,tl=1004,nl=1005,rl=1006,il=1007,al=1008,ol=1009,sl=1010,cl=1011,ll=1012,ul=1013,dl=1014,fl=1015,pl=1016,ml=1017,hl=1018,gl=1020,_l=35902,vl=35899,yl=1021,bl=1022,xl=1023,Sl=1026,Cl=1027,wl=1028,Tl=1029,El=1030,Dl=1031,Ol=1033,kl=33776,Al=33777,jl=33778,Ml=33779,Nl=35840,Pl=35841,Fl=35842,Il=35843,Ll=36196,Rl=37492,zl=37496,Bl=37488,Vl=37489,Hl=37490,Ul=37491,Wl=37808,Gl=37809,Kl=37810,ql=37811,Jl=37812,Yl=37813,Xl=37814,Zl=37815,Ql=37816,$l=37817,eu=37818,tu=37819,nu=37820,ru=37821,iu=36492,au=36494,ou=36495,su=36283,cu=36284,lu=36285,uu=36286,du=2300,fu=2301,pu=2302,mu=2303,hu=2400,gu=2401,_u=2402,vu=3200,yu=`srgb`,bu=`srgb-linear`,xu=`linear`,Su=`srgb`,Cu=7680,wu=35044,Tu=2e3;function Eu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Du(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ou(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ku(){let e=Ou(`canvas`);return e.style.display=`block`,e}var Au={};function ju(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Mu(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Mu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Mu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nu(...e){let t=e.join(` `);t in Au||(Au[t]=!0,V(...e))}function Pu(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Fu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Iu=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Lu=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ru=Math.PI/180,zu=180/Math.PI;function Bu(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Lu[e&255]+Lu[e>>8&255]+Lu[e>>16&255]+Lu[e>>24&255]+`-`+Lu[t&255]+Lu[t>>8&255]+`-`+Lu[t>>16&15|64]+Lu[t>>24&255]+`-`+Lu[n&63|128]+Lu[n>>8&255]+`-`+Lu[n>>16&255]+Lu[n>>24&255]+Lu[r&255]+Lu[r>>8&255]+Lu[r>>16&255]+Lu[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function Vu(e,t){return(e%t+t)%t}function Hu(e,t,n){return(1-n)*e+n*t}function Uu(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Wu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(e,t){if(t.constructor===Float32Array)return e;let n=Wu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ku(e,t){if(t.constructor===Float32Array)return e;let n=Wu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new G,Yu=new qu,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Nu(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return Nu(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return Nu(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new K,Zu=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let e={enabled:!0,workingColorSpace:bu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ed(e.r),e.g=ed(e.g),e.b=ed(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=td(e.r),e.g=td(e.g),e.b=td(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xu:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bu]:{primaries:t,whitePoint:r,transfer:xu,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yu},outputColorSpaceConfig:{drawingBufferColorSpace:yu}},[yu]:{primaries:t,whitePoint:r,transfer:Su,toXYZ:Zu,fromXYZ:Qu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yu}}}),e}var q=$u();function ed(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function td(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nd,rd=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nd===void 0&&(nd=Ou(`canvas`)),nd.width=e.width,nd.height=e.height;let t=nd.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nd}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ou(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ed(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ed(t[e]/255)*255):t[e]=ed(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},id=0,ad=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Bu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(od(r[t].image)):e.push(od(r[t]))}else e=od(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function od(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var sd=0,cd=new G,ld=class e extends Iu{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Qc,i=Qc,a=rl,o=al,s=xl,c=ol,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Bu(),this.name=``,this.source=new ad(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cd).x}get height(){return this.source.getSize(cd).y}get depth(){return this.source.getSize(cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x-=Math.floor(e.x);break;case Qc:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y-=Math.floor(e.y);break;case Qc:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ld.DEFAULT_IMAGE=null,ld.DEFAULT_MAPPING=300,ld.DEFAULT_ANISOTROPY=1;var ud=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dd=class extends Iu{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rl,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ud(0,0,e,t),this.scissorTest=!1,this.viewport=new ud(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ld({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rl,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ad(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fd=class extends dd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pd=class extends ld{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=Qc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},md=class extends ld{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=el,this.minFilter=el,this.wrapR=Qc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hd=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gd.setFromMatrixColumn(e,0).length(),i=1/gd.setFromMatrixColumn(e,1).length(),a=1/gd.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,yd)}lookAt(e,t,n){let r=this.elements;return Sd.subVectors(e,t),Sd.lengthSq()===0&&(Sd.z=1),Sd.normalize(),bd.crossVectors(n,Sd),bd.lengthSq()===0&&(Math.abs(n.z)===1?Sd.x+=1e-4:Sd.z+=1e-4,Sd.normalize(),bd.crossVectors(n,Sd)),bd.normalize(),xd.crossVectors(Sd,bd),r[0]=bd.x,r[4]=xd.x,r[8]=Sd.x,r[1]=bd.y,r[5]=xd.y,r[9]=Sd.y,r[2]=bd.z,r[6]=xd.z,r[10]=Sd.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gd.set(r[0],r[1],r[2]).length(),o=gd.set(r[4],r[5],r[6]).length(),s=gd.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_d.copy(this);let c=1/a,l=1/o,u=1/s;return _d.elements[0]*=c,_d.elements[1]*=c,_d.elements[2]*=c,_d.elements[4]*=l,_d.elements[5]*=l,_d.elements[6]*=l,_d.elements[8]*=u,_d.elements[9]*=u,_d.elements[10]*=u,t.setFromRotationMatrix(_d),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tu,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tu,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gd=new G,_d=new hd,vd=new G(0,0,0),yd=new G(1,1,1),bd=new G,xd=new G,Sd=new G,Cd=new hd,wd=new qu,Td=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Td.DEFAULT_ORDER=`XYZ`;var Ed=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Dd=0,Od=new G,kd=new qu,Ad=new hd,jd=new G,Md=new G,Nd=new G,Pd=new qu,Fd=new G(1,0,0),Id=new G(0,1,0),Ld=new G(0,0,1),Rd={type:`added`},zd={type:`removed`},Bd={type:`childadded`,child:null},Vd={type:`childremoved`,child:null},Hd=class e extends Iu{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Bu(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Td,r=new qu,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hd},normalMatrix:{value:new K}}),this.matrix=new hd,this.matrixWorld=new hd,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kd.setFromAxisAngle(e,t),this.quaternion.multiply(kd),this}rotateOnWorldAxis(e,t){return kd.setFromAxisAngle(e,t),this.quaternion.premultiply(kd),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ad.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jd.copy(e):jd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Md.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ad.lookAt(Md,jd,this.up):Ad.lookAt(jd,Md,this.up),this.quaternion.setFromRotationMatrix(Ad),r&&(Ad.extractRotation(r.matrixWorld),kd.setFromRotationMatrix(Ad),this.quaternion.premultiply(kd.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Bd.child=e,this.dispatchEvent(Bd),Bd.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),Vd.child=e,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ad.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ad.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ad),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Bd.child=e,this.dispatchEvent(Bd),Bd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Md,e,Nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Md,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Hd.DEFAULT_UP=new G(0,1,0),Hd.DEFAULT_MATRIX_AUTO_UPDATE=!0,Hd.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ud=class extends Hd{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Wd={type:`move`},Gd=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ud,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ud,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ud,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ud;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qd={h:0,s:0,l:0},Jd={h:0,s:0,l:0};function Yd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=Vu(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Yd(i,r,e+1/3),this.g=Yd(i,r,e),this.b=Yd(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=yu){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yu){let n=Kd[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ed(e.r),this.g=ed(e.g),this.b=ed(e.b),this}copyLinearToSRGB(e){return this.r=td(e.r),this.g=td(e.g),this.b=td(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yu){return q.workingToColorSpace(Xd.copy(this),e),Math.round(U(Xd.r*255,0,255))*65536+Math.round(U(Xd.g*255,0,255))*256+Math.round(U(Xd.b*255,0,255))}getHexString(e=yu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(Xd.copy(this),t);let n=Xd.r,r=Xd.g,i=Xd.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(Xd.copy(this),t),e.r=Xd.r,e.g=Xd.g,e.b=Xd.b,e}getStyle(e=yu){q.workingToColorSpace(Xd.copy(this),e);let t=Xd.r,n=Xd.g,r=Xd.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(qd),this.setHSL(qd.h+e,qd.s+t,qd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qd),e.getHSL(Jd);let n=Hu(qd.h,Jd.h,t),r=Hu(qd.s,Jd.s,t),i=Hu(qd.l,Jd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xd=new J;J.NAMES=Kd;var Zd=class extends Hd{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Td,this.environmentIntensity=1,this.environmentRotation=new Td,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qd=new G,$d=new G,ef=new G,tf=new G,nf=new G,rf=new G,af=new G,of=new G,sf=new G,cf=new G,lf=new ud,uf=new ud,df=new ud,ff=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qd.subVectors(e,t),r.cross(Qd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Qd.subVectors(r,t),$d.subVectors(n,t),ef.subVectors(e,t);let a=Qd.dot(Qd),o=Qd.dot($d),s=Qd.dot(ef),c=$d.dot($d),l=$d.dot(ef),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tf)!==null&&tf.x>=0&&tf.y>=0&&tf.x+tf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tf.x),s.addScaledVector(a,tf.y),s.addScaledVector(o,tf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return lf.setScalar(0),uf.setScalar(0),df.setScalar(0),lf.fromBufferAttribute(e,t),uf.fromBufferAttribute(e,n),df.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lf,i.x),a.addScaledVector(uf,i.y),a.addScaledVector(df,i.z),a}static isFrontFacing(e,t,n,r){return Qd.subVectors(n,t),$d.subVectors(e,t),Qd.cross($d).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qd.subVectors(this.c,this.b),$d.subVectors(this.a,this.b),Qd.cross($d).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nf.subVectors(r,n),rf.subVectors(i,n),of.subVectors(e,n);let s=nf.dot(of),c=rf.dot(of);if(s<=0&&c<=0)return t.copy(n);sf.subVectors(e,r);let l=nf.dot(sf),u=rf.dot(sf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nf,a);cf.subVectors(e,i);let f=nf.dot(cf),p=rf.dot(cf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rf,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return af.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(af,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nf,a).addScaledVector(rf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pf=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hf.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hf.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hf):hf.fromBufferAttribute(r,t),hf.applyMatrix4(e.matrixWorld),this.expandByPoint(hf);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gf.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gf.copy(e.boundingBox)),gf.applyMatrix4(e.matrixWorld),this.union(gf)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hf),hf.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cf),wf.subVectors(this.max,Cf),_f.subVectors(e.a,Cf),vf.subVectors(e.b,Cf),yf.subVectors(e.c,Cf),bf.subVectors(vf,_f),xf.subVectors(yf,vf),Sf.subVectors(_f,yf);let t=[0,-bf.z,bf.y,0,-xf.z,xf.y,0,-Sf.z,Sf.y,bf.z,0,-bf.x,xf.z,0,-xf.x,Sf.z,0,-Sf.x,-bf.y,bf.x,0,-xf.y,xf.x,0,-Sf.y,Sf.x,0];return!Df(t,_f,vf,yf,wf)||(t=[1,0,0,0,1,0,0,0,1],!Df(t,_f,vf,yf,wf))?!1:(Tf.crossVectors(bf,xf),t=[Tf.x,Tf.y,Tf.z],Df(t,_f,vf,yf,wf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hf).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hf).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mf[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mf[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mf[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mf[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mf[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mf[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mf[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mf[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mf)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mf=[new G,new G,new G,new G,new G,new G,new G,new G],hf=new G,gf=new pf,_f=new G,vf=new G,yf=new G,bf=new G,xf=new G,Sf=new G,Cf=new G,wf=new G,Tf=new G,Ef=new G;function Df(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ef.fromArray(e,a);let o=i.x*Math.abs(Ef.x)+i.y*Math.abs(Ef.y)+i.z*Math.abs(Ef.z),s=t.dot(Ef),c=n.dot(Ef),l=r.dot(Ef);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Of=new G,kf=new W,Af=0,jf=class extends Iu{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=fl,this.version=0,this._normalizationScale=e===void 0?void 0:Wu(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kf.fromBufferAttribute(this,t),kf.applyMatrix3(e),this.setXY(t,kf.x,kf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Of.fromBufferAttribute(this,t),Of.applyMatrix3(e),this.setXYZ(t,Of.x,Of.y,Of.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Of.fromBufferAttribute(this,t),Of.applyMatrix4(e),this.setXYZ(t,Of.x,Of.y,Of.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Of.fromBufferAttribute(this,t),Of.applyNormalMatrix(e),this.setXYZ(t,Of.x,Of.y,Of.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Of.fromBufferAttribute(this,t),Of.transformDirection(e),this.setXYZ(t,Of.x,Of.y,Of.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gu(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ku(e,this.array):Math.round(e*t)}},Mf=class extends jf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Nf=class extends jf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pf=class extends jf{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ff=new pf,If=new G,Lf=new G,Rf=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ff.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;If.subVectors(e,this.center);let t=If.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(If,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(If.copy(e.center).add(Lf)),this.expandByPoint(If.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zf=0,Bf=new hd,Vf=new Hd,Hf=new G,Uf=new pf,Wf=new pf,Gf=new G,Kf=class e extends Iu{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Bu(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Eu(e)?Nf:Mf)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bf.makeRotationFromQuaternion(e),this.applyMatrix4(Bf),this}rotateX(e){return Bf.makeRotationX(e),this.applyMatrix4(Bf),this}rotateY(e){return Bf.makeRotationY(e),this.applyMatrix4(Bf),this}rotateZ(e){return Bf.makeRotationZ(e),this.applyMatrix4(Bf),this}translate(e,t,n){return Bf.makeTranslation(e,t,n),this.applyMatrix4(Bf),this}scale(e,t,n){return Bf.makeScale(e,t,n),this.applyMatrix4(Bf),this}lookAt(e){return Vf.lookAt(e),Vf.updateMatrix(),this.applyMatrix4(Vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hf).negate(),this.translate(Hf.x,Hf.y,Hf.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Pf(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Uf.setFromBufferAttribute(n),this.morphTargetsRelative?(Gf.addVectors(this.boundingBox.min,Uf.min),this.boundingBox.expandByPoint(Gf),Gf.addVectors(this.boundingBox.max,Uf.max),this.boundingBox.expandByPoint(Gf)):(this.boundingBox.expandByPoint(Uf.min),this.boundingBox.expandByPoint(Uf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Uf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Wf.setFromBufferAttribute(n),this.morphTargetsRelative?(Gf.addVectors(Uf.min,Wf.min),Uf.expandByPoint(Gf),Gf.addVectors(Uf.max,Wf.max),Uf.expandByPoint(Gf)):(Uf.expandByPoint(Wf.min),Uf.expandByPoint(Wf.max))}Uf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Gf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Gf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Gf.fromBufferAttribute(a,t),o&&(Hf.fromBufferAttribute(e,t),Gf.add(Hf)),r=Math.max(r,n.distanceToSquared(Gf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new jf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new jf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gf.fromBufferAttribute(e,t),Gf.normalize(),e.setXYZ(t,Gf.x,Gf.y,Gf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new jf(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},qf=new G,Jf=new G,Yf=new K,Xf=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=qf.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(qf),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zf=0,Qf=class extends Iu{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Bu(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cu,this.stencilZFail=Cu,this.stencilZPass=Cu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Xf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},$f=new G,ep=new G,tp=new G,np=new G,rp=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$f)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$f.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($f.copy(this.origin).addScaledVector(this.direction,t),$f.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ep.copy(e).add(t).multiplyScalar(.5),tp.copy(t).sub(e).normalize(),np.copy(this.origin).sub(ep);let i=e.distanceTo(t)*.5,a=-this.direction.dot(tp),o=np.dot(this.direction),s=-np.dot(tp),c=np.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ep).addScaledVector(tp,d),f}intersectSphere(e,t){if(e.radius<0)return null;$f.subVectors(e.center,this.origin);let n=$f.dot(this.direction),r=$f.dot($f)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$f)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=ee*ae-te*ie,ce=ne*te-re*ee;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=I*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ip=class extends Qf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Td,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ap=new hd,op=new rp,sp=new Rf,cp=new G,lp=new G,up=new G,dp=new G,fp=new G,pp=new G,mp=new G,hp=new G,gp=class extends Hd{constructor(e=new Kf,t=new ip){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){pp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(fp.fromBufferAttribute(s,e),a?pp.addScaledVector(fp,r):pp.addScaledVector(fp.sub(t),r))}t.add(pp)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sp.copy(n.boundingSphere),sp.applyMatrix4(i),op.copy(e.ray).recast(e.near),sp.containsPoint(op.origin)===!1&&(op.intersectSphere(sp,cp)===null||op.origin.distanceToSquared(cp)>(e.far-e.near)**2)||(ap.copy(i).invert(),op.copy(e.ray).applyMatrix4(ap),(n.boundingBox===null||op.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,op)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=vp(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=vp(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=vp(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=vp(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _p(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;hp.copy(s),hp.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(hp);return l<n.near||l>n.far?null:{distance:l,point:hp.clone(),object:e}}function vp(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,lp),e.getVertexPosition(c,up),e.getVertexPosition(l,dp);let u=_p(e,t,n,r,lp,up,dp,mp);if(u){let e=new G;ff.getBarycoord(mp,lp,up,dp,e),i&&(u.uv=ff.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=ff.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=ff.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};ff.getNormal(lp,up,dp,t.normal),u.face=t,u.barycoord=e}return u}var yp=class extends ld{constructor(e=null,t=1,n=1,r,i,a,o,s,c=el,l=el,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new Rf,xp=new W(.5,.5),Sp=new G,Cp=class{constructor(e=new Xf,t=new Xf,n=new Xf,r=new Xf,i=new Xf,a=new Xf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tu,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bp)}intersectsSprite(e){return bp.center.set(0,0,0),bp.radius=.7071067811865476+xp.distanceTo(e.center),bp.applyMatrix4(e.matrixWorld),this.intersectsSphere(bp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sp.x=r.normal.x>0?e.max.x:e.min.x,Sp.y=r.normal.y>0?e.max.y:e.min.y,Sp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new hd,Tp=class e{constructor(){this.coordinateSystem=Tu,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cp),n[e].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ep=class extends ld{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dp=class extends ld{constructor(e,t,n=dl,r,i,a,o=el,s=el,c,l=Sl,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ad(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Op=class extends Dp{constructor(e,t=dl,n=301,r,i,a=el,o=el,s,c=Sl){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kp=class extends ld{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ap=class e extends Kf{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Pf(c,3)),this.setAttribute(`normal`,new Pf(l,3)),this.setAttribute(`uv`,new Pf(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},jp=class e extends Kf{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Pf(a,3)),this.setAttribute(`normal`,new Pf(o,3)),this.setAttribute(`uv`,new Pf(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new hd;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Np=class extends Mp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pp=class extends Np{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Fp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ip=new G,Lp=new G,Rp=new Fp,zp=new Fp,Bp=new Fp,Vp=class extends Mp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Lp.subVectors(r[0],r[1]).add(r[0]),c=Lp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ip.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ip),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Rp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),zp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Bp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Rp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),zp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Bp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Rp.calc(s),zp.calc(s),Bp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Up(e,t){let n=1-e;return n*n*t}function Wp(e,t){return 2*(1-e)*e*t}function Gp(e,t){return e*e*t}function Kp(e,t,n,r){return Up(e,t)+Wp(e,n)+Gp(e,r)}function qp(e,t){let n=1-e;return n*n*n*t}function Jp(e,t){let n=1-e;return 3*n*n*e*t}function Yp(e,t){return 3*(1-e)*e*e*t}function Xp(e,t){return e*e*e*t}function Zp(e,t,n,r,i){return qp(e,t)+Jp(e,n)+Yp(e,r)+Xp(e,i)}var Qp=class extends Mp{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Zp(e,r.x,i.x,a.x,o.x),Zp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$p=class extends Mp{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Zp(e,r.x,i.x,a.x,o.x),Zp(e,r.y,i.y,a.y,o.y),Zp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},em=class extends Mp{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tm=class extends Mp{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nm=class extends Mp{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Kp(e,r.x,i.x,a.x),Kp(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rm=class extends Mp{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Kp(e,r.x,i.x,a.x),Kp(e,r.y,i.y,a.y),Kp(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},im=class extends Mp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Hp(o,s.x,c.x,l.x,u.x),Hp(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},am=Object.freeze({__proto__:null,ArcCurve:Pp,CatmullRomCurve3:Vp,CubicBezierCurve:Qp,CubicBezierCurve3:$p,EllipseCurve:Np,LineCurve:em,LineCurve3:tm,QuadraticBezierCurve:nm,QuadraticBezierCurve3:rm,SplineCurve:im}),om=class extends Mp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new am[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new am[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},sm=class extends om{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new em(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new nm(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Qp(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new im([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Np(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cm=class extends sm{constructor(e){super(e),this.uuid=Bu(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new sm().fromJSON(n))}return this}};function lm(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=um(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=_m(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fm(a,o,n,s,c,l,0),o}function um(e,t,n,r,i){let a;if(i===Vm(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Rm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Rm(i/r|0,e[i],e[i+1],a);return a&&Am(a,a.next)&&(zm(a),a=a.next),a}function dm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Am(n,n.next)||km(n.prev,n,n.next)===0)){if(zm(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Sm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mm(e,r,i,a):pm(e))t.push(c.i,e.i,l.i),zm(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=hm(dm(e),t),fm(e,t,n,r,i,a,2)):o===2&&gm(e,t,n,r,i,a):fm(dm(e),t,n,r,i,a,1);break}}}function pm(e){let t=e.prev,n=e,r=e.next;if(km(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Dm(i,s,a,c,o,l,m.x,m.y)&&km(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(km(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wm(p,m,t,n,r),v=wm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Dm(s,u,c,d,l,f,y.x,y.y)&&km(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Dm(s,u,c,d,l,f,b.x,b.y)&&km(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Dm(s,u,c,d,l,f,y.x,y.y)&&km(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Dm(s,u,c,d,l,f,b.x,b.y)&&km(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function hm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Am(r,i)&&jm(r,n,n.next,i)&&Fm(r,i)&&Fm(i,r)&&(t.push(r.i,n.i,i.i),zm(n),zm(n.next),n=e=i),n=n.next}while(n!==e);return dm(n)}function gm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Om(o,e)){let s=Lm(o,e);o=dm(o,o.next),s=dm(s,s.next),fm(o,t,n,r,i,a,0),fm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _m(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=um(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Tm(o))}i.sort(vm);for(let e=0;e<i.length;e++)n=ym(i[e],n);return n}function vm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ym(e,t){let n=bm(e,t);if(!n)return t;let r=Lm(n,e);return dm(r,r.next),dm(n,n.next)}function bm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Am(e,n))return n;do{if(Am(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Em(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Fm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xm(e,t){return km(e.prev,e,t.prev)<0&&km(t.next,e,e.next)<0}function Sm(e,t,n,r){let i=e;do i.z===0&&(i.z=wm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Cm(i)}function Cm(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Tm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Em(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Dm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Em(e,t,n,r,i,a,o,s)}function Om(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Pm(e,t)&&(Fm(e,t)&&Fm(t,e)&&Im(e,t)&&(km(e.prev,e,t.prev)||km(e,t.prev,t))||Am(e,t)&&km(e.prev,e,e.next)>0&&km(t.prev,t,t.next)>0)}function km(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Am(e,t){return e.x===t.x&&e.y===t.y}function jm(e,t,n,r){let i=Nm(km(e,t,n)),a=Nm(km(e,t,r)),o=Nm(km(n,r,e)),s=Nm(km(n,r,t));return!!(i!==a&&o!==s||i===0&&Mm(e,n,t)||a===0&&Mm(e,r,t)||o===0&&Mm(n,e,r)||s===0&&Mm(n,t,r))}function Mm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Nm(e){return e>0?1:e<0?-1:0}function Pm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&jm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Fm(e,t){return km(e.prev,e,e.next)<0?km(e,t,e.next)>=0&&km(e,e.prev,t)>=0:km(e,t,e.prev)<0||km(e,e.next,t)<0}function Im(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Lm(e,t){let n=Bm(e.i,e.x,e.y),r=Bm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Rm(e,t,n,r){let i=Bm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function zm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Bm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vm(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Hm=class{static triangulate(e,t,n=2){return lm(e,t,n)}},Um=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Wm(e),Gm(n,e);let a=e.length;t.forEach(Wm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Gm(n,t[e]);let o=Hm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Wm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Gm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Km=class e extends Kf{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Pf(p,3)),this.setAttribute(`normal`,new Pf(m,3)),this.setAttribute(`uv`,new Pf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},qm=class e extends Kf{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Pf(s,3)),this.setAttribute(`normal`,new Pf(c,3)),this.setAttribute(`uv`,new Pf(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jm=class e extends Kf{constructor(e=new cm([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Pf(r,3)),this.setAttribute(`normal`,new Pf(i,3)),this.setAttribute(`uv`,new Pf(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Um.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Um.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Um.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ym(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Ym(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Xm=class e extends Kf{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Pf(p,3)),this.setAttribute(`normal`,new Pf(m,3)),this.setAttribute(`uv`,new Pf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Zm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if($m(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if($m(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Qm(e){let t={};for(let n=0;n<e.length;n++){let r=Zm(e[n]);for(let e in r)t[e]=r[e]}return t}function $m(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function th(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var nh={clone:Zm,merge:Qm},rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ah=class extends Qf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zm(e.uniforms),this.uniformsGroups=eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ud().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hd().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oh=class extends ah{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sh=class extends Qf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends Qf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fh=class extends dh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:i=e,o=2*t-n;break;case _u:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,s=2*n-t;break;case _u:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ph=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mh=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hh=class extends dh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vh(n,t,g,y,r);i[p]=gh(x,o,_,b,m)}return i}};function gh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _h(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_h(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lh(t,this.TimeBufferType),this.values=lh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lh(e.times,Array),values:lh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uh(e.settings)&&(n.settings={inTangents:lh(e.settings.inTangents,Array),outTangents:lh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case du:t=this.InterpolantFactoryMethodDiscrete;break;case fu:t=this.InterpolantFactoryMethodLinear;break;case pu:t=this.InterpolantFactoryMethodSmooth;break;case mu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return du;case this.InterpolantFactoryMethodLinear:return fu;case this.InterpolantFactoryMethodSmooth:return pu;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uh(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uh(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Du(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,uh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function bh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yh.prototype.ValueTypeName=``,yh.prototype.TimeBufferType=Float32Array,yh.prototype.ValueBufferType=Float32Array,yh.prototype.DefaultInterpolation=fu;var Sh=class extends yh{constructor(e,t,n){super(e,t,n)}};Sh.prototype.ValueTypeName=`bool`,Sh.prototype.ValueBufferType=Array,Sh.prototype.DefaultInterpolation=du,Sh.prototype.InterpolantFactoryMethodLinear=void 0,Sh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}};Ch.prototype.ValueTypeName=`color`;var wh=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}};wh.prototype.ValueTypeName=`number`;var Th=class extends dh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)qu.slerpFlat(i,0,a,c-o,a,c,s);return i}},Eh=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};Eh.prototype.ValueTypeName=`quaternion`,Eh.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends yh{constructor(e,t,n){super(e,t,n)}};Dh.prototype.ValueTypeName=`string`,Dh.prototype.ValueBufferType=Array,Dh.prototype.DefaultInterpolation=du,Dh.prototype.InterpolantFactoryMethodLinear=void 0,Dh.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends yh{constructor(e,t,n,r){super(e,t,n,r)}};Oh.prototype.ValueTypeName=`vector`;var kh=new G,Ah=new qu,jh=new G,Mh=class extends Hd{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hd,this.projectionMatrix=new hd,this.projectionMatrixInverse=new hd,this.coordinateSystem=Tu,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kh,Ah,jh),jh.x===1&&jh.y===1&&jh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kh,Ah,jh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(kh,Ah,jh),jh.x===1&&jh.y===1&&jh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kh,Ah,jh.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nh=new G,Ph=new W,Fh=new W,Ih=class extends Mh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zu*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nh.x,Nh.y).multiplyScalar(-e/Nh.z),Nh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nh.x,Nh.y).multiplyScalar(-e/Nh.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Fh),t.subVectors(Fh,Ph)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ru*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lh=class extends Mh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rh=-90,zh=1,Bh=class extends Hd{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ih(Rh,zh,e,t);r.layers=this.layers,this.add(r);let i=new Ih(Rh,zh,e,t);i.layers=this.layers,this.add(i);let a=new Ih(Rh,zh,e,t);a.layers=this.layers,this.add(a);let o=new Ih(Rh,zh,e,t);o.layers=this.layers,this.add(o);let s=new Ih(Rh,zh,e,t);s.layers=this.layers,this.add(s);let c=new Ih(Rh,zh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vh=class extends Ih{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hh=`\\[\\]\\.:\\/`,Uh=RegExp(`[\\[\\]\\.:\\/]`,`g`),Wh=`[^\\[\\]\\.:\\/]`,Gh=`[^`+Hh.replace(`\\.`,``)+`]`,Kh=`((?:WC+[\\/:])*)`.replace(`WC`,Wh),qh=`(WCOD+)?`.replace(`WCOD`,Gh),Jh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Wh),Yh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Wh),Xh=RegExp(`^`+Kh+qh+Jh+Yh+`$`),Zh=[`material`,`materials`,`bones`,`map`],Qh=class{constructor(e,t,n){let r=n||$h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Uh,``)}static parseTrackName(e){let t=Xh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Zh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$h.Composite=Qh,$h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},$h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},$h.prototype.GetterByBindingType=[$h.prototype._getValue_direct,$h.prototype._getValue_array,$h.prototype._getValue_arrayElement,$h.prototype._getValue_toArray],$h.prototype.SetterByBindingTypeAndVersioning=[[$h.prototype._setValue_direct,$h.prototype._setValue_direct_setNeedsUpdate,$h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$h.prototype._setValue_array,$h.prototype._setValue_array_setNeedsUpdate,$h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$h.prototype._setValue_arrayElement,$h.prototype._setValue_arrayElement_setNeedsUpdate,$h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$h.prototype._setValue_fromArray,$h.prototype._setValue_fromArray_setNeedsUpdate,$h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function eg(e,t,n,r){let i=tg(r);switch(n){case yl:return e*t;case wl:return e*t/i.components*i.byteLength;case Tl:return e*t/i.components*i.byteLength;case El:return e*t*2/i.components*i.byteLength;case Dl:return e*t*2/i.components*i.byteLength;case bl:return e*t*3/i.components*i.byteLength;case xl:return e*t*4/i.components*i.byteLength;case Ol:return e*t*4/i.components*i.byteLength;case kl:case Al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jl:case Ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Il:return Math.max(e,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(e,8)*Math.max(t,8)/2;case Ll:case Rl:case Bl:case Vl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zl:case Hl:case Ul:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case eu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ru:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case iu:case au:case ou:return Math.ceil(e/4)*Math.ceil(t/4)*16;case su:case cu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lu:case uu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function tg(e){switch(e){case ol:case sl:return{byteLength:1,components:1};case ll:case cl:case pl:return{byteLength:2,components:1};case ml:case hl:return{byteLength:2,components:4};case dl:case ul:case fl:return{byteLength:4,components:1};case _l:case vl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ng(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},ig={basic:{uniforms:Qm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Qm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Qm([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Qm([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Qm([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Qm([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Qm([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Qm([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Qm([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Qm([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Qm([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Qm([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Qm([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};ig.physical={uniforms:Qm([ig.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ag={r:0,b:0,g:0},og=new hd,sg=new K;sg.set(-1,0,0,0,1,0,0,0,1);function cg(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new gp(new Ap(1,1,1),new ah({name:`BackgroundCubeMaterial`,uniforms:Zm(ig.backgroundCube.uniforms),vertexShader:ig.backgroundCube.vertexShader,fragmentShader:ig.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sg),l.material.toneMapped=q.getTransfer(i.colorSpace)!==Su,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gp(new Km(2,2),new ah({name:`BackgroundMaterial`,uniforms:Zm(ig.background.uniforms),vertexShader:ig.background.vertexShader,fragmentShader:ig.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==Su,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ag,th(e)),n.buffers.color.setClear(ag.r,ag.g,ag.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function lg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ug(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function dg(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function fg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Xf,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pg=class extends fd{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ep(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ap(5,5,5),i=new ah({name:`CubemapFromEquirect`,uniforms:Zm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gp(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rl),new Bh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mg=256,hg=3,gg=20,_g=256,vg=16,yg=3,bg=new G,xg=new J,Sg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bh(1,10,null),this._boxMesh=new gp(new Ap(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xg));let h=new Bh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mg,Uu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cg(e,!1,!1),n=Math.log2(e)-hg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=kg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Eg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_g*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Cg(e,t,n){return new pg(e,{minFilter:al,generateMipmaps:t,type:pl,colorSpace:bu,depthBuffer:n})}function wg(e,t,n){return new ah({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tg(){return wg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_g}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eg(){return wg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dg(){return wg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Og(){return wg(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kg(){return wg(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ag(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new pg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Sg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Sg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function jg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Nu(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Mg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Nf:Mf)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ng(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Pg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Fg(e,t,n){let r=new WeakMap,i=new ud;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pd(h,p,m,u);g.type=fl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ig(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Lg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Rg(e,t,n,r,i,a){let o=new fd(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Kf;u.setAttribute(`position`,new Pf([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Pf([0,2,0,0,2,0],2));let d=new oh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gp(u,d),p=new Lh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fd(t,n,{type:pl,depthBuffer:!1,stencilBuffer:!1}),c=new fd(t,n,{type:pl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Dp(t,n),a===!0&&(l.format=Cl,l.type=gl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Lg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var zg=new ld,Bg=new Dp(1,1),Vg=new Op(1),Hg=new pd,Ug=new md,Wg=new Ep,Gg=[],Kg=[],qg=new Float32Array(16),Jg=new Float32Array(9),Yg=new Float32Array(4);function Xg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Gg[i];if(a===void 0&&(a=new Float32Array(i),Gg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Zg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Qg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function $g(e,t){let n=Kg[t];n===void 0&&(n=new Int32Array(t),Kg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zg(n,t))return;e.uniform2fv(this.addr,t),Qg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Zg(n,t))return;e.uniform3fv(this.addr,t),Qg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zg(n,t))return;e.uniform4fv(this.addr,t),Qg(n,t)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qg(n,t)}else{if(Zg(n,r))return;Yg.set(r),e.uniformMatrix2fv(this.addr,!1,Yg),Qg(n,r)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qg(n,t)}else{if(Zg(n,r))return;Jg.set(r),e.uniformMatrix3fv(this.addr,!1,Jg),Qg(n,r)}}function o_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qg(n,t)}else{if(Zg(n,r))return;qg.set(r),e.uniformMatrix4fv(this.addr,!1,qg),Qg(n,r)}}function s_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zg(n,t))return;e.uniform2iv(this.addr,t),Qg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zg(n,t))return;e.uniform3iv(this.addr,t),Qg(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zg(n,t))return;e.uniform4iv(this.addr,t),Qg(n,t)}}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zg(n,t))return;e.uniform2uiv(this.addr,t),Qg(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zg(n,t))return;e.uniform3uiv(this.addr,t),Qg(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zg(n,t))return;e.uniform4uiv(this.addr,t),Qg(n,t)}}function h_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?h_(Bg):zg,n.setTexture2D(t||a,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ug,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?h_(Vg):Wg,n.setTextureCube(t||a,i)}function y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Hg,i)}function b_(e){switch(e){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return r_;case 35674:return i_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return s_;case 35667:case 35671:return c_;case 35668:case 35672:return l_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function x_(e,t){e.uniform1fv(this.addr,t)}function S_(e,t){let n=Xg(t,this.size,2);e.uniform2fv(this.addr,n)}function C_(e,t){let n=Xg(t,this.size,3);e.uniform3fv(this.addr,n)}function w_(e,t){let n=Xg(t,this.size,4);e.uniform4fv(this.addr,n)}function T_(e,t){let n=Xg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E_(e,t){let n=Xg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function D_(e,t){let n=Xg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function O_(e,t){e.uniform1iv(this.addr,t)}function k_(e,t){e.uniform2iv(this.addr,t)}function A_(e,t){e.uniform3iv(this.addr,t)}function j_(e,t){e.uniform4iv(this.addr,t)}function M_(e,t){e.uniform1uiv(this.addr,t)}function N_(e,t){e.uniform2uiv(this.addr,t)}function P_(e,t){e.uniform3uiv(this.addr,t)}function F_(e,t){e.uniform4uiv(this.addr,t)}function I_(e,t,n){let r=this.cache,i=t.length,a=$g(n,i);Zg(r,a)||(e.uniform1iv(this.addr,a),Qg(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?h_(Bg):zg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function L_(e,t,n){let r=this.cache,i=t.length,a=$g(n,i);Zg(r,a)||(e.uniform1iv(this.addr,a),Qg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ug,a[e])}function R_(e,t,n){let r=this.cache,i=t.length,a=$g(n,i);Zg(r,a)||(e.uniform1iv(this.addr,a),Qg(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?h_(Vg):Wg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function z_(e,t,n){let r=this.cache,i=t.length,a=$g(n,i);Zg(r,a)||(e.uniform1iv(this.addr,a),Qg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Hg,a[e])}function B_(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return D_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return A_;case 35669:case 35673:return j_;case 5125:return M_;case 36294:return N_;case 36295:return P_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return z_}}var V_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},H_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}},U_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},W_=/(\w+)(\])?(\[|\.)?/g;function G_(e,t){e.seq.push(t),e.map[t.id]=t}function K_(e,t,n){let r=e.name,i=r.length;for(W_.lastIndex=0;;){let a=W_.exec(r),o=W_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){G_(n,l===void 0?new V_(s,e,t):new H_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new U_(s),G_(n,e)),n=e}}}var q_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);K_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function J_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Y_=37297,X_=0;function Z_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Q_=new K;function $_(e){q._getMatrix(Q_,q.workingColorSpace,e);let t=`mat3( ${Q_.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case xu:return[t,`LinearTransferOETF`];case Su:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ev(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Z_(e.getShaderSource(t),r)}return i}function tv(e,t){let n=$_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var nv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function rv(e,t){let n=nv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var iv=new G;function av(){return q.getLuminanceCoefficients(iv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${iv.x.toFixed(4)}, ${iv.y.toFixed(4)}, ${iv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ov(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lv).join(`
`)}function sv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function cv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function lv(e){return e!==``}function uv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pv(e){return e.replace(fv,mv)}function mv(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pv(n)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(e){return e.replace(hv,_v)}function _v(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var yv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function bv(e){return yv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var xv={302:`ENVMAP_MODE_REFRACTION`};function Sv(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:xv[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Cv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wv(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Cv[e.combine]||`ENVMAP_BLENDING_NONE`}function Tv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=bv(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Sv(n),d=wv(n),f=ov(n),p=sv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lv).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lv).join(`
`),g.length>0&&(g+=`
`)):(h=[vv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lv).join(`
`),g=[vv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:rv(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,tv(`linearToOutputTexel`,n.outputColorSpace),av(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lv).join(`
`)),o=pv(o),o=uv(o,n),o=dv(o,n),s=pv(s),s=uv(s,n),s=dv(s,n),o=gv(o),s=gv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=J_(i,i.VERTEX_SHADER,v),x=J_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ev(i,b,`vertex`),n=ev(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new q_(i,m),w=cv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Y_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ev=0,Dv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ov(e),t.set(e,n)),n}},Ov=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function kv(e){return e===1030||e===37490||e===36285}function Av(e,t,n,r,i,a){let o=new Ed,s=new Dv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ig[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,L=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,R=!!i.specularMap,Te=!!i.specularColorMap,z=!!i.specularIntensityMap,B=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ne.length-1:null,envMapSize:ee?Ne[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&kv(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:L,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:R,specularColorMap:Te,specularIntensityMap:z,transmission:ge,transmissionMap:B,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:B&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ig[t];n=nh.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Tv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function jv(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Mv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pv(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Mv),r.length>1&&r.sort(t||Nv),i.length>1&&i.sort(t||Nv)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fv(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pv,e.set(t,[i])):n>=r.length?(i=new Pv,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Iv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Lv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Rv=0;function zv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Bv(e){let t=new Iv,n=Lv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new hd,o=new hd;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(zv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Rv++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Vv(e){let t=new Bv(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Hv(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Vv(e),t.set(n,[a])):r>=i.length?(a=new Vv(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Kv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],qv=new hd,Jv=new G,Yv=new G;function Xv(e,t,n){let r=new Cp,i=new W,a=new W,o=new ud,s=new sh,c=new ch,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ah({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Uv,fragmentShader:Wv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Kf;m.setAttribute(`position`,new jf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gp(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fd(i.x,i.y,{format:El,type:pl,minFilter:rl,magFilter:rl,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Dp(i.x,i.y,fl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Sl,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=el,d.map.depthTexture.magFilter=el}else l.isPointLight?(d.map=new pg(i.x),d.map.depthTexture=new Op(i.x,dl)):(d.map=new fd(i.x,i.y),d.map.depthTexture=new Dp(i.x,i.y,dl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Sl,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=rl,d.map.depthTexture.magFilter=rl):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=el,d.map.depthTexture.magFilter=el);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Jv.setFromMatrixPosition(l.matrixWorld),e.position.copy(Jv),Yv.copy(e.position),Yv.add(Gv[t]),e.up.copy(Kv[t]),e.lookAt(Yv),e.updateMatrixWorld(),n.makeTranslation(-Jv.x,-Jv.y,-Jv.z),qv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(qv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fd(i.x,i.y,{format:El,type:pl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Zv(e,t){function n(){let t=!1,n=new ud,r=null,i=new ud(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Fu[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ud().fromArray(te),ie=new ud().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),se(e.CULL_FACE),me(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function L(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:L,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:R,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:B,scissor:Me,viewport:Ne,reset:Ie}}function Qv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ou(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xu:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),P(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function I(){F=0}function ee(){return F}function te(e){F=e}function ne(){let e=F;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[Zc]:e.REPEAT,[Qc]:e.CLAMP_TO_EDGE,[$c]:e.MIRRORED_REPEAT},le={[el]:e.NEAREST,[tl]:e.NEAREST_MIPMAP_NEAREST,[nl]:e.NEAREST_MIPMAP_LINEAR,[rl]:e.LINEAR,[il]:e.LINEAR_MIPMAP_NEAREST,[al]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=B(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Cl,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=eg(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=eg(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=B(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);de(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Cl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,R(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,R(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,R(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=R(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)}function L(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=R(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)}function Se(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let Ce=[];function we(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function R(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function B(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=I,this.getTextureUnits=ee,this.setTextureUnits=te,this.setTexture2D=ie,this.setTexture2DArray=ae,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=xe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.dispose=j}function $v(e,t){function n(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ny=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ah({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gp(new Km(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ry=class extends Iu{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ny,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new Ih;T.viewport=new ud;let E=new Ih;E.viewport=new ud;let D=[T,E],O=new Vh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Gd,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Gd,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Gd,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Cl:Sl,a=_.stencil?gl:dl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fd(d.textureWidth,d.textureHeight,{format:xl,type:ol,depthTexture:new Dp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fd(f.framebufferWidth,f.framebufferHeight,{format:xl,type:ol,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=zu*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ih,o.layers.enable(n),o.viewport=new ud,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new kp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new ng;te.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},iy=new hd,ay=new K;ay.set(-1,0,0,0,1,0,0,0,1);function oy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,th(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ay),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sy(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ly=null;function uy(){return ly===null&&(ly=new yp(cy,16,16,El,pl),ly.name=`DFG_LUT`,ly.minFilter=rl,ly.magFilter=rl,ly.wrapS=Qc,ly.wrapT=Qc,ly.generateMipmaps=!1,ly.needsUpdate=!0),ly}var dy=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ol}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ol,Dl,Tl]),g=new Set([ol,dl,ll,gl,ml,hl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=yu;let j=0,M=0,N=null,P=-1,F=null,I=new ud,ee=new ud,te=null,ne=new J(0),re=0,ie=t.width,ae=t.height,oe=1,se=null,ce=null,le=new ud(0,0,ie,ae),ue=new ud(0,0,ie,ae),de=!1,fe=new Cp,pe=new Tp,me=!1,he=!1,ge=new hd,_e=new G,ve=new ud,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?oe:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Ke,!1),t.addEventListener(`webglcontextcreationerror`,qe,!1),L===null){let t=`webgl2`;if(L=Se(t,e),L===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),H(`WebGLRenderer: `+e.message),e}function Ue(){Ce=new jg(L),Ce.init(),Be=new $v(L,Ce),we=new dg(L,Ce,e,Be),R=new Zv(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new Pg(L),z=new jv,B=new Qv(L,Ce,R,z,we,Be,Te),Ee=new Ag(T),De=new rg(L),Ve=new lg(L,De),Oe=new Mg(L,De,Te,Ve),ke=new Ig(L,Oe,De,Ve,Te),Le=new Fg(L,we,B),Pe=new fg(z),Ae=new Av(T,Ee,Ce,we,Ve,Pe),je=new oy(T,z),Me=new Fv,Ne=new Hv(Ce),Ie=new cg(T,Ee,R,ke,p,s),Fe=new Xv(T,ke,we),He=new sy(L,Te,we,R),Re=new ug(L,Ce,Te),ze=new Ng(L,Ce,Te),Te.programs=Ae.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=Me,T.shadowMap=Fe,T.state=R,T.info=Te}m!==1009&&(w=new Rg(m,t.width,t.height,o,r,i));let We=new ry(T,L);this.xr=We,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){We.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(I.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ee.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),Ie.dispose(),Me.dispose(),Ne.dispose(),B.dispose(),z.dispose(),Ee.dispose(),ke.dispose(),Oe.dispose(),Ve.dispose(),He.dispose(),Ae.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,et),We.removeEventListener(`sessionend`,tt),nt.stop()};function Ge(e){e.preventDefault(),ju(`WebGLRenderer: Context Lost.`),E=!0}function Ke(){ju(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Te.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function qe(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Xe(e),z.remove(e)}function Xe(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=De.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&Pe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,r),e.side=0,e.needsUpdate=!0,lt(e,t,r),e.side=2):lt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ne.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),me===!0&&Pe.setGlobalState(this.clippingPlanes,t),D!==null&&Fe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ze(o,n,t,e),r.add(o)}else Ze(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Qe=null;function $e(e){Qe&&Qe(e)}function et(){nt.stop()}function tt(){nt.start()}let nt=new ng;nt.setAnimationLoop($e),typeof self<`u`&&nt.setContext(self),this.setAnimationLoop=function(e){Qe=e,We.setAnimationLoop(e),e===null?nt.stop():nt.start()},We.addEventListener(`sessionstart`,et),We.addEventListener(`sessionend`,tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=We.enabled===!0&&We.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ne.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,Tu,t.reversedDepth),he=this.localClippingEnabled,me=Pe.init(this.clippingPlanes,he),b=Me.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rt(e,t,-1/0,T.sortObjects)}rt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),be=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,be&&Ie.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&Pe.beginShadows();let i=x.state.shadowsArray;if(Fe.render(i,e,t),me===!0&&Pe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];at(n,r,e,a)}be&&Ie.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];it(b,e,n,n.viewport)}}else r.length>0&&at(n,r,e,t),be&&Ie.render(e),it(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&Pe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ke.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rt(i[e],t,n,r)}function it(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&Pe.setGlobalState(T.clippingPlanes,n),r&&R.viewport(I.copy(r)),i.length>0&&ot(i,t,n),a.length>0&&ot(a,t,n),o.length>0&&ot(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function at(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fd(1,1,{generateMipmaps:!0,type:e?pl:ol,minFilter:al,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),be&&Ie.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&Pe.setGlobalState(T.clippingPlanes,r),ot(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,st(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&st(o,t,n,s,l,c)}}function st(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lt(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=Ae.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ae.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Pe.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ut(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=q_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==F)){let t=e===F&&r.id===P;Pe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Pe.numPlanes||v.numIntersection!==Pe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ut(r,t,i,s,h):lt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Le.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=uy()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mt(j,k),a&&r.fog===!0&&je.refreshFogUniforms(j,a),je.refreshMaterialUniforms(j,r,oe,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}q_.upload(L,dt(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(q_.upload(L,dt(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,w),He.bind(n,w)}}return w}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,R.viewport(I),R.scissor(ee),R.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(le).multiplyScalar(oe).floor(),ee.copy(ue).multiplyScalar(oe).floor(),te=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(I),R.scissor(ee),R.setScissorTest(te),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}P=-1};function gt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=gt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=gt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Pu(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}};function fy(e){let t=(e- -1)/3;return Math.min(1,Math.max(0,t))}var py=`
void main() {
  // The mesh is one triangle that already covers the screen in clip space.
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,my=`
precision highp float;

uniform sampler2D uDepth;   // the depth map: red = depth, 1 is nearest
uniform vec2 uResolution;   // size of the picture, in device pixels
uniform float uShiftPx;     // sideways shift of one eye's picture per unit of depth, in device pixels
uniform float uScreenDepth; // the depth that sits at screen level (no shift)
uniform float uSlopeScale;  // turns depth change per pixel into height change per cell
uniform vec3 uLight;        // unit vector towards the light (x right, y up the screen, z towards the player)
uniform float uAmbient;     // share of brightness that ignores the light
uniform float uGreyLow;     // grey of depth 0
uniform float uGreyHigh;    // grey of depth 1
uniform float uSideShade;   // brightness of a wall's side face, as a share of its top's
uniform float uMaxSlope;    // steepest slope the shading tells apart
uniform float uLantern;     // 1 in a lantern level, where green says how lit the depth map is, else 0
uniform float uDarkGrey;    // grey of the unlit part of a lantern level
uniform float uSlopeTapPx;  // how far away the neighbours used for the slope are, in device pixels

// One level of the 8-bit depth map: a surface this close under the ray counts as met.
const float DEPTH_BIAS = 0.004;
// A surface standing more than this above the point the ray met is a wall the ray ran into from the side.
const float SIDE_GAP = 0.03;
// How far to each side of that point to look for the wall's top, in device pixels.
const float SIDE_REACH_PX = 1.5;

float depthAt(vec2 point) {
  return texture2D(uDepth, point / uResolution).r;
}

// Where the ray of this pixel is when it has come down to depth z.
vec2 rayAt(float z, float shift) {
  return vec2(gl_FragCoord.x - shift * (z - uScreenDepth), gl_FragCoord.y);
}

// Brightness of the surface at "point", met by the ray at depth "z".
float shade(vec2 point, float z) {
  float depth = depthAt(point);
  // A ray that ran into a wall from the side stops right at the wall's edge,
  // where the depth map blends the two heights, so look one step to each
  // side for the top of the wall it hit.
  float beside = max(
    depthAt(point + vec2(SIDE_REACH_PX, 0.0)),
    depthAt(point - vec2(SIDE_REACH_PX, 0.0))
  );
  if (max(depth, beside) - z > SIDE_GAP)
    return mix(uGreyLow, uGreyHigh, max(depth, beside)) * uSideShade;
  // The slope of the surface, from the depth of its neighbours, gives the
  // normal the light falls on. Flat ground gets exactly its grey. The
  // neighbours are a few pixels away: the depth map has only 256 levels, and
  // closer ones would show those steps as rings on the marble.
  vec2 slope = (0.5 * uSlopeScale / uSlopeTapPx) * vec2(
    depthAt(point + vec2(uSlopeTapPx, 0.0)) - depthAt(point - vec2(uSlopeTapPx, 0.0)),
    depthAt(point + vec2(0.0, uSlopeTapPx)) - depthAt(point - vec2(0.0, uSlopeTapPx))
  );
  slope = clamp(slope, -uMaxSlope, uMaxSlope);
  vec3 normal = normalize(vec3(-slope, 1.0));
  float lit = max(dot(normal, uLight), 0.0) / uLight.z;
  float grey = mix(uGreyLow, uGreyHigh, depth);
  return clamp(grey * (uAmbient + (1.0 - uAmbient) * lit), 0.0, 1.0);
}

// The brightness one eye sees at this pixel. "shift" is +uShiftPx for the
// left eye and -uShiftPx for the right.
float eye(float shift) {
  // March down from the nearest depth until the ray is at or under the surface.
  float stepZ = 1.0 / float(MARCH_STEPS);
  float above = 1.0 + stepZ;
  float z = 1.0;
  for (int i = 0; i <= MARCH_STEPS; i++) {
    z = 1.0 - float(i) * stepZ;
    if (depthAt(rayAt(z, shift)) >= z - DEPTH_BIAS) break;
    above = z;
  }
  // The surface was crossed between "above" (still clear) and "z" (met):
  // halve that span a few times to find where.
  for (int i = 0; i < REFINE_STEPS; i++) {
    float mid = 0.5 * (z + above);
    if (depthAt(rayAt(mid, shift)) >= mid - DEPTH_BIAS) z = mid;
    else above = mid;
  }
  vec2 point = rayAt(z, shift);
  float lit = mix(1.0, texture2D(uDepth, point / uResolution).g, uLantern);
  return mix(uDarkGrey, shade(point, z), lit);
}

void main() {
  // Red glass over the left eye passes only the red channel; the cyan glass
  // over the right eye passes green and blue.
  float left = eye(uShiftPx);
  float right = eye(-uShiftPx);
  gl_FragColor = vec4(left, right, right, 1.0);
}
`;function hy(){let[e,t,n]=ln,r=new ah({vertexShader:py,fragmentShader:my,defines:{MARCH_STEPS:20,REFINE_STEPS:4},uniforms:{uDepth:{value:null},uResolution:{value:new W(1,1)},uShiftPx:{value:0},uScreenDepth:{value:fy(0)},uSlopeScale:{value:1},uLight:{value:new G(e,-t,n).normalize()},uAmbient:{value:un},uGreyLow:{value:an},uGreyHigh:{value:on},uSideShade:{value:cn},uMaxSlope:{value:3},uSlopeTapPx:{value:1},uLantern:{value:0},uDarkGrey:{value:sn}},depthTest:!1,depthWrite:!1}),i=new Kf;i.setAttribute(`position`,new jf(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let a=new gp(i,r);a.frustumCulled=!1;let o=new Zd;o.add(a);let{uniforms:s}=r;return{scene:o,camera:new Mh,set(e){let t=3*e.cellPx;s.uDepth.value=e.depth,s.uLantern.value=+!!e.lantern,s.uResolution.value.set(e.width,e.height),s.uShiftPx.value=e.eyeSeparation/2*t,s.uSlopeScale.value=t,s.uSlopeTapPx.value=Math.max(1,dn*e.cellPx)},dispose(){i.dispose(),r.dispose()}}}function gy(e){let{x0:t,z0:n,x1:r,z1:i}=e.rect;return e.axis===`EW`?i-n:r-t}function _y(e){let t=gy(e)/Zn;return Math.max(3,2*Math.round((t-1)/2)+1)}function vy(e){return gy(e)/_y(e)}var yy=`
varying float vHeight;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  // World y is the height above the floor.
  vHeight = world.y;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,by=`
precision highp float;

uniform float uHeightMin;
uniform float uHeightMax;
varying float vHeight;

void main() {
  float depth = clamp((vHeight - uHeightMin) / (uHeightMax - uHeightMin), 0.0, 1.0);
  gl_FragColor = vec4(vec3(depth), 1.0);
}
`;function xy(e){return{vertex:`
varying float vHeight;
varying vec2 vGround;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vHeight = world.y;
  // Where on the grid plane this point lies, in cells.
  vGround = world.xz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,fragment:`
precision highp float;

uniform float uHeightMin;
uniform float uHeightMax;
// Each rectangle as (x0, z0, x1, z1) in cells.
uniform vec4 uHide[${e}];
// Each bridge's strips: (1 if its tunnel runs east-west, else 0; strip width in cells).
// Strips are counted across the bridge from its top or left side; even ones are solid.
uniform vec2 uHideStrips[${e}];
uniform int uHideCount;
varying float vHeight;
varying vec2 vGround;

void main() {
  for (int i = 0; i < ${e}; i++) {
    if (i >= uHideCount) break;
    vec4 rect = uHide[i];
    if (vGround.x > rect.x && vGround.x < rect.z && vGround.y > rect.y && vGround.y < rect.w) {
      vec2 strips = uHideStrips[i];
      // How far across the bridge this point is, then which strip it is in.
      float across = strips.x > 0.5 ? vGround.y - rect.y : vGround.x - rect.x;
      if (mod(floor(across / strips.y), 2.0) < 0.5) discard;
    }
  }
  float depth = clamp((vHeight - uHeightMin) / (uHeightMax - uHeightMin), 0.0, 1.0);
  gl_FragColor = vec4(vec3(depth), 1.0);
}
`}}function Sy(){return new ah({vertexShader:yy,fragmentShader:by,uniforms:{uHeightMin:{value:-1},uHeightMax:{value:2}},side:2})}function Cy(){let{vertex:e,fragment:t}=xy(4),n=Array.from({length:4},()=>new ud),r=Array.from({length:4},()=>new W),i=new ah({vertexShader:e,fragmentShader:t,uniforms:{uHeightMin:{value:-1},uHeightMax:{value:2},uHide:{value:n},uHideStrips:{value:r},uHideCount:{value:0}},side:2});return{material:i,hide(e){let t=Math.min(e.length,4);for(let i=0;i<t;i++){let t=e[i],{x0:a,z0:o,x1:s,z1:c}=t.rect;n[i].set(a,o,s,c),r[i].set(+(t.axis===`EW`),vy(t))}i.uniforms.uHideCount.value=t}}}function wy(e){if(e.kind!==`ramp`){let t=vo(e);return[t,t,t,t]}switch(e.rise){case`E`:return[0,1,0,1];case`W`:return[1,0,1,0];case`S`:return[0,0,1,1];case`N`:return[1,1,0,0]}}function Ty(e,t,n=()=>!1){let r=[];e.cells.forEach((e,t)=>e.forEach((e,i)=>{if(n(i,t))return;let[a,o,s,c]=wy(e);r.push(i,a,t,i,s,t+1,i+1,o,t),r.push(i+1,o,t,i,s,t+1,i+1,c,t+1)}));let i=new Kf;return i.setAttribute(`position`,new jf(new Float32Array(r),3)),new gp(i,t)}function Ey(e,t){let n=Math.min(e,2-e,t,2-t);return n<.25?-ze*(1-n/Re):Math.min(Math.abs(e-t),Math.abs(e+t-2))/Math.SQRT2<=.25/2?Be:0}function Dy(){let e=Math.round(2/Ve),t=e+1,n=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=i*2/e,o=r*2/e,s=(r*t+i)*3;n[s]=a,n[s+1]=Ey(a,o),n[s+2]=o}let r=[];for(let n=0;n<e;n++)for(let i=0;i<e;i++){let e=n*t+i,a=e+1,o=e+t,s=o+1;r.push(e,o,a,a,o,s)}let i=new Kf;return i.setAttribute(`position`,new jf(n,3)),i.setIndex(r),i.computeBoundingSphere(),i}function Oy(e,t){let n=new Ud,r=Dy(),i=e.blocks.map(()=>{let e=new gp(r,t);return n.add(e),e});return{group:n,update(e){e.blocks.forEach((e,t)=>{let n=fs(e);i[t].position.set(n.x0,ps(e),n.z0)})},dispose(){r.dispose()}}}var ky=16,Ay=.618034;function jy(e,t){return(e*Ay+t)%1}function My(e){let t=new Ud,n=new Xm(1,ky,ky/2,0,Math.PI*2,0,Math.PI/2),r=Array.from({length:10},(r,i)=>{let a=new gp(n,e);t.add(a);let o=(i+(jy(i,.3)-.5)*.6)/10*Math.PI*2;return{mesh:a,dx:Math.cos(o),dz:Math.sin(o),distance:xt*(.6+.4*jy(i,0)),rise:St*(.5+.5*jy(i,.5))}});return t.visible=!1,{group:t,update(e,n,i){let a=e.burst;if(t.visible=i&&a!==null,!t.visible||a===null)return;let o=1-(1-a)*(1-a),s=4*a*(1-a),c=Math.min(1,(1-a)/Ct),l=e.radius*bt*c,u=n*l;for(let t of r)t.mesh.position.set(e.x+t.dx*t.distance*o,e.base+t.rise*s,e.z+t.dz*t.distance*o),t.mesh.scale.set(Math.max(l,.001),Math.max(u,.001),Math.max(l,.001))},dispose(){n.dispose()}}}var Ny=32;function Py(e,t,n,r=!1){let i=[[-t/2,-n/2],[t/2,-n/2],[t/2,n/2],[-t/2,n/2]];r&&i.reverse(),e.moveTo(i[0][0],i[0][1]);for(let[t,n]of i.slice(1))e.lineTo(t,n);return e.lineTo(i[0][0],i[0][1]),e}function Fy(e){let t=new Jm(e,Ny);return t.rotateX(-Math.PI/2),t}function Iy(e,t,n){return[[-e/2,n,-t/2],[e/2,n,-t/2],[e/2,n,t/2],[-e/2,n,t/2]]}function Ly(e,t,n,r,i){let a=[Iy(e,t,0),Iy((e+n)/2,(t+r)/2,i),Iy(n,r,0)],o=[];for(let e=0;e<2;e++){let[t,n]=[a[e],a[e+1]];for(let e=0;e<4;e++){let r=(e+1)%4,[i,a,s,c]=[t[e],t[r],n[r],n[e]];o.push(...i,...a,...s,...i,...s,...c)}}let s=new Kf;return s.setAttribute(`position`,new Pf(o,3)),s}var Ry=32;function zy(e,t){let n=Py(new cm,e,t),r=new sm;return r.absarc(0,0,Jt,0,Math.PI*2,!0),n.holes.push(r),Fy(n)}function By(e,t){let n=new Ud,r=[],i=e.lifts.map(({rect:e})=>{let i=e.x1-e.x0,a=e.z1-e.z0,o=i-2*Kt,s=a-2*Kt,c=zy(o,s),l=Ly(i,a,o,s,qt),u=new jp(Jt,Ry);u.rotateX(-Math.PI/2),r.push(c,l,u);let d=new Ud;d.add(new gp(c,t));let f=new gp(l,t);d.add(f);let p=new gp(u,t);return p.position.y=-Yt,d.add(p),d.position.set((e.x0+e.x1)/2,0,(e.z0+e.z1)/2),n.add(d),d});return{group:n,update(t){i.forEach((n,r)=>{n.position.y=Ko(e.lifts[r],t.lifts[r])})},dispose(){for(let e of r)e.dispose()}}}var Vy=800,Hy=1e-6;function Uy(e){return+(e.base===`platform`)}function Wy(e,t,n){let{grid:r}=e;return t<0||n<0||t>=r.width||n>=r.depth?-1:e.ringAt[Lo(r,t,n)]}function Gy(e,t,n){let r=t.heldRing;r<0||qo(e.rings[r].rect,t.marble,n)===`off`&&(t.heldRing=-1)}function Ky(e,t){if(t.riding>=0||t.lift>=0||t.piston>=0)return-1;let{marble:n}=t;return e.rings.findIndex((e,r)=>r!==t.heldRing&&Math.abs(n.height-Uy(e))<Hy&&Math.hypot(n.x-e.midX,n.z-e.midZ)<.5)}function qy(e,t,n,r){t.phase=`teleporting`,t.teleport={from:n,to:e.rings[n].partner,ms:0,fromX:t.marble.x,fromZ:t.marble.z};let{marble:i}=t,a=e.rings[t.teleport.to];i.vx=0,i.vz=0,i.x=a.midX,i.z=a.midZ,i.height=Uy(a),t.heldRing=t.teleport.to,t.onSwitch=-1,r.push({type:`teleportSank`,ringIndex:n}),r.push({type:`teleportRose`,ringIndex:t.teleport.to})}function Jy(e){e.teleport.ms+=8,e.teleport.ms>=Vy&&(e.phase=`playing`)}function Yy(e,t,n,r,i){return{x:e,z:t,base:n-Pn*r,radius:i,dome:1-r,burst:null}}function Xy(e){return Math.min(1,e.teleport.ms/800)}function Zy(e,t){let{marble:n}=e;return Yy(n.x,n.z,n.height,1-Xy(e),t)}function Qy(e,t,n){if(t.phase!==`teleporting`)return null;let{teleport:r}=t,i=Uy(e.rings[r.from]);return Yy(r.fromX,r.fromZ,i,Xy(t),n)}function $y(e,t,n){let{marble:r,fallTo:i,phase:a}=t;if(a===`teleporting`)return Zy(t,n);if(a!==`falling`&&a!==`crashed`)return{x:r.x,z:r.z,base:r.height,radius:n,dome:1,burst:null};let o=a===`falling`?600:250,s=t.fallMs-700,c=1-Math.max(0,s/o),l=s>0?null:Math.min(1,1-t.fallMs/700),u=Math.min(1,c/yt),d=u*(2-u),f={x:r.x+(i.x-r.x)*d,z:r.z+(i.z-r.z)*d,radius:n};if(a===`crashed`){let{lift:n,piston:i}=t,a=r.height;return n>=0?a=Ko(e.lifts[n],t.lifts[n]):i>=0&&(a=ks(t.pistons[i])),{...f,base:a,dome:1,burst:l}}let p=1-c*c,m=-1+(r.height- -1)*p;return{...f,base:m,dome:p,burst:l}}function eb(e){let{x0:t,z0:n,x1:r,z1:i}=e.rect;return e.stepX===0?{length:i-n,width:r-t}:{length:r-t,width:i-n}}function tb(e,t,n){let{x0:r,z0:i,x1:a,z1:o}=e.rect;return e.stepX>0?[r+t,i+n]:e.stepX<0?[a-t,i+n]:e.stepZ>0?[r+n,i+t]:[r+n,o-t]}function nb(e,t,n,r){let i=1*t*(r.reversed?-1:1),a=(e-r.shift+i)/n;return+(a-Math.floor(a)<.5)}function rb(e,t){let{length:n,width:r}=eb(e),i=Math.max(1,Math.round(n/Xe)),a=Array.from({length:i+1},(e,t)=>t*n/i),o=Math.min(Je,r/4),s=Math.max(1,Math.round((r-2*o)/Xe)),c=[0,o/2,...Array.from({length:s+1},(e,t)=>o+t*(r-2*o)/s),r-o/2,r],l=c.length,u=new Float32Array(a.length*l*3);a.forEach((t,n)=>c.forEach((r,i)=>{let[a,o]=tb(e,t,r),s=(n*l+i)*3;u[s]=a,u[s+2]=o}));let d=[];for(let e=0;e<i;e++)for(let t=0;t<l-1;t++){let n=e*l+t,r=n+1,i=n+l,a=i+1;d.push(n,i,r,r,i,a)}let f=new Kf,p=new jf(u,3);return f.setAttribute(`position`,p),f.setIndex(d),{mesh:new gp(f,t),positions:p,rows:a,across:c,width:r}}function ib(e,t,{positions:n,rows:r,across:i,width:a,mesh:o}){let s=Rc(e),c=Ke,l=qe,u=s+Ye,d=i.length-1,f=n.array;r.forEach((e,n)=>i.forEach((r,o)=>{let p=o===0||o===d?s:o===1||o===d-1?u:s+l*nb(e,Math.abs(r-a/2),c,t);f[(n*i.length+o)*3+1]=p})),n.needsUpdate=!0,o.geometry.computeBoundingSphere()}function ab(e,t){let n=new Ud,r=e.conveyors.map(e=>{let r=rb(e,t);return n.add(r.mesh),r}),i=e.conveyors.map(()=>({shift:NaN,reversed:!1}));return{group:n,update(t){e.conveyors.forEach((e,n)=>{let a=t.conveyors[n],o=i[n];(o.shift!==a.shift||o.reversed!==a.reversed)&&(ib(e,a,r[n]),i[n]={shift:a.shift,reversed:a.reversed})})},dispose(){for(let{mesh:e}of r)e.geometry.dispose()}}}function ob(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var sb=9;function cb(e,t){let{points:n}=e;for(let e=1;e<n.length;e++){let[r,i]=n[e];if(t<=r||e===n.length-1){let[a,o]=n[e-1],s=r===a?0:(t-a)/(r-a);return o+(i-o)*Math.min(1,Math.max(0,s))}}return n[0][1]}function lb(e,t){let n=ob(t),r=[],i=t=>{let[i,a]=t?[e.x0,e.x1]:[e.z0,e.z1],[o,s]=t?[e.z0,e.z1]:[e.x0,e.x1],c=Math.max(1,Math.round((s-o)/2)),l=Math.max(2,Math.round((a-i)/et));for(let e=1;e<=c;e++){let u=o+(s-o)*e/(c+1),d=(n()<.5?-1:1)*tt*(.5+n()/2),f=.8*Math.min(u-o,s-u),p=Math.max(-f,Math.min(f,d*(a-i)/2)),m=2*p/(a-i),h=[];for(let e=0;e<=l;e++){let t=e/l,r=(n()*2-1)*$e,o=u+p*(2*t-1)+r;h.push([i+(a-i)*t,o])}r.push({alongX:t,points:h,squareness:1/Math.hypot(1,m)})}};return i(!0),i(!1),r}function ub(e,t,n){return(e.alongX?Math.abs(n-cb(e,t)):Math.abs(t-cb(e,n)))*e.squareness}function db(e,t,n,r){let i=nt/2,a=Math.min(n-e.x0,e.x1-n,r-e.z0,e.z1-r);for(let e of t)a=Math.min(a,ub(e,n,r));return Math.max(0,1-a/i)}function fb(e,t,n){let r=0;return e.forEach((e,i)=>{(e.alongX?n>cb(e,t):t>cb(e,n))&&(r|=1<<i)}),r}function pb(e){let t=Math.min(1,Math.max(0,e));return t*t}function mb(e,t,n){let r=Math.max(1,Math.round((e.x1-e.x0)/it)),i=Math.max(1,Math.round((e.z1-e.z0)/it)),a=(e.x1-e.x0)/r,o=(e.z1-e.z0)/i,s=[],c=[],l=[],u=[],d=new Map,f=[],p=ob(n),m=n=>{let r=(n[0][0]+n[1][0]+n[2][0])/3,i=(n[0][1]+n[1][1]+n[2][1])/3,a=fb(t,r,i),o=d.get(a);if(o===void 0){o=f.length,d.set(a,o);let e=p()*Math.PI*2;f.push({cx:0,cz:0,count:0,ax:Math.cos(e),az:Math.sin(e)})}let m=f[o];m.cx+=r,m.cz+=i,m.count+=1,u.push(o);for(let[r,i]of n)s.push(r),c.push(i),l.push(db(e,t,r,i)*rt)};for(let t=0;t<i;t++)for(let n=0;n<r;n++){let r=e.x0+n*a,i=r+a,s=e.z0+t*o,c=s+o;m([[r,s],[r,c],[i,s]]),m([[i,s],[r,c],[i,c]])}for(let e of f)e.cx/=e.count,e.cz/=e.count;return{baseX:s,baseZ:c,groove:l,triangleShard:u,shards:f}}function hb(e,t,n){let{rect:r}=e,{baseX:i,baseZ:a,groove:o,triangleShard:s,shards:c}=mb(r,lb(r,t*7919+17),t*104729+3),l=Qo(e),u=s.length,d=new Float32Array((u+2)*sb);d.set([r.x0,-1,r.z0,r.x0,-1,r.z1,r.x1,-1,r.z0,r.x1,-1,r.z0,r.x0,-1,r.z1,r.x1,-1,r.z1]);let f=new Kf,p=new jf(d,3);f.setAttribute(`position`,p);let m=new gp(f,n);m.frustumCulled=!1;let h=``;return{mesh:m,place:e=>{let{stage:t,ms:n,leftX:f,leftZ:m}=e,g=`${t}:${t===`sinking`?n:0}`;if(g===h)return;h=g;let _=l-(t===`waiting`?Qe:0),v=Ze-450,y=Math.hypot(Math.max(f-r.x0,r.x1-f),Math.max(m-r.z0,r.z1-m)),b=c.map(e=>{if(t!==`sinking`)return{lower:0,tilt:0};let r=Math.hypot(e.cx-f,e.cz-m),i=y>0?450*r/y:0,a=pb((n-i)/v);return{lower:(_- -1)*a,tilt:at*a}});for(let e=0;e<u;e++){let n=c[s[e]],{lower:r,tilt:l}=b[s[e]],u=Math.cos(l),f=Math.sin(l);for(let s=0;s<3;s++){let c=e*3+s,l=(e+2)*sb+s*3;if(t===`gone`){d[l]=n.cx,d[l+1]=-1,d[l+2]=n.cz;continue}let p=i[c]-n.cx,m=a[c]-n.cz,h=p*n.ax+m*n.az,g=p-h*n.ax,v=m-h*n.az;d[l]=n.cx+h*n.ax+g*u,d[l+1]=_-o[c]-r+(n.az*g-n.ax*v)*f,d[l+2]=n.cz+h*n.az+v*u}}p.needsUpdate=!0}}}function gb(e,t){let n=new Ud,r=e.crumbles.map((e,r)=>{let i=hb(e,r,t);return n.add(i.mesh),i});return{group:n,update(e){r.forEach((t,n)=>t.place(e.crumbles[n]))},dispose(){for(let e of r)e.mesh.geometry.dispose()}}}function _b(e){let t=new Jm(e,48);return t.rotateX(-Math.PI/2),t}function vb(e){let t=Py(new cm,e,e),n=new sm;return n.absarc(0,0,e/2,0,Math.PI*2,!0),t.holes.push(n),_b(t)}function yb(e){let t=new cm;return t.absarc(0,0,e,0,Math.PI*2,!1),_b(t)}function bb(e,t,n){let r=(e+t)/2,i=[[e,0],[r,n],[t,0]],a=[],o=(e,t,n)=>{let r=n/48*Math.PI*2;return[Math.cos(r)*e,t,Math.sin(r)*e]};for(let e=0;e<2;e++){let[t,n]=i[e],[r,s]=i[e+1];for(let e=0;e<48;e++){let i=o(t,n,e),c=o(t,n,e+1),l=o(r,s,e+1),u=o(r,s,e);a.push(...i,...c,...l,...i,...l,...u)}}let s=new Kf;return s.setAttribute(`position`,new Pf(a,3)),s}function xb(e){let t=new Km(2*e,tn),n=new Km(tn,2*e);for(let e of[t,n])e.rotateX(-Math.PI/2);return[t,n]}function Sb(e,t){let n=new Ud,r=[],i=e=>(r.push(e),new gp(e,t)),a=e.pistons.map(e=>{let t=2*e.radius,r=i(vb(t));r.position.set(e.cx,e.baseHeight,e.cz),n.add(r);let a=e.radius-Qt,o=new Ud;o.add(i(yb(e.radius))),o.add(i(bb(e.radius,a,$t)));for(let e of xb(a*en)){let t=i(e);t.position.y=nn,o.add(t)}return o.position.set(e.cx,e.baseHeight,e.cz),n.add(o),o});return{group:n,update(e){a.forEach((t,n)=>{t.position.y=ks(e.pistons[n])})},dispose(){for(let e of r)e.dispose()}}}var Cb=.1;function wb(e,t,n){let{x0:r,z0:i}=e.rect;return e.axis===`EW`?[r+t,i+n]:[r+n,i+t]}function Tb(e){let t=_n,n=e-_n,r=Math.max(1,Math.round((n-t)/vn)),i=hn/2,a=hn*Cb,o=e/2,s=[-i,-i+a,i-a,i].map(e=>o+e);return[...Array.from({length:r+1},(e,i)=>t+(n-t)*i/r).filter(e=>e<s[0]||e>s[3]),...s].sort((e,t)=>e-t)}function Eb(e,t){let n=hn/2,r=hn*Cb,i=Math.abs(e-t/2);return i>=n?0:i<=n-r?gn:gn*(n-i)/r}function Db(e,t){let n=Math.min(e.rect.x1-e.rect.x0,e.rect.z1-e.rect.z0),r=_n,i=n-_n,a=pn,o=[r,r+a/2,r+a,i-a,i-a/2,i],s=o.map((e,t)=>t===1||t===4?mn:0),c=Tb(e.length),l=o.length,u=new Float32Array(c.length*l*3);c.forEach((t,n)=>o.forEach((r,i)=>{let[a,o]=wb(e,t,r),s=(n*l+i)*3;u[s]=a,u[s+2]=o}));let d=[];for(let e=0;e<c.length-1;e++)for(let t=0;t<l-1;t++){let n=e*l+t,r=n+1,i=n+l,a=i+1;d.push(n,i,r,r,i,a)}let f=new Kf,p=new jf(u,3);return f.setAttribute(`position`,p),f.setIndex(d),{mesh:new gp(f,t),positions:p,rows:c,lift:s}}function Ob(e,t,n){let r=n.positions.array,i=n.lift.length;n.rows.forEach((a,o)=>{let s=Us(e,t,a)-Eb(a,e.length);n.lift.forEach((e,t)=>{r[(o*i+t)*3+1]=s+e})}),n.positions.needsUpdate=!0,n.mesh.geometry.computeBoundingSphere()}function kb(e,t){let n=new Ud,r=e.seesaws.map(e=>{let r=Db(e,t);return n.add(r.mesh),r}),i=e.seesaws.map(()=>NaN);return{group:n,update(t){e.seesaws.forEach((e,n)=>{let a=t.seesaws[n].lean;i[n]!==a&&(Ob(e,a,r[n]),i[n]=a)})},dispose(){for(let{mesh:e}of r)e.geometry.dispose()}}}var Ab=32;function jb(e,t){return e.rotateX(-Math.PI/2),new gp(e,t)}function Mb(e,t){let n=new Ud,r=[],i=e=>(r.push(e.geometry),n.add(e),e);i(jb(new qm(At,kt,Ab),t)).position.set(e.exit[0]+.5,0+jt,e.exit[1]+.5);for(let{at:n}of e.switches){let r=i(jb(new jp(Mt,Ab),t)),a=vo(_o(e.grid,n[0],n[1]));r.position.set(n[0]+.5,a+Nt,n[1]+.5)}let a=e.gates.map(e=>{let i=new Ud,a=new Set(e.cells.map(([e,t])=>`${e},${t}`)),o=(e,t)=>a.has(`${e},${t}`)?0:Ft;for(let[n,a]of e.cells){let e=o(n-1,a),s=o(n+1,a),c=o(n,a-1),l=o(n,a+1),u=jb(new Km(1-e-s,1-c-l),t);r.push(u.geometry),u.position.set(n+.5+(e-s)/2,0,a+.5+(c-l)/2),i.add(u)}return n.add(i),i}),o=e.movers.map(e=>{let i=e.width-2*It,a=e.depth-2*It,o=jb(new Km(i,a),t),s=new gp(Ly(e.width,e.depth,i,a,Lt),t);r.push(o.geometry,s.geometry);let c=new Ud;return c.add(o,s),c.position.y=lc(e.height),n.add(c),c}),s=By(e,t);n.add(s.group);let c=Sb(e,t);n.add(c.group);let l=gb(e,t);n.add(l.group);let u=ab(e,t);n.add(u.group);let d=kb(e,t);n.add(d.group);let f=Oy(e,t);n.add(f.group);let p=My(t);n.add(p.group);let m=Cy(),h=i(new gp(new Xm(1,Ab,Ab/2,0,Math.PI*2,0,Math.PI/2),m.material)),g=new gp(h.geometry,m.material);return n.add(g),{group:n,update(t,n){t.gates.forEach((e,t)=>{a[t].position.y=0+e.raised*Pt*2}),o.forEach((n,r)=>{let i=gc(e,t,r);n.position.x=(i.x0+i.x1)/2,n.position.z=(i.z0+i.z1)/2}),s.update(t),c.update(t),l.update(t),u.update(t),d.update(t),f.update(t);let r=$y(e,t,n.radius);h.visible=r.burst===null,p.update(r,n.dome/n.radius,n.pieces),h.position.set(r.x,r.base,r.z),m.hide(ac(r.base)?e.tunnels:[]),h.scale.set(r.radius,Math.max(n.dome*r.dome,.001),r.radius);let i=Qy(e,t,n.radius);g.visible=i!==null,i&&(g.position.set(i.x,i.base,i.z),g.scale.set(i.radius,Math.max(n.dome*i.dome,.001),i.radius))},dispose(){for(let e of r)e.dispose();s.dispose(),c.dispose(),l.dispose(),u.dispose(),d.dispose(),f.dispose(),p.dispose(),m.material.dispose()}}}function Nb(e,t,n,r){let i=[];for(let[r,a]of[[-n,0],[e,e+n]])i.push(r,2,0,r,2,t,a,2,0),i.push(a,2,0,r,2,t,a,2,t);let a=new Kf;return a.setAttribute(`position`,new jf(new Float32Array(i),3)),new gp(a,r)}function Pb(e){let t=Fn-Ln/2;return e<=.2?-Bn:e>=t?0:-Bn*(1-(e-zn)/(t-zn))}function Fb(e,t,n,r,i,a){for(let o=0;o<48;o++){let s=o/48*Math.PI*2,c=(o+1)/48*Math.PI*2,l=(e,i)=>[t+e*Math.cos(i),r,n+e*Math.sin(i)],[u,d,f,p]=[l(i,s),l(i,c),l(a,s),l(a,c)];e.push(...u,...d,...f,...f,...d,...p)}}function Ib(e,t){if(e.rings.length===0)return null;let n=Math.round(2/Vn),r=2/n,i=[];for(let t of e.rings){let e=Uy(t),{x0:a,z0:o}=t.rect,s=(n,i)=>{let s=a+n*r,c=o+i*r,l=Math.hypot(s-t.midX,c-t.midZ);return[s,e+Pb(l),c]};for(let e=0;e<n;e++)for(let t=0;t<n;t++){let n=s(t,e),r=s(t+1,e),a=s(t,e+1),o=s(t+1,e+1);i.push(...n,...a,...r,...r,...a,...o)}let c=Ln/2,l=e+Rn;for(let e of[Fn,In])Fb(i,t.midX,t.midZ,l,e-c,e+c)}let a=new Kf;return a.setAttribute(`position`,new jf(new Float32Array(i),3)),new gp(a,t)}function Lb(e){let t=vy(e);return Array.from({length:_y(e)},(e,n)=>[n*t,(n+1)*t,+(n%2==0)])}function Rb(e){let{x0:t,z0:n,x1:r,z1:i}=e.rect,a=e.axis===`EW`,o=[];for(let[s,c,l]of Lb(e)){let[e,u,d,f]=a?[t,n+s,r,n+c]:[t+s,n,t+c,i];o.push(e,l,u,e,l,f,d,l,u),o.push(d,l,u,e,l,f,d,l,f)}return o}function zb(e,t){if(e.tunnels.length===0)return null;let n=e.tunnels.flatMap(Rb),r=new Kf;return r.setAttribute(`position`,new jf(new Float32Array(n),3)),new gp(r,t)}function Bb(e){return{width:Math.min(e.width,20),depth:Math.min(e.depth,11)}}function Vb(e,t,n){return t>=n?0:Math.min(Math.max(e-t/2,0),n-t)}function Hb(e,t,n,r){let i=Bb(e),a=(e,t,n)=>{if(!(r>0))return e;let i=Math.floor(Math.max(0,n-t)*r)/r;return Math.min(Math.round(e*r)/r,i)};return{x0:a(Vb(t,i.width,e.width),i.width,e.width),z0:a(Vb(n,i.depth,e.depth),i.depth,e.depth)}}function Ub(e,t,n,r,i){let a=Bb(e),o=(e,t,n,r)=>n>=r?0:Math.min(Math.max(e+t,n/2),r-n/2)-e;return{lookX:o(t,r,a.width,e.width),lookZ:o(n,i,a.depth,e.depth)}}function Wb(e,t,n,r,i){let{teleport:a}=t;if(t.phase!==`teleporting`)return Hb(e,n,r,i);let o=a.ms/800,s=Hb(e,a.fromX,a.fromZ,i);if(o<=0)return s;let c=Hb(e,n,r,i);if(o>=1)return c;let l=o*o*(3-2*o),u=e=>i>0?Math.round(e*i)/i:e;return{x0:u(s.x0+(c.x0-s.x0)*l),z0:u(s.z0+(c.z0-s.z0)*l)}}var Gb=48;function Kb(e,t){let n=new qm(Bt,1,Gb);n.rotateX(-Math.PI/2);let r=new gp(n,t);return r.visible=!1,{mesh:r,set(t){if(r.visible=t!==null,t===null)return;let n=zt+(6-zt)*t;r.scale.set(n,1,n),r.position.set(e[0]+.5,0+Vt*(1-t),e[1]+.5)}}}var qb=10,Jb=.1,Yb=50;function Xb(e,t){let n=Bb(e);return Math.max(0,(n.depth*t-n.width)/2)}function Zb(e,t,n){let r=Bb(t),i=r.width/2,a=r.depth/2;e.left=-i-n,e.right=i+n,e.top=a,e.bottom=-a,e.up.set(0,0,-1),e.updateProjectionMatrix()}function Qb(e,t,n,r){let i=Bb(t),a=n+i.width/2,o=r+i.depth/2;e.position.set(a,qb,o),e.lookAt(new G(a,0,o))}function $b(){let e=new Zd,t=new Lh(-1,1,1,-1,Jb,Yb),n=Sy(),r=null,i=null,a=null,o=1,s=0,c=null,l={x0:0,z0:0},u={x:0,z:0},d={lookX:0,lookZ:0},f=()=>{a&&(Qb(t,a,l.x0,l.z0),c?.position.set(l.x0,0,l.z0))},p=()=>{if(!a)return;c&&=(e.remove(c),c.geometry.dispose(),null);let r=Xb(a,o);if(r>0){let t=Bb(a);c=Nb(t.width,t.depth,r,n),e.add(c)}Zb(t,a,r),f()},m=()=>{for(let t of[...e.children])e.remove(t),`geometry`in t&&t.geometry.dispose();r?.dispose(),r=null,i=null,c=null};return{scene:e,camera:t,setLevel(t){m(),e.add(Ty(t.grid,n,(e,n)=>pc(t,e,n)>=0||oc(t,e,n)>=0||ts(t,e,n)>=0||Wy(t,e,n)>=0||Bc(t,e,n)>=0));let o=zb(t,n);o&&e.add(o);let s=Ib(t,n);s&&e.add(s),r=Mb(t,n),e.add(r.group),i=Kb(t.exit,n),e.add(i.mesh),a=t.grid,l={x0:0,z0:0},d={lookX:0,lookZ:0},p()},setSize(e,t){a&&(s=t/Bb(a).depth);let n=e/t;n!==o&&(o=n,p())},update(e,t){if(r?.update(e,t),!a)return;let{x:n,z:i}=e.marble;(n!==u.x||i!==u.z)&&(d={lookX:0,lookZ:0}),u={x:n,z:i},l=Wb(a,e,n+d.lookX,i+d.lookZ,s),f()},lookBy(e,t){a&&(d=Ub(a,u.x,u.z,d.lookX+e,d.lookZ+t))},setRipple(e){i?.set(e)},dispose(){m(),n.dispose()}}}function ex(e,t){let{grid:n,exit:r}=e,i=r[0]+.5,a=Bb(n).width/2,o=t-a,s=t+a,c=(Math.min(o>.5?i-o:1/0,s<n.width-.5?s-i:1/0)-ut)/dt;return Math.min(1,Math.max(0,c))}function tx(e,t,n){let r=e.lanternRadius;if(r===null)return null;let i={x:e.exit[0]+.5,z:e.exit[1]+.5,radius:ut,fade:dt,strength:ex(e,n)},{x:a,z:o}=$y(e,t,0),s={x:a,z:o,radius:r,fade:lt};if(t.phase!==`teleporting`)return[{...s,strength:1},i];let{teleport:c}=t,l=Math.min(1,c.ms/800);return[{...s,strength:l},{...s,x:c.fromX,z:c.fromZ,strength:1-l},i]}var nx=`
precision highp float;

uniform sampler2D uDepth;         // the whole maze's depth map: red = depth, 1 is nearest
uniform vec2 uResolution;         // size of the picture, in device pixels
uniform float uDarkDepth;         // the depth of everything unlit
uniform vec4 uLights[MAX_LIGHTS]; // each light: middle x and y (y up), radius, width of its soft edge, in device pixels
uniform float uStrengths[MAX_LIGHTS]; // how strongly each shines, 0 to 1

void main() {
  vec2 pixel = gl_FragCoord.xy;
  // Lights add up without a crease where they overlap: what is left dark is
  // what every one of them leaves dark.
  float dark = 1.0;
  for (int i = 0; i < MAX_LIGHTS; i++) {
    vec4 light = uLights[i];
    float away = distance(pixel, light.xy);
    // Eased at both ends, so neither side of the soft edge shows a corner.
    float lit = 1.0 - smoothstep(light.z, light.z + light.w, away);
    dark *= 1.0 - lit * uStrengths[i];
  }
  float lit = 1.0 - dark;
  float depth = texture2D(uDepth, pixel / uResolution).r;
  gl_FragColor = vec4(mix(uDarkDepth, depth, lit), lit, 0.0, 1.0);
}
`,rx=`
vec2 packPeriod(float period) {
  return vec2(floor(period / 256.0), mod(period, 256.0)) / 255.0;
}

float unpackPeriod(vec4 texel) {
  return floor(texel.r * 255.0 + 0.5) * 256.0 + floor(texel.g * 255.0 + 0.5);
}
`,ix=`
precision highp float;

uniform sampler2D uDepth;   // the depth map: red = depth, 1 is nearest
uniform vec2 uResolution;   // size of the picture, in device pixels
uniform float uPeriodFar;   // repeat distance at depth 0, in device pixels
uniform float uPeriodNear;  // repeat distance at depth 1, in device pixels
uniform float uSmoothPx;    // sideways smoothing of the depth read, in device pixels
uniform float uFlip;        // 1 flips depth for cross-eyed viewing, else 0
${rx}
// Depth at a point of the picture, smoothed sideways over three taps so a
// wall edge does not flip between two periods from one pixel row to the next.
float depthAt(float x, float y) {
  float v = y / uResolution.y;
  float left = texture2D(uDepth, vec2((x - uSmoothPx) / uResolution.x, v)).r;
  float mid = texture2D(uDepth, vec2(x / uResolution.x, v)).r;
  float right = texture2D(uDepth, vec2((x + uSmoothPx) / uResolution.x, v)).r;
  float depth = 0.25 * left + 0.5 * mid + 0.25 * right;
  return mix(depth, 1.0 - depth, uFlip);
}

void main() {
  vec2 pixel = gl_FragCoord.xy;
  // A pixel and its copy one period to the left are seen as one point that
  // lies halfway between them. Reading the depth half a period to the left
  // puts every shape where it really is, instead of half a period too far
  // right. The mean period is used; the error is a few pixels at most.
  float halfPeriod = 0.25 * (uPeriodFar + uPeriodNear);
  float depth = depthAt(pixel.x - halfPeriod, pixel.y);
  // A whole number of pixels. The noise is read pixel for pixel: a step of,
  // say, 107.1 pixels would land between two grains and take whichever is
  // nearer, so copies of a flat surface would sit 107 pixels apart in some
  // places and 108 in others, and the surface would look wavy. The price is
  // that slopes (ramps, the marble) rise in one-pixel terraces.
  float period = floor(mix(uPeriodFar, uPeriodNear, depth) + 0.5);
  gl_FragColor = vec4(packPeriod(period), 0.0, 1.0);
}
`,ax=`
precision highp float;

uniform sampler2D uPeriods; // the period map from the first pass
uniform vec2 uResolution;   // size of the picture, in device pixels
uniform float uReach;       // the far period minus the near one: no hidden strip is wider
uniform float uFirstStep;   // nearest neighbour to compare with: 1, or 2 to leave lone pixels on gentle slopes alone
${rx}
void main() {
  vec2 pixel = gl_FragCoord.xy;
  vec4 own = texture2D(uPeriods, pixel / uResolution);
  float period = unpackPeriod(own);
  // This pixel steps to (x - period). A pixel j to its left with a period at
  // least j shorter steps to the same place or further right: it stands in
  // front, as seen by the left eye, and this pixel is hidden from that eye.
  float hidden = 0.0;
  for (int i = 0; i < MAX_HIDDEN_REACH; i++) {
    float j = uFirstStep + float(i);
    if (j > uReach || pixel.x - j < 0.0) break;
    vec4 other = texture2D(uPeriods, vec2(pixel.x - j, pixel.y) / uResolution);
    if (period - unpackPeriod(other) >= j) {
      hidden = 1.0;
      break;
    }
  }
  // Red and green keep the period; blue is the mark.
  gl_FragColor = vec4(own.rg, hidden, 1.0);
}
`,ox=`
void main() {
  // The mesh is one triangle that already covers the screen in clip space.
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,sx=`
precision highp float;

uniform sampler2D uDepth;     // the depth map: red = depth, 1 is nearest (shown as it is in the plain view)
uniform sampler2D uPattern;   // the tiling pattern, one far period wide
uniform sampler2D uLinks;     // each pixel's period and whether only one eye sees it (links.glsl.ts)
uniform vec2 uResolution;     // size of the picture, in device pixels
uniform float uPatternHeight; // height of the pattern, in device pixels
uniform float uPeriodFar;     // repeat distance at depth 0, in device pixels
uniform float uPlain;         // 1 shows the plain depth map (testing), else 0
uniform float uFreshShift;    // how far down the pattern the unrelated grains for hidden pixels are taken, in device pixels
${rx}
void main() {
  vec2 pixel = gl_FragCoord.xy;
  if (uPlain > 0.5) {
    gl_FragColor = vec4(vec3(texture2D(uDepth, pixel / uResolution).r), 1.0);
    return;
  }

  float x = pixel.x;
  // The first strip is exactly one tile of the pattern (it wraps if the walk
  // ran out of steps before reaching the strip).
  bool hidden = false;
  for (int i = 0; i < MAX_WALK_STEPS; i++) {
    // Inside the first strip there is nothing further left to copy from.
    if (x < uPeriodFar) break;
    // The step to the left is a whole number of pixels, worked out
    // beforehand for every pixel together with a mark on the pixels that only
    // the right eye can see (links.glsl.ts explains both).
    vec4 link = texture2D(uLinks, vec2(x, pixel.y) / uResolution);
    if (link.b > 0.5) {
      // Nothing to match: stop here. Every pixel whose walk passes through
      // this one stops here too, so all the copies still agree.
      hidden = true;
      break;
    }
    x -= unpackPeriod(link);
  }

  vec2 uv = vec2(x / uPeriodFar, pixel.y / uPatternHeight);
  // A hidden pixel takes its grain from another part of the pattern, well
  // away from this row, so it matches nothing beside it. Shifting whole rows
  // keeps a hidden strip looking like ordinary grains, not specks.
  if (hidden) uv.y = (pixel.y + uFreshShift) / uPatternHeight;
  gl_FragColor = vec4(texture2D(uPattern, uv).rgb, 1.0);
}
`;function cx(){let e=Array.from({length:3},()=>new ud),t=[,,,].fill(0),n=new ah({vertexShader:ox,fragmentShader:nx,defines:{MAX_LIGHTS:3},uniforms:{uDepth:{value:null},uResolution:{value:new W(1,1)},uDarkDepth:{value:fy(0)},uLights:{value:e},uStrengths:{value:t}},depthTest:!1,depthWrite:!1}),r=new Kf;r.setAttribute(`position`,new jf(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let i=new gp(r,n);i.frustumCulled=!1;let a=new Zd;a.add(i);let o=new Mh;return{render(r,{depth:i,target:s,view:c,lights:l,width:u,height:d}){let{uniforms:f}=n;f.uDepth.value=i,f.uResolution.value.set(u,d);let p=c.position.x+c.left,m=c.position.z-c.bottom,h=d/(c.top-c.bottom);for(let n=0;n<3;n++){let r=l[n];t[n]=r?.strength??0,r&&e[n].set((r.x-p)*h,(m-r.z)*h,r.radius*h,r.fade*h)}r.setRenderTarget(s),r.render(a,o)},dispose(){r.dispose(),n.dispose()}}}function lx(){let e=new ah({vertexShader:ox,fragmentShader:ix,uniforms:{uDepth:{value:null},uResolution:{value:new W(1,1)},uPeriodFar:{value:1},uPeriodNear:{value:1},uSmoothPx:{value:1},uFlip:{value:0}},depthTest:!1,depthWrite:!1}),t=new ah({vertexShader:ox,fragmentShader:ax,defines:{MAX_HIDDEN_REACH:256},uniforms:{uPeriods:{value:null},uResolution:{value:new W(1,1)},uReach:{value:0},uFirstStep:{value:1}},depthTest:!1,depthWrite:!1}),n=new Kf;n.setAttribute(`position`,new jf(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let r=new gp(n,e);r.frustumCulled=!1;let i=new Zd;i.add(r);let a=new Mh;return{render(n,o){let s=e.uniforms;s.uDepth.value=o.depth,s.uResolution.value.set(o.width,o.height),s.uPeriodFar.value=o.periodFar,s.uPeriodNear.value=o.periodNear,s.uFlip.value=+!!o.crossEyed,r.material=e,n.setRenderTarget(o.periods),n.render(i,a);let c=t.uniforms;c.uPeriods.value=o.periods.texture,c.uResolution.value.set(o.width,o.height),c.uReach.value=o.periodFar-o.periodNear,c.uFirstStep.value=o.markLonePixels?1:2,r.material=t,n.setRenderTarget(o.links),n.render(i,a)},dispose(){n.dispose(),e.dispose(),t.dispose()}}}var ux=10,dx=255,fx=4,px=e=>[e>>16&dx,e>>8&dx,e&dx];function mx(e,t,n,r,i,a,o){let s=Math.ceil(a),c=a*(1-An);for(let l=-s;l<=s;l++)for(let u=-s;u<=s;u++){let s=Math.hypot(u,l);if(s>=a)continue;let d=s<=c?1:(a-s)/(a-c),f=((Math.floor(r)+u)%t+t)%t,p=(((Math.floor(i)+l)%n+n)%n*t+f)*fx;for(let t=0;t<3;t++)e[p+t]=e[p+t]*(1-d)+o[t]*d}}function hx(e,t,n,r=!1){let i=new yp(e,t,n,xl,ol);return i.wrapS=Zc,i.wrapT=Zc,i.magFilter=r?el:rl,i.minFilter=r?el:rl,i.needsUpdate=!0,i}function gx(e,t,n){let r=ob(En),i=new Uint8Array(e*t*fx),a=px(Ue.base),o=Ue.dots.map(px);for(let n=0;n<e*t;n++)i.set(a,n*fx),i[n*fx+3]=dx;let s=e/n/ux*(t/n/ux),c=Math.round(s*14),l=On-Dn;for(let a=0;a<c;a++){let a=(Dn+r()*l)*n,s=o[Math.floor(r()*o.length)];mx(i,e,t,r()*e,r()*t,a,s)}for(let n=0;n<e*t;n++){let e=(r()-.5)*2*kn*dx;for(let t=0;t<3;t++){let r=n*fx+t;i[r]=Math.min(dx,Math.max(0,i[r]+e))}}return hx(i,e,t)}var _x=255,vx=4;function yx(e,t,n,r,i=0){let a=ob(En+i);n=Math.max(1,n);let o=Math.max(1,Math.round(e/n)),s=Math.max(1,Math.ceil(t/n)),c=new Uint8Array(o*s*3);for(let e=0;e<o*s;e++){let t=a()*_x;for(let n=0;n<3;n++)c[e*3+n]=r?a()*_x:t}let l=new Uint8Array(e*t*vx);for(let r=0;r<t;r++){let t=Math.min(s-1,Math.floor(r/n));for(let n=0;n<e;n++){let i=Math.min(o-1,Math.floor(n*o/e)),a=(t*o+i)*3,s=(r*e+n)*vx;l[s]=c[a],l[s+1]=c[a+1],l[s+2]=c[a+2],l[s+3]=_x}}return hx(l,e,t,!0)}function bx(){let e=new ah({vertexShader:ox,fragmentShader:sx,defines:{MAX_WALK_STEPS:100},uniforms:{uDepth:{value:null},uPattern:{value:null},uResolution:{value:new W(1,1)},uPatternHeight:{value:1},uPeriodFar:{value:1},uPlain:{value:0},uLinks:{value:null},uFreshShift:{value:0}},depthTest:!1,depthWrite:!1}),t=new Kf;t.setAttribute(`position`,new jf(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let n=new gp(t,e);n.frustumCulled=!1;let r=new Zd;r.add(n);let{uniforms:i}=e;return{scene:r,camera:new Mh,set(e){i.uDepth.value=e.depth,i.uPattern.value=e.pattern,i.uResolution.value.set(e.width,e.height),i.uPatternHeight.value=e.patternHeight,i.uPeriodFar.value=e.periodFar,i.uPlain.value=+!!e.plainDepth,i.uLinks.value=e.links,i.uFreshShift.value=e.freshShift},dispose(){t.dispose(),e.dispose()}}}function xx(e,t,n){let r=new dy({canvas:e,antialias:!1}),i=ro();r.setPixelRatio(1);let a=$b(),o=bx(),s=hy(),c=lx(),l=cx(),u=null,d=1,f={magFilter:rl,minFilter:rl},p=new fd(1,1,f),m=new fd(1,1,f),h=p,g=new fd(1,1),_={magFilter:el,minFilter:el},v=new fd(1,1,_),y=new fd(1,1,_),b=new W(1,1),x=t,S=null,C=``,w=0,T=e=>e*x.sizeScale,E=()=>x.patternKind===`noise`&&!0,D=()=>Math.max(1,Math.round(T(x.farPx))),O=()=>Math.max(1,Math.round(T(x.nearPx))),k=()=>Math.max(1,Math.round(T(x.noiseGrainPx))),A=()=>{let e=D(),{patternKind:t,noiseGrainPx:n,noiseColored:r,sizeScale:a}=x;x.noiseMoving&&t===`noise`&&(w++,C=``);let o=[e,b.y,a,t,n,r].join();if(S&&o===C)return S;S?.dispose();let s=xn*a*i;return S=t===`dots`?gx(e,b.y,s):yx(e,b.y,k(),r,x.noiseMoving?w:0),C=o,S},j=e=>{let t=A(),n=E();c.render(r,{depth:h.texture,periods:v,links:y,width:b.x,height:b.y,periodFar:D(),periodNear:O(),crossEyed:x.crossEyed,markLonePixels:n&&k()===1}),o.set({depth:h.texture,pattern:t,width:b.x,height:b.y,patternHeight:t.image.height,periodFar:D(),plainDepth:e,links:y.texture,freshShift:Math.round(b.y/2/k())*k()})},M=e=>{let t=new Uint8Array(b.x*b.y*4);return r.readRenderTargetPixels(e,0,0,b.x,b.y,t),{width:b.x,height:b.y,data:t,periodFar:D(),periodNear:O(),lantern:e===m}};return{setLevel(e){u=e,a.setLevel(e),d=Bb(e.grid).depth,a.setSize(b.x,b.y)},setSettings(e){x=e},resize(e,t){r.setSize(e,t,!1),r.getDrawingBufferSize(b),p.setSize(b.x,b.y),m.setSize(b.x,b.y),g.setSize(b.x,b.y),v.setSize(b.x,b.y),y.setSize(b.x,b.y),a.setSize(b.x,b.y)},render(e,t){a.update(e,t),r.setRenderTarget(p),r.render(a.scene,a.camera);let n=u&&tx(u,e,a.camera.position.x);h=n?m:p,n&&l.render(r,{depth:p.texture,target:m,view:a.camera,lights:n,width:b.x,height:b.y}),r.setRenderTarget(null),x.redCyan&&!x.plainDepth?(s.set({depth:h.texture,lantern:h===m,width:b.x,height:b.y,cellPx:b.y/d,eyeSeparation:x.eyeSeparation}),r.render(s.scene,s.camera)):(j(x.plainDepth),r.setRenderTarget(null),r.render(o.scene,o.camera))},setRipple:a.setRipple,lookBy:a.lookBy,rowsShown:()=>d,readDepth:()=>M(h),readStereogram(){return j(!1),r.setRenderTarget(g),r.render(o.scene,o.camera),r.setRenderTarget(null),M(g)},dispose(){a.dispose(),o.dispose(),s.dispose(),S?.dispose(),c.dispose(),l.dispose(),p.dispose(),m.dispose(),g.dispose(),v.dispose(),y.dispose(),r.dispose()}}}var Z={appName:`Phantom Maze`,appShortName:`Phantom Maze`,appDescription:`A marble maze hidden in a field of dots: relax your eyes, see it rise, roll the marble to the exit.`,versionLabel:`Build`,debugLabel:`Debug`,tagline:`Relax your eyes. See the maze rise.`,play:`Play`,continue:`Continue`,levels:`Levels`,settings:`Settings`,levelDone:`Done`,levelLocked:`Locked`,chapter:`Chapter`,settingsRows:{viewing:`Viewing style`,wallEyed:`Wall-eyed`,crossEyed:`Cross-eyed`,size:`Pattern size`,redCyan:`Red-cyan 3D glasses mode`,joystickSide:`Joystick side`,right:`Right`,left:`Left`,reducedMotion:`Reduced motion`,sound:`Sound`,music:`Music`,vibration:`Vibration`,on:`On`,off:`Off`,progress:`Finished levels`,resetProgress:`Reset progress`,resetConfirm:`Forget all finished levels?`,resetYes:`Yes, reset`,resetNo:`No`},helpTitle:`How to see it`,helpTips:[`Hold the phone at reading distance.`,`Look through the screen, as if at something far behind it.`,`Make the two dots into three.`,`Walls rise towards you; the floor is further away.`,`Lost the picture? Stop, look at the dots, relax your eyes again.`,`A square with a dot in its middle is a lift: roll fully on to ride it. Ticking means one is about to move.`,`A round post with a cross is a piston: it rises and sinks on a beat and dips just before it rises. Cross while it is down; riding one to wall height bursts the marble.`,`Slots along a platform mark a tunnel under it. Roll in from the floor at either end and the marble goes under, seen only through the slots; at platform height you roll over the top.`,`Cracked paving crumbles: once you roll off it, it cracks, dips and falls away. Cross it only once.`,`Two low rings round a dip are a teleport: roll into the middle and the marble sinks into it as it rises out of its twin elsewhere. Roll off and back on to return.`,`Strips of arrows are conveyors: they push the marble the way the arrows point. Fast arrows go one way only: they cannot be climbed against.`,`A plank with a groove across its middle is a seesaw: it tips towards your side of the groove and stays. Board it only where it is down, and wait at the far end until it lands.`,`A raised block with an X on top can be pushed: roll into the middle of a side and it moves along with you. Once it is all over a pit it drops in and fills it. A stuck block needs Reset.`,`In lantern levels only the maze near the marble rises; the rest lies flat, and nothing is remembered. The exit's ring always shows, and a soft note grows higher and louder as you near it.`],redCyanTip:`Red-cyan mode: wear the glasses with red over your left eye.`,close:`Close`,helpDemoLabel:`Two dots drifting apart until three show`,back:`Back`,reset:`Reset`,undo:`Undo`,help:`Help`,tune:`Tune`,levelComplete:`Level complete`,levelNumber:`Level`,joystickLabel:`Joystick`,alignmentLabel:`Alignment dots`,mazeLabel:`Maze view`,turnPhone:`Turn your phone sideways to play`,tuning:{title:`Tuning`,farPx:`Far period (px)`,nearPx:`Near period (px)`,sizeScale:`Pattern size`,marbleSpeed:`Marble speed`,marbleDome:`Marble height`,marbleRadius:`Marble size`,noiseGrainPx:`Noise grain (px)`,eyeSeparation:`Red-cyan eye gap`,patternNoise:`Pattern: noise`,patternDots:`Pattern: dots`,noiseColor:`Noise: colour`,noiseGrey:`Noise: grey`,noiseStill:`Noise: still`,noiseMoving:`Noise: moving`,wallEyed:`Wall-eyed`,crossEyed:`Cross-eyed`,redCyanOn:`Red-cyan: on`,redCyanOff:`Red-cyan: off`,stereogram:`Stereogram`,plainDepth:`Plain depth`,defaults:`Defaults`,close:`Close`,less:`Less`,more:`More`}};function Sx(){let e=document.createElement(`div`);e.className=`alignment-dots`,e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,Z.alignmentLabel);let t=document.createElement(`div`);t.className=`alignment-dots__pair`;for(let e=0;e<2;e++){let e=document.createElement(`div`);e.className=`alignment-dots__dot`,t.append(e)}return e.append(t),e.style.setProperty(`--dot-px`,`${pt*xn}px`),{element:e,setFarPeriod:t=>{e.style.setProperty(`--period-px`,`${t}px`)}}}function Q(e,t){let n=document.createElement(`button`);return n.type=`button`,n.className=`button`,n.textContent=e,t?n.addEventListener(`click`,t):n.disabled=!0,n}function Cx(e,t,{holdMs:n,repeatMs:r}){let i=Q(e,()=>{});i.addEventListener(`click`,e=>{e.detail===0&&t()});let a=null,o,s=()=>{t(),o=window.setTimeout(s,r)};i.addEventListener(`pointerdown`,e=>{a===null&&e.button===0&&(a=e.pointerId,i.setPointerCapture(a),t(),o=window.setTimeout(s,n))});let c=e=>{e.pointerId===a&&(a=null,window.clearTimeout(o))};return i.addEventListener(`pointerup`,c),i.addEventListener(`pointercancel`,c),i.addEventListener(`lostpointercapture`,c),i.addEventListener(`contextmenu`,e=>e.preventDefault()),i}function wx(e){let t=document.createElement(`div`);t.className=`control-column`,t.style.setProperty(`--joystick-size`,`140px`);let n=document.createElement(`div`);n.className=`control-column__buttons`;let r=Q(Z.back,e.onBack);if(r.classList.add(`button--accent`),n.append(r,Q(Z.reset,e.onReset),Q(Z.help,e.onHelp),Q(Z.settings,e.onSettings),Q(Z.levels,e.onLevels)),e.onTune&&n.append(Q(Z.tune,e.onTune)),e.onUndo){let r=Cx(Z.undo,e.onUndo,{holdMs:500,repeatMs:250});r.classList.add(`control-column__undo`),n.append(r),t.classList.add(`control-column--undo`)}let i=document.createElement(`div`);i.className=`control-column__joystick`,i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,Z.joystickLabel);let a=document.createElement(`div`);a.className=`control-column__level`;let o=document.createElement(`div`);o.className=`control-column__level-number`;let s=document.createElement(`div`);return s.className=`control-column__level-name`,a.append(o,s),t.append(n,a,i),{element:t,joystickSlot:i,setLevel(e,t){o.textContent=e===null?``:`${Z.levelNumber} ${e}`,s.textContent=t}}}function Tx(e){let t=document.createElement(`div`);t.className=`game`,t.style.setProperty(`--control-share-max`,String(1-ft));let n=document.createElement(`div`);n.className=`game__stereo-column`;let r=document.createElement(`div`);r.className=`game__stack`;let i=Sx();i.element.style.height=`24px`;let a=document.createElement(`canvas`);a.className=`game__canvas`,a.setAttribute(`role`,`img`),a.setAttribute(`aria-label`,Z.mazeLabel);let o=document.createElement(`div`);o.className=`game__picture`,o.append(a),r.append(i.element,o),n.append(r);let s=wx(e);t.append(n,s.element);let c={width:1,depth:1},l=0,u=null,d=e=>{let t=window.devicePixelRatio;return Math.round(e*t)/t-e},f=()=>{let e=n.getBoundingClientRect(),t=e.width,i=e.height-24,{scale:o,band:s}=p(t,i);if(!(o>0))return;let l=window.devicePixelRatio,f=Math.floor((c.width*o+2*s)*l),m=Math.floor(c.depth*o*l),h=f/l,g=m/l;r.style.width=`${h}px`,r.style.height=`${g+24}px`,r.style.transform=``;let _=a.getBoundingClientRect();r.style.transform=`translate(${d(_.left)}px, ${d(_.top)}px)`,u?.(h,g,f,m)},p=(e,t)=>{let n=Math.min(e/c.width,t/c.depth);if(l<=0)return{scale:n,band:0};let r=l+1/window.devicePixelRatio;if(r<=n)return{scale:n,band:0};if(c.width*n+2*(r-n)<=e)return{scale:n,band:r-n};let i=(e-2*r)/(c.width-2);return i>0?{scale:i,band:r-i}:{scale:n,band:0}};return new ResizeObserver(f).observe(n),{element:t,canvas:a,picture:o,alignmentDots:i,controls:s,setControlsSide(e){t.classList.toggle(`game--controls-left`,e===`left`)},setAlignmentDotsShown(e){i.element.style.visibility=e?``:`hidden`},fit:(e,t)=>{c={width:e,depth:t},f()},setMinSideWall(e){e!==l&&(l=e,f())},onSize:e=>{u=e,f()}}}function Ex(){let e=document.createElement(`div`);e.className=`help-demo`,e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,Z.helpDemoLabel);for(let t of[`left`,`right`]){let n=document.createElement(`div`);n.className=`help-demo__pair help-demo__pair--${t}`,n.append(document.createElement(`i`),document.createElement(`i`)),e.append(n)}return e}function Dx(e){let t=document.createElement(`div`);t.className=`help`,t.hidden=!0;let n=document.createElement(`div`);n.className=`help__title`,n.textContent=Z.helpTitle;let r=Ex(),i=document.createElement(`ul`);i.className=`help__tips`;let a=Q(``,e.onToggleViewing),o=()=>void(t.hidden=!0),s=document.createElement(`div`);s.className=`help__buttons`;let c=Q(Z.close,o);return c.classList.add(`button--accent`),s.append(a,c),t.append(n,r,i,s),{element:t,open:()=>t.hidden=!1,close:o,set({crossEyed:e,redCyan:t}){let n=t?[Z.redCyanTip]:Z.helpTips;i.replaceChildren(...n.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t})),r.hidden=t,a.hidden=t,a.textContent=e?Z.settingsRows.crossEyed:Z.settingsRows.wallEyed}}}function Ox(e,t){let n=document.createElement(`div`);n.className=`joystick__knob`,n.style.setProperty(`--knob-share`,`${mt*100}%`),e.append(n);let r=null,i=(e,r)=>{let i=(1-mt)/mt*50;n.style.transform=`translate(${e*i}%, ${r*i}%)`,t(e,r)},a=t=>{let n=e.getBoundingClientRect(),r=n.width/2*(1-mt),a=(t.clientX-(n.left+n.width/2))/r,o=(t.clientY-(n.top+n.height/2))/r,s=Math.hypot(a,o);s>1&&(a/=s,o/=s),i(a,o)};e.addEventListener(`pointerdown`,t=>{r===null&&(r=t.pointerId,e.setPointerCapture(r),a(t))}),e.addEventListener(`pointermove`,e=>{e.pointerId===r&&a(e)});let o=e=>{e.pointerId===r&&(r=null,i(0,0))};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o)}function kx(){let e=document.createElement(`div`);e.className=`notice-strip`,e.setAttribute(`role`,`status`);let t,n=()=>{window.clearInterval(t),t=void 0};return{element:e,show(r){if(n(),r.length===0){e.classList.remove(`notice-strip--shown`);return}let i=0;e.textContent=r[0],e.classList.add(`notice-strip--shown`),r.length!==1&&(t=window.setInterval(()=>{i=(i+1)%r.length,e.textContent=r[i]},st))},hide(){n(),e.classList.remove(`notice-strip--shown`)}}}function Ax(e){let t,n=()=>{let t=e.model(),{phase:n,marble:r}=e.state();if(t.lanternRadius===null||n!==`playing`||document.hidden)return;let i=t.exit[0]+.5-r.x,a=t.exit[1]+.5-r.z,o=Math.hypot(t.grid.width,t.grid.depth),s=1-Math.min(1,Math.hypot(i,a)/o),c=Math.max(-1,Math.min(1,i/8));e.sounds.ping(s,c)},r=()=>window.clearInterval(t);return{start(){r(),t=window.setInterval(n,Oe)},stop:r}}function jx(e,t,n){let r=Math.min(t.x1,Math.max(t.x0,e.x)),i=Math.min(t.z1,Math.max(t.z0,e.z)),a=e.x-r,o=e.z-i,s=Math.hypot(a,o);if(s>=n)return 0;if(s>0)a/=s,o/=s,e.x=r+a*n,e.z=i+o*n;else{let r=[{gap:e.x-t.x0,x:-1,z:0},{gap:t.x1-e.x,x:1,z:0},{gap:e.z-t.z0,x:0,z:-1},{gap:t.z1-e.z,x:0,z:1}].reduce((e,t)=>t.gap<e.gap?t:e);a=r.x,o=r.z,e.x+=a*(r.gap+n),e.z+=o*(r.gap+n)}let c=-(e.vx*a+e.vz*o);return c<=0?0:(e.vx+=c*a,e.vz+=c*o,c)}function Mx(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i),o=t.radius+n;if(a>=o)return 0;a>0?(r/=a,i/=a):(r=1,i=0),e.x=t.x+r*o,e.z=t.z+i*o;let s=-(e.vx*r+e.vz*i);return s<=0?0:(e.vx+=s*r,e.vz+=s*i,s)}function Nx(e,t,n,r=[]){let i=0;for(let a=0;a<2;a++){for(let t of r)i=Math.max(i,Mx(e,t,n));for(let r of t)i=Math.max(i,jx(e,r,n))}return i}var Px=1e-6;function Fx(e,t,n){if(e.pistons.length===0||Dc(t))return[];let{marble:r}=t,i=[];return e.pistons.forEach((e,a)=>{if(a!==t.piston&&!(ks(t.pistons[a])<=r.height+Px)){if(a===t.dropPiston){let t=Math.hypot(r.x-e.cx,r.z-e.cz),a=Math.min(e.radius,Math.max(0,t-n));i.push({x:e.cx,z:e.cz,radius:a})}else i.push({x:e.cx,z:e.cz,radius:e.radius})}}),i}function Ix(e,t=_t){let n={phase:`playing`,marble:{x:(e.start[0]+.5)*1,z:(e.start[1]+.5)*1,vx:0,vz:0,height:0},riding:-1,lift:-1,piston:-1,square:-1,dropLift:-1,dropPiston:-1,seesaw:-1,dropSeesaw:-1,dropFrom:0,onSwitch:-1,fallMs:0,fallTo:{x:0,z:0,radius:0},gates:e.gates.map(e=>({open:e.startsOpen,raised:+!e.startsOpen})),movers:e.movers.map(()=>({travelled:0,heading:1,pauseMs:Ot})),lifts:e.lifts.map(e=>({height:e.startsHigh?e.highHeight:e.lowHeight,high:e.startsHigh,pauseMs:e.mode===`auto`?Ut:0,waitMs:0})),pistons:e.pistons.map(Os),crumbles:e.crumbles.map(es),conveyors:e.conveyors.map(Lc),seesaws:e.seesaws.map(Vs),blocks:e.blocks.map(us),coveredSwitches:e.switches.map(()=>!1),teleport:{from:-1,to:-1,ms:0,fromX:0,fromZ:0},heldRing:-1,steps:0};return Nx(n.marble,Pc(e,n),t,Fx(e,n,t)),n}function Lx(e,t,n=_t){Object.assign(t,Ix(e,n))}function Rx(e,t,n,r){let i=fs(e.blocks[t]),a=1/0,o=[];return e.blocks.forEach((e,s)=>{if(s===t||!ds(e))return;let c=fs(e);if(!(n===0?c.x0<i.x1-1e-6&&c.x1>i.x0+1e-6:c.z0<i.z1-1e-6&&c.z1>i.z0+1e-6))return;let l=n>0?c.x0-i.x1:n<0?i.x0-c.x1:r>0?c.z0-i.z1:i.z0-c.z1;l<=-1e-6||l>a+1e-6||(l<a-1e-6&&(o=[]),o.push(s),a=Math.max(0,Math.min(a,l)))}),{gap:a,touched:o}}function zx(e,t,n,r,i){let{x:a,z:o}=e.marble,s=n===0?Math.max(t.x0-a,a-t.x1,0):Math.max(t.z0-o,o-t.z1,0);if(s>=i-1e-6)return 1/0;let c=n>0?a-t.x1:n<0?t.x0-a:r>0?o-t.z1:t.z0-o;return c<=0?1/0:Math.max(0,c-Math.sqrt(i*i-s*s))}var Bx=Fe*8/1e3;function Vx(e){let t=Math.floor(e+ls),n=Math.ceil(e+2-ls)-1;return Array.from({length:n-t+1},(e,n)=>t+n)}function Hx(e,t,n){return Vx(n.z).every(r=>Vx(n.x).every(n=>bs(e,t,n,r)===`pit`))}function Ux(e,t,n,r,i){let a=Vx(i).map(i=>n?bs(e,t,r,i):bs(e,t,i,r));return a.every(e=>e===`open`)||a.every(e=>e===`pit`)}function Wx(e){let t=Math.abs(e-Math.round(e));return t>1e-6&&t<=.45}function Gx(e,t,n,r,i=e.blocks.length){let a=e.blocks[t],o=n?a.z:a.x,s=Math.round(o);if(!Wx(o)||i<=0)return 0;let c=Math.abs(s-o),l=Math.min(Bx,c),u=l>=c?s:o+Math.sign(s-o)*l,d=n?ko(a.x,u):ko(u,a.z);if(ys(e,d,r))return 0;let f=e.blocks.findIndex((e,n)=>n!==t&&ds(e)&&_s(fs(e),d)>1e-6);return f>=0?Gx(e,f,n,r,i-1):(n?a.z=u:a.x=u,l)}function Kx(e,t,n,r,i){let a=t=>r?e.blocks[t].z:e.blocks[t].x,o=Math.round(a(t));if(!n.every(e=>Math.abs(Math.round(a(e))-o)>=2))return 0;for(let a of[t,...n]){let t=Gx(e,a,r,i);if(t>0)return t}return 0}function qx(e,t,n,r,i,a,o){let s=t.blocks[n],c=r!==0,l=r+i,u=a,d=!1,f=0,p=()=>c?s.x:s.z,m=e=>{let t=Math.round(e),n=Math.abs(e-t)<1e-6?t:e;c?s.x=n:s.z=n};for(;u>ls;){let a=p();if(Number.isInteger(a)){let r=l>0?a+2:a-1,i=c?s.z:s.x;if(!Ux(e,t,c,r,i)){f=Wx(i)&&Ux(e,t,c,r,Math.round(i))?Gx(t,n,c,o):0,d=f===0;break}}let h=l>0?Math.floor(a)+1:Math.ceil(a)-1,{gap:g,touched:_}=Rx(t,n,r,i),v=zx(t,fs(s),r,i,o),y=Math.min(u,Math.abs(h-a),g,v);if(y<=1e-6){let e=g<=v;f=e?Kx(t,n,_,c,o):0,d=e&&f===0;break}if(m(a+l*y),u-=y,Hx(e,t,s)){Object.assign(s,{stage:`dropping`,fromX:s.x,fromZ:s.z,x:Math.round(s.x),z:Math.round(s.z),ms:0,carried:!1});break}}let h=a-Math.max(0,u)+f;return s.moved+=h,{moved:h,stopped:d,eased:f>0}}function Jx(e,t,n,r,i){return n?e.stopped||!(r||e.moved>0)?!1:(e.stopped=!0,i.push({type:`blockStopped`,blockIndex:t}),!0):(e.moved>0&&(e.stopped=!1),!1)}function Yx(e,t,n){let r=fs(n),i=new Map,a=0;e.conveyors.forEach((e,n)=>{let o=_s(r,e.rect);if(o<=1e-6)return;a+=o;let s=Vc(t.conveyors[n]),c=[e.stepX*s,e.stepZ*s],l=i.get(c.join());l?l.area+=o:i.set(c.join(),{way:c,area:o})});let o=Le*4-ls;return!n.carried&&a<o?[]:[...i.values()].sort((e,t)=>t.area-e.area).map(({way:e})=>e)}function Xx(e,t,n,r,i,a){let o=t.blocks[n],s=o.carried,c=Ie*r/1e3,l=!1;for(let[r,a]of Yx(e,t,o)){let o=qx(e,t,n,r,a,c,i);if(l=o.stopped,o.moved>0)break}o.carried=o.moved>0&&o.stage===`standing`,Jx(o,n,l,s,a)}function Zx(e,t,n,r,i){t.blocks.forEach((a,o)=>{if(a.stillMs=a.moved>0?0:a.stillMs+n,a.moved=0,a.stage===`dropping`){if(a.ms+=n,a.ms<400)return;a.stage=`sunk`,i.push({type:`blockSank`,blockIndex:o})}else a.stage===`standing`&&t.phase===`playing`&&Xx(e,t,o,n,r,i)})}function Qx(e,t,n){for(let r of e.switches[n].gates){let e=t.gates[r];e.open=!e.open}}function $x(e,t,n){let{x:r,z:i}=t.marble;return e.cells.some(([e,t])=>Vo(zo(e,t),r,i)<n-Tt)}function eS(e,t,n,r){let i=n/Et;e.gates.forEach((e,n)=>{let a=t.gates[n];a.open?a.raised=Math.max(0,a.raised-i):a.raised<1&&!$x(e,t,r)&&!e.cells.some(([e,n])=>vs(t,zo(e,n)))&&(a.raised=Math.min(1,a.raised+i))})}function tS(e){return e.phase===`playing`&&e.riding<0&&e.lift<0&&e.piston<0&&e.seesaw<0&&!Dc(e)&&Math.abs(e.marble.height-0)<=.100001}function nS(e,t,n){let{x:r,z:i,vx:a,vz:o}=e.marble,[s,c]=Math.hypot(t.x,t.z)>=.01?[t.x,t.z]:[a,o];for(let t=0;t<e.blocks.length;t++){let a=e.blocks[t];if(a.stage!==`standing`)continue;let o=fs(a),l=Math.abs(r-(o.x0+o.x1)/2),u=Math.abs(i-(o.z0+o.z1)/2),d=[{dx:1,dz:0,across:u,away:o.x0-r},{dx:-1,dz:0,across:u,away:r-o.x1},{dx:0,dz:1,across:l,away:o.z0-i},{dx:0,dz:-1,across:l,away:i-o.z1}];for(let{dx:e,dz:r,across:i,away:a}of d){let o=s*e+c*r,l=Math.abs(s*r)+Math.abs(c*e);if(!(i>.8||o<=0||o<l)&&!(a<0||a-n>.05))return{block:t,dx:e,dz:r,gap:a-n}}}return null}function rS(e,t,n,r,i,a){let o=tS(t)?nS(t,n,i.radius):null;if(!o)return!1;let{marble:s}=t,c=s.vx*o.dx+s.vz*o.dz;if(c<=0)return!1;let l=Fe*i.maxSpeed/3,u=Math.min(1,l/c);s.vx*=u,s.vz*=u;let d=c*u*r-o.gap+Tt;if(d<=1e-6)return!1;let f=t.blocks[o.block],p=f.stillMs===0,{moved:m,stopped:h,eased:g}=qx(e,t,o.block,o.dx,o.dz,d,i.radius);return m>0&&f.stillMs>=300&&a.push({type:`blockPushed`,blockIndex:o.block}),Jx(f,o.block,h,p,a)||g}function iS(e,t,n){e.switches.forEach(({at:r},i)=>{let a=t.blocks.some(e=>ds(e)&&Bo(fs(e),r[0]+.5,r[1]+.5));a&&!t.coveredSwitches[i]&&(Qx(e,t,i),Jo(e,t,i),Uc(e,t,i),n.push({type:`switchPressed`,switchIndex:i})),t.coveredSwitches[i]=a})}var aS=1e-6,oS=Dt*600/1e3;function sS(e,t,n){let r=[];e.movers.forEach((i,a)=>{if(lc(i.height)<=n+aS)return;let o=gc(e,t,a),s=Math.abs(i.stepX)*oS,c=Math.abs(i.stepZ)*oS;r.push({x0:o.x0-s,x1:o.x1+s,z0:o.z0-c,z1:o.z1+c})});for(let e of t.blocks)ps(e)>n+aS&&r.push(fs(e));return r}function cS(e,t,n){return e.pistons.filter((e,r)=>ks(t.pistons[r])>n+aS).map(e=>({x:e.cx,z:e.cz,radius:e.radius}))}function lS(e,t,n){return Math.max(0,Math.hypot(t-e.x,n-e.z)-e.radius)}function uS(e,t,n,r,i){let a=e.seesaws[n],o=t.seesaws[n].lean,s=a.axis===`EW`?r-a.rect.x0:i-a.rect.z0;return Math.max(Us(a,o,s),Us(a,o,s+1))}function dS(e,t,n,r,i){let a=fc(e,n,r),o=Gs(e,n,r);return(a>=0?Ko(e.lifts[a],t.lifts[a]):o>=0?uS(e,t,o,n,r):vo(hc(e,t,n,r)))<=i+aS}function fS(e,t,n,r,i,a,o,s){let c=s;for(let e of n)c=Math.min(c,Vo(e,i,a));for(let e of r)c=Math.min(c,lS(e,i,a));let l=Math.ceil(s),u=Math.floor(i),d=Math.floor(a);for(let n=d-l;n<=d+l;n++)for(let r=u-l;r<=u+l;r++)dS(e,t,r,n,o)||(c=Math.min(c,Vo(zo(r,n),i,a)));return c}function pS(e,t,n,r){let{x:i,z:a}=t.marble,o={x:i,z:a,radius:0},s=1/0,c=sS(e,t,r),l=cS(e,t,r),u=Math.round(2/vt);for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){let u=i+f*vt,p=a+d*vt;if(!dS(e,t,Math.floor(u),Math.floor(p),r)||c.some(e=>Bo(e,u,p))||l.some(e=>lS(e,u,p)===0))continue;let m=Math.min(n,fS(e,t,c,l,u,p,r,n)),h=Math.hypot(u-i,p-a);(m>o.radius+1e-9||Math.abs(m-o.radius)<=1e-9&&h<s)&&(o={x:u,z:p,radius:m},s=h)}return o}function mS(e,t,n,r){e.movers.forEach((e,i)=>{let a=t.movers[i];if(a.pauseMs>0){a.pauseMs-=n;return}let o=a.travelled+a.heading*Dt*n/1e3;o>=e.length||o<=0?(a.travelled=o<=0?0:e.length,a.heading=o<=0?1:-1,a.pauseMs=Ot,r.push({type:`moverDocked`,moverIndex:i})):a.travelled=o})}var hS={maxSpeed:3,radius:_t},gS=8/1e3;function _S(e,t,n,r,i,a,o){let{marble:s}=t,c=Wc(e,t);s.x+=r,s.z+=i,Kc(s,n,gS,a.maxSpeed,c);let l=[],u=rS(e,t,n,gS,a,l);o.push(...l);let d=Pc(e,t),f=Fx(e,t,a.radius);s.x+=s.vx*gS,s.z+=s.vz*gS;let p=Nx(s,d,a.radius,f);p>=.8&&!u&&o.push({type:`bumped`,speed:p})}function vS(e,t,n,r){let i=fc(e,n,r);return i<0||i===t.lift?i:Uo(e.lifts[i],t.lifts[i])===`pit`?-1:i}function yS(e,t,n,r,i){t.fallTo=pS(e,t,r,n===`falling`?-1:t.marble.height),t.phase=n,t.fallMs=(n===`falling`?600:250)+700,t.marble.vx=0,t.marble.vz=0,i.push({type:n===`falling`?`fell`:`crashed`})}function bS(e,t){let{marble:n}=t;t.riding=-1,t.piston=-1,t.square=-1,t.dropPiston=-1,t.seesaw=-1,t.dropSeesaw=-1,t.lift=fc(e,Math.floor(n.x),Math.floor(n.z)),n.height=t.lift>=0?Ko(e.lifts[t.lift],t.lifts[t.lift]):-1,t.dropLift=-1}function xS(e,t){return t.lift>=0?Ko(e.lifts[t.lift],t.lifts[t.lift]):t.piston>=0?ks(t.pistons[t.piston]):t.seesaw>=0?Ws(e.seesaws[t.seesaw],t.seesaws[t.seesaw],t.marble.x,t.marble.z):t.marble.height}function SS(e,t,n,r){if(Dc(t)){bS(e,t);return}let{marble:i}=t,a=Math.floor(i.x),o=Math.floor(i.z),s=t.lift,c=t.piston,l=t.square,u=t.seesaw,d=xS(e,t);if(t.riding=_c(e,t,i.x,i.z),t.lift=vS(e,t,a,o),t.piston=t.riding<0&&t.lift<0?mc(e,i.x,i.z):-1,t.square=pc(e,a,o),t.seesaw=t.riding<0&&t.lift<0&&t.piston<0?Ks(e,i.x,i.z):-1,t.riding<0&&t.lift<0&&t.seesaw<0&&(_o(e.grid,a,o).kind===`pit`||rs(e,t,a,o))&&!gs(t,a,o)){yS(e,t,`falling`,n,r);return}if(i.height=yc(e,t,i.x,i.z),t.riding<0&&s<0&&t.lift<0&&c<0&&t.piston<0&&u<0&&t.seesaw<0&&d-i.height>.3){yS(e,t,`crashed`,n,r);return}if(t.lift!==s||t.piston!==c||t.square!==l||t.seesaw!==u){let a=d-i.height;if(a>.3){yS(e,t,`crashed`,n,r);return}t.lift!==s&&(t.dropLift=-1),t.piston!==c&&(t.dropPiston=-1),t.seesaw!==u&&(t.dropSeesaw=-1),a>0&&(t.seesaw!==u&&(t.dropSeesaw=t.seesaw>=0?t.seesaw:u),t.lift!==s&&(t.dropLift=t.lift>=0?t.lift:s),t.piston!==c&&(t.dropPiston=t.piston>=0?t.piston:c),t.dropFrom=d)}if(t.dropLift>=0){let r=qo(e.lifts[t.dropLift].rect,i,n);(t.lift<0?r===`off`:r===`fully`)&&(t.dropLift=-1)}if(t.dropPiston>=0){let r=e.pistons[t.dropPiston],a=Ns(r,i,n);(t.piston<0?a===`off`:a===`fully`)&&(t.dropPiston=-1)}if(t.dropSeesaw>=0){let r=e.seesaws[t.dropSeesaw].rect,a=qo(r,i,n);(t.seesaw<0?a===`off`:a===`fully`)&&(t.dropSeesaw=-1)}if(t.piston>=0){let i=e.pistons[t.piston];if(js(i,t.pistons[t.piston])){yS(e,t,`crashed`,n,r);return}}let f=t.riding<0?e.switchAt[Lo(e.grid,a,o)]:-1;if(f>=0&&f!==t.onSwitch&&(Qx(e,t,f),Jo(e,t,f),Uc(e,t,f),r.push({type:`switchPressed`,switchIndex:f})),t.onSwitch=f,a===e.exit[0]&&o===e.exit[1]){t.phase=`won`,r.push({type:`won`});return}Gy(e,t,n);let p=Ky(e,t);if(p>=0){let n=[];qy(e,t,p,n),r.push(...n)}}function CS(e,t,n,r=hS){let i=[];if(t.phase===`won`)return i;t.steps+=1;let a=t.riding,o=a>=0?t.movers[a].travelled:0,s=[];mS(e,t,8,s),i.push(...s),eS(e,t,8,r.radius);let c=[];Zo(e,t,8,r.radius,c),i.push(...c);let l=[];Ls(e,t,l),i.push(...l);let u=[];ss(e,t,8,r.radius,u),i.push(...u),Hc(e,t,8);let d=[];Zx(e,t,8,r.radius,d),i.push(...d);let f=[];if(Ys(e,t,8,f),i.push(...f),t.phase===`playing`&&t.riding<0&&t.lift<0&&t.piston<0&&rs(e,t,Math.floor(t.marble.x),Math.floor(t.marble.z))&&!gs(t,Math.floor(t.marble.x),Math.floor(t.marble.z)))return yS(e,t,`falling`,r.radius,i),i;if(t.phase===`falling`||t.phase===`crashed`){let n=t.fallMs;return t.fallMs-=8,n>700&&t.fallMs<=700&&i.push({type:`burst`}),t.fallMs<=0&&(Lx(e,t,r.radius),i.push({type:`reset`})),i}if(t.phase===`teleporting`)return Jy(t),i;let p=a>=0?t.movers[a].travelled-o:0,m=e.movers[a];_S(e,t,n,p*(m?.stepX??0),p*(m?.stepZ??0),r,i),SS(e,t,r.radius,i);let h=[];return iS(e,t,h),i.push(...h),i}function wS(){let e=[],t=0,n=(n,r=!1)=>{e.push({rolledMs:t,state:structuredClone(n),restart:r})};return{clear(r){e=[],t=0,n(r)},restarted(e){n(e,!0)},note(r){let{vx:i,vz:a}=r.marble;if(r.phase!==`playing`||Math.hypot(i,a)<.05)return;t+=8;let o=e[e.length-1];(!o||t-o.rolledMs>=200)&&n(r)},back(){let n=t-Qn,r=e.length-1;for(;r>0;r--){let{rolledMs:t,restart:i}=e[r];if(t<=n)break;i&&(n=t-Qn)}let i=e[r];if(!i)return null;e.length=r+1,t=i.rolledMs;let a=structuredClone(i.state);return a.marble.vx=0,a.marble.vz=0,a}}}function TS(e,t){let{marble:n}=t;return[n.x,n.z,n.height,t.fallMs,t.phase===`teleporting`?t.teleport.ms:0,...t.gates.map(e=>e.raised),...t.movers.map(e=>e.travelled),...t.lifts.map((t,n)=>Ko(e.lifts[n],t)),...t.pistons.map(ks),...t.crumbles.map(e=>e.stage===`sinking`?e.ms:e.stage.length),...t.conveyors.map(e=>e.shift),...t.seesaws.map(e=>e.lean),...t.blocks.flatMap(e=>[e.x,e.z,e.ms])]}function ES(e,t){let n=0,r=e[0],i=Ro(r),a=Ix(i,t.motion().radius),o=Gc,s=!1,c,l=Fr(Kn)?wS():null;l?.clear(a);let u=()=>{s=r.tips.length>0,t.onTips(r.tips)},d=e=>{window.clearTimeout(c),r=e,i=Ro(r),a=Ix(i,t.motion().radius),l?.clear(a),t.onLevel(r,i),u(),t.onDirty()},f=t=>{n=(t%e.length+e.length)%e.length,d(e[n])};return{levelCount:e.length,level:()=>r,model:()=>i,levelIndex:()=>n,state:()=>a,input:()=>o,setInput(e){o=e},runsAlone:()=>a.phase===`falling`||a.phase===`crashed`||a.phase===`teleporting`||(i.movers.length>0||i.lifts.length>0||i.pistons.length>0||i.conveyors.length>0||cs(a)||a.seesaws.some(qs)||hs(a))&&a.phase!==`won`,step(){if(a.phase===`won`)return!1;let u=TS(i,a),d=CS(i,a,o,t.motion());d.some(e=>e.type===`reset`)?l?.restarted(a):l?.note(a);let p=TS(i,a),m=p.some((e,t)=>e!==u[t]);if(s&&(p[0]!==u[0]||p[1]!==u[1])&&(s=!1,t.onTips([])),d.length>0&&t.onEvents(d),d.some(e=>e.type===`won`)){t.onWon(r);let i=n===e.length-1;c=window.setTimeout(()=>i?t.onFinished():f(n+1),ot)}return m||d.length>0},reset(){window.clearTimeout(c),Lx(i,a,t.motion().radius),l?.clear(a),u(),t.onDirty()},undo(){if(a.phase===`won`)return;let e=l?.back();e&&(Object.assign(a,e),t.onDirty())},goTo:f,play:d,leave(){window.clearTimeout(c),o=Gc}}}function DS(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function OS(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var kS={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},AS={duration:.5,overwrite:!1,delay:0},jS,MS,NS,PS=1e8,FS=1/PS,IS=Math.PI*2,LS=IS/4,RS=0,zS=Math.sqrt,BS=Math.cos,VS=Math.sin,HS=function(e){return typeof e==`string`},US=function(e){return typeof e==`function`},WS=function(e){return typeof e==`number`},GS=function(e){return e===void 0},KS=function(e){return typeof e==`object`},qS=function(e){return e!==!1},JS=function(){return typeof window<`u`},YS=function(e){return US(e)||HS(e)},XS=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},ZS=Array.isArray,QS=/random\([^)]+\)/g,$S=/,\s*/g,eC=/(?:-?\.?\d|\.)+/gi,tC=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,nC=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rC=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,iC=/[+-]=-?[.\d]+/,aC=/[^,'"\[\]\s]+/gi,oC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,sC,cC,lC,uC,dC={},fC={},pC,mC=function(e){return(fC=KC(e,dC))&&uE},hC=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},gC=function(e,t){return!t&&console.warn(e)},_C=function(e,t){return e&&(dC[e]=t)&&fC&&(fC[e]=t)||dC},vC=function(){return 0},yC={suppressEvents:!0,isStart:!0,kill:!1},bC={suppressEvents:!0,kill:!1},xC={suppressEvents:!0},SC={},CC=[],wC={},TC,EC={},DC={},OC=30,kC=[],AC=``,jC=function(e){var t=e[0],n,r;if(KS(t)||US(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=kC.length;r--&&!kC[r].targetTest(t););n=kC[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new bT(e[r],n)))||e.splice(r,1);return e},MC=function(e){return e._gsap||jC(kw(e))[0]._gsap},NC=function(e,t,n){return(n=e[t])&&US(n)?e[t]():GS(n)&&e.getAttribute&&e.getAttribute(t)||n},PC=function(e,t){return(e=e.split(`,`)).forEach(t)||e},FC=function(e){return Math.round(e*1e5)/1e5||0},IC=function(e){return Math.round(e*1e7)/1e7||0},LC=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},RC=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},zC=function(){var e=CC.length,t=CC.slice(0),n,r;for(wC={},CC.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},BC=function(e){return!!(e._initted||e._startAt||e.add)},VC=function(e,t,n,r){CC.length&&!MS&&zC(),e.render(t,n,r||!!(MS&&t<0&&BC(e))),CC.length&&!MS&&zC()},HC=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(aC).length<2?t:HS(e)?e.trim():e},UC=function(e){return e},WC=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},GC=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},KC=function(e,t){for(var n in t)e[n]=t[n];return e},qC=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=KS(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},JC=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},YC=function(e){var t=e.parent||sC,n=e.keyframes?GC(ZS(e.keyframes)):WC;if(qS(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},XC=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},ZC=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},QC=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},$C=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ew=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},tw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},nw=function(e,t,n,r){return e._startAt&&(MS?e._startAt.revert(bC):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},rw=function e(t){return!t||t._ts&&e(t.parent)},iw=function(e){return e._repeat?aw(e._tTime,e=e.duration()+e._rDelay)*e:0},aw=function(e,t){var n=Math.floor(e=IC(e/t));return e&&n===e?n-1:n},ow=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},sw=function(e){return e._end=IC(e._start+(e._tDur/Math.abs(e._ts||e._rts||FS)||0))},cw=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=IC(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),sw(e),n._dirty||ew(n,e)),e},lw=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ow(e.rawTime(),t),(!t._dur||Cw(0,t.totalDuration(),n)-t._tTime>FS)&&t.render(n,!0)),ew(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-FS}},uw=function(e,t,n,r){return t.parent&&$C(t),t._start=IC((WS(n)?n:!n&&mw(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==sC?bw(e,n,t):e._time)+t._delay),t._end=IC(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ZC(e,t,`_first`,`_last`,e._sort?`_start`:0),mw(t)||(e._recent=t),r||lw(e,t),e._ts<0&&cw(e,e._tTime),e},dw=function(e,t){return(dC.ScrollTrigger||hC(`scrollTrigger`,t))&&dC.ScrollTrigger.create(t,e)},fw=function(e,t,n,r,i){if(kT(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!MS&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&TC!==sT.frame)return CC.push(e),e._lazy=[i,r],1},pw=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},mw=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},hw=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&pw(e)&&(e._initted||!mw(e))||(e._ts<0||e._dp._ts<0)&&!mw(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Cw(0,e._tDur,t),l=aw(s,o),e._yoyo&&l&1&&(a=1-a),l!==aw(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||MS||r||e._zTime===FS||!t&&e._zTime){if(!e._initted&&fw(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?FS:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&nw(e,t,n,!0),e._onUpdate&&!n&&Kw(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Kw(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&$C(e,1),!n&&!MS&&(Kw(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},gw=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},_w=function(e,t,n,r){var i=e._repeat,a=IC(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:IC(a*(i+1)+e._rDelay*i):a,o>0&&!r&&cw(e,e._tTime=e._tDur*o),e.parent&&sw(e),n||ew(e.parent,e),e},vw=function(e){return e instanceof ST?ew(e):_w(e,e._dur)},yw={_start:0,endTime:vC,totalDuration:vC},bw=function e(t,n,r){var i=t.labels,a=t._recent||yw,o=t.duration()>=PS?a.endTime(!1):t._dur,s,c,l;return HS(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(ZS(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},xw=function(e,t,n){var r=WS(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=qS(s.vars.inherit)&&s.parent;a.immediateRender=qS(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new IT(t[0],a,t[i+1])},Sw=function(e,t){return e||e===0?t(e):t},Cw=function(e,t,n){return n<e?e:n>t?t:n},ww=function(e,t){return!HS(e)||!(t=oC.exec(e))?``:t[1]},Tw=function(e,t,n){return Sw(n,function(n){return Cw(e,t,n)})},Ew=[].slice,Dw=function(e,t){return e&&KS(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&KS(e[0]))&&!e.nodeType&&e!==cC},Ow=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return HS(e)&&!t||Dw(e,1)?(r=n).push.apply(r,kw(e)):n.push(e)})||n},kw=function(e,t,n){return NS&&!t&&NS.selector?NS.selector(e):HS(e)&&!n&&(lC||!cT())?Ew.call((t||uC).querySelectorAll(e),0):ZS(e)?Ow(e,n):Dw(e)?Ew.call(e,0):e?[e]:[]},Aw=function(e){return e=kw(e)[0]||gC(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return kw(t,n.querySelectorAll?n:n===e?gC(`Invalid scope`)||uC.createElement(`div`):e)}},jw=function(e){return e.sort(function(){return .5-Math.random()})},Mw=function(e){if(US(e))return e;var t=KS(e)?e:{each:e},n=hT(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return HS(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,PS])[1],!S){for(b=-PS;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===PS?0:s?f*u/S-.5:r/S|0,b=0,x=PS,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):zS(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&jw(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=ww(t.amount||t.each)||0,n=n&&f<0?mT(n):n}return f=(p[e]-p.min)/p.max||0,IC(p.b+(n?n(f):f)*p.v)+p.u}},Nw=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=IC(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(WS(n)?0:ww(n))}},Pw=function(e,t){var n=ZS(e),r,i;return!n&&KS(e)&&(r=n=e.radius||PS,e.values?(e=kw(e.values),(i=!WS(e[0]))&&(r*=r)):e=Nw(e.increment)),Sw(t,n?US(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=PS,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||WS(t)?s:s+ww(t)}:Nw(e))},Fw=function(e,t,n,r){return Sw(ZS(e)?!t:n===!0?!!(n=0):!r,function(){return ZS(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Iw=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Lw=function(e,t){return function(n){return e(parseFloat(n))+(t||ww(n))}},Rw=function(e,t,n){return Uw(e,t,0,1,n)},zw=function(e,t,n){return Sw(n,function(n){return e[~~t(n)]})},Bw=function e(t,n,r){var i=n-t;return ZS(t)?zw(t,e(0,t.length),n):Sw(r,function(e){return(i+(e-t)%i)%i+t})},Vw=function e(t,n,r){var i=n-t,a=i*2;return ZS(t)?zw(t,e(0,t.length-1),n):Sw(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Hw=function(e){return e.replace(QS,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split($S);return Fw(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Uw=function(e,t,n,r,i){var a=t-e,o=r-n;return Sw(i,function(t){return n+((t-e)/a*o||0)})},Ww=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=HS(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(ZS(t)&&!ZS(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=KC(ZS(t)?[]:{},t));if(!u){for(c in n)wT.call(s,t,c,`get`,n[c]);a=function(e){return GT(e,s)||(o?t.p:t)}}}return Sw(r,a)},Gw=function(e,t,n){var r=e.labels,i=PS,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Kw=function(e,t,n){var r=e.vars,i=r[t],a=NS,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&CC.length&&zC(),o&&(NS=o),l=s?i.apply(c,s):i.call(c),NS=a,l},qw=function(e){return $C(e),e.scrollTrigger&&e.scrollTrigger.kill(!!MS),e.progress()<1&&Kw(e,`onInterrupt`),e},Jw,Yw=[],Xw=function(e){if(e){if(e=!e.name&&e.default||e,JS()||e.headless){var t=e.name,n=US(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:vC,render:GT,add:wT,kill:qT,modifier:KT,rawVars:0},a={targetTest:0,get:0,getSetter:VT,aliases:{},register:0};if(cT(),e!==r){if(EC[t])return;WC(r,WC(JC(e,i),a)),KC(r.prototype,KC(i,JC(e,a))),EC[r.prop=t]=r,e.targetTest&&(kC.push(r),SC[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}_C(t,r),e.register&&e.register(uE,r,XT)}else Yw.push(e)}},Zw=255,Qw={aqua:[0,Zw,Zw],lime:[0,Zw,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Zw],navy:[0,0,128],white:[Zw,Zw,Zw],olive:[128,128,0],yellow:[Zw,Zw,0],orange:[Zw,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Zw,0,0],pink:[Zw,192,203],cyan:[0,Zw,Zw],transparent:[Zw,Zw,Zw,0]},$w=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Zw+.5|0},eT=function(e,t,n){var r=e?WS(e)?[e>>16,e>>8&Zw,e&Zw]:0:Qw.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Qw[e])r=Qw[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Zw,r&Zw,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Zw,e&Zw]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(eC),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=$w(s+1/3,i,a),r[1]=$w(s,i,a),r[2]=$w(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(tC),n&&r.length<4&&(r[3]=1),r}else r=e.match(eC)||Qw.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Zw,a=r[1]/Zw,o=r[2]/Zw,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},tT=function(e){var t=[],n=[],r=-1;return e.split(rT).forEach(function(e){var i=e.match(nC)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},nT=function(e,t,n){var r=``,i=(e+r).match(rT),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=eT(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=tT(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(rT,`1`).split(nC),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(rT),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},rT=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Qw)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),iT=/hsl[a]?\(/,aT=function(e){var t=e.join(` `),n;if(rT.lastIndex=0,rT.test(t))return n=iT.test(t),e[1]=nT(e[1],n),e[0]=nT(e[0],n,tT(e[1])),!0},oT,sT=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){pC&&(!lC&&JS()&&(cC=lC=window,uC=cC.document||{},dC.gsap=uE,(cC.gsapVersions||(cC.gsapVersions=[])).push(uE.version),mC(fC||cC.GreenSockGlobals||!cC.gsap&&cC||{}),Yw.forEach(Xw)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},oT=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),oT=0,l=vC},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),cT(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),cT=function(){return!oT&&sT.wake()},$={},lT=/^[\d.\-M][\d.\-,\s]/,uT=/["']/g,dT=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(uT,``).trim():+c,r=s.substr(o+1).trim();return t},fT=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},pT=function(e){var t=(e+``).split(`(`),n=$[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[dT(t[1])]:fT(e).split(`,`).map(HC)):$._CE&&lT.test(e)?$._CE(``,e):n},mT=function(e){return function(t){return 1-e(1-t)}},hT=function(e,t){return e&&(US(e)?e:$[e]||pT(e))||t},gT=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return PC(e,function(e){for(var t in $[e]=dC[e]=i,$[a=e.toLowerCase()]=n,i)$[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=$[e+`.`+t]=i[t]}),i},_T=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vT=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/IS*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*VS((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:_T(s);return a=IS/a,c.config=function(n,r){return e(t,n,r)},c},yT=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:_T(r);return i.config=function(n){return e(t,n)},i};PC(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;gT(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),$.Linear.easeNone=$.none=$.Linear.easeIn,gT(`Elastic`,vT(`in`),vT(`out`),vT()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};gT(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),gT(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),gT(`Circ`,function(e){return-(zS(1-e*e)-1)}),gT(`Sine`,function(e){return e===1?1:-BS(e*LS)+1}),gT(`Back`,yT(`in`),yT(`out`),yT()),$.SteppedEase=$.steps=dC.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-FS;return function(e){return((r*Cw(0,a,e)|0)+i)*n}}},AS.ease=$[`quad.out`],PC(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return AC+=e+`,`+e+`Params,`});var bT=function(e,t){this.id=RS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:NC,this.set=t?t.getSetter:VT},xT=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,_w(this,+e.duration,1,1),this.data=e.data,NS&&(this._ctx=NS,NS.data.push(this)),oT||sT.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,_w(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(cT(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(cw(this,e),!n._dp||n.parent||lw(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&uw(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===FS||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),VC(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+iw(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+iw(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?aw(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-FS?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ow(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-FS?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Cw(-Math.abs(this._delay),i,n),t!==!1),sw(this),tw(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{cT(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==FS,r;if(n)for(this._tTime-=FS,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+FS){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=IC(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&uw(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(qS(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ow(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=xC);var t=MS;return MS=e,BC(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),MS=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,vw(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,vw(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(bw(this,e),qS(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,qS(t)),this._dur||(this._zTime=-FS),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-FS:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-FS,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-FS)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=US(e)?e:UC,a=function(){var e=t.then;t.then=null,n&&n(),US(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){qw(this)},e}();WC(xT.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-FS,_prom:0,_ps:!1,_rts:1});var ST=function(e){OS(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=qS(t.sortChildren),sC&&uw(t.parent||sC,DS(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&dw(DS(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return xw(0,arguments,this),this},n.from=function(e,t,n){return xw(1,arguments,this),this},n.fromTo=function(e,t,n,r){return xw(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,YC(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new IT(e,t,bw(this,n),1),this},n.call=function(e,t,n){return uw(this,IT.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new IT(e,n,bw(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,YC(n).immediateRender=qS(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,YC(r).immediateRender=qS(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:IC(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==sC&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=IC(o%f),o===i?(d=this._repeat,c=a):(_=IC(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=aw(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:IC(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Kw(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=gw(this,IC(r),IC(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Kw(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-FS);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||MS&&BC(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-FS:FS);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-FS)._zTime=c>=r?1:-1,this._ts))return this._start=g,sw(this),this.render(e,t,n);this._onUpdate&&!t&&Kw(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&$C(this,1),t||e<0&&!r||!o&&!r&&i||(Kw(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(WS(t)||(t=bw(this,t,e)),!(e instanceof xT)){if(ZS(e))return e.forEach(function(e){return n.add(e,t)}),this;if(HS(e))return this.addLabel(e,t);if(US(e))e=IT.delayedCall(0,e);else return this}return this===e?this:uw(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-PS);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof IT?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return HS(e)?this.removeLabel(e):US(e)?this.killTweensOf(e):(e.parent===this&&QC(this,e),e===this._recent&&(this._recent=this._last),ew(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=IC(sT.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=bw(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=IT.delayedCall(0,t||vC,n);return r.data=`isPause`,this._hasPause=1,uw(this,r,bw(this,e))},n.removePause=function(e){var t=this._first;for(e=bw(this,e);t;)t._start===e&&t.data===`isPause`&&$C(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)DT!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=kw(e),i=this._first,a=WS(t),o;i;)i instanceof IT?RC(i._targets,r)&&(a?(!DT||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=bw(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=IT.to(n,WC({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||FS,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&_w(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,WC({startAt:{time:bw(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Gw(this,bw(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Gw(this,bw(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+FS)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=IC(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return ew(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),ew(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=PS,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,uw(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=IC(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;_w(n,n===sC&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(sC._ts&&(VC(sC,ow(e,sC)),TC=sT.frame),sT.frame>=OC){OC+=kS.autoSleep||120;var t=sC._first;if((!t||!t._ts)&&kS.autoSleep&&sT._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||sT.sleep()}}},t}(xT);WC(ST.prototype,{_lock:0,_hasPause:0,_forcing:0});var CT=function(e,t,n,r,i,a,o){var s=new XT(this._pt,e,t,0,1,WT,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Hw(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(rC)||[];u=rC.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?LC(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=rC.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(iC.test(r)||g)&&(s.e=0),this._pt=s,s},wT=function(e,t,n,r,i,a,o,s,c,l){US(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?US(u)?c?e[t.indexOf(`set`)||!US(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=US(u)?c?zT:RT:LT,p;if(HS(r)&&(~r.indexOf(`random(`)&&(r=Hw(r)),r.charAt(1)===`=`&&(p=LC(d,r)+(ww(d)||0),(p||p===0)&&(r=p))),!l||d!==r||OT)return!isNaN(d*r)&&r!==``?(p=new XT(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?UT:HT,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&hC(t,r),CT.call(this,e,t,d,r,f,s||kS.stringFilter,c))},TT=function(e,t,n,r,i){if(US(e)&&(e=NT(e,i,t,n,r)),!KS(e)||e.style&&e.nodeType||ZS(e)||XS(e))return HS(e)?NT(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=NT(e[o],i,t,n,r);return a},ET=function(e,t,n,r,i,a){var o,s,c,l;if(EC[e]&&(o=new EC[e]).init(i,o.rawVars?t[e]:TT(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new XT(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Jw))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},DT,OT,kT=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!jS,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=hT(a,AS.ease),t._rEase=x&&(hT(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?MC(g[0]).harness:0,N=k&&i[k.prop],S=JC(i,SC),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?bC:yC),h._lazy=0),o){if($C(t._startAt=IT.set(g,WC({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&qS(c),startAt:null,delay:0,onUpdate:l&&function(){return Kw(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(MS||!s&&!p)&&t._startAt.revert(bC),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=WC({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&qS(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),$C(t._startAt=IT.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(MS?t._startAt.revert(bC):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,FS,FS);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&qS(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||jC(g)[C]._gsap,t._ptLookup[C]=j={},wC[O.id]&&CC.length&&zC(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new XT(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)EC[w]&&(A=ET(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=wT.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(DT=t,sC.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,DT=0),t._pt&&c&&(wC[O.id]=1)}D&&YT(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(PS,!0,!0)},AT=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return OT=1,e.vars[t]=`+=0`,kT(e,o),OT=0,s?gC(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=FC(n)+ww(u.e)),u.b&&(u.b=l.s+ww(u.b))},jT=function(e,t){var n=e[0]?MC(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=KC({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},MT=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(ZS(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},NT=function(e,t,n,r,i){return US(e)?e.call(t,n,r,i):HS(e)&&~e.indexOf(`random(`)?Hw(e):e},PT=AC+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,FT={};PC(PT+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return FT[e]=1}),PT=PT.split(`,`);var IT=function(e){OS(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:YC(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||sC,g=(ZS(t)||XS(t)?WS(t[0]):`length`in n)?[t]:kw(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?jC(g):gC(`GSAP target `+t+` not found. https://gsap.com`,!kS.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||YS(s)||YS(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new ST({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=DS(a),_._start=0,u||YS(s)||YS(c)){if(b=g.length,C=u&&Mw(u),KS(u))for(x in u)~PT.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=JC(n,FT),y.stagger=0,T&&(y.easeReverse=T),w&&KC(y,w),S=g[v],y.duration=+NT(s,DS(a),v,S,g),y.delay=(+NT(c,DS(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=$.none;_.duration()?s=c=0:a.timeline=0}else if(f){YC(WC(_.vars.defaults,{ease:`none`})),_._ease=hT(f.ease||n.ease||`none`);var E=0,D,O,k;if(ZS(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||MT(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!jS&&(DT=DS(a),sC.killTweensOf(g),DT=0),uw(h,DS(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===IC(h._time)&&qS(l)&&rw(DS(a))&&h.data!==`nested`)&&(a._tTime=-FS,a.render(Math.max(0,-c)||0)),m&&dw(DS(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-FS&&!o?i:e<FS?0:e,c,l,u,d,f,p,m,h;if(!a)hw(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=IC(s%d),s===i?(u=this._repeat,c=a):(f=IC(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=aw(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(IC(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(fw(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Kw(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&nw(this,e,t,n),Kw(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Kw(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&nw(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&$C(this,1),!t&&(!o||r)&&(s||r||p)&&(Kw(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){oT||sT.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||kT(this,a),o=this._ease(a/this._dur),AT(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(cw(this,0),this.parent||ZC(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?qw(this):this.scrollTrigger&&this.scrollTrigger.kill(!!MS),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,DT&&DT.vars.overwrite!==!0)._first||qw(this),this.parent&&n!==this.timeline.totalDuration()&&_w(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?kw(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&XC(r,i))return t===`all`&&(this._pt=0),qw(this);for(s=this._op=this._op||[],t!==`all`&&(HS(t)&&(d={},PC(t,function(e){return d[e]=1}),t=d),t=jT(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||QC(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&qw(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return xw(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return xw(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return sC.killTweensOf(e,t,n)},t}(xT);WC(IT.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),PC(`staggerTo,staggerFrom,staggerFromTo`,function(e){IT[e]=function(){var t=new ST,n=Ew.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var LT=function(e,t,n){return e[t]=n},RT=function(e,t,n){return e[t](n)},zT=function(e,t,n,r){return e[t](r.fp,n)},BT=function(e,t,n){return e.setAttribute(t,n)},VT=function(e,t){return US(e[t])?RT:GS(e[t])&&e.setAttribute?BT:LT},HT=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},UT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},WT=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},GT=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},KT=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},qT=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?QC(this,t,`_pt`):t.dep||(n=1),t=r;return!n},JT=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},YT=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},XT=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||HT,this.d=o||this,this.set=s||LT,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=JT,this.m=e,this.mt=n,this.tween=t},e}();PC(AC+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return SC[e]=1}),dC.TweenMax=dC.TweenLite=IT,dC.TimelineLite=dC.TimelineMax=ST,sC=new ST({sortChildren:!1,defaults:AS,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),kS.stringFilter=aT;var ZT=[],QT={},$T=[],eE=0,tE=0,nE=function(e){return(QT[e]||$T).map(function(e){return e()})},rE=function(){var e=Date.now(),t=[];e-eE>2&&(nE(`matchMediaInit`),ZT.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=cC.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),nE(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),eE=e,nE(`matchMedia`))},iE=function(){function e(e,t){this.selector=t&&Aw(t),this.data=[],this._r=[],this.isReverted=!1,this.id=tE++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){US(e)&&(n=t,t=e,e=US);var r=this,i=function(){var e=NS,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Aw(n)),NS=r,a=t.apply(r,arguments),US(a)&&r._r.push(a),NS=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===US?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=NS;NS=null,e(this),NS=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof IT&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof ST?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof IT)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=ZT.length;r--;)ZT[r].id===this.id&&ZT.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(rE):e.removeEventListener(`change`,rE)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),aE=function(){function e(e){this.contexts=[],this.scope=e,NS&&NS.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){KS(e)||(e={matches:e});var r=new iE(0,n||this.scope),i=r.conditions={},a,o,s;for(o in NS&&!r.selector&&(r.selector=NS.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=cC.matchMedia(e[o]),a&&(ZT.indexOf(r)<0&&ZT.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(rE):a.addEventListener(`change`,rE),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),oE={registerPlugin:function(){[...arguments].forEach(function(e){return Xw(e)})},timeline:function(e){return new ST(e)},getTweensOf:function(e,t){return sC.getTweensOf(e,t)},getProperty:function(e,t,n,r){HS(e)&&(e=kw(e)[0]);var i=MC(e||{}).get,a=n?UC:HC;return n===`native`&&(n=``),e&&(t?a((EC[t]&&EC[t].get||i)(e,t,n,r)):function(t,n,r){return a((EC[t]&&EC[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=kw(e),e.length>1){var r=e.map(function(e){return uE.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=EC[t],o=MC(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Jw._pt=0,r.init(e,n?t+n:t,Jw,0,[e]),r.render(1,r),Jw._pt&&GT(1,Jw)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=uE.to(e,WC((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return sC.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hT(e.ease,AS.ease)),qC(AS,e||{})},config:function(e){return qC(kS,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!EC[e]&&!dC[e]&&gC(t+` effect requires `+e+` plugin.`)}),DC[t]=function(e,t,r){return n(kw(e),WC(t||{},i),r)},a&&(ST.prototype[t]=function(e,n,r){return this.add(DC[t](e,KS(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){$[e]=hT(t)},parseEase:function(e,t){return arguments.length?hT(e,t):$},getById:function(e){return sC.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ST(e),r,i;for(n.smoothChildTiming=qS(e.smoothChildTiming),sC.remove(n),n._dp=0,n._time=n._tTime=sC._time,r=sC._first;r;)i=r._next,(t||!(!r._dur&&r instanceof IT&&r.vars.onComplete===r._targets[0]))&&uw(n,r,r._start-r._delay),r=i;return uw(sC,n,0),n},context:function(e,t){return e?new iE(e,t):NS},matchMedia:function(e){return new aE(e)},matchMediaRefresh:function(){return ZT.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||rE()},addEventListener:function(e,t){var n=QT[e]||(QT[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=QT[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Bw,wrapYoyo:Vw,distribute:Mw,random:Fw,snap:Pw,normalize:Rw,getUnit:ww,clamp:Tw,splitColor:eT,toArray:kw,selector:Aw,mapRange:Uw,pipe:Iw,unitize:Lw,interpolate:Ww,shuffle:jw},install:mC,effects:DC,ticker:sT,updateRoot:ST.updateRoot,plugins:EC,globalTimeline:sC,core:{PropTween:XT,globals:_C,Tween:IT,Timeline:ST,Animation:xT,getCache:MC,_removeLinkedListItem:QC,reverting:function(){return MS},context:function(e){return e&&NS&&(NS.data.push(e),e._ctx=NS),NS},suppressOverwrites:function(e){return jS=e}}};PC(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return oE[e]=IT[e]}),sT.add(ST.updateRoot),Jw=oE.to({},{duration:0});var sE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},cE=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=sE(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},lE=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(HS(n)&&(r={},PC(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}cE(e,n)}}}},uE=oE.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)MS?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},lE(`roundProps`,Nw),lE(`modifiers`),lE(`snap`,Pw))||oE;IT.version=ST.version=uE.version=`3.15.1`,pC=1,JS()&&cT(),$.Power0,$.Power1,$.Power2,$.Power3,$.Power4,$.Linear,$.Quad,$.Cubic,$.Quart,$.Quint,$.Strong,$.Elastic,$.Back,$.SteppedEase,$.Bounce,$.Sine,$.Expo,$.Circ;var dE,fE,pE,mE,hE,gE,_E,vE=function(){return typeof window<`u`},yE={},bE=180/Math.PI,xE=Math.PI/180,SE=Math.atan2,CE=1e8,wE=/([A-Z])/g,TE=/(left|right|width|margin|padding|x)/i,EE=/[\s,\(]\S/,DE={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},OE=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},AE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},jE=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ME=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},NE=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},PE=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},FE=function(e,t,n){return e.style[t]=n},IE=function(e,t,n){return e.style.setProperty(t,n)},LE=function(e,t,n){return e._gsap[t]=n},RE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zE=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},BE=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},VE=`transform`,HE=VE+`Origin`,UE=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in yE&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=DE[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=cD(i,e)}):this.tfm[t]=o.x?o[t]:cD(i,t),t===HE&&(this.tfm.zOrigin=o.zOrigin);else return DE.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(VE)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(HE,n,``)),t=VE}(a||n)&&this.props.push(t,n,a[t])},WE=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},GE=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(wE,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=_E(),i&&i.isStart||n[VE]||(WE(n),r.zOrigin&&n[HE]&&(n[HE]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},KE=function(e,t){var n={target:e,props:[],revert:GE,save:UE};return e._gsap||uE.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},qE,JE=function(e,t){var n=fE.createElementNS?fE.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):fE.createElement(e);return n&&n.style?n:fE.createElement(e)},YE=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(wE,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,ZE(n)||n,1)||``},XE=`O,Moz,ms,Ms,Webkit`.split(`,`),ZE=function(e,t,n){var r=(t||hE).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(XE[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?XE[i]:``)+e},QE=function(){vE()&&window.document&&(dE=window,fE=dE.document,pE=fE.documentElement,hE=JE(`div`)||{style:{}},JE(`div`),VE=ZE(VE),HE=VE+`Origin`,hE.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,qE=!!ZE(`perspective`),_E=uE.core.reverting,mE=1)},$E=function(e){var t=e.ownerSVGElement,n=JE(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),pE.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),pE.removeChild(n),i},eD=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},tD=function(e){var t,n;try{t=e.getBBox()}catch{t=$E(e),n=1}return t&&(t.width||t.height)||n||(t=$E(e)),t&&!t.width&&!t.x&&!t.y?{x:+eD(e,[`x`,`cx`,`x1`])||0,y:+eD(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},nD=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!tD(e))},rD=function(e,t){if(t){var n=e.style,r;t in yE&&t!==HE&&(t=VE),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(wE,`-$1`).toLowerCase())):n.removeAttribute(t)}},iD=function(e,t,n,r,i,a){var o=new XT(e._pt,t,n,0,1,a?PE:NE);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},aD={deg:1,rad:1,turn:1},oD={grid:1,flex:1},sD=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=hE.style,c=TE.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||aD[i]||aD[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&nD(t),(p||o===`%`)&&(yE[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],FC(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==fE&&h.appendChild||(h=fE.body),g=h._gsap,g&&p&&g.width&&c&&g.time===sT.time&&!g.uncache)return FC(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:rD(t,n)}else(p||o===`%`)&&!oD[YE(h,`display`)]&&(s.position=YE(t,`position`)),h===t&&(s.position=`static`),h.appendChild(hE),m=hE[u],h.removeChild(hE),s.position=`absolute`;return c&&p&&(g=MC(h),g.time=sT.time,g.width=h[u]),FC(f?m*a/d:m&&a?d/m*a:0)},cD=function(e,t,n,r){var i;return mE||QE(),t in DE&&t!==`transform`&&(t=DE[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),yE[t]&&t!==`transform`?(i=bD(e,r),i=t===`transformOrigin`?i.svg?i.origin:xD(YE(e,HE))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=pD[t]&&pD[t](e,t,n)||YE(e,t)||NC(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?sD(e,t,i,n)+n:i},lD=function(e,t,n,r){if(!n||n===`none`){var i=ZE(t,e,1),a=i&&YE(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=YE(e,`borderTopColor`))}var o=new XT(this._pt,e.style,t,0,1,WT),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=YE(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=YE(e,t)||r,m?e.style[t]=m:rD(e,t)),l=[n,r],aT(l),n=l[0],r=l[1],d=n.match(nC)||[],b=r.match(nC)||[],b.length){for(;u=nC.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=LC(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=nC.lastIndex-v.length,v||(v=v||kS.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=sD(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?PE:NE;return iC.test(r)&&(o.e=0),this._pt=o,o},uD={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},dD=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=uD[n]||n,t[1]=uD[r]||r,t.join(` `)},fD=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],yE[o]&&(s=1,o=o===`transformOrigin`?HE:VE),rD(n,o);s&&(rD(n,VE),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,bD(n,1),a.uncache=1,WE(r)))}},pD={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new XT(e._pt,t,n,0,0,fD);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},mD=[1,0,0,1,0,0],hD={},gD=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},_D=function(e){var t=YE(e,VE);return gD(t)?mD:t.substr(7).match(tC).map(FC)},vD=function(e,t){var n=e._gsap||MC(e),r=e.style,i=_D(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?mD:i):(i===mD&&!e.offsetParent&&e!==pE&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,pE.appendChild(e)),i=_D(e),s?r.display=s:rD(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):pE.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},yD=function(e,t,n,r,i,a){var o=e._gsap,s=i||vD(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==mD&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=tD(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[HE]=`0px 0px`,a&&(iD(a,o,`xOrigin`,c,y),iD(a,o,`yOrigin`,l,b),iD(a,o,`xOffset`,u,o.xOffset),iD(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},bD=function(e,t){var n=e._gsap||new bT(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=YE(e,HE)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,ee,te,ne,re;return n.svg=!!(e.getCTM&&nD(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[VE]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[VE]===`none`?``:s[VE])),r.scale=r.rotate=r.translate=`none`),S=vD(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),yD(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==mD&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?SE(D,E)*bE:0,_=O||k?SE(O,k)*bE+m:0,_&&(p*=Math.abs(Math.cos(_*xE))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(re=S[6],te=S[7],F=S[8],I=S[9],ee=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=SE(re,ee),h=C*bE,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+I*T,P=re*w+ee*T,F=A*-T+F*w,I=j*-T+I*w,ee=re*-T+ee*w,ne=te*-T+ne*w,A=M,j=N,re=P),C=SE(-O,ee),g=C*bE,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-I*T,P=O*w-ee*T,ne=k*T+ne*w,E=M,D=N,O=P),C=SE(D,E),m=C*bE,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=FC(Math.sqrt(E*E+D*D+O*O)),p=FC(Math.sqrt(j*j+re*re)),C=SE(A,j),_=Math.abs(C)>2e-4?C*bE:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!gD(YE(e,VE)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=FC(f),n.scaleY=FC(p),n.rotation=FC(m)+o,n.rotationX=FC(h)+o,n.rotationY=FC(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[HE]=xD(c)),n.xOffset=n.yOffset=0,n.force3D=kS.force3D,n.renderTransform=n.svg?OD:qE?DD:CD,n.uncache=0,n},xD=function(e){return(e=e.split(` `))[0]+` `+e[1]},SD=function(e,t,n){var r=ww(t);return FC(parseFloat(t)+parseFloat(sD(e,`x`,n+`px`,r)))+r},CD=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,DD(e,t)},wD=`0deg`,TD=`0px`,ED=`) `,DD=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==wD||l!==wD)){var x=parseFloat(l)*xE,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*xE,w=Math.cos(x),a=SD(_,a,S*w*-v),o=SD(_,o,-Math.sin(x)*-v),s=SD(_,s,C*w*-v+v)}h!==TD&&(y+=`perspective(`+h+ED),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==TD||o!==TD||s!==TD)&&(y+=s!==TD||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+ED),c!==wD&&(y+=`rotate(`+c+ED),l!==wD&&(y+=`rotateY(`+l+ED),u!==wD&&(y+=`rotateX(`+u+ED),(d!==wD||f!==wD)&&(y+=`skew(`+d+`, `+f+ED),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+ED),_.style[VE]=y||`translate(0, 0)`},OD=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=xE,c*=xE,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=xE,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=FC(b),x=FC(x),S=FC(S),C=FC(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=sD(f,`x`,a,`px`),y=sD(f,`y`,o,`px`)),(p||m||h||g)&&(v=FC(v+p-(p*b+m*S)+h),y=FC(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=FC(v+r/100*w.width),y=FC(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[VE]=w)},kD=function(e,t,n,r,i){var a=360,o=HS(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?bE:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*CE)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*CE)%a-~~(s/a)*a)),e._pt=u=new XT(e._pt,t,n,r,s,kE),u.e=c,u.u=`deg`,e._props.push(n),u},AD=function(e,t){for(var n in t)e[n]=t[n];return e},jD=function(e,t,n){var r=AD({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[VE]=t,o=bD(n,1),rD(n,VE),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[VE],a[VE]=t,o=bD(n,1),a[VE]=c),yE)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=ww(c),p=ww(l),u=f===p?parseFloat(c):sD(n,s,c,p),d=parseFloat(l),e._pt=new XT(e._pt,o,s,u,d-u,OE),e._pt.u=p||0,e._props.push(s));AD(o,r)};PC(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});pD[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return cD(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var MD={name:`css`,register:QE,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in mE||QE(),this.styles=this.styles||KE(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(EC[m]&&ET(m,t,n,r,e,i)))){if(f=typeof l,p=pD[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Hw(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,rT.lastIndex=0,rT.test(c)||(h=ww(c),g=ww(l),g?h!==g&&(c=sD(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],HS(c)&&~c.indexOf(`random(`)&&(c=Hw(c)),ww(c+``)||c===`auto`||(c+=kS.units[m]||ww(cD(e,m))||``),(c+``).charAt(1)===`=`&&(c=cD(e,m))):c=cD(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in DE&&(m===`autoAlpha`&&(d===1&&cD(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),iD(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=DE[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in yE,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=YE(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=YE(e,`perspective`),T?e.style.perspective=T:rD(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||bD(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new XT(this._pt,o,VE,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new XT(this._pt,b,`scaleY`,b.scaleY,(_?LC(b.scaleY,_+u):u)-b.scaleY||0,OE),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(HE,0,o[HE]),l=dD(l),b.svg?yD(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&iD(this,b,`zOrigin`,b.zOrigin,g),iD(this,o,m,xD(c),xD(l)));continue}else if(m===`svgOrigin`){yD(e,l,1,x,0,this);continue}else if(m in hD){kD(this,b,m,d,_?LC(d,_+l):l);continue}else if(m===`smoothOrigin`){iD(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){jD(this,l,e);continue}}else m in o||(m=ZE(m)||m);if(v||(u||u===0)&&(d||d===0)&&!EE.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=ww(l)||(m in kS.units?kS.units[m]:h),h!==g&&(d=sD(e,m,c,g)),this._pt=new XT(this._pt,v?b:o,m,d,(_?LC(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?ME:OE),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=jE):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=AE);else if(m in o)lD.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){hC(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&YT(this)},render:function(e,t){if(t.tween._time||!_E())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:cD,aliases:DE,getSetter:function(e,t,n){var r=DE[t];return r&&r.indexOf(`,`)<0&&(t=r),t in yE&&t!==HE&&(e._gsap.x||cD(e,`x`))?n&&gE===n?t===`scale`?RE:LE:(gE=n||{})&&(t===`scale`?zE:BE):e.style&&!GS(e.style[t])?FE:~t.indexOf(`-`)?IE:VT(e,t)},core:{_removeProperty:rD,_getMatrix:vD}};uE.utils.checkPrefix=ZE,uE.core.getStyleSaver=KE,(function(e,t,n,r){var i=PC(e+`,`+t+`,`+n,function(e){yE[e]=1});PC(t,function(e){kS.units[e]=`deg`,hD[e]=1}),DE[i[13]]=e+`,`+t,PC(r,function(e){var t=e.split(`:`);DE[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),PC(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){kS.units[e]=`px`}),uE.registerPlugin(MD);var ND=uE.registerPlugin(MD)||uE;ND.core.Tween;function PD(e,t,n,r,i){let{x:a,z:o}=e.state().marble,s=(Vo(t,a,o)-n)/(r-n);return 1-(1-i)*Math.min(1,Math.max(0,s))}function FD(e,t){return PD(e,e.model().crumbles[t].rect,2,12,fe)}function ID(e,t){return PD(e,e.model().seesaws[t].rect,2,12,ve)}function LD(e,t){return PD(e,fs(e.state().blocks[t]),2,12,De)}function RD(e){return Math.max(0,...e.state().blocks.map((t,n)=>LD(e,n)*Math.min(1,ms(t)/Fe)))}function zD(e){return e.state().seesaws.reduce((t,n,r)=>qs(n)?Math.max(t,ID(e,r)):t,0)}function BD(e){let{sounds:t,roll:n,creak:r,scrape:i,haptics:a}=e.audio,o=null,s=[],c=()=>{o&&(o.kill(),o=null,e.showRipple(null))},l=()=>{if(c(),e.isReducedMotion())return;let t={value:0};o=ND.to(t,{value:1,duration:Rt/1e3,ease:`power1.out`,onUpdate:()=>e.showRipple(t.value),onComplete:c})};return{events(n){for(let r of n)r.type===`bumped`?(t.thud(r.speed/e.maxSpeed()),a.wall()):r.type===`switchPressed`?(t.click(),a.switch()):r.type===`burst`?(t.smash(),a.pit()):r.type===`liftStopped`?e.state().lift===r.liftIndex&&a.lift():r.type===`moverDocked`?t.dock():r.type===`crumbleCracked`?(t.crack(FD(e,r.crumbleIndex)),a.crumble()):r.type===`crumbleSinking`?t.rattle(FD(e,r.crumbleIndex)):r.type===`teleportSank`?(t.whooshDown(),a.teleport()):r.type===`teleportRose`?t.whooshUp():r.type===`seesawLanded`?(t.knock(ID(e,r.seesawIndex)),r.withMarble&&a.seesaw()):r.type===`blockPushed`?a.push():r.type===`blockStopped`?t.blockThud(LD(e,r.blockIndex)):r.type===`blockSank`?t.blockDrop(LD(e,r.blockIndex)):r.type===`liftTick`?t.tick():r.type===`won`&&(t.chime(),a.win(),l())},frame(){let t=e.state(),{vx:a,vz:o}=t.marble,c=t.phase===`playing`?Math.hypot(a,o)/e.maxSpeed():0,l=t.gates.map(e=>e.raised),u=l.some((e,t)=>e!==s[t]),d=l.length===s.length;s=l;let{x:f,z:p,height:m}=t.marble,h=cc(e.model(),f,p,m)>=0;n.set(c,d&&u,h),r.set(t.phase===`won`?0:zD(e)),i.set(t.phase===`won`?0:RD(e))},cleared(){c(),s=[]},stop(){c(),n.set(0,!1),r.set(0),i.set(0)}}}function VD(e){let t=!1,n=!1,r=0,i=0,a=o=>{i+=Math.min(o-r,100),r=o;let s=!1;for(;i>=8;)i-=8,e.step()&&(s=!0);e.frame(),(s||n)&&e.draw();let c=n;n=!1,s||c||!e.isIdle()?requestAnimationFrame(a):(t=!1,i=0)};return{wake(){n=!0,t||(t=!0,r=performance.now(),requestAnimationFrame(a))}}}function HD(e){let t=String(e),n=t.indexOf(`.`);return n<0?0:t.length-n-1}function UD(e){let t=document.createElement(`div`);t.className=`tuning__row`;let n=document.createElement(`div`);n.className=`tuning__label`,n.textContent=e.label;let r=document.createElement(`div`);r.className=`tuning__value`;let i=e.min,a=t=>{let n=Math.round((i+t*e.step)/e.step)*e.step;e.onChange(Math.min(e.max,Math.max(e.min,n)))},o=Q(`−`,()=>a(-1));o.setAttribute(`aria-label`,`${Z.tuning.less}: ${e.label}`);let s=Q(`+`,()=>a(1));s.setAttribute(`aria-label`,`${Z.tuning.more}: ${e.label}`);let c=document.createElement(`div`);return c.className=`tuning__controls`,c.append(o,r,s),t.append(n,c),{element:t,set(t){i=t,r.textContent=t.toFixed(HD(e.step))}}}function WD(e){let t=Z.tuning,n=document.createElement(`div`);n.className=`tuning`,n.hidden=!0;let r=document.createElement(`div`);r.className=`tuning__title`,r.textContent=t.title,n.append(r);let i=Object.keys(Yn).filter(e=>!Jn.includes(e)),a=i.map(r=>{let i=UD({label:t[r],...Yn[r],onChange:t=>e.onChange({[r]:t})});return n.append(i.element),i}),o=null,s=Q(``,()=>e.onChange({crossEyed:!o?.crossEyed})),c=Q(``,()=>e.onChange({plainDepth:!o?.plainDepth})),l=Q(``,()=>e.onChange({patternKind:o?.patternKind===`noise`?`dots`:`noise`})),u=Q(``,()=>e.onChange({noiseColored:!o?.noiseColored})),d=Q(``,()=>e.onChange({redCyan:!o?.redCyan})),f=Q(t.close,()=>n.hidden=!0);f.classList.add(`button--accent`);let p=Q(``,()=>e.onChange({noiseMoving:!o?.noiseMoving}));return n.append(l,u,p,s,d,c,Q(t.defaults,e.onDefaults),f),{element:n,open:()=>n.hidden=!1,set(e){o=e,i.forEach((t,n)=>a[n].set(e[t])),s.textContent=e.crossEyed?t.crossEyed:t.wallEyed,d.textContent=e.redCyan?t.redCyanOn:t.redCyanOff,l.textContent=e.patternKind===`noise`?t.patternNoise:t.patternDots,u.textContent=e.noiseColored?t.noiseColor:t.noiseGrey,p.textContent=e.noiseMoving?t.noiseMoving:t.noiseStill,c.textContent=e.plainDepth?t.plainDepth:t.stereogram}}}function GD(){return kr(Mn.settings,Nn.settings)}function KD(e){Ar(Mn.settings,Nn.settings,e)}function qD(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function JD(){return{crossEyed:wn===`cross-eyed`,sizeScale:Sn,redCyan:!1,joystickSide:`right`,sound:!0,music:!0,vibration:!0,reducedMotion:qD()}}function YD(e){let t=Fr(Un),n=t?Yn.sizeScale.min:1,r=t?Yn.sizeScale.max:4;return{...e,sizeScale:Math.min(r,Math.max(n,e.sizeScale))}}function XD(){let e=GD(),t={...JD()};for(let n of Object.keys(t)){let r=e?.[n],i=typeof t[n];i===`number`&&Number.isFinite(r)&&(t[n]=r),i===`boolean`&&typeof r==`boolean`&&(t[n]=r)}return(e?.joystickSide===`left`||e?.joystickSide===`right`)&&(t.joystickSide=e.joystickSide),YD(t)}function ZD(){let e=XD(),t=[];return{get:()=>e,set(n){e=YD({...e,...n}),KD(e);for(let n of t)n(e)},subscribe:e=>void t.push(e)}}function QD(e,t){let n=WD({onChange:n=>{let{sizeScale:r,crossEyed:i,redCyan:a,...o}=n;r!==void 0&&t.set({sizeScale:r}),i!==void 0&&t.set({crossEyed:i}),a!==void 0&&t.set({redCyan:a}),Object.keys(o).length>0&&e.set(o)},onDefaults(){let{sizeScale:n,crossEyed:r,redCyan:i}=JD();t.set({sizeScale:n,crossEyed:r,redCyan:i}),e.reset()}});return{element:n.element,open:n.open,close:()=>void(n.element.hidden=!0),refresh(){let{sizeScale:r,crossEyed:i,redCyan:a}=t.get();n.set({...e.get(),sizeScale:r,crossEyed:i,redCyan:a})}}}function $D(e){let{levels:t,tuning:n,settings:r,progress:i}=e,a=!1,o={width:0,height:0},s=null,c=Dx({onToggleViewing:()=>r.set({crossEyed:!r.get().crossEyed})}),l=Fr(Un)?QD(n,r):null,u=Tx({onBack:e.onHome,onReset:()=>s?.reset(),onHelp:c.open,onSettings:e.onSettings,onLevels:e.onLevels,onTune:l?.open,onUndo:Fr(Kn)?()=>{a&&s?.undo()}:void 0});u.controls.element.append(c.element),l&&u.controls.element.append(l.element);let d=kx();u.picture.append(d.element);let f=()=>{let{crossEyed:e,sizeScale:t,redCyan:i}=r.get();return{...n.get(),crossEyed:e,sizeScale:t,redCyan:i}},p=xx(u.canvas,f(),()=>m.wake()),m=VD({step:()=>a&&s.step(),draw(){let{marbleRadius:e,marbleDome:t}=n.get();p.render(s.state(),{radius:e,dome:t,pieces:!r.get().reducedMotion})},frame:()=>g.frame(),isIdle(){let e=s.input();return!a||e.x===0&&e.z===0&&!s.runsAlone()}}),h=()=>{a&&m.wake()},g=BD({audio:e.audio,state:()=>s.state(),model:()=>s.model(),maxSpeed:()=>n.get().marbleSpeed,isReducedMotion:()=>r.get().reducedMotion,showRipple(e){p.setRipple(e),h()}}),_=Ax({sounds:e.audio.sounds,state:()=>s.state(),model:()=>s.model()}),v=ES(t,{onLevel(e,n){p.setLevel(n);let r=Bb(n.grid);u.fit(r.width,r.depth);let a=t.indexOf(e);u.controls.setLevel(a<0?null:a+1,e.name),t.includes(e)&&i.played(e.id)},onTips:e=>{if(e.length===0)return d.hide();d.show(r.get().redCyan?[Z.redCyanTip]:e)},onEvents:g.events,onWon(e){t.includes(e)&&i.complete(e.id),d.show([Z.levelComplete])},onFinished:e.onHome,onDirty(){g.cleared(),h()},motion(){let{marbleSpeed:e,marbleRadius:t}=n.get();return{maxSpeed:e,radius:t}}});s=v;let y=()=>{let{crossEyed:e,redCyan:t,joystickSide:i}=r.get();p.setSettings(f());let a=oo(n,r);u.alignmentDots.setFarPeriod(a),u.setMinSideWall(gt*a),u.setAlignmentDotsShown(!t),u.setControlsSide(i),c.set({crossEyed:e,redCyan:t}),l?.refresh(),h()};u.onSize((e,t,n,r)=>{o={width:e,height:t},p.resize(n,r),h()});let b=e=>{a&&(v.setInput(e),m.wake())};return Ox(u.controls.joystickSlot,(e,t)=>b(qc(e,t))),Xc(b),Fr(Gn)&&Jc(u.picture,(e,t)=>{if(!a||o.height<=0)return;let n=p.rowsShown()/o.height;p.lookBy(-e*n,-t*n),h()}),n.subscribe(y),r.subscribe(y),y(),{element:u.element,game:v,view:p,play(e){a=!0,c.close(),l?.close(),v.goTo(e),_.start()},pause(){a=!1,v.setInput({x:0,z:0}),g.stop(),_.stop()},resume(){a=!0,_.start(),h()},leave(){a=!1,v.leave(),g.stop(),_.stop(),d.hide()},wake:h,pictureSize:()=>o}}function eO(){return kr(Mn.progress,Nn.progress)}function tO(e){Ar(Mn.progress,Nn.progress,e)}function nO(e){let t=eO(),n=new Set(e),r=new Set(Array.isArray(t?.completed)?t.completed.filter(e=>typeof e==`string`&&n.has(e)):[]),i=typeof t?.lastPlayed==`string`&&n.has(t.lastPlayed)?t.lastPlayed:null,a=()=>tO({completed:[...r],lastPlayed:i}),o=t=>Fr(Hn)||t===0||r.has(e[t])||r.has(e[t-1]);return{isCompleted:e=>r.has(e),hasStarted:()=>r.size>0||i!==null,isUnlocked:o,nextIndex(){if(i!==null){let t=e.indexOf(i),n=r.has(i)?t+1:t;if(n<e.length&&o(n))return n}let t=e.findIndex(e=>!r.has(e));return Math.max(0,t)},lastPlayedIndex(){return i===null?null:e.indexOf(i)},complete(e){r.has(e)||(r.add(e),a())},played(e){i!==e&&(i=e,a())},clear(){r.clear(),i=null,a()}}}function rO(e,t){let n=`home`,r=!1,i=r=>{let i=n;n=r;for(let t of Object.keys(e))e[t].hidden=t!==r;t(r,i)};window.addEventListener(`popstate`,()=>{r=!1,n!==`home`&&i(`home`)});let a=()=>{r?history.back():i(`home`)};return i(`home`),{current:()=>n,go(e){if(e===`home`)return a();r||=(history.pushState(null,``),!0),i(e)},home:a}}function iO(){return kr(Mn.tuning,Nn.tuning)}function aO(e){Ar(Mn.tuning,Nn.tuning,e)}function oO(){return{farPx:ao(yn),nearPx:ao(bn),marbleSpeed:3,marbleDome:1,marbleRadius:_t,eyeSeparation:rn,patternKind:`noise`,noiseGrainPx:ao(Tn),noiseColored:!1,noiseMoving:!0,plainDepth:!1}}function sO(e){let t={...e};for(let e of Object.keys(Yn)){if(e===`sizeScale`)continue;let{min:n,max:r}=Yn[e],i=e;t[i]=Math.min(r,Math.max(n,t[i]))}t.nearPx=Math.min(t.nearPx,t.farPx-2);let n=oO();for(let e of Jn)t[e]=n[e];return t}function cO(){let e=Fr(Un)?iO():null,t={...oO()};for(let n of Object.keys(t)){let r=e?.[n],i=typeof t[n];i===`number`&&Number.isFinite(r)&&(t[n]=r),i===`boolean`&&typeof r==`boolean`&&(t[n]=r)}return(e?.patternKind===`noise`||e?.patternKind===`dots`)&&(t.patternKind=e.patternKind),sO(t)}function lO(){let e=cO(),t=[],n=n=>{e=sO(n),Fr(Un)&&aO(e);for(let n of t)n(e)};return{get:()=>e,set:t=>n({...e,...t}),reset:()=>n(oO()),subscribe:e=>void t.push(e)}}function uO(e,t){let n=null,r=()=>{if(!n)return;let r=e();if(r===`game`)return;if(r!==`home`)return t();let i=n;n=null,i()};return{offer(e){n=e,r()},screenShown:r}}function dO(e){return`#${e.toString(16).padStart(6,`0`)}`}var fO=512,pO=[[96,110,20],[188,70,14],[300,96,22],[410,64,16],[452,168,24],[70,232,16],[148,190,26],[380,250,18],[100,340,24],[186,440,16],[310,430,24],[420,380,20],[462,460,14],[60,446,18],[250,40,12]];function mO(){let e=pO.map(([e,t,n],r)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${dO(He.dots[r%He.dots.length]??0)}" opacity="0.85"/>`).join(`
  `);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fO} ${fO}">
  <rect width="${fO}" height="${fO}" fill="${dO(He.background)}"/>
  ${e}
  <circle cx="256" cy="262" r="86" fill="${dO(He.marbleShade)}" opacity="0.35"/>
  <circle cx="256" cy="256" r="72" fill="${dO(He.marble)}"/>
  <circle cx="232" cy="230" r="22" fill="#ffffff" opacity="0.8"/>
</svg>`}function hO(e){let t=document.createElement(`div`);t.className=`screen home`;let n=document.createElement(`div`);n.className=`home__brand`;let r=document.createElement(`div`);r.className=`home__logo`,r.setAttribute(`aria-hidden`,`true`),r.innerHTML=mO();let i=document.createElement(`h1`);i.className=`home__title`,i.textContent=Z.appName;let a=document.createElement(`p`);a.className=`home__tagline`,a.textContent=Z.tagline,n.append(r,i,a);let o=Q(Z.play,e.onPlay);o.classList.add(`button--accent`);let s=document.createElement(`div`);return s.className=`home__buttons`,s.append(o,Q(Z.levels,e.onLevels),Q(Z.settings,e.onSettings)),t.append(n,s),{element:t,setStarted(e){o.textContent=e?Z.continue:Z.play}}}function gO(e,t){let n=document.createElement(`div`);n.className=`screen__header`;let r=document.createElement(`h1`);return r.className=`screen__title`,r.textContent=e,n.append(Q(Z.back,t),r),n}function _O(e,t){let n=document.createElement(`button`);n.type=`button`,n.className=`button level-tile`,n.disabled=!e.unlocked,n.addEventListener(`click`,t);let r=document.createElement(`span`);r.className=`level-tile__number`,r.textContent=String(Number(e.id));let i=document.createElement(`span`);i.className=`level-tile__name`,i.textContent=e.name,n.append(r,i);let a=e.completed?Z.levelDone:e.unlocked?``:Z.levelLocked;if(a){let t=document.createElement(`span`);t.className=`level-tile__state`,e.completed&&t.classList.add(`level-tile__state--done`),t.textContent=a,n.append(t)}return n}function vO(e,t){let n=document.createElement(`h2`);return n.className=`levels__chapter`,n.textContent=`${Z.chapter} ${e} · ${t}`,n}function yO(e){let t=document.createElement(`div`);t.className=`screen levels`;let n=document.createElement(`div`);return n.className=`screen__body levels__list`,t.append(gO(Z.levels,e.onBack),n),{element:t,set(t,r){let i=r.map((e,t)=>vO(t+1,e.name));n.replaceChildren(...r.flatMap((n,r)=>{let a=document.createElement(`div`);a.className=`levels__grid`;for(let r=0;r<n.count;r++){let i=n.firstIndex+r,o=t[i];o&&a.append(_O(o,()=>e.onPick(i)))}return[i[r],a]}));let a=t.findIndex(e=>!e.completed),o=r.findIndex(e=>a>=e.firstIndex&&a<e.firstIndex+e.count);requestAnimationFrame(()=>{n.scrollTop=o>0?i[o].offsetTop-n.offsetTop:0})}}}function bO(e,t){let n=document.createElement(`div`);n.className=`confirm`,n.setAttribute(`role`,`alertdialog`),n.setAttribute(`aria-label`,t.question);let r=document.createElement(`div`);r.className=`confirm__box`;let i=document.createElement(`div`);i.textContent=t.question;let a=document.createElement(`div`);a.className=`confirm__buttons`,a.append(Q(t.no,()=>n.remove()),Q(t.yes,()=>{n.remove(),t.onYes()})),r.append(i,a),n.append(r),e.append(n)}function xO(e,t){let n=0,r=0;e.addEventListener(`click`,e=>{e.timeStamp-r>1e3&&(n=0),r=e.timeStamp,n+=1,n<7||(n=0,t())})}function SO(e,t){let n=document.createElement(`div`);n.className=`settings__row`;let r=document.createElement(`div`);return r.textContent=e,n.append(r,t),n}function CO(e,t,n,r){let i=Z.settingsRows,a=document.createElement(`div`);a.className=`screen settings`;let o=document.createElement(`div`);o.className=`screen__body settings__list`;let s=null,c=Q(``,()=>e.onChange({crossEyed:!s?.crossEyed})),l=Q(``,()=>e.onChange({redCyan:!s?.redCyan})),u=Q(``,()=>e.onChange({joystickSide:s?.joystickSide===`right`?`left`:`right`})),d=Q(``,()=>e.onChange({reducedMotion:!s?.reducedMotion})),f=Q(``,()=>e.onChange({sound:!s?.sound})),p=Q(``,()=>e.onChange({music:!s?.music})),m=Q(``,()=>e.onChange({vibration:!s?.vibration})),h=Q(i.resetProgress,()=>bO(a,{question:i.resetConfirm,yes:i.resetYes,no:i.resetNo,onYes:e.onResetProgress})),g=UD({label:i.size,min:1,max:4,step:Cn,onChange:t=>e.onChange({sizeScale:t})}),_=Sx(),v=document.createElement(`div`);v.className=`settings__size`,v.append(g.element,_.element);let y=document.createElement(`div`);y.className=`settings__version`;let b=`${Z.versionLabel} ${t}`;return y.textContent=r?`${b} · ${Z.debugLabel}`:b,xO(y,e.onDebugSwitch),o.append(SO(i.viewing,c),SO(i.redCyan,l),v,SO(i.joystickSide,u),SO(i.reducedMotion,d),SO(i.sound,f),SO(i.music,p),...n?[SO(i.vibration,m)]:[],SO(i.progress,h),y),a.append(gO(Z.settings,e.onBack),o),{element:a,set(e,t){s=e,c.textContent=e.crossEyed?i.crossEyed:i.wallEyed,l.textContent=e.redCyan?i.on:i.off,u.textContent=e.joystickSide===`right`?i.right:i.left,d.textContent=e.reducedMotion?i.on:i.off,f.textContent=e.sound?i.on:i.off,p.textContent=e.music?i.on:i.off,m.textContent=e.vibration?i.on:i.off,g.set(e.sizeScale),_.setFarPeriod(t)}}}function wO(){let e=document.createElement(`div`);return e.className=`turn-phone`,e.textContent=Z.turnPhone,e}function TO(e){let t=no(),n=to();if(t.length===0)throw Error(`No levels found`);let r=lO(),i=ZD(),a=nO(t.map(e=>e.id)),o=Or(i.get()),s=null,c=0,l=!1,u=e=>{c=e,s.current()===`game`?g.play(e):s.go(`game`)},d=()=>s.home(),f=uO(()=>s?.current()??`home`,d),p=hO({onPlay(){so(),u(a.nextIndex())},onLevels:()=>s.go(`levels`),onSettings:()=>s.go(`settings`)}),m=yO({onBack:d,onPick(e){so(),u(e)}}),h=CO({onBack:()=>l?s.go(`game`):d(),onChange:e=>i.set(e),onResetProgress:()=>a.clear(),onDebugSwitch(){Ir(),f.offer(()=>location.reload())}},`153dce6, built 2026-12-29 12:23 UTC`,tr(),Pr),g=$D({levels:t,tuning:r,settings:i,progress:a,audio:o,onHome:d,onSettings(){l=!0,s.go(`settings`)},onLevels:()=>s.go(`levels`)}),_=()=>{let e=i.get();h.set(e,oo(r,i)),o.set(e),document.documentElement.toggleAttribute(`data-reduced-motion`,e.reducedMotion)};i.subscribe(_),r.subscribe(_),_(),e.append(p.element,m.element,h.element,g.element,wO()),s=rO({home:p.element,levels:m.element,settings:h.element,game:g.element},(e,r)=>{r===`game`&&e===`settings`&&l?g.pause():r===`game`&&e!==`game`&&g.leave(),e===`home`&&l&&(l=!1,g.leave()),e===`home`&&p.setStarted(a.hasStarted()),e===`levels`&&m.set(t.map((e,t)=>({id:e.id,name:e.name,completed:a.isCompleted(e.id),unlocked:a.isUnlocked(t)})),n),e===`game`&&l?(l=!1,g.resume()):e===`game`&&g.play(c),f.screenShown()});let v=a.lastPlayedIndex();return Fr(Wn)&&v!==null&&u(v),f.offer,{offerUpdate:f.offer}}var EO=`modulepreload`,DO=function(e){return`/phantom-maze/`+e},OO={},kO=function(e){return e.pathname.endsWith(`.css`)},AO=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},jO=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=DO(t,n);let r=s(t),i=kO(r);return AO(OO,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:EO,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},MO=`false`,NO=`false`,PO=MO===`true`,FO=NO===`true`;function IO(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,PO||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await jO(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[]).then(({Workbox:e})=>new e(`/phantom-maze/sw.js`,{scope:`/phantom-maze/`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!FO){if(PO)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`/phantom-maze/sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function LO(e){let t=IO({immediate:!0,onNeedRefresh:()=>e(()=>void t(!0)),onRegisteredSW(e,t){document.addEventListener(`visibilitychange`,()=>{document.hidden||t?.update()})}})}var RO=`/phantom-maze/assets/fredoka-latin-wght-normal-DM6njrJ3.woff2`,zO=`Fredoka Variable`,BO=`300 700`;async function VO(){let e=new FontFace(zO,`url(${RO})`,{weight:BO,display:`swap`});try{document.fonts.add(await e.load())}catch{}}async function HO(){let e=document.getElementById(`app`);if(!e)throw Error(`Missing #app element`);document.documentElement.dataset.version=`153dce6, built 2026-12-29 12:23 UTC`,await VO(),LO(TO(e).offerUpdate)}HO();