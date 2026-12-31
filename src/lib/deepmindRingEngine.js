// @abc-canvas: gemini-ion-style-1
var Ia=Object.defineProperty,ka=(r,e,t)=>e in r?Ia(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,f=(r,e,t)=>ka(r,typeof e!="symbol"?e+"":e,t);const _a=/^#(?:[\da-f]{3}){1,2}$/i,gi=/^\d{4}-\d\d-\d\d$/,Ba=/^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;function pi(r){if(typeof r!="string")return null;const e=r.trim();if(!e)return null;const t=Date.parse(gi.test(e)?`${e}T00:00`:e);return Number.isNaN(t)?null:t}function Ua(r){if(typeof r!="string")return null;const e=Ba.exec(r.trim());return e?+e[1]*3600+ +e[2]*60+ +(e[3]??0):null}function vi(r){if(typeof r!="string")return null;const e=r.trim();if(!e)return null;try{const{protocol:t}=new URL(e,"https://relative.invalid");return/^(?:https?|blob):$/.test(t)?e:null}catch{return null}}function Oa(r,e){var t;const i=typeof e=="string"?e.trim():"";switch(r.type){case"string":case"text":case"richtext":return i||null;case"number":case"integer":{if(typeof e!="number"||!Number.isFinite(e))return null;const s=r.type==="integer"?Math.round(e):e;return Math.min(r.max??1/0,Math.max(r.min??-1/0,s))}case"boolean":return typeof e=="boolean"?e:null;case"color":return _a.test(i)?i:null;case"choice":return(t=r.choices.find(([s])=>s===e))==null?void 0:t[0];case"multichoice":{if(!Array.isArray(e))return null;const s=r.choices.map(([n])=>n).filter(n=>e.includes(n));return s.length?s:null}case"date":return gi.test(i)&&pi(i)!==null?i:null;case"time":return Ua(i)!==null?i:null;case"datetime":return pi(i)!==null?i:null;case"url":case"file":case"document":case"page":return vi(e);case"image":case"media":{const s=vi(e?.url);return s?{...e,url:s}:null}}}function Wa(r,e){const t=e&&typeof e=="object"?e:{},i={};for(const[s,n]of Object.entries(r)){const u=Oa(n,t[s])??n.default??(n.type==="boolean"?!1:n.type==="multichoice"?[]:null);i[s]=n.transform?n.transform(u):u}return i}const Na=Object.freeze({current:void 0,subscribe:()=>()=>{}});function za(r){const e=r.config;return{...r,mount(t){return r.mount({...t,colorMode:t.colorMode==="dark"?"dark":"light",reducedMotion:!!t.reducedMotion,lowPower:!!t.lowPower,priority:!!t.priority,hasPoster:!!t.hasPoster,channel:t.channel??(()=>Na),emit:t.emit??(()=>{}),config:e?Wa(e,t.config):t.config})}}}const Ga=[["full","Spark + Gemini + Name"],["brand","Spark + Gemini"],["none","None"]],Xa=[["follow","Follow shape"],["center","Stay centered"]];function Ha(r){return{lockup:{type:"choice",label:"Lockup",description:r,choices:Ga,default:"full",group:"Lockup"},lockup_position:{type:"choice",label:"Lockup Position",description:"Centers the lockup inside the repositioned shape (without scaling with zoom) or keeps it pinned to the center of the canvas.",choices:Xa,default:"follow",group:"Lockup"},position_x:{type:"integer",label:"Position X (%)",description:"Horizontal offset of the shape as a percentage of canvas width (-50 left to 50 right).",default:0,min:-50,max:50,step:1,group:"Framing"},position_y:{type:"integer",label:"Position Y (%)",description:"Vertical offset of the shape as a percentage of canvas height (-50 up to 50 down).",default:0,min:-50,max:50,step:1,group:"Framing"},zoom:{type:"integer",label:"Zoom (%)",description:"Scale of the shape relative to default framing (50 to 200%). Does not scale the lockup.",default:100,min:50,max:200,step:1,group:"Framing"}}}function $a(r){const e=typeof r=="string"?r.trim():"";return e.length>0?e:null}function Va(){return{...Ha("Overlay rendered above the animated rings: full lockup (Spark + Gemini + model name), brand only (Spark + Gemini), or hidden."),model_name:{type:"string",label:"Model Name",description:'Optional label appended after "Gemini" when Lockup is Spark + Gemini + Name. Leave blank to display only "Gemini".',group:"Lockup"}}}function qa(r,e){return[{style:e,name:$a(r.model_name)}]}function Za(r,e){if(e==="none")return null;if(e==="brand")return"Gemini";const t=new Set,i=[];for(const s of r){const n=s.name?`Gemini ${s.name}`:"Gemini";t.has(n)||(t.add(n),i.push(n))}return i.join(", ")||"Gemini"}const me=4,vt=10,it=64,ht=24,Ya=[.8,.8,.8],xi=1,Ti=((1.5-1)/(1.5+1))**2,Ht=[0,-82.042145,-11.037237],wt=[100,25],Ka=2,ja=.25,Qa=.5;function bi(r,e,t){return r+(e-r)*t}function $t(r,e,t){const i=Math.min(Math.max((t-r)/Math.max(e-r,1e-6),0),1);return i*i*(3-2*i)}function Qe(r){const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)}class Ja{constructor(){f(this,"x",0),f(this,"y",0),f(this,"vx",0),f(this,"vy",0),f(this,"weight",0),f(this,"clickWeight",0),f(this,"energy",0),f(this,"clickEnergy",0),f(this,"travel",0),f(this,"clickTravel",0),f(this,"simTime",0),f(this,"targetX",0),f(this,"targetY",0),f(this,"targetWeight",0),f(this,"lastSpawnX",0),f(this,"lastSpawnY",0),f(this,"spawnCooldown",0),f(this,"clickSpawnCooldown",0),f(this,"clickPulseHold",0),f(this,"pendingClickBurst",!1),f(this,"drops",[]),f(this,"seedCounter",1),f(this,"lastBehavior",""),f(this,"pointerDown",!1),f(this,"diffRaw",0),f(this,"diffOpen",0),f(this,"diffPulseHold",0),f(this,"clickOriginX",0),f(this,"clickOriginY",0),f(this,"snapshotTrails",Array.from({length:ht},()=>[0,0,0,0])),f(this,"snapshot",{x:0,y:0,vx:0,vy:0,hoverWeight:0,clickWeight:0,bothWeight:0,energy:0,clickEnergy:0,travel:0,clickTravel:0,simTime:0,trails:[],trailIds:[],trailIsRing:!1,diffractionOpen:0,clickOrigin:[0,0]})}setPointerTarget(e,t,i){i&&this.weight<.02&&(this.x=e,this.y=t,this.lastSpawnX=e,this.lastSpawnY=t),this.targetX=e,this.targetY=t,this.targetWeight=i?1:0}triggerClickDown(e,t,i){this.targetX=e,this.targetY=t,this.targetWeight=1,this.weight<.02&&(this.x=e,this.y=t,this.lastSpawnX=e,this.lastSpawnY=t),this.diffRaw<.02&&(this.clickOriginX=e,this.clickOriginY=t),this.pointerDown=!0,this.clickPulseHold=.28,this.pendingClickBurst=!0,i&&(this.diffPulseHold=Math.max(i.attackSec+.14,.36))}triggerClickUp(){this.pointerDown=!1}reset(){this.weight=0,this.targetWeight=0,this.clickWeight=0,this.clickPulseHold=0,this.pointerDown=!1,this.pendingClickBurst=!1,this.energy=0,this.clickEnergy=0,this.vx=0,this.vy=0,this.drops.length=0,this.diffRaw=0,this.diffOpen=0,this.diffPulseHold=0,this.syncSnapshot(0)}spawnDrop(e,t,i,s,n){const u=t==="radiate",c=this.seedCounter++;this.drops.push({id:c,x:this.x,y:this.y,vx:u?0:this.vx*.12,vy:u?0:t==="buoyant"?Math.max(this.vy*.1,4.5*s):this.vy*.12,age:0,life:i,baseRadius:Math.max(n*.85,3),seed:c*1.6180339,fromClick:e}),this.drops.length>ht&&this.drops.shift(),this.lastSpawnX=this.x,this.lastSpawnY=this.y}step(e,t,i){const s=Math.min(Math.max(e,.001),.08);this.simTime+=s;const n=Math.min(Math.max(t.smoothing,.02),.99),u=1-Math.pow(1-n,s*60),c=this.x,o=this.y;this.x+=(this.targetX-this.x)*u,this.y+=(this.targetY-this.y)*u,this.weight+=(this.targetWeight-this.weight)*u,this.targetWeight===0&&this.weight<.002&&(this.weight=0),this.clickPulseHold>0&&(this.clickPulseHold=Math.max(0,this.clickPulseHold-s));const h=this.pointerDown||this.clickPulseHold>0?1:0,l=h>this.clickWeight?1-Math.exp(-s*28):1-Math.exp(-s*6.5);this.clickWeight+=(h-this.clickWeight)*l,h===0&&this.clickWeight<.002&&(this.clickWeight=0);const g=this.x-c,p=this.y-o,d=Math.hypot(g,p);if(this.vx=g/s,this.vy=p/s,this.weight>.001){this.travel+=d*this.weight;const w=Math.min(d/Math.max(s*45,1e-4),1.5)*this.weight;this.energy=Math.min(1.5,this.energy*Math.exp(-s*2.4)+w*s*3.8)}else this.energy*=Math.exp(-s*2.8),this.energy<.001&&(this.energy=0);if(this.clickWeight>.001){this.clickTravel+=d*this.clickWeight;const w=(Math.min(d/Math.max(s*45,1e-4),1.5)+(this.pointerDown?.35:0))*this.clickWeight;this.clickEnergy=Math.min(1.5,this.clickEnergy*Math.exp(-s*2.4)+w*s*3.8)}else this.clickEnergy*=Math.exp(-s*2.8),this.clickEnergy<.001&&(this.clickEnergy=0);if(!i)this.diffRaw=0,this.diffOpen=0,this.diffPulseHold=0;else{this.diffPulseHold>0&&(this.diffPulseHold=Math.max(0,this.diffPulseHold-s));const w=this.pointerDown||this.diffPulseHold>0;if(w&&(this.targetWeight>.5||this.pointerDown))if(this.diffRaw<.02)this.clickOriginX=this.targetX,this.clickOriginY=this.targetY;else{const F=1-Math.exp(-s*18);this.clickOriginX+=(this.targetX-this.clickOriginX)*F,this.clickOriginY+=(this.targetY-this.clickOriginY)*F,Math.hypot(this.targetX-this.clickOriginX,this.targetY-this.clickOriginY)<=.02&&(this.clickOriginX=this.targetX,this.clickOriginY=this.targetY)}const m=1/Math.max(i.attackSec,.05),A=1/Math.max(i.decaySec,.15);if(w){this.diffRaw=Math.min(1,this.diffRaw+s*m);const F=1-this.diffRaw;this.diffOpen=1-F*F*F}else this.diffRaw=Math.max(0,this.diffRaw-s*A),this.diffOpen=this.diffRaw*this.diffRaw*(3-2*this.diffRaw)}this.spawnCooldown=Math.max(0,this.spawnCooldown-s),this.clickSpawnCooldown=Math.max(0,this.clickSpawnCooldown-s);const a=t.behavior;a!==this.lastBehavior&&(this.drops.length=0,this.lastBehavior=a);const v=Math.max(t.life,.35),b=Math.max(t.speed,.1),L=Math.max(a==="radiate"?.32/Math.max(b,.35):.1,v/21);if(this.pendingClickBurst&&(this.pendingClickBurst=!1,this.spawnDrop(!0,a,v,b,t.radius),this.clickSpawnCooldown=L),this.pointerDown&&this.clickWeight>.14&&this.clickSpawnCooldown<=0&&(this.spawnDrop(!0,a,v,b,t.radius),this.clickSpawnCooldown=L),this.weight>.14&&!this.pointerDown){const w=Math.hypot(this.x-this.lastSpawnX,this.y-this.lastSpawnY),m=Math.max(t.radius*.28,2.8),A=(a==="radiate"||a==="buoyant")&&this.weight>.35;this.spawnCooldown<=0&&(A||w>=m||this.energy>.1)&&(this.spawnDrop(!1,a,v,b,t.radius),this.spawnCooldown=L)}let S=0,D=0;this.snapshot.trailIds.length=0;for(let w=0;w<this.drops.length;w++){const m=this.drops[w];if(m.age+=s,m.age>=m.life)continue;const A=m.age/m.life,F=$t(0,.12,A),C=(1-A)*(1-A);let I=m.baseRadius,P=F*C;if(a==="buoyant"){m.vy=Math.min(m.vy+15*b*s,25*b);const N=Math.sin(m.age*1.75*b+m.seed*6.283)*2.6*b;m.x+=(m.vx+N)*s,m.y+=m.vy*s,m.vx*=Math.exp(-s*2.8);const H=.86+.22*Math.sin(A*Math.PI)-.18*A;I=Math.max(m.baseRadius*H,2.5)}else if(a==="radiate"){const N=Math.max(t.radius*1.05,22)*b;I=1.5+m.age*N,P=$t(0,.1,A)*Math.pow(1-A,1.35)}else{const N=m.age*7*b+m.seed*10,H=Math.floor(N),k=$t(0,1,N-H),x=(bi(Qe(H*17.3+m.seed),Qe((H+1)*17.3+m.seed),k)-.5)*20*b,R=(bi(Qe(H*31.7+m.seed*2.1),Qe((H+1)*31.7+m.seed*2.1),k)-.5)*20*b-5*b;m.x+=(x+m.vx)*s,m.y+=(R+m.vy)*s;const M=Math.exp(-s*4);m.vx*=M,m.vy*=M;const _=.72+.28*Math.sin(m.age*10*b+m.seed*9);I=m.baseRadius*(.65+.35*(1-A)),P*=_}if(this.drops[S++]=m,P>.004&&D<ht){const N=this.snapshotTrails[D++];N[0]=m.x,N[1]=m.y,N[2]=m.fromClick?-I:I,N[3]=P,this.snapshot.trailIds.push(m.id)}}return this.drops.length=S,this.syncSnapshot(D)}getSnapshot(){return this.syncSnapshot(this.snapshot.trailIds.length)}syncSnapshot(e){const t=this.snapshot;t.x=this.x,t.y=this.y,t.vx=this.vx,t.vy=this.vy,t.hoverWeight=this.weight,t.clickWeight=this.clickWeight,t.bothWeight=Math.min(1,Math.max(this.weight,this.clickWeight)),t.energy=this.energy,t.clickEnergy=this.clickEnergy,t.travel=this.travel,t.clickTravel=this.clickTravel,t.simTime=this.simTime,t.trails.length=e;for(let i=0;i<e;i++)t.trails[i]=this.snapshotTrails[i];return t.trailIsRing=this.lastBehavior==="radiate",t.diffractionOpen=this.diffOpen,t.clickOrigin[0]=this.clickOriginX,t.clickOrigin[1]=this.clickOriginY,t}}const ft=Math.PI/180,Ri=180/Math.PI,Ct=Math.PI*2,Mi=.025,er=.1,tr=.5*36/100,St=[1,0,1,0];function yi(r){return(r+er)*tr}function Ai(r,e,t,i,s){if(Math.abs(r)<=1e-6&&Math.abs(e)<=1e-6&&Math.abs(t)<=1e-6&&Math.abs(i)<=1e-6){s[0]=1,s[1]=0,s[2]=1,s[3]=0;return}const n=Math.cos(t),u=Math.sin(t),c=Math.cos(i),o=Math.sin(i),h=Math.cos(r),l=Math.sin(r),g=Math.cos(e),p=Math.sin(e),d=u*g,a=u*p,v=n*h-d*l,b=n*l+d*h,L=n*c*p+o*g,S=u*o,D=-n*o,w=c,m=D*g-w*p,A=D*p+w*g,F=S*h-m*l,C=S*l+m*h,I=Math.hypot(F,C);if(I<=1e-6){const M=Math.hypot(v,b);M>1e-6?(s[0]=v/M,s[1]=b/M):(s[0]=1,s[1]=0),s[2]=1,s[3]=0;return}let P=-C/I,N=F/I,H=a/I,k=L/I;k<0&&(P=-P,N=-N,k=-k,H=-H);const x=Math.atan2(H,k),R=A<0?-x:x;s[0]=P,s[1]=N,s[2]=Math.max(Math.abs(A),Mi),s[3]=Math.abs(R)<=1e-5?0:R}function Vt(r,e,t,i=0){const{style:s,workingRings:n}=r,u=s.rings,c=u.length,o=s.rotate,h=Math.max(s.loopDuration,.5),l=e/h,g=Math.min(1,Math.max(-1,i/90))*Math.abs(t),p=Math.cos(t),d=Math.sin(t),a=Math.cos(g),v=Math.sin(g),b=Math.abs(p),L=a,S=d*v,D=p,w=o?o.locus[0]:0,m=o?o.locus[1]:0,A=o?Math.min(Math.max(o.stagger,0),1):0,F=o&&o.spinMode!=="off"?o.flipPhaseOffset:0;for(let C=0;C<c;C++){const I=u[C],P=n[C];let N=0,H=0,k=I.center[0],x=I.center[1],R=I.fieldCenter[0],M=I.fieldCenter[1],_=I.fieldCenter[2];if(o){const ze=c>1?C/c*A:0;if(N=o.baseAngleDeg*ft,o.spinMode==="spin"?N+=(l*o.spinSpeed+ze)*Ct:o.spinMode==="wobble"&&(N+=Math.sin((l*o.spinSpeed+ze)*Ct)*o.spinAmplitudeDeg*ft),H=o.baseTiltDeg*ft,o.flipMode==="flip"?H+=(l*o.flipSpeed+F+ze)*Ct:o.flipMode==="wobble"&&(H+=Math.sin((l*o.flipSpeed+F+ze)*Ct)*o.flipAmplitudeDeg*ft),Math.abs(N)>1e-6||Math.abs(H)>1e-6){const U=Math.cos(N),ee=Math.sin(N),Re=Math.cos(H),Ce=Math.sin(H),q=k-w,te=(x-m)*Re;if(k=w+q*U-te*ee,x=m+q*ee+te*U,o.moveField){const G=R-w,J=M-m,Fe=_,Pe=J*Re-Fe*Ce,De=J*Ce+Fe*Re;R=w+G*U-Pe*ee,M=m+G*ee+Pe*U,_=De}}}Ai(N,H,I.rotationDeg*ft,I.tiltDeg*ft,St);const E=St[0],j=St[1],Q=St[2],Z=I.radius,re=Z*E,z=Z*j,$=-Z*Q*j,se=Z*Q*E,ae=L*re,he=S*re+D*z,ge=L*$,oe=S*$+D*se,le=ae*ae+ge*ge,ue=he*he+oe*oe,ce=ae*he+ge*oe,Ue=le+ue,T=le-ue,fe=Math.hypot(T,2*ce),Le=Math.sqrt(Math.max(.5*(Ue+fe),1e-8)),de=Math.sqrt(Math.max(.5*(Ue-fe),0)),Te=Math.min(1,Math.max(de/Le,Mi)),Oe=fe>1e-9?.5*Math.atan2(2*ce,T):0;P.radius=Le,P.rotationDeg=Oe*Ri,P.tiltDeg=Math.acos(Te)*Ri,P.center[0]=k*a,P.center[1]=k*d*v+x*p;const ne=R*a+_*v,be=M,We=-R*v+_*a;P.fieldCenter[0]=ne,P.fieldCenter[1]=be*p-We*d,P.fieldCenter[2]=be*d+We*p}r.shapeShiftAmount=s.shapeShift?s.shapeShift.amount*b:0}const xt=Math.PI/180,Je=Math.PI*2;function ir(r){return r-Math.floor(r)}function qt(r){const e=Math.sin(r*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function Zt(r){return r==="click"?1:r==="both"?2:0}function Yt(r,e){return r==="click"?e.clickWeight:r==="both"?e.bothWeight:e.hoverWeight}function ar(r,e){return r==="click"?e.clickEnergy:r==="both"?Math.max(e.energy,e.clickEnergy):e.energy}function rr(r,e){return r==="click"?e.clickTravel:r==="both"?e.travel+e.clickTravel*.5:e.travel}function sr(r,e,t,i){const s=Math.min(Math.max(r.luminosity,0),1),n=Number.isFinite(r.hueShiftDeg)?r.hueShiftDeg:0;if(s<=1e-4&&Math.abs(n)<=.05||t<=1e-4){i[0]=1,i[1]=1,i[2]=0,i[3]=0;return}const u=Math.min(Math.max(r.rate,.5),60),c=Math.min(Math.max(r.randomness,0),1),o=e*u*2,h=Math.floor(o),l=o-h,g=Math.min(Math.max((u-4)/20,0),1),p=Math.sin(e*u*Je),d=1.2+g*5,a=Math.tanh(p*d)/Math.tanh(d),v=h%2===0?1:-1,b=Math.min(Math.max((u-18)/14,0),1),L=a*(1-b)+v*b,S=qt(h)*2-1,D=qt(h+1)*2-1,w=S+(D-S)*(l*l*(3-2*l)),m=Math.min(Math.max((u-6)/16,0),1);let A=w*(1-m)+S*m;qt(h*17+31)<c*.32&&(A=-1);const F=L*(1-c)+A*c,C=Math.min(Math.max(F*.5+.5,0),1),I=s*t,P=Math.max(0,1-I+C*(I*1.35)),N=n*C*t*xt;i[0]=P,i[1]=Math.cos(N),i[2]=Math.sin(N),i[3]=1}function nr(){return{id:"",center:[0,0],radius:0,rotationDeg:0,tiltDeg:0,arcRadius:.05,arcStartDeg:0,arcEndDeg:30,pullZ:0,fieldCenter:[0,0,0],fieldSize:50,fieldInnerOffset:.5,fieldPower:3,intensity:0}}function or(){return{rings:Array.from({length:me},nr),ringCount:0,ringXform:Array.from({length:me},()=>[1,0,1,0]),interLightGradParams:[0,0,0,0],lightGradArea:[18,.55,0,0],lumAnimParams:[0,0,.08,.35],lumAnimTime:[0,0,0,0],lumInterParams:[0,.08,.35,0],ringLumWave:new Float32Array(me),interRingLumWave:new Float32Array(me),ringFlicker:Array.from({length:me},()=>[1,1,0,0]),fieldA:Array.from({length:me},()=>[0,0,0]),fieldB:Array.from({length:me},()=>[0,0,0]),hasTwinField:!1,particles:new Float32Array(it*4),particleCount:0,trails:new Float32Array(ht*4),trailCount:0,noiseStrength:0,noiseDrift:[0,0],noisePhase:0,mouseMask:[0,0,24,0],mouseTriggerWeights:[0,0,0,0],mouseEffect:[0,0,0,5],fluidTriggerWeight:0,diffractionOpen:0,diffractionOriginWorld:[0,0]}}const Ze=[1,1,0,0];function Kt(r,e,t,i){const{style:s,workingRings:n,shapeShiftAmount:u}=r,c=s.interact,o=Math.max(s.loopDuration,.5),h=e/o,l=Math.min(n.length,me);i.ringCount=l;const g=t.x,p=t.y,d=t.hoverWeight,a=t.clickWeight,v=t.bothWeight,b=t.simTime,L=Math.max(c.residual.radius,3),S=Math.min(t.trails.length,ht);i.trailCount=S;for(let x=0;x<S;x++){const R=t.trails[x],M=x*4;i.trails[M+0]=R[0],i.trails[M+1]=R[1],i.trails[M+2]=R[2],i.trails[M+3]=R[3]}for(let x=0;x<l;x++){const R=n[x],M=i.rings[x];M.id=R.id,M.center[0]=R.center[0],M.center[1]=R.center[1],M.radius=R.radius,M.rotationDeg=R.rotationDeg,M.tiltDeg=R.tiltDeg,M.arcRadius=R.arcRadius,M.arcStartDeg=R.arcStartDeg,M.arcEndDeg=R.arcEndDeg,M.pullZ=R.pullZ,M.fieldCenter[0]=R.fieldCenter[0],M.fieldCenter[1]=R.fieldCenter[1],M.fieldCenter[2]=R.fieldCenter[2],M.fieldSize=R.fieldSize,M.fieldInnerOffset=R.fieldInnerOffset,M.fieldPower=R.fieldPower,M.intensity=R.intensity}if(s.shapeShift&&u>0&&l>0){const x=s.shapeShift;for(let R=0;R<l;R++){const M=l===1?1:R/(l-1);if(Math.abs(M)<1e-6)continue;const _=(h*x.speed+M*x.phaseSpread)*Je,E=Math.cos(_)*u*M,j=Math.sin(_)*u*M;if(Math.abs(E)<1e-6&&Math.abs(j)<1e-6)continue;const Q=i.rings[R];Q.center[0]+=E,Q.center[1]+=j,x.moveField&&(Q.fieldCenter[0]+=E,Q.fieldCenter[1]+=j)}}for(let x=0;x<l;x++){const R=i.rings[x];Ai(0,0,R.rotationDeg*xt,R.tiltDeg*xt,i.ringXform[x])}const D=c.lightGradient;D&&D.amount>.001?(i.interLightGradParams[0]=1,i.interLightGradParams[1]=Math.min(Math.max(D.amount,0),1),i.interLightGradParams[2]=Zt(D.trigger),i.interLightGradParams[3]=0,i.lightGradArea[0]=Math.max(D.interactRadius,2),i.lightGradArea[1]=Math.min(Math.max(D.interactSoftness,.05),1),i.lightGradArea[2]=0,i.lightGradArea[3]=0):(i.interLightGradParams[0]=0,i.interLightGradParams[1]=0,i.interLightGradParams[2]=0,i.interLightGradParams[3]=0);const w=s.luminance;if(i.ringLumWave.fill(0),w&&w.amount>.001){const x=Math.max(w.amount,0),R=Math.max(w.speed,0),M=Math.min(Math.max(w.stagger,0),1);i.lumAnimParams[0]=1,i.lumAnimParams[1]=x,i.lumAnimParams[2]=.08,i.lumAnimParams[3]=.35;for(let _=0;_<l;_++){const E=l>1?_/l*M:0,j=(h*R+E+w.phaseOffset)*Je;i.ringLumWave[_]=.5+.5*Math.sin(j)}}else i.lumAnimParams[0]=0,i.lumAnimParams[1]=0;const m=c.luminance;i.interRingLumWave.fill(0);let A=0;if(m&&m.amount>.001){const x=Math.max(m.amount,0),R=m.mode==="wave"?1:m.mode==="noise"?2:0,M=Math.max(m.speed,0),_=rr(m.trigger,t)/60;if(R===1){const E=Math.min(Math.max(m.stagger,0),1),j=b/o*M+_*.35*(M>.001?1:0)+m.phaseOffset;for(let Q=0;Q<l;Q++){const Z=l>1?Q/l*E:0;i.interRingLumWave[Q]=.5+.5*Math.sin((j+Z)*Je)}}else R===2&&(A=b/o*M*2.5+_*1.5+m.phaseOffset*6);i.lumAnimTime[0]=0,i.lumAnimTime[1]=x,i.lumAnimTime[2]=Zt(m.trigger),i.lumAnimTime[3]=0,i.lumInterParams[0]=R,i.lumInterParams[1]=Math.max(m.noiseScale,.005),i.lumInterParams[2]=Math.min(Math.max(m.noiseContrast,0),.98),i.lumInterParams[3]=A}else i.lumAnimTime[0]=0,i.lumAnimTime[1]=0,i.lumAnimTime[2]=0,i.lumAnimTime[3]=0,i.lumInterParams[0]=0,i.lumInterParams[3]=0;if(c.flicker){const x=Yt(c.flicker.trigger,t);sr(c.flicker,b,x,Ze)}else Ze[0]=1,Ze[1]=1,Ze[2]=0,Ze[3]=0;for(let x=0;x<l;x++){const R=i.ringFlicker[x];R[0]=Ze[0],R[1]=Ze[1],R[2]=Ze[2],R[3]=Ze[3]}if(s.translate){i.hasTwinField=!0;const x=s.translate.directionDeg*xt,R=Math.cos(x),M=Math.sin(x),_=Math.max(s.translate.spacing,20),E=ir(h*Math.max(.25,s.translate.speed)),j=E*_,Q=(E-1)*_;for(let Z=0;Z<l;Z++){const re=i.rings[Z].fieldCenter;i.fieldA[Z][0]=re[0]+R*j,i.fieldA[Z][1]=re[1]+M*j,i.fieldA[Z][2]=re[2],i.fieldB[Z][0]=re[0]+R*Q,i.fieldB[Z][1]=re[1]+M*Q,i.fieldB[Z][2]=re[2]}}else{i.hasTwinField=!1;for(let x=0;x<l;x++){const R=i.rings[x].fieldCenter;i.fieldA[x][0]=R[0],i.fieldA[x][1]=R[1],i.fieldA[x][2]=R[2],i.fieldB[x][0]=0,i.fieldB[x][1]=0,i.fieldB[x][2]=0}}if(s.noise){const x=s.noise.directionDeg*xt;i.noiseStrength=s.noise.strength,i.noiseDrift[0]=Math.cos(x)*s.noise.moveSpeed*e,i.noiseDrift[1]=Math.sin(x)*s.noise.moveSpeed*e,i.noisePhase=s.noise.evolutionSpeed*e}else i.noiseStrength=0,i.noiseDrift[0]=0,i.noiseDrift[1]=0,i.noisePhase=0;let F=0;const C=i.particles,I=s.particles;if(I&&I.strength>0&&l>0){const x=Math.min(Math.max(I.count,1),it),R=Math.max(I.speed,0);for(let M=0;M<x;M++){const _=i.rings[M%l],E=Qe(M*13.7+1.3),j=Qe(M*29.3+5.1),Q=M%2===0?1:-1,Z=E*Je+Q*h*R*Je,re=(j-.5)*2.2,z=F++*4;C[z+0]=_.center[0]+Math.cos(Z)*(_.radius+re),C[z+1]=_.center[1]+Math.sin(Z)*(_.radius+re),C[z+2]=I.radius,C[z+3]=I.strength}}const P=c.particles;if(P&&P.strength>0&&l>0&&F<it){const x=Yt(P.trigger,t);if(x>.004||S>0){const R=ar(P.trigger,t),M=P.trigger==="click",_=it-F,E=Math.min(Math.max(P.count,1),_),j=Math.max(P.speed,0),Q=b/o,Z=Math.max(L*.58,5),re=($,se,ae,he,ge,oe)=>{if(F>=it)return;const le=Qe($*13.7+1.3),ue=Qe($*29.3+5.1),ce=$%2===0?1:-1,Ue=le*Je+ce*Q*j*Je,T=ge*(.45+.45*ue),fe=F++*4;C[fe+0]=se+Math.cos(Ue)*T,C[fe+1]=ae+Math.sin(Ue)*T,C[fe+2]=P.radius,C[fe+3]=P.strength*he*oe};if(x>.004){const $=Math.max(1,Math.min(E,Math.ceil(E*.5))),se=.9+.2*R;for(let ae=0;ae<$;ae++)re(ae,g,p,x,Z,se)}const z=E<=4?3:E<=12?2:1;for(let $=0;$<S&&F<it;$++){const se=t.trails[$];if(M&&se[2]>=0)continue;const ae=$<t.trailIds.length?t.trailIds[$]:$;if(ae%z!==0||se[3]<=.004)continue;const he=Math.max(Math.min(Math.abs(se[2])*.55,Z*1.25),3.5);re(1e3+ae,se[0],se[1],se[3],he,1)}}}i.particleCount=F;const N=c.blur;i.mouseMask[0]=g,i.mouseMask[1]=p,i.mouseMask[2]=L,i.mouseMask[3]=v,i.mouseTriggerWeights[0]=d,i.mouseTriggerWeights[1]=a,i.mouseTriggerWeights[2]=v,i.mouseTriggerWeights[3]=N?Zt(N.trigger):0;const H=Math.max(L*.45,5),k=t.trailIsRing?1:0;if(N){const x=N.mode==="diffuse"?1:-1;i.mouseEffect[0]=N.strength*x,i.mouseEffect[1]=N.strength*.85*x,i.mouseEffect[2]=k,i.mouseEffect[3]=H}else i.mouseEffect[0]=0,i.mouseEffect[1]=0,i.mouseEffect[2]=k,i.mouseEffect[3]=H;i.fluidTriggerWeight=c.viscousFluid?Yt(c.viscousFluid.trigger,t):0,c.diffraction&&t.diffractionOpen>.002?(i.diffractionOpen=t.diffractionOpen,i.diffractionOriginWorld[0]=t.clickOrigin[0],i.diffractionOriginWorld[1]=t.clickOrigin[1]):(i.diffractionOpen=0,i.diffractionOriginWorld[0]=0,i.diffractionOriginWorld[1]=0)}const Tt=Math.PI*.5,Xe=Math.PI,lr=180/Xe,ur=1/240;function Fi(r,e){const t=Math.min(1,Math.max(0,Number.isFinite(r)?r:.8));if(t<.5){const s=t*2,n=1/3+(.5-1/3)*s,u=1/3*(1-s);e[0]=n,e[1]=u,e[2]=1-n,e[3]=1-u;return}const i=t<=.95?t:.95+(t-.95)/.05*.03;e[0]=i,e[1]=0,e[2]=1-i,e[3]=1}const He=[.8,0,.2,1];function jt(r,e=.8,t={y:0,dydx:0}){const i=Math.min(1,Math.max(0,r));if(e<=1e-6)return t.y=i,t.dydx=1,t;Fi(e,He);const s=He[0],n=He[1],u=He[2],c=He[3];let o=0,h=1;for(let v=0;v<36;v++){const b=.5*(o+h),L=1-b;3*L*L*b*s+3*L*b*b*u+b*b*b<i?o=b:h=b}const l=.5*(o+h),g=1-l,p=3*g*g*l*n+3*g*l*l*c+l*l*l,d=3*g*g*s+6*g*l*(u-s)+3*l*l*(1-u),a=3*g*g*n+6*g*l*(c-n)+3*l*l*(1-c);return t.y=p,t.dydx=d>1e-9?a/d:0,t}function bt(r,e=.8){const t=Math.min(1,Math.max(0,r));if(e<=1e-6)return t;Fi(e,He);const i=He[0],s=He[1],n=He[2],u=He[3];let c=0,o=1;for(let g=0;g<36;g++){const p=.5*(c+o),d=1-p;3*d*d*p*s+3*d*p*p*u+p*p*p<t?c=p:o=p}const h=.5*(c+o),l=1-h;return 3*l*l*h*i+3*l*h*h*n+h*h*h}function cr(r){const e=(r%1+1)%1;return e<.5?e*Xe:(e-1)*Xe}function Rt(r){const e=Math.min(Tt-1e-6,Math.max(-Tt,r));return e>=0?e/Xe:1+e/Xe}class hr{constructor(e={}){f(this,"elementCount"),f(this,"cycleDurationSec"),f(this,"easeInfluence"),f(this,"holdDamping"),f(this,"holdPullStiffness"),f(this,"snapGuardStartRad",70*Xe/180),f(this,"snapGuardWallRad",86.5*Xe/180),f(this,"snapGuardStrength",48),f(this,"resumeBlendRate"),f(this,"minForwardResumeOmega",.085),f(this,"activeIndex",0),f(this,"mode","auto"),f(this,"phase",0),f(this,"theta",0),f(this,"omega",0),f(this,"snapCount",0),f(this,"isHeld",!1),f(this,"easeScratch",{y:0,dydx:0}),f(this,"snapshot",{activeIndex:0,phase:0,theta:0,thetaDeg:0,omega:0,mode:"auto",isHeld:!1,didSnap:!1,snapCount:0,uprightFactor:1}),this.elementCount=Math.max(1,e.elementCount??3),this.cycleDurationSec=Math.max(1,e.cycleDurationSec??4.4),this.easeInfluence=Math.min(1,Math.max(0,e.easeInfluence??.8)),this.holdDamping=e.holdDamping??2.7,this.holdPullStiffness=e.holdPullStiffness??1.85,this.resumeBlendRate=e.resumeBlendRate??6}setElementCount(e,t=!1){this.elementCount=Math.max(1,e),(t||this.activeIndex>=this.elementCount)&&this.reset()}reset(){this.activeIndex=0,this.mode="auto",this.phase=0,this.theta=0,this.omega=0,this.isHeld=!1}getCurveOmegaAtPhase(e){return jt(e,this.easeInfluence,this.easeScratch),this.easeScratch.dydx*Xe/this.cycleDurationSec}press(){this.isHeld||(this.isHeld=!0,this.mode="held")}release(){this.isHeld&&(this.isHeld=!1,this.mode="resuming")}step(e){const t=Math.min(Math.max(e,0),.1);let i=!1;if(t>0)if(this.mode==="auto")i=this.stepAuto(t);else{const s=Math.max(1,Math.ceil(t/ur)),n=t/s;for(let u=0;u<s;u++)this.mode==="held"?this.substepHeld(n):this.mode==="resuming"?this.substepResuming(n)&&(i=!0):this.stepAuto(n)&&(i=!0)}return this.getSnapshot(i)}stepAuto(e){const t=this.phase;let i=t+e/this.cycleDurationSec,s=!1;for(;i>=1;)t<.5&&(this.activeIndex=(this.activeIndex+1)%this.elementCount,this.snapCount+=1,s=!0),i-=1;return!s&&t<.5&&i>=.5&&(this.activeIndex=(this.activeIndex+1)%this.elementCount,this.snapCount+=1,s=!0),this.phase=i,jt(this.phase,this.easeInfluence,this.easeScratch),this.theta=cr(this.easeScratch.y),this.omega=this.easeScratch.dydx*Xe/this.cycleDurationSec,s}substepHeld(e){let t=-this.holdPullStiffness*this.theta-this.holdDamping*this.omega;if(this.theta>this.snapGuardStartRad&&this.omega>0){const i=Math.max(1e-4,this.snapGuardWallRad-this.snapGuardStartRad),s=Math.min(1,(this.theta-this.snapGuardStartRad)/i);t-=this.snapGuardStrength*s*s*(1+this.omega*1.6)}if(this.theta<-this.snapGuardStartRad&&this.omega<0){const i=Math.max(1e-4,this.snapGuardWallRad-this.snapGuardStartRad),s=Math.min(1,(-this.theta-this.snapGuardStartRad)/i);t+=this.snapGuardStrength*s*s*(1+-this.omega*1.6)}this.omega+=t*e,this.theta+=this.omega*e,this.theta>this.snapGuardWallRad?(this.theta=this.snapGuardWallRad,this.omega>0&&(this.omega=0)):this.theta<-this.snapGuardWallRad&&(this.theta=-this.snapGuardWallRad,this.omega<0&&(this.omega=0))}substepResuming(e){const t=bt(Rt(this.theta),this.easeInfluence),i=this.getCurveOmegaAtPhase(t),s=this.theta>=-.02&&this.theta<.04?Math.max(i,this.minForwardResumeOmega):Math.max(i,.04),n=1-Math.exp(-this.resumeBlendRate*e);if(this.omega+=(s-this.omega)*n,this.theta+=this.omega*e,this.theta>=Tt)return this.theta-=Xe,this.activeIndex=(this.activeIndex+1)%this.elementCount,this.snapCount+=1,this.phase=bt(Rt(this.theta),this.easeInfluence),this.mode="auto",!0;this.theta<-Tt&&(this.theta=-Tt,this.omega<0&&(this.omega=0));const u=bt(Rt(this.theta),this.easeInfluence),c=this.getCurveOmegaAtPhase(u);return this.omega>0&&c>=this.minForwardResumeOmega*.9&&Math.abs(this.omega-c)<.035&&(this.phase=u,this.mode="auto"),!1}getSnapshot(e=!1){const t=this.snapshot;return t.activeIndex=this.activeIndex,t.phase=this.mode==="auto"?this.phase:bt(Rt(this.theta),this.easeInfluence),t.theta=this.theta,t.thetaDeg=this.theta*lr,t.omega=this.omega,t.mode=this.mode,t.isHeld=this.isHeld,t.didSnap=e,t.snapCount=this.snapCount,t.uprightFactor=Math.abs(Math.cos(this.theta)),t}}const at="http://www.w3.org/2000/svg",fr=Math.PI/180,Pi="#FFFFFF",Et="'Google Sans Flex', 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, sans-serif",Lt="500",dt=192,wi=95.9915,dr=95.9961,Ci=6.98364,Qt=227.419,Si=160,Ei=128,Li=.716,Di=-7.955,Ii=-.0336,mr=.0475,gr="M165.715 86.5662C152 80.6623 140 72.5629 129.71 62.278C119.425 51.9931 111.325 39.9881 105.421 26.2731C103.155 21.0169 101.334 15.6139 99.9375 10.0743C99.4822 8.26315 97.8583 6.98828 95.9915 6.98828C94.1247 6.98828 92.5008 8.26315 92.0455 10.0743C90.6492 15.6139 88.828 21.0118 86.5615 26.2731C80.6577 39.9881 72.5583 51.9931 62.2733 62.278C51.9884 72.5629 39.9834 80.6623 26.2685 86.5662C21.0122 88.8326 15.6092 90.6538 10.0696 92.0501C8.25851 92.5054 6.98364 94.1294 6.98364 95.9961C6.98364 97.8629 8.25851 99.4868 10.0696 99.9421C15.6092 101.338 21.0072 103.16 26.2685 105.426C39.9834 111.33 51.9834 119.429 62.2733 129.714C72.5633 139.999 80.6577 152.004 86.5615 165.719C88.828 170.975 90.6492 176.378 92.0455 181.918C92.5008 183.729 94.1247 185.004 95.9915 185.004C97.8583 185.004 99.4822 183.729 99.9375 181.918C101.334 176.378 103.155 170.98 105.421 165.719C111.325 152.004 119.425 140.004 129.71 129.714C139.995 119.429 152 111.33 165.715 105.426C170.971 103.16 176.374 101.338 181.913 99.9421C183.725 99.4868 184.999 97.8629 184.999 95.9961C184.999 94.1294 183.725 92.5054 181.913 92.0501C176.374 90.6538 170.976 88.8326 165.715 86.5662Z";function ki(r,e){return e==="none"?null:e==="brand"?"Gemini":r.name?`Gemini ${r.name}`:"Gemini"}function pr(r){const e=[],t=/\S+/g;let i;for(;(i=t.exec(r))!==null;)e.push({text:i[0],start:i.index});return e}function vr(r,e,t,i){if(!e)return 0;const s=r.measureText(e).width;return i?s:s+e.length*t}function _i(r,e){if(!e)return 0;r.textContent=e;const t=r.getComputedTextLength();return Number.isFinite(t)&&t>0?t:0}function xr(r,e,t){const i=Ei/Li,s=Ii*i,n=pr(r);if(!e){const m=i*.5,A=Qt+Di,F=Qt+r.length*m;return{viewBoxWidth:Math.max(dt,F+Ci),viewBoxHeight:dt,fontSize192:i,letterSpacing192:s,textBaselineY192:Si,words:n.map(C=>({text:C.text,x192:A+C.start*m}))}}const u=typeof e.letterSpacing=="string";e.save(),e.textBaseline="alphabetic",e.textAlign="left";const c=200;e.font=`${Lt} ${c}px ${Et}`,u&&(e.letterSpacing="0px");const o=e.measureText("N"),h=typeof o.actualBoundingBoxAscent=="number"&&o.actualBoundingBoxAscent>0?o.actualBoundingBoxAscent/c:Li,l=Ei/h,g=Ii*l;e.font=`${Lt} ${l}px ${Et}`,u&&(e.letterSpacing=`${g.toFixed(4)}px`);const p=e.measureText(r);t&&(t.setAttribute("font-family",Et),t.setAttribute("font-size",l.toFixed(3)),t.setAttribute("font-weight",Lt),t.setAttribute("letter-spacing",`${g.toFixed(3)}px`),t.setAttribute("text-rendering","geometricPrecision"));const d=typeof p.actualBoundingBoxLeft=="number"&&Number.isFinite(p.actualBoundingBoxLeft)?p.actualBoundingBoxLeft:Di,a=typeof p.actualBoundingBoxRight=="number"&&p.actualBoundingBoxRight>0?p.actualBoundingBoxRight:p.width,v=t?_i(t,r):0,b=v>0?Math.max(0,v-(u?p.width-a:0)):u?a:a+Math.max(0,r.length-1)*g,L=Qt+d,S=L+b,D=Math.max(dt,S+Ci),w=n.map(m=>{const A=r.slice(0,m.start),F=t&&A?_i(t,A):0,C=F>0?F:vr(e,A,g,u);return{text:m.text,x192:L+C}});return e.restore(),{viewBoxWidth:D,viewBoxHeight:dt,fontSize192:l,letterSpacing192:g,textBaselineY192:Si,words:w}}const rt=new Map;let Bi="";const Tr=64;function br(){if(typeof document>"u"||!document.fonts)return"none";let r=0;for(const e of document.fonts)e.status==="loaded"&&(r+=1);return`${document.fonts.size}:${r}`}function Ui(r,e){const t=br();t!==Bi&&(rt.clear(),Bi=t);const i=new Array(r.length),s=[];for(let o=0;o<r.length;o++){const h=`${e.isConnected?"c":"d"}|${r[o]}`,l=rt.get(h);l?i[o]=l:s.push(o)}if(s.length===0)return i;const n=document.createElement("div");n.className="ion-logo-measure",n.setAttribute("aria-hidden","true");const u=document.createElement("canvas");u.width=16,u.height=16,n.appendChild(u);let c=null;if(e.isConnected){const o=document.createElementNS(at,"svg");c=document.createElementNS(at,"text"),o.appendChild(c),n.appendChild(o),e.appendChild(n)}try{const o=u.getContext("2d");for(let h=0;h<s.length;h++){const l=s[h],g=r[l],p=`${e.isConnected?"c":"d"}|${g}`;let d=rt.get(p);if(!d){if(d=xr(g,o,c),rt.size>=Tr){const a=rt.keys().next().value;a!==void 0&&rt.delete(a)}rt.set(p,d)}i[l]=d}return i}finally{n.remove(),u.width=0,u.height=0}}function Rr(r){const e=document.createElementNS(at,"svg");e.setAttribute("viewBox",`0 0 ${r.viewBoxWidth.toFixed(3)} ${r.viewBoxHeight}`),e.setAttribute("overflow","visible"),e.setAttribute("fill","none");const t=document.createElementNS(at,"g");t.setAttribute("class","ion-logo-spark");const i=document.createElementNS(at,"path");return i.setAttribute("d",gr),i.setAttribute("fill",Pi),t.appendChild(i),e.appendChild(t),{svg:e,group:t}}function Mr(r,e){const t=document.createElementNS(at,"svg");t.setAttribute("viewBox",`0 0 ${e.viewBoxWidth.toFixed(3)} ${e.viewBoxHeight}`),t.setAttribute("overflow","visible"),t.setAttribute("fill","none");const i=document.createElementNS(at,"text");return i.setAttribute("x",r.x192.toFixed(3)),i.setAttribute("y",String(e.textBaselineY192)),i.setAttribute("fill",Pi),i.setAttribute("font-family",Et),i.setAttribute("font-size",e.fontSize192.toFixed(3)),i.setAttribute("font-weight",Lt),i.setAttribute("letter-spacing",`${e.letterSpacing192.toFixed(3)}px`),i.setAttribute("text-rendering","geometricPrecision"),i.textContent=r.text,t.appendChild(i),t}const yr={y:0,dydx:0};function Oi(r,e,t,i,s,n){const u=t.length;if(u===0){n.isActive=!1,n.slidePx=0,n.sparkRotateDeg=0;return}const c=r<.5,o=Math.min(.49,Math.max(.02,i)),h=.5-o,l=.5+o;let g;if(r<=h)g=0;else if(r>=l)g=1;else{const b=.5+(r-.5)/(2*o);g=jt(b,s,yr).y}if(c&&g<=1e-6||!c&&g>=1-1e-6){n.isActive=!1,n.slidePx=0,n.sparkRotateDeg=0;return}const p=t[e]??0;let d,a;if(c){const b=(e+1)%u;d=(t[b]??p)-p,a=g*d}else{const b=(e-1+u)%u,L=t[b]??p;d=p-L,a=-(1-g)*d}const v=d<0?-1:1;n.isActive=!0,n.slidePx=a,n.sparkRotateDeg=v*g*90}class Ar{constructor(e,t,i,s={}){f(this,"container"),f(this,"easeInfluence"),f(this,"sparkEase"),f(this,"wordmarkEase"),f(this,"halfWindow"),f(this,"disposed",!1),f(this,"cssW",1),f(this,"cssH",1),f(this,"activeIndex",0),f(this,"lastThetaDeg",0),f(this,"lastPhase",0),f(this,"lockupMode","full"),f(this,"slots",[]),f(this,"items",[]),f(this,"sparkRestOffsets",[]),f(this,"maxWords",0),f(this,"sparkScratch",{isActive:!1,slidePx:0,sparkRotateDeg:0}),f(this,"wordScratch",{isActive:!1,slidePx:0,sparkRotateDeg:0}),this.container=e,this.easeInfluence=s.easeInfluence??.8,this.sparkEase=s.sparkEase??.85,this.wordmarkEase=s.wordmarkEase??.95,this.halfWindow=s.sparkSpinHalfWindow??.1,this.setSlots(t,i)}setSlots(e,t){this.disposed||(this.slots=e,this.lockupMode=t,this.activeIndex=Math.min(this.activeIndex,Math.max(0,e.length-1)),this.rebuildDom(),this.applyDimensions(),this.update(this.activeIndex,this.lastThetaDeg,this.lastPhase,!0))}remeasure(){if(this.disposed||this.items.length===0)return;const e=this.items.map(s=>s.text),t=Ui(e,this.container);let i=!1;for(let s=0;s<this.items.length;s++)if(Math.abs(this.items[s].layout.viewBoxWidth-t[s].viewBoxWidth)>.05){i=!0;break}i&&(this.rebuildDomWithLayouts(e,t),this.applyDimensions(),this.update(this.activeIndex,this.lastThetaDeg,this.lastPhase,!0))}rebuildDom(){if(this.lockupMode==="none"){this.container.replaceChildren(),this.items=[],this.sparkRestOffsets=[],this.maxWords=0;return}const e=this.slots.map(i=>ki(i,this.lockupMode)??"Gemini"),t=Ui(e,this.container);this.rebuildDomWithLayouts(e,t)}rebuildDomWithLayouts(e,t){this.container.replaceChildren(),this.items=[],this.sparkRestOffsets=new Array(e.length).fill(0);let i=0;for(let s=0;s<e.length;s++){const n=e[s],u=t[s],c=document.createElement("div");c.className="ion-logo-lockup";const o=s===this.activeIndex,h=document.createElement("div");h.className="ion-logo-part ion-logo-part-spark",h.style.visibility=o?"visible":"hidden",h.style.transform="translate3d(0px, 0px, 0px)";const{svg:l,group:g}=Rr(u);h.appendChild(l),c.appendChild(h);const p={el:h,sparkGroup:g,visible:o,animating:!1,lastTransformStr:"translate3d(0px, 0px, 0px)",lastSparkTransformStr:""},d=u.words.map(a=>{const v=document.createElement("div");return v.className="ion-logo-part ion-logo-part-word",v.style.visibility=o?"visible":"hidden",v.style.transform="translate3d(0px, 0px, 0px)",v.appendChild(Mr(a,u)),c.appendChild(v),{el:v,sparkGroup:null,visible:o,animating:!1,lastTransformStr:"translate3d(0px, 0px, 0px)",lastSparkTransformStr:""}});d.length>i&&(i=d.length),this.container.appendChild(c),this.items.push({el:c,text:n,layout:u,sparkPart:p,wordParts:d})}this.maxWords=i}applyDimensions(){const e=Math.sqrt(this.cssW*this.cssH)*mr,t=e*(wi/dt);for(let i=0;i<this.items.length;i++){const s=this.items[i],n=e*(s.layout.viewBoxWidth/dt),u=e;this.sparkRestOffsets[i]=-n*.5+t,s.el.style.width=`${n.toFixed(2)}px`,s.el.style.height=`${u.toFixed(2)}px`}}resize(e,t){this.disposed||(this.cssW=Math.max(1,e||1),this.cssH=Math.max(1,t||1),this.items.length!==0&&(this.applyDimensions(),this.update(this.activeIndex,this.lastThetaDeg,this.lastPhase,!0)))}setPartAnimating(e,t){e.animating!==t&&(e.animating=t,e.el.classList.toggle("is-animating",t))}applyPartTransform(e,t,i,s){const n=t.isActive||s&&Math.abs(t.sparkRotateDeg)>1e-4;this.setPartAnimating(e,n);const u=t.isActive?`translate3d(${t.slidePx.toFixed(3)}px, 0px, 0px)`:"translate3d(0px, 0px, 0px)";if((i||e.lastTransformStr!==u)&&(e.lastTransformStr=u,e.el.style.transform=u),s&&e.sparkGroup){const c=Math.abs(t.sparkRotateDeg)>1e-4?`rotate(${t.sparkRotateDeg.toFixed(3)} ${wi} ${dr})`:"";(i||e.lastSparkTransformStr!==c)&&(e.lastSparkTransformStr=c,c?e.sparkGroup.setAttribute("transform",c):e.sparkGroup.removeAttribute("transform"))}}update(e,t,i,s=!1){if(this.disposed||this.items.length===0)return;this.activeIndex=e,this.lastThetaDeg=t;const n=typeof i=="number"&&Number.isFinite(i)?i:bt(Rt(t*fr),this.easeInfluence);this.lastPhase=n,Oi(n,e,this.sparkRestOffsets,this.halfWindow,this.sparkEase,this.sparkScratch),Oi(n,e,this.sparkRestOffsets,this.halfWindow,this.wordmarkEase,this.wordScratch);for(let u=0;u<this.items.length;u++){const c=this.items[u],o=u===e,h=c.sparkPart;h&&(h.visible!==o&&(h.visible=o,h.el.style.visibility=o?"visible":"hidden"),o?this.applyPartTransform(h,this.sparkScratch,s,!0):this.setPartAnimating(h,!1));for(let l=0;l<this.maxWords;l++){const g=c.wordParts[l];g&&(g.visible!==o&&(g.visible=o,g.el.style.visibility=o?"visible":"hidden"),o?this.applyPartTransform(g,this.wordScratch,s,!1):this.setPartAnimating(g,!1))}}}dispose(){this.disposed||(this.disposed=!0,this.items=[],this.sparkRestOffsets=[],this.container.replaceChildren())}}const Fr="",Pr=512,wr=256,Wi=me,Jt=4,Mt=.05,ei=0,Ni=30,zi=[.0694318442,.3300094782,.6699905218,.9305681558],Cr=[.1739274226,.3260725774,.3260725774,.1739274226],Gi=[0,.1739274226,.5,.8260725774,1],Xi=Math.PI/180,ti=ei*Xi,Hi=Ni*Xi,$i=Hi-ti,Sr=Mt*$i,Vi=.5*(ti+Hi),Er=Math.sin(Vi),Lr=Math.cos(Vi),et=zi.map(r=>ti+$i*r),Dt=.8,qi=Math.max(Dt*Dt,.0025),Zi=qi*qi,Dr=(Zi-1)*.5,Yi=(Dt+1)*(Dt+1)*.125,Ir=1-Yi,kr=xi*Ti*Zi*.25/Math.PI,_r=(1-Ti*xi)*Ya[0]/Math.PI,ii=12,ai=3,Br=wt[0]*wt[1]/(ii*ai),Ki=Math.min(Math.max(ja,.05),1),ji=Math.max((1/(Ki*Ki)-1)*1.2,0),Ur=(ji+2)*.5,Or=Ka*2,Qi=1+.15*2.1333,Wr=.48-.48*Qi,ri=48;function X(r){const e=r.toPrecision(9);return e.includes(".")||e.includes("e")||e.includes("E")?e:`${e}.0`}const Ji=`
const float ARC_R = ${X(Mt)};
const float STRIP_WIDTH = ${X(Sr)};
const float SIN_MID_ARC = ${X(Er)};
const float COS_MID_ARC = ${X(Lr)};
const vec4 SC03 = vec4(${X(Math.sin(et[0]))}, ${X(Math.cos(et[0]))}, ${X(Math.sin(et[3]))}, ${X(Math.cos(et[3]))});
const vec4 SC12 = vec4(${X(Math.sin(et[1]))}, ${X(Math.cos(et[1]))}, ${X(Math.sin(et[2]))}, ${X(Math.cos(et[2]))});
`,Nr=`
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`,zr=`
float ellipseHalfClosestQ1(float ax, float lySigned, float R, float invR, float ry, float sy) {
  float e2R = R - ry * sy;
  float cB = min(ax * invR, 1.0);
  float sB = sqrt(max(1.0 - cB * cB, 0.0));
  float ct;
  float st;
  if (lySigned >= 0.0) {
    float hP2 = ax * ax * sy * sy + lySigned * lySigned;
    float invHP = (hP2 > 1e-12) ? inversesqrt(hP2) : 0.0;
    float cP = (hP2 > 1e-12) ? (ax * sy * invHP) : 0.0;
    float sP = (hP2 > 1e-12) ? (lySigned * invHP) : 1.0;
    vec2 eP = vec2(R * cP - ax, ry * sP - lySigned);
    vec2 eB = vec2(R * cB - ax, ry * sB - lySigned);
    bool useB = dot(eB, eB) < dot(eP, eP);
    ct = useB ? cB : cP;
    st = useB ? sB : sP;
  } else {
    vec2 eTip = vec2(R - ax, -lySigned);
    vec2 eB = vec2(R * cB - ax, ry * sB - lySigned);
    bool useB = dot(eB, eB) < dot(eTip, eTip);
    ct = useB ? cB : 1.0;
    st = useB ? sB : 0.0;
  }
  float g = ax * st - sy * lySigned * ct - e2R * st * ct;
  float gp = ax * ct + sy * lySigned * st - e2R * (ct * ct - st * st);
  float th0 = atan(st, ct);
  float stepT = (gp > 1e-3) ? clamp(g / gp, -0.5, 0.5) : (sign(g) * 0.25);
  float th = clamp(th0 - stepT, 0.0, PI * 0.5);
  if (sy < 0.5) {
    float c1 = cos(th);
    float s1 = sin(th);
    float g1 = ax * s1 - sy * lySigned * c1 - e2R * s1 * c1;
    float gp1 = ax * c1 + sy * lySigned * s1 - e2R * (c1 * c1 - s1 * s1);
    float step1 = (gp1 > 1e-3) ? clamp(g1 / gp1, -0.5, 0.5) : (sign(g1) * 0.2);
    float th2 = clamp(th - step1, 0.0, PI * 0.5);
    float c2 = cos(th2);
    float s2 = sin(th2);
    vec2 d0 = vec2(R * ct - ax, ry * st - lySigned);
    vec2 d1 = vec2(R * c1 - ax, ry * s1 - lySigned);
    vec2 d2 = vec2(R * c2 - ax, ry * s2 - lySigned);
    float e0 = dot(d0, d0);
    float e1 = dot(d1, d1);
    float e2 = dot(d2, d2);
    th = (e2 < e1 && e2 < e0) ? th2 : ((e1 < e0) ? th : th0);
  }
  return th;
}
`,ea=`
const float BACKDROP_Z = 0.1;
const float PBR_A2_MINUS_1_HALF = ${X(Dr)};
const float PBR_K = ${X(Yi)};
const float PBR_ONE_MINUS_K = ${X(Ir)};
const float PBR_SPEC_NUM = ${X(kr)};
const float PBR_BASE_DIFF = ${X(_r)};

float makeSpecF0Scale(float NdotV) {
  return PBR_SPEC_NUM / (NdotV * PBR_ONE_MINUS_K + PBR_K);
}

float evalOpenPBR(vec3 V, vec3 L, float NdotL, float specF0Scale) {
  float onePlusVL = max(1.0 + dot(V, L), 1e-5);
  float vzPlusLz = V.z + L.z;
  float numD = (vzPlusLz * vzPlusLz) * PBR_A2_MINUS_1_HALF + onePlusVL;
  float t2 = onePlusVL * onePlusVL;
  float spec = (specF0Scale * t2) / ((numD * numD + 3.1830989e-8 * t2) * (NdotL * PBR_ONE_MINUS_K + PBR_K));
  return PBR_BASE_DIFF + spec;
}
`,si=`
const float SHAPER_K = 1024.0;
const float INV_SHAPER_DENOM = ${X(1/20.000001375861)};
const float LUT_SCALE = ${X((ri-1)/ri)};
const float LUT_BIAS = ${X(.5/ri)};
const float RS_CONTRAST_SLOPE = ${X(Qi)};
const float RS_CONTRAST_BIAS = ${X(Wr)};

vec3 applyAces2Lut(vec3 acescg) {
  vec3 u = clamp(log2(max(acescg, vec3(0.0)) * SHAPER_K + 1.0) * INV_SHAPER_DENOM, 0.0, 1.0);
  return textureLod(uAcesLut, u * LUT_SCALE + LUT_BIAS, 0.0).rgb;
}

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec3 applyDisplay(vec3 acescg, vec2 fragCoord) {
  vec3 srgb = clamp(applyAces2Lut(acescg), 0.0, 1.0);
  float tri = (ign(fragCoord) + ign(fragCoord + vec2(17.0, 31.0))) - 1.0;
  return clamp(srgb + (tri * (1.0 / 255.0)), 0.0, 1.0);
}
`,Gr=`#version 300 es
precision highp float;

out vec2 vUv;

void main() {
  vec2 pos = vec2(
    float((gl_VertexID & 1) << 2) - 1.0,
    float((gl_VertexID & 2) << 1) - 1.0
  );
  vUv = pos * 0.5 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;function Xr(r){return`#version 300 es
precision highp float;

#define MAX_RINGS ${me}
#define MAX_PARTICLES ${it}
#define MAX_TRAILS ${ht}
#define TWO_PI 6.28318530718
const float SCALAR_MULTIPLIER = ${X(Qa)};

out vec4 fragColor;

uniform int uRingCount;
uniform vec4 uRingGeom[MAX_RINGS];
uniform vec4 uRingXform[MAX_RINGS];
uniform vec4 uRingField[MAX_RINGS];
uniform vec4 uRingField2[MAX_RINGS];
uniform vec4 uRingFieldB[MAX_RINGS];
uniform int uHasTwinField;
uniform vec4 uRingExtra[MAX_RINGS];

uniform vec2 uNoiseParams;
uniform vec4 uNoiseAnim;

uniform int uParticleCount;
uniform vec4 uParticles[MAX_PARTICLES];

uniform vec4 uMouseMask;
uniform vec4 uMouseTriggerWeights;
uniform vec4 uMouseEffect;
uniform int uTrailCount;
uniform vec4 uTrails[MAX_TRAILS];

uniform vec4 uInterLightGradParams;
uniform vec4 uLightGradArea;
uniform vec4 uLumAnimParams;
uniform vec4 uLumAnimTime;
uniform vec4 uLumInterParams;

${Nr}

float evalSphereFromD2(float d2, float rOut, float r2, float span, float power) {
  if (d2 >= r2) return 0.0;
  float t = (rOut - sqrt(d2)) / span;
  if (t <= 0.0) return 0.0;
  if (t >= 1.0) return 1.0;
  if (abs(power - 3.0) < 1e-4) return t * t * t;
  if (abs(power - 4.0) < 1e-4) { float t2 = t * t; return t2 * t2; }
  if (abs(power - 2.0) < 1e-4) return t * t;
  return pow(t, max(power, 0.01));
}

float evalSingleSphere(vec2 xy, vec3 fCenter, float outerR, float innerOff, float power) {
  vec3 dv = vec3(xy, 0.0) - fCenter;
  float rOut = max(outerR, 1e-4);
  float r2 = rOut * rOut;
  float d2 = dot(dv, dv);
  if (d2 >= r2) return 0.0;
  float span = max(rOut * (1.0 - clamp(innerOff, 0.0, 0.999)), 1e-4);
  return evalSphereFromD2(d2, rOut, r2, span, power);
}

float evalPeriodicSphereTrain(
  vec2 xy,
  vec3 baseCenter,
  vec2 stepVec,
  float outerR,
  float innerOff,
  float power
) {
  float spacing = length(stepVec);
  if (spacing < 1e-3) {
    return evalSingleSphere(xy, baseCenter, outerR, innerOff, power);
  }
  vec2 dir = stepVec / spacing;
  vec2 rel = xy - baseCenter.xy;
  float u = dot(rel, dir);
  vec2 perp = rel - u * dir;
  float dPerp2 = dot(perp, perp) + baseCenter.z * baseCenter.z;

  float kNearest = floor(u / spacing + 0.5);
  float u0 = u - kNearest * spacing;

  float rOut = max(outerR, 1e-4);
  float r2 = rOut * rOut;
  if (dPerp2 >= r2) return 0.0;

  float h = sqrt(max(r2 - dPerp2, 0.0));
  float span = max(rOut * (1.0 - clamp(innerOff, 0.0, 0.999)), 1e-4);

  float invProd = 1.0 - evalSphereFromD2(u0 * u0 + dPerp2, rOut, r2, span, power);
  if (invProd <= 1e-6) return 1.0;

  for (int m = 1; m <= 16; m++) {
    float mOff = float(m) * spacing;
    if (mOff - abs(u0) >= h) break;
    float duP = u0 - mOff;
    float d2P = duP * duP + dPerp2;
    if (d2P < r2) {
      invProd *= (1.0 - evalSphereFromD2(d2P, rOut, r2, span, power));
      if (invProd <= 1e-6) return 1.0;
    }
    float duM = u0 + mOff;
    float d2M = duM * duM + dPerp2;
    if (d2M < r2) {
      invProd *= (1.0 - evalSphereFromD2(d2M, rOut, r2, span, power));
      if (invProd <= 1e-6) return 1.0;
    }
  }
  return 1.0 - invProd;
}

float evalTrailMask(vec2 xy, int trigMode) {
  float trailMask = 0.0;
  bool isRing = uMouseEffect.z > 0.5;
  float bandW = max(uMouseEffect.w, 3.0);
  for (int t = 0; t < MAX_TRAILS; t++) {
    if (t >= uTrailCount) break;
    vec4 tr = uTrails[t];
    bool trIsClick = tr.z < 0.0;
    if (trigMode == 1 && !trIsClick) continue;
    float trRad = abs(tr.z);
    vec2 tdv = xy - tr.xy;
    if (isRing) {
      float d = length(tdv);
      float rDist = abs(d - trRad);
      if (rDist < bandW) {
        float rt = 1.0 - rDist / bandW;
        float rf = rt * rt * (3.0 - 2.0 * rt);
        trailMask = 1.0 - (1.0 - trailMask) * (1.0 - rf * tr.w);
      }
    } else {
      float tr2 = trRad * trRad;
      float td2 = dot(tdv, tdv);
      if (td2 < tr2) {
        float tt = 1.0 - sqrt(td2) / max(trRad, 0.01);
        float tf = tt * tt * (3.0 - 2.0 * tt);
        trailMask = 1.0 - (1.0 - trailMask) * (1.0 - tf * tr.w);
      }
    }
  }
  return trailMask;
}

float evalInteractMasks(vec2 xy, int trigMode, out float outDirect, out float outTrail) {
  float mW = (trigMode == 1)
    ? uMouseTriggerWeights.y
    : (trigMode == 2)
      ? uMouseTriggerWeights.z
      : uMouseTriggerWeights.x;

  float directMask = 0.0;
  if (mW > 0.001) {
    vec2 mdv = xy - uMouseMask.xy;
    float r2 = uMouseMask.z * uMouseMask.z;
    float d2 = dot(mdv, mdv);
    if (d2 < r2) {
      float mt = 1.0 - sqrt(d2) / max(uMouseMask.z, 0.01);
      directMask = mt * mt * (3.0 - 2.0 * mt) * mW;
    }
  }

  float trailMask = (uTrailCount > 0) ? evalTrailMask(xy, trigMode) : 0.0;
  outDirect = directMask;
  outTrail = trailMask;
  return 1.0 - (1.0 - directMask) * (1.0 - trailMask);
}

vec2 evalFieldZW(vec2 xy, vec4 f1, vec4 f2, vec3 fB, float pullZ) {
  float w;
  if (uHasTwinField == 1) {
    w = evalPeriodicSphereTrain(xy, f1.xyz, f1.xy - fB.xy, f1.w, f2.x, f2.y);
  } else {
    w = evalSingleSphere(xy, f1.xyz, f1.w, f2.x, f2.y);
  }

  if (uNoiseParams.x > 0.5 && uNoiseAnim.x > 0.001) {
    vec3 p = vec3((xy - uNoiseAnim.yz) * uNoiseParams.y, uNoiseAnim.w);
    w += (snoise(p) * 0.5 + 0.5) * uNoiseAnim.x;
  }

  if (uParticleCount > 0) {
    for (int p = 0; p < MAX_PARTICLES; p++) {
      if (p >= uParticleCount) break;
      vec4 pt = uParticles[p];
      vec2 pdv = xy - pt.xy;
      float pr2 = pt.z * pt.z;
      float pd2 = dot(pdv, pdv);
      if (pd2 < pr2) {
        float falloff = 1.0 - sqrt(pd2) / max(pt.z, 0.01);
        falloff = falloff * falloff * (3.0 - 2.0 * falloff);
        w += falloff * pt.w;
      }
    }
  }

  if ((uMouseTriggerWeights.z > 0.001 || uTrailCount > 0) &&
      (abs(uMouseEffect.x) > 0.001 || abs(uMouseEffect.y) > 0.001)) {
    float bD, bT;
    evalInteractMasks(xy, int(uMouseTriggerWeights.w + 0.5), bD, bT);
    w += bD * uMouseEffect.x + bT * uMouseEffect.y;
  }

  float wOut = max(w, 0.0);
  if (wOut > 1.0) {
    float ex = (wOut - 1.0) / 0.48;
    float e2 = exp(-2.0 * ex);
    wOut = 1.0 + 0.48 * ((1.0 - e2) / (1.0 + e2));
  }
  return vec2(pullZ * wOut, wOut);
}

void main() {
  int idx = int(gl_FragCoord.y);
  if (idx < 0 || idx >= uRingCount) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 geom = uRingGeom[idx];
  vec4 xform = uRingXform[idx];
  vec4 fld1 = uRingField[idx];
  vec4 fld2 = uRingField2[idx];
  vec3 fldB = uRingFieldB[idx].xyz;

  vec2 center = geom.xy;
  float R = geom.z;
  float ry = geom.w;
  float pullZ = fldB.z;
  vec2 uAxis = xform.xy;
  vec2 vAxis = vec2(-uAxis.y, uAxis.x);

  float theta = (gl_FragCoord.x * ${X(1/r)}) * TWO_PI;
  vec2 pXY = center + (R * cos(theta)) * uAxis + (ry * sin(theta)) * vAxis;

  vec2 zwField = evalFieldZW(pXY, fld1, fld2, vec3(fldB.xy, uRingFieldB[idx].w), pullZ);
  float z = zwField.x;
  float fieldWeight = zwField.y;

  vec4 rExtra = uRingExtra[idx];
  float lumBoost = 0.0;
  if (uLumAnimParams.x > 0.5 && uLumAnimParams.y > 0.001) {
    lumBoost += rExtra.z * uLumAnimParams.y;
  }
  if ((uMouseTriggerWeights.z > 0.001 || uTrailCount > 0) && uLumAnimTime.y > 0.001) {
    float lumD, lumT;
    float lumMask = evalInteractMasks(pXY, int(uLumAnimTime.z + 0.5), lumD, lumT);
    if (lumMask > 0.001) {
      float interLumFactor = 1.0;
      if (uLumInterParams.x > 1.5) {
        float rawLNI = snoise(vec3(pXY * uLumInterParams.y, uLumInterParams.w)) * 0.5 + 0.5;
        float halfWLI = mix(0.5, 0.03, clamp(uLumInterParams.z, 0.0, 1.0));
        interLumFactor = smoothstep(0.5 - halfWLI, 0.5 + halfWLI, rawLNI);
      } else if (uLumInterParams.x > 0.5) {
        interLumFactor = rExtra.w;
      }
      lumBoost += lumMask * interLumFactor * uLumAnimTime.y;
    }
  }
  float waveMult = SCALAR_MULTIPLIER * (1.0 + lumBoost);

  float gradMix = 0.0;
  if ((uMouseTriggerWeights.z > 0.001 || uTrailCount > 0) &&
      uInterLightGradParams.x > 0.5 && uInterLightGradParams.y > 0.001) {
    int lgTrig = int(uInterLightGradParams.z + 0.5);
    float lgW = (lgTrig == 1)
      ? uMouseTriggerWeights.y
      : (lgTrig == 2)
        ? uMouseTriggerWeights.z
        : uMouseTriggerWeights.x;
    float lgAreaMask = 0.0;
    if (lgW > 0.001) {
      float dLg = length(pXY - uMouseMask.xy);
      float lgRad = max(uLightGradArea.x, 1.0);
      float innerR = lgRad * (1.0 - clamp(uLightGradArea.y, 0.05, 1.0));
      lgAreaMask = (1.0 - smoothstep(innerR, lgRad, dLg)) * lgW;
    }
    float lgT = (uTrailCount > 0) ? evalTrailMask(pXY, lgTrig) : 0.0;
    float combinedLgMask = 1.0 - (1.0 - lgAreaMask) * (1.0 - lgT);
    if (combinedLgMask > 0.001) {
      gradMix = clamp(combinedLgMask * uInterLightGradParams.y, 0.0, 1.0);
    }
  }

  fragColor = vec4(z, waveMult, gradMix, fieldWeight);
}
`}function Hr(r){return`#version 300 es
precision highp float;

#define MAX_RINGS ${me}
#define TWO_PI 6.28318530718
#define PROFILE_MASK ${r-1}
${Ji}

layout(location = 0) out vec4 outPos;
layout(location = 1) out vec4 outFrame;

uniform sampler2D uRingZTex;
uniform int uRingCount;
uniform int uHasAltGrad;
uniform vec4 uRingGeom[MAX_RINGS];
uniform vec4 uRingXform[MAX_RINGS];

void main() {
  int k = int(gl_FragCoord.x);
  int idx = int(gl_FragCoord.y);
  if (idx < 0 || idx >= uRingCount) {
    outPos = vec4(0.0);
    outFrame = vec4(1.0, 0.0, 0.0, 0.0);
    return;
  }

  int kPrev = (k + PROFILE_MASK) & PROFILE_MASK;
  int kNext = (k + 1) & PROFILE_MASK;
  vec3 zwg = texelFetch(uRingZTex, ivec2(k, idx), 0).rgb;
  float z = zwg.x;
  float waveMult = zwg.y;
  float zPrev = texelFetch(uRingZTex, ivec2(kPrev, idx), 0).r;
  float zNext = texelFetch(uRingZTex, ivec2(kNext, idx), 0).r;

  const float invTwoDTheta = ${X(r/(2*Math.PI*2))};
  float dzdT = (zNext - zPrev) * invTwoDTheta;

  vec4 geom = uRingGeom[idx];
  vec4 xform = uRingXform[idx];
  vec2 center = geom.xy;
  float R = geom.z;
  float ry = geom.w;
  vec2 uAxis = xform.xy;
  vec2 vAxis = vec2(-uAxis.y, uAxis.x);
  float sy = xform.z;

  float theta = (gl_FragCoord.x * ${X(1/r)}) * TWO_PI;
  float cT = cos(theta);
  float sT = sin(theta);
  vec2 pXY = center + (R * cT) * uAxis + (ry * sT) * vAxis;
  float speedXY = R * sqrt(sT * sT + sy * sy * cT * cT);
  vec2 rawR = (sy * cT) * uAxis + sT * vAxis;

  float ds_dTheta = sqrt(speedXY * speedXY + dzdT * dzdT);
  float invDs = 1.0 / max(ds_dTheta, 1e-6);
  float sinTilt = dzdT * invDs;
  float cosTilt = speedXY * invDs;

  vec2 eRxy = rawR * inversesqrt(max(dot(rawR, rawR), 1e-8));
  vec3 eZ = vec3(eRxy.y * sinTilt, -eRxy.x * sinTilt, cosTilt);

  vec3 Q = vec3(
    pXY.x + ARC_R * (SIN_MID_ARC * eRxy.x + COS_MID_ARC * eZ.x),
    pXY.y + ARC_R * (SIN_MID_ARC * eRxy.y + COS_MID_ARC * eZ.y),
    z     + ARC_R * (COS_MID_ARC * eZ.z)
  );

  outPos = vec4(Q, ds_dTheta * waveMult * STRIP_WIDTH);
  // Pack gradMix when the alternate gradient is active; otherwise store cosTilt to skip sqrt per tap.
  outFrame = vec4(eRxy, sinTilt, uHasAltGrad == 1 ? clamp(zwg.b, 0.0, 1.0) : cosTilt);
}
`}const $r=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uHalfWorld;
uniform float uCameraDist;

const vec3 FILL_POS = vec3(${X(Ht[0])}, ${X(Ht[1])}, ${X(Ht[2])});
const vec2 FILL_SIZE = vec2(${X(wt[0])}, ${X(wt[1])});
const float FILL_DA = ${X(Br)};
const float FILL_POWER_P = ${X(ji)};
const float FILL_NORM_GAIN = ${X(Ur)};
const float FILL_GAIN = ${X(Or)};

${ea}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 P = vec3(ndc * uHalfWorld, BACKDROP_Z);
  float dy = FILL_POS.y - P.y;
  if (dy >= 0.0) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }

  vec3 V = normalize(vec3(-P.x, -P.y, -uCameraDist - P.z));
  float specF0Scale = makeSpecF0Scale(max(-V.z, 1e-4));
  float posNegDy = -dy;

  float accum = 0.0;
  for (int ix = 0; ix < ${ii}; ix++) {
    float ux = (float(ix) + 0.5) * ${X(1/ii)} - 0.5;
    float dx = (FILL_POS.x + ux * FILL_SIZE.x) - P.x;
    for (int iz = 0; iz < ${ai}; iz++) {
      float uz = (float(iz) + 0.5) * ${X(1/ai)} - 0.5;
      float qz = FILL_POS.z + uz * FILL_SIZE.y;
      if (qz >= P.z - 0.01) continue;

      float dz = qz - P.z;
      float dist2 = max(dx * dx + dy * dy + dz * dz, 1.0);
      float invDist = inversesqrt(dist2);
      vec3 L = vec3(dx, dy, dz) * invDist;

      float NdotL = max(-L.z, 0.0);
      float LdotNq = posNegDy * invDist;
      if (NdotL <= 0.0 || LdotNq <= 0.0) continue;

      float spreadAtten = pow(LdotNq, FILL_POWER_P) * FILL_NORM_GAIN;
      float brdf = evalOpenPBR(V, L, NdotL, specF0Scale);
      accum += brdf * ((NdotL * LdotNq * spreadAtten) * (invDist * invDist) * FILL_DA);
    }
  }

  fragColor = vec4(accum * FILL_GAIN, 0.0, 0.0, 1.0);
}
`;function Vr(r){const{tier:e,includeDisplay:t,hasAltGrad:i,maxHalfSamples:s}=r,n=e==="mid"||e==="fine",u=e==="base"||e==="direct",c=e==="base"||e==="mid",o=e==="mid"||e==="fine",h=e==="fine"||e==="direct",l=e==="base"||e==="mid",g=e==="base"?`float evalTierWeight(float s) {
  if (s <= uInnerBand.x) return 0.0;
  return (s >= uInnerBand.y) ? 1.0 : smoothstep(uInnerBand.x, uInnerBand.y, s);
}`:e==="mid"?`float evalTierWeight(float s) {
  if (s <= uInnerBand.x || s >= uOuterBand.y) return 0.0;
  float wIn = (s >= uInnerBand.y) ? 1.0 : smoothstep(uInnerBand.x, uInnerBand.y, s);
  float wOut = (s <= uOuterBand.x) ? 0.0 : smoothstep(uOuterBand.x, uOuterBand.y, s);
  return wIn - wOut;
}`:e==="fine"?`float evalTierWeight(float s) {
  if (s >= uOuterBand.y) return 0.0;
  return (s <= uOuterBand.x) ? 1.0 : (1.0 - smoothstep(uOuterBand.x, uOuterBand.y, s));
}`:"",p=`  if (toCenter.z >= 0.0) return;
  float invDist = inversesqrt(dist2Center);
  float NdotL = -toCenter.z * invDist;
  if (NdotL <= 1e-5) return;
  vec3 L = toCenter * invDist;

  vec4 frm = textureLod(uRingFrameTex, uv, 0.0);
  vec2 eRxy = frm.xy;
  float sinTilt = frm.z;
  float cosTilt = sqrt(max(1.0 - sinTilt * sinTilt, 0.0));
  float negLdotR = -(eRxy.x * L.x + eRxy.y * L.y);
  float negLdotZ = -(sinTilt * (eRxy.y * L.x - eRxy.x * L.y) + cosTilt * L.z);

  float d0 = SC03.x * negLdotR + SC03.y * negLdotZ;
  float d3 = SC03.z * negLdotR + SC03.w * negLdotZ;
  if (d0 <= 0.0 && d3 <= 0.0) return;

  float gMix = frm.a;
  vec3 emittedWeighted;
  if (d0 >= 0.0 && d3 >= 0.0) {
    vec3 cSin = (gMix > 1e-4) ? mix(uArcColorSin, uAltArcColorSin, gMix) : uArcColorSin;
    vec3 cCos = (gMix > 1e-4) ? mix(uArcColorCos, uAltArcColorCos, gMix) : uArcColorCos;
    emittedWeighted = cSin * negLdotR + cCos * negLdotZ;
  } else {
    float d1 = SC12.x * negLdotR + SC12.y * negLdotZ;
    float d2 = SC12.z * negLdotR + SC12.w * negLdotZ;
    vec3 t0 = (gMix > 1e-4) ? mix(uArcTapColor[0], uAltArcTapColor[0], gMix) : uArcTapColor[0];
    vec3 t1 = (gMix > 1e-4) ? mix(uArcTapColor[1], uAltArcTapColor[1], gMix) : uArcTapColor[1];
    vec3 t2 = (gMix > 1e-4) ? mix(uArcTapColor[2], uAltArcTapColor[2], gMix) : uArcTapColor[2];
    vec3 t3 = (gMix > 1e-4) ? mix(uArcTapColor[3], uAltArcTapColor[3], gMix) : uArcTapColor[3];
    emittedWeighted =
      t0 * max(d0, 0.0) +
      t1 * max(d1, 0.0) +
      t2 * max(d2, 0.0) +
      t3 * max(d3, 0.0);
  }

  float w = evalOpenPBR(V, L, NdotL, specF0Scale) * (NdotL * (invDist * invDist) * (posW.w * jacScaleDu));
  acc += emittedWeighted * w;`,d=`  if (toCenter.z >= 0.0) return;
  float invDist = inversesqrt(dist2Center);
  float NdotL = -toCenter.z * invDist;
  if (NdotL <= 1e-5) return;
  vec3 L = toCenter * invDist;

  vec4 frm = textureLod(uRingFrameTex, uv, 0.0);
  vec2 eRxy = frm.xy;
  float sinTilt = frm.z;
  float cosTilt = frm.w;
  float negLdotR = -(eRxy.x * L.x + eRxy.y * L.y);
  float negLdotZ = -(sinTilt * (eRxy.y * L.x - eRxy.x * L.y) + cosTilt * L.z);

  float d0 = SC03.x * negLdotR + SC03.y * negLdotZ;
  float d3 = SC03.z * negLdotR + SC03.w * negLdotZ;
  if (d0 <= 0.0 && d3 <= 0.0) return;

  float w = evalOpenPBR(V, L, NdotL, specF0Scale) * (NdotL * (invDist * invDist) * (posW.w * jacScaleDu));
  if (d0 >= 0.0 && d3 >= 0.0) {
    accSC += vec2(negLdotR, negLdotZ) * w;
  } else {
    float d1 = SC12.x * negLdotR + SC12.y * negLdotZ;
    float d2 = SC12.z * negLdotR + SC12.w * negLdotZ;
    accTap += max(vec4(d0, d1, d2, d3), 0.0) * w;
  }`,a=i?`${h?`
void evalNearTap(
  vec2 sc,
  vec3 C,
  vec3 eR,
  vec3 eZ,
  vec3 P,
  vec3 V,
  float specF0Scale,
  float dAreaWave,
  vec3 baseCol,
  vec3 altCol,
  float gMix,
  inout vec3 acc
) {
  vec3 Nq = sc.x * eR + sc.y * eZ;
  vec3 toL = (C + ARC_R * Nq) - P;
  float safeDist2 = max(dot(toL, toL), 0.0004);
  float invDist = inversesqrt(safeDist2);
  vec3 L = toL * invDist;
  float NdotL = -L.z;
  float LdotNq = dot(Nq, -L);
  if (NdotL > 1e-5 && LdotNq > 1e-5) {
    float brdf = evalOpenPBR(V, L, NdotL, specF0Scale);
    vec3 tapCol = (gMix > 1e-4) ? mix(baseCol, altCol, gMix) : baseCol;
    acc += tapCol * (brdf * ((NdotL * LdotNq) * (invDist * invDist) * dAreaWave));
  }
}
`:""}
void evalRingSample(
  float uProf,
  float vProf,
  float jacScaleDu,
  vec3 P,
  vec3 V,
  float specF0Scale,
  inout vec3 acc
) {
  vec2 uv = vec2(uProf, vProf);
  vec4 posW = textureLod(uRingPosTex, uv, 0.0);
  vec3 toCenter = posW.xyz - P;
  float dist2Center = dot(toCenter, toCenter);
${h?`  if (dist2Center > 0.04) {
${p}
  } else {
    float dAreaWave = posW.w * jacScaleDu;
    vec4 frm = textureLod(uRingFrameTex, uv, 0.0);
    vec2 eRxy = frm.xy;
    float sinTilt = frm.z;
    float cosTilt = sqrt(max(1.0 - sinTilt * sinTilt, 0.0));
    vec3 eR = vec3(eRxy, 0.0);
    vec3 eZ = vec3(eRxy.y * sinTilt, -eRxy.x * sinTilt, cosTilt);
    vec3 C = posW.xyz - ARC_R * (SIN_MID_ARC * eR + COS_MID_ARC * eZ);
    float gMix = frm.a;
    evalNearTap(SC03.xy, C, eR, eZ, P, V, specF0Scale, dAreaWave, uArcTapColor[0], uAltArcTapColor[0], gMix, acc);
    evalNearTap(SC12.xy, C, eR, eZ, P, V, specF0Scale, dAreaWave, uArcTapColor[1], uAltArcTapColor[1], gMix, acc);
    evalNearTap(SC12.zw, C, eR, eZ, P, V, specF0Scale, dAreaWave, uArcTapColor[2], uAltArcTapColor[2], gMix, acc);
    evalNearTap(SC03.zw, C, eR, eZ, P, V, specF0Scale, dAreaWave, uArcTapColor[3], uAltArcTapColor[3], gMix, acc);
  }`:p}
}

void integrateArcCauchy(
  float a,
  float b,
  float thetaC,
  float sc,
  int nSamples,
  float vProf,
  vec3 P,
  vec3 V,
  float specF0Scale,
  float arcWeight,
  inout vec3 acc
) {
  float invSc = 1.0 / sc;
  float u0 = atan((a - thetaC) * invSc);
  float u1 = atan((b - thetaC) * invSc);
  float du = (u1 - u0) / float(nSamples);
  float scDu = sc * du * arcWeight;
  float thetaCUv = thetaC * INV_TWO_PI;
  float scUv = sc * INV_TWO_PI;
  float cD = cos(du);
  float sD = sin(du);
  float uInit = u0 + 0.5 * du;
  float cU = cos(uInit);
  float sU = sin(uInit);

  for (int k = 0; k < ${s}; k++) {
    if (k >= nSamples) break;
    float invC = 1.0 / max(cU, 1e-6);
    float uProf = thetaCUv + (scUv * sU) * invC;
    float jac = (invC * invC) * scDu;
    evalRingSample(uProf, vProf, jac, P, V, specF0Scale, acc);
    float nextC = cU * cD - sU * sD;
    sU = sU * cD + cU * sD;
    cU = nextC;
  }
}
`:`${h?`
float evalNearTapW(vec2 sc, vec3 C, vec3 eR, vec3 eZ, vec3 P, vec3 V, float specF0Scale, float dAreaWave) {
  vec3 Nq = sc.x * eR + sc.y * eZ;
  vec3 toL = (C + ARC_R * Nq) - P;
  float safeDist2 = max(dot(toL, toL), 0.0004);
  float invDist = inversesqrt(safeDist2);
  vec3 L = toL * invDist;
  float NdotL = -L.z;
  float LdotNq = dot(Nq, -L);
  if (NdotL > 1e-5 && LdotNq > 1e-5) {
    return evalOpenPBR(V, L, NdotL, specF0Scale) * ((NdotL * LdotNq) * (invDist * invDist) * dAreaWave);
  }
  return 0.0;
}
`:""}
void evalRingSample(
  float uProf,
  float vProf,
  float jacScaleDu,
  vec3 P,
  vec3 V,
  float specF0Scale,
  inout vec2 accSC,
  inout vec4 accTap
) {
  vec2 uv = vec2(uProf, vProf);
  vec4 posW = textureLod(uRingPosTex, uv, 0.0);
  vec3 toCenter = posW.xyz - P;
  float dist2Center = dot(toCenter, toCenter);
${h?`  if (dist2Center > 0.04) {
${d}
  } else {
    float dAreaWave = posW.w * jacScaleDu;
    vec4 frm = textureLod(uRingFrameTex, uv, 0.0);
    vec2 eRxy = frm.xy;
    float sinTilt = frm.z;
    float cosTilt = frm.w;
    vec3 eR = vec3(eRxy, 0.0);
    vec3 eZ = vec3(eRxy.y * sinTilt, -eRxy.x * sinTilt, cosTilt);
    vec3 C = posW.xyz - ARC_R * (SIN_MID_ARC * eR + COS_MID_ARC * eZ);
    accTap.x += evalNearTapW(SC03.xy, C, eR, eZ, P, V, specF0Scale, dAreaWave);
    accTap.y += evalNearTapW(SC12.xy, C, eR, eZ, P, V, specF0Scale, dAreaWave);
    accTap.z += evalNearTapW(SC12.zw, C, eR, eZ, P, V, specF0Scale, dAreaWave);
    accTap.w += evalNearTapW(SC03.zw, C, eR, eZ, P, V, specF0Scale, dAreaWave);
  }`:d}
}

void integrateArcCauchy(
  float a,
  float b,
  float thetaC,
  float sc,
  int nSamples,
  float vProf,
  vec3 P,
  vec3 V,
  float specF0Scale,
  float arcWeight,
  inout vec2 accSC,
  inout vec4 accTap
) {
  float invSc = 1.0 / sc;
  float u0 = atan((a - thetaC) * invSc);
  float u1 = atan((b - thetaC) * invSc);
  float du = (u1 - u0) / float(nSamples);
  float scDu = sc * du * arcWeight;
  float thetaCUv = thetaC * INV_TWO_PI;
  float scUv = sc * INV_TWO_PI;
  float cD = cos(du);
  float sD = sin(du);
  float uInit = u0 + 0.5 * du;
  float cU = cos(uInit);
  float sU = sin(uInit);

  for (int k = 0; k < ${s}; k++) {
    if (k >= nSamples) break;
    float invC = 1.0 / max(cU, 1e-6);
    float uProf = thetaCUv + (scUv * sU) * invC;
    float jac = (invC * invC) * scDu;
    evalRingSample(uProf, vProf, jac, P, V, specF0Scale, accSC, accTap);
    float nextC = cU * cD - sU * sD;
    sU = sU * cD + cU * sD;
    cU = nextC;
  }
}
`,v=i?"fineRad":"totSC, totTap",b=(D,w,m,A,F)=>{const C=`${`        float cArc = cos(${m});
`}        float scArc = clamp(${A} / max(R * sqrt(1.0 + (sy * sy - 1.0) * (cArc * cArc)), 0.25), 0.0018, 2.5);
        float tAdapt = clamp((${A} * invR - uAdaptParams.z) * uAdaptParams.w, 0.0, 1.0);
        int nArc = min(${s}, max(4, int(mix(uAdaptParams.x, uAdaptParams.y, tAdapt) + 0.5)));
        integrateArcCauchy(${D}, ${w}, ${m}, scArc, nArc, vProf, P, V, specF0Scale, ${e==="direct"?"intensity":"intensity * wArc"}, ${v});`;return e==="direct"?C:`      float wArc = evalTierWeight(${A});
      if (wArc > 0.0) {
${C}
      }`},L=t?"vec4(applyDisplay(radiance, gl_FragCoord.xy), 1.0)":l?"vec4(max(radiance, vec3(0.0)), min(minS0, 1000.0))":"vec4(max(radiance, vec3(0.0)), 1.0)",S=t?"vec4(applyDisplay(prev.rgb, gl_FragCoord.xy), 1.0)":"prev";return`#version 300 es
precision highp float;
${t?`precision highp sampler3D;
`:""}
#define MAX_RINGS ${me}
#define ARC_TAPS ${Jt}
#define PI 3.14159265359
#define INV_TWO_PI 0.15915494309189535
#define INV_PROFILE_H ${X(1/Wi)}
${Ji}

in vec2 vUv;
out vec4 fragColor;

uniform vec4 uWorldMap;
uniform int uRingCount;
uniform vec4 uAdaptParams;

uniform vec4 uRingGeom[MAX_RINGS];
uniform vec4 uRingXform[MAX_RINGS];
uniform vec4 uRingIntensity;

uniform vec3 uArcColorSin;
uniform vec3 uArcColorCos;
uniform vec3 uArcTapColor[ARC_TAPS];
${i?`uniform vec3 uAltArcColorSin;
uniform vec3 uAltArcColorCos;
uniform vec3 uAltArcTapColor[ARC_TAPS];
`:""}${u?`uniform vec3 uFillColor;
uniform sampler2D uFillTex;
`:""}uniform float uCameraDist;

uniform sampler2D uRingPosTex;
uniform sampler2D uRingFrameTex;
${n?`uniform sampler2D uPrevTex;
`:""}${c?`uniform vec2 uInnerBand;
`:""}${o?`uniform vec4 uOuterBand;
`:""}${t?`uniform sampler3D uAcesLut;
`:""}
${ea}
${zr}
${t?si:""}
${g}
${a}

void main() {
${n?`  vec4 prev = textureLod(uPrevTex, vUv, 0.0);
  // Previous tier stores a conservative 1-Lipschitz minimum distance in .a.
  if (prev.a >= uOuterBand.w) {
    fragColor = ${S};
    return;
  }
`:""}  vec3 P = vec3(vUv * uWorldMap.xy + uWorldMap.zw, BACKDROP_Z);
  vec3 V = normalize(vec3(-P.x, -P.y, -uCameraDist - P.z));
  float specF0Scale = makeSpecF0Scale(max(-V.z, 1e-4));
${i?"  vec3 fineRad = vec3(0.0);":`  vec2 totSC = vec2(0.0);
  vec4 totTap = vec4(0.0);`}
${l?`  float minS0 = ${o?"uOuterBand.y":"1000.0"};
`:""}
  for (int i = 0; i < MAX_RINGS; i++) {
    if (i >= uRingCount) break;
    float intensity = uRingIntensity[i];
    if (intensity <= 0.0) continue;
    vec4 geom = uRingGeom[i];
    vec4 xform = uRingXform[i];
    vec2 dp = P.xy - geom.xy;
    float R = geom.z;
    float ry = geom.w;
    float sy = xform.z;
    float invR = xform.w;
    float lx = dot(dp, xform.xy);
    float ly = dot(dp, vec2(-xform.y, xform.x));
    float ax = abs(lx);
    float vProf = (float(i) + 0.5) * INV_PROFILE_H;

    if (sy > 0.999) {
      float rp = length(dp);
      float radialDist = abs(rp - R);
${o?`      if (radialDist >= uOuterBand.z) continue;
`:""}      float theta0 = (rp > 1e-5) ? atan(ly, lx) : 0.0;
      float qz0 = textureLod(uRingPosTex, vec2(theta0 * INV_TWO_PI, vProf), 0.0).z;
      float h0 = max(P.z - qz0, 0.015);
      float s0Dist = sqrt(radialDist * radialDist + h0 * h0);
${l?`      minS0 = min(minS0, s0Dist);
`:""}${e==="direct"?"      float wC = 1.0;":"      float wC = evalTierWeight(s0Dist);"}
      if (wC > 0.0) {
        // Keep symmetric quadrature around theta0 for exact circles to preserve angular parity.
        float scC = clamp(s0Dist / max(R, 0.25), 0.0018, 2.5);
        float uMax = atan(PI / scC);
        float tAdapt = clamp((s0Dist * invR - uAdaptParams.z) * uAdaptParams.w, 0.0, 1.0);
        int halfN = min(${s}, max(4, int(mix(uAdaptParams.x, uAdaptParams.y, tAdapt) + 0.5)));
        float du = uMax / float(halfN);
        float scDu = scC * du * (intensity * wC);
        float th0Uv = theta0 * INV_TWO_PI;
        float scUv = scC * INV_TWO_PI;
        float cD = cos(du);
        float sD = sin(du);
        float cU = cos(0.5 * du);
        float sU = sin(0.5 * du);
        for (int k = 0; k < ${s}; k++) {
          if (k >= halfN) break;
          float invC = 1.0 / max(cU, 1e-6);
          float dUv = (scUv * sU) * invC;
          float jac = (invC * invC) * scDu;
          evalRingSample(th0Uv + dUv, vProf, jac, P, V, specF0Scale, ${v});
          evalRingSample(th0Uv - dUv, vProf, jac, P, V, specF0Scale, ${v});
          float nextC = cU * cD - sU * sD;
          sU = sU * cD + cU * sD;
          cU = nextC;
        }
      }
      continue;
    }

${o?`    if (ax - R >= uOuterBand.z || abs(ly) - ry >= uOuterBand.z) continue;
    if (uOuterBand.z < ry) {
      float invRy = invR / sy;
      float innerCut = 1.0 - uOuterBand.z * invRy;
      float nx = ax * invR;
      float ny = ly * invRy;
      if (nx * nx + ny * ny <= innerCut * innerCut) continue;
    }
`:""}    if (${o?"ly > -uOuterBand.z":"true"}) {
      float thTopQ1 = ellipseHalfClosestQ1(ax, ly, R, invR, ry, sy);
      float thetaTop = (lx < 0.0) ? (PI - thTopQ1) : thTopQ1;
      vec3 qTop = textureLod(uRingPosTex, vec2(thetaTop * INV_TWO_PI, vProf), 0.0).xyz;
      vec2 dTopXY = P.xy - qTop.xy;
      float hTop = max(P.z - qTop.z, 0.015);
      float sTop = sqrt(dot(dTopXY, dTopXY) + hTop * hTop);
${l?`      minS0 = min(minS0, sTop);
`:""}${b("0.0","PI","thetaTop","sTop")}
    }
    if (${o?"ly < uOuterBand.z":"true"}) {
      float thBotQ1 = ellipseHalfClosestQ1(ax, -ly, R, invR, ry, sy);
      float thetaBot = -((lx < 0.0) ? (PI - thBotQ1) : thBotQ1);
      vec3 qBot = textureLod(uRingPosTex, vec2(thetaBot * INV_TWO_PI, vProf), 0.0).xyz;
      vec2 dBotXY = P.xy - qBot.xy;
      float hBot = max(P.z - qBot.z, 0.015);
      float sBot = sqrt(dot(dBotXY, dBotXY) + hBot * hBot);
${l?`      minS0 = min(minS0, sBot);
`:""}${b("-PI","0.0","thetaBot","sBot")}
    }
  }
${i?"":`  vec3 fineRad =
    uArcColorSin * totSC.x + uArcColorCos * totSC.y +
    uArcTapColor[0] * totTap.x + uArcTapColor[1] * totTap.y +
    uArcTapColor[2] * totTap.z + uArcTapColor[3] * totTap.w;`}
  vec3 radiance = fineRad${n?" + prev.rgb":""}${u?" + textureLod(uFillTex, vUv, 0.0).r * uFillColor":""};
  fragColor = ${L};
}
`}const ni=`
float warpFluidAxis(float u, float d) {
  if (d > 0.0) {
    float t = min(d / max(u, 1e-5), 40.0);
    float e2 = exp(-2.0 * t);
    return u * ((2.0 * e2) / (1.0 + e2));
  }
  float invU = 1.0 - u;
  float t = min(-d / max(invU, 1e-5), 40.0);
  float e2 = exp(-2.0 * t);
  return 1.0 - invU * ((2.0 * e2) / (1.0 + e2));
}

vec3 sampleFluidWarped(sampler2D liveTex, sampler2D fluidTex, vec2 uv, vec2 invRes) {
  vec2 disp = textureLod(fluidTex, uv, 0.0).rg;
  float mag2 = dot(disp, disp);
  if (mag2 <= 1e-10) {
    return textureLod(liveTex, uv, 0.0).rgb;
  }
  vec2 uvMin = invRes * 0.5;
  vec2 uvMax = vec2(1.0) - uvMin;
  vec2 warpedUv = clamp(
    vec2(warpFluidAxis(uv.x, disp.x), warpFluidAxis(uv.y, disp.y)),
    uvMin,
    uvMax
  );
  vec3 col = textureLod(liveTex, warpedUv, 0.0).rgb;
  if (mag2 > 9e-6) {
    float mag = sqrt(mag2);
    vec2 dir = (disp / mag) * invRes * min(mag * 18.0, 1.4);
    vec3 c1 = textureLod(liveTex, clamp(warpedUv + dir, uvMin, uvMax), 0.0).rgb;
    vec3 c2 = textureLod(liveTex, clamp(warpedUv - dir, uvMin, uvMax), 0.0).rgb;
    col = col * 0.64 + (c1 + c2) * 0.18;
  }
  return col;
}
`;function ta(r){return`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uRadianceTex;
${r?`uniform sampler2D uFluidTex;
uniform vec2 uInvResolution;
`:""}uniform vec2 uHalfSrcTexel;
uniform vec3 uThreshParams;
${r?ni:""}
float extractSample(vec2 suv, float thresh, float knee, float invFourKnee) {
  vec3 r = ${r?"sampleFluidWarped(uRadianceTex, uFluidTex, suv, uInvResolution)":"textureLod(uRadianceTex, suv, 0.0).rgb"};
  float luma = dot(r, vec3(0.2722287, 0.6740818, 0.0536895));
  float peak = max(max(r.r, r.g), r.b);
  float lum = mix(luma, peak, 0.55);
  float soft = clamp(lum - thresh + knee, 0.0, 2.0 * knee);
  soft = (soft * soft) * invFourKnee;
  float contrib = max(lum - thresh, soft);
  return contrib / (contrib + 2.25);
}

void main() {
  float thresh = uThreshParams.x;
  float knee = uThreshParams.y;
  float invFourKnee = uThreshParams.z;
  vec2 h = uHalfSrcTexel;

  float avg = 0.25 * (
    extractSample(vUv + vec2(-h.x, -h.y), thresh, knee, invFourKnee) +
    extractSample(vUv + vec2( h.x, -h.y), thresh, knee, invFourKnee) +
    extractSample(vUv + vec2(-h.x,  h.y), thresh, knee, invFourKnee) +
    extractSample(vUv + vec2( h.x,  h.y), thresh, knee, invFourKnee)
  );

  fragColor = vec4(avg, 0.0, 0.0, 1.0);
}
`}const qr=`#version 300 es
precision mediump float;

in highp vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBrightRawTex;
uniform highp vec4 uOffsets;

void main() {
  float c = textureLod(uBrightRawTex, vUv, 0.0).r;
  highp vec2 d1 = uOffsets.xy;
  highp vec2 d2 = uOffsets.zw;

  float ring1 =
    textureLod(uBrightRawTex, vUv + vec2( d1.x,  d1.y), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2(-d1.x,  d1.y), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2( d1.x, -d1.y), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2(-d1.x, -d1.y), 0.0).r;

  float ring2 =
    textureLod(uBrightRawTex, vUv + vec2( d2.x, 0.0), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2(-d2.x, 0.0), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2(0.0,  d2.y), 0.0).r +
    textureLod(uBrightRawTex, vUv + vec2(0.0, -d2.y), 0.0).r;

  float soft = c * 0.28 + ring1 * 0.12 + ring2 * 0.06;
  fragColor = vec4(c, soft, 0.0, 1.0);
}
`,ia=`
vec2 sampleBright(vec2 suv) {
  if (suv.x < 0.0 || suv.x > 1.0 || suv.y < 0.0 || suv.y > 1.0) return vec2(0.0);
  return textureLod(uBrightTex, suv, 0.0).rg;
}

float sampleSpectralLine(vec2 suv, vec2 slitStep, float blurMix, float sharpExp, float peakGain) {
  vec2 b0 = sampleBright(suv);
  vec2 b1 = sampleBright(suv - slitStep);
  vec2 b2 = sampleBright(suv + slitStep);
  vec2 s = b0 * 0.56 + (b1 + b2) * 0.22;
  float raw = mix(s.x, s.y, blurMix);
  if (raw <= 1e-4) return 0.0;
  return pow(raw, sharpExp) * peakGain;
}

vec3 evalSpectral(vec2 uv) {
  float aspect = uDiffAxes.x;
  float invAspect = uDiffAxes.y;
  float baseScale = uDiffAxes.z;
  float diffGain = uDiffAxes.w;

  vec2 dv = (uv - uDiffOriginUv) * vec2(aspect, 1.0);
  float dist2 = dot(dv, dv);
  float distFromOrigin = sqrt(dist2);
  vec2 dir = dv * inversesqrt(dist2 + 0.0012);
  float opticalLeverage = mix(0.65, 1.32, smoothstep(0.0, 0.55, distFromOrigin));
  vec2 dirUv = vec2(dir.x * invAspect, dir.y);
  float baseOff = baseScale * opticalLeverage;

  vec3 spectral = vec3(0.0);
  for (int s = 0; s < MAX_SPECTRAL_BANDS; s++) {
    if (s >= uSpecCount) break;
    vec4 sc = uSpecColor[s];
    vec4 o1 = uSpecOpt1[s];
    vec4 o2 = uSpecOpt2[s];

    float off = baseOff * sc.a;
    float absOff = abs(off);

    vec2 slitStep = dirUv * ((0.00035 + 0.018 * absOff) * o1.z);
    float blurMix = clamp(smoothstep(0.012, 0.08, absOff) * o1.w, 0.0, 0.72);

    float hCore = sampleSpectralLine(uv - dirUv * off, slitStep, blurMix, o1.x, o1.y);
    float vRaw = sampleBright(uv - dirUv * (off * 0.80)).y;
    float hVeil = (vRaw > 1e-4) ? (pow(vRaw, o2.y) * o2.x) : 0.0;
    spectral += sc.rgb * (hCore + hVeil);
  }
  return spectral * diffGain;
}
`,Zr=`#version 300 es
precision highp float;

#define MAX_SPECTRAL_BANDS ${vt}

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBrightTex;
uniform vec4 uDiffAxes;
uniform vec2 uDiffOriginUv;
uniform int uSpecCount;
uniform vec4 uSpecColor[MAX_SPECTRAL_BANDS];
uniform vec4 uSpecOpt1[MAX_SPECTRAL_BANDS];
uniform vec4 uSpecOpt2[MAX_SPECTRAL_BANDS];
${ia}
void main() {
  fragColor = vec4(evalSpectral(vUv), 0.0);
}
`;function It(r,e){return`#version 300 es
precision highp float;
precision highp sampler3D;
${e?"":`#define MAX_SPECTRAL_BANDS ${vt}
`}
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uRadianceTex;
${r?`uniform sampler2D uFluidTex;
uniform vec2 uInvResolution;
`:""}${e?`uniform sampler2D uSpectralTex;
`:`uniform sampler2D uBrightTex;
uniform vec4 uDiffAxes;
uniform vec2 uDiffOriginUv;
uniform int uSpecCount;
uniform vec4 uSpecColor[MAX_SPECTRAL_BANDS];
uniform vec4 uSpecOpt1[MAX_SPECTRAL_BANDS];
uniform vec4 uSpecOpt2[MAX_SPECTRAL_BANDS];
`}uniform sampler3D uAcesLut;

${si}${r?ni:""}${e?"":ia}
void main() {
  vec3 radiance = ${r?"sampleFluidWarped(uRadianceTex, uFluidTex, vUv, uInvResolution)":"textureLod(uRadianceTex, vUv, 0.0).rgb"};
  radiance += ${e?"textureLod(uSpectralTex, vUv, 0.0).rgb":"evalSpectral(vUv)"};
  fragColor = vec4(applyDisplay(radiance, gl_FragCoord.xy), 1.0);
}
`}const Yr=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPrevFluidTex;
uniform vec2 uFluidTexelSize;
uniform vec2 uAspectPair;
uniform vec4 uFluidParams;
uniform vec4 uFluidTiming;
uniform vec4 uFluidAnimPosDir;
uniform vec4 uFluidAnimParams;
uniform vec4 uFluidMouse;
uniform vec2 uFluidMousePrev;
uniform int uFluidInit;

void main() {
  if (uFluidInit == 1) {
    fragColor = vec4(0.0);
    return;
  }

  float dtScale = uFluidTiming.x;
  float velDamp = uFluidTiming.y;
  float diffMix = uFluidTiming.z;
  float restoreDecay = uFluidParams.z;
  float aspect = uAspectPair.x;
  float invAspect = uAspectPair.y;

  vec2 disp;
  vec2 vel;
  if (uFluidInit == 2) {
    disp = vec2(0.0);
    vel = vec2(0.0);
  } else {
    vec4 c = textureLod(uPrevFluidTex, vUv, 0.0);
    vec4 nL = textureLod(uPrevFluidTex, vUv - vec2(uFluidTexelSize.x, 0.0), 0.0);
    vec4 nR = textureLod(uPrevFluidTex, vUv + vec2(uFluidTexelSize.x, 0.0), 0.0);
    vec4 nD = textureLod(uPrevFluidTex, vUv - vec2(0.0, uFluidTexelSize.y), 0.0);
    vec4 nU = textureLod(uPrevFluidTex, vUv + vec2(0.0, uFluidTexelSize.y), 0.0);
    vec4 diffused = mix(c, 0.25 * (nL + nR + nD + nU), diffMix);

    vec2 halfTexel = uFluidTexelSize * 0.5;
    vec2 advUv = clamp(vUv - diffused.ba * (0.45 * dtScale), halfTexel, vec2(1.0) - halfTexel);
    vec4 state = mix(diffused, textureLod(uPrevFluidTex, advUv, 0.0), 0.62);
    disp = state.rg;
    vel = state.ba;
  }

  vec2 aspectVec = vec2(aspect, 1.0);
  vec2 p = vUv * aspectVec;

  if (uFluidMouse.w > 0.001) {
    vec2 a = uFluidMousePrev * aspectVec;
    vec2 b = uFluidMouse.xy * aspectVec;
    vec2 ab = b - a;
    float ab2 = dot(ab, ab);
    float segT = (ab2 > 1e-8) ? clamp(dot(p - a, ab) / ab2, 0.0, 1.0) : 0.0;
    vec2 rel = p - (a + ab * segT);
    float rad = uFluidMouse.z;
    float brush = exp(-dot(rel, rel) * uFluidTiming.w) * uFluidMouse.w;

    vec2 dMouse = clamp(uFluidMouse.xy - uFluidMousePrev, vec2(-0.14), vec2(0.14));
    vel += dMouse * (brush * uFluidParams.x * 0.48);

    vec2 dMouseA = dMouse * aspectVec;
    float spd = length(dMouseA);
    if (spd > 1e-4 && uFluidParams.w > 0.001) {
      vec2 moveDir = dMouseA / spd;
      float crossS = rel.x * moveDir.y - rel.y * moveDir.x;
      float rLen = max(length(rel), 1e-4);
      vec2 tang = vec2(-rel.y, rel.x) / rLen;
      float vortexEnv = smoothstep(0.0, rad * 0.65, abs(crossS)) * sign(crossS);
      vec2 swirlV = tang * (vortexEnv * spd * brush * uFluidParams.w * 0.58);
      vel += vec2(swirlV.x * invAspect, swirlV.y);
    }
  }

  if (uFluidAnimParams.x > 1e-6) {
    vec2 relA = p - uFluidAnimPosDir.xy;
    float brushA = exp(-dot(relA, relA) * uFluidAnimParams.y);
    vel += uFluidAnimPosDir.zw * (brushA * uFluidAnimParams.x);
    if (uFluidAnimParams.z > 1e-6) {
      float rLenA = max(length(relA), 1e-4);
      vec2 tangA = vec2(-relA.y, relA.x) / rLenA;
      vel += vec2(tangA.x * invAspect, tangA.y) * (brushA * uFluidAnimParams.z);
    }
  }

  vel *= velDamp;
  disp = (disp + vel * dtScale) * restoreDecay;

  float d2 = dot(disp, disp);
  if (d2 > 1e-10) {
    float dLen = sqrt(d2);
    float maxDisp = 0.36;
    float e2 = exp(-2.0 * (dLen / maxDisp));
    disp *= (maxDisp * ((1.0 - e2) / (1.0 + e2))) / dLen;
  } else {
    disp = vec2(0.0);
  }
  if (dot(vel, vel) < 1e-10) vel = vec2(0.0);

  fragColor = vec4(disp, vel);
}
`,Kr=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uLiveTex;
uniform sampler2D uFluidTex;
uniform vec2 uInvResolution;
uniform sampler3D uAcesLut;
${si}
${ni}
void main() {
  vec3 col = sampleFluidWarped(uLiveTex, uFluidTex, vUv, uInvResolution);
  fragColor = vec4(applyDisplay(col, gl_FragCoord.xy), 1.0);
}
`,yt="gemini-ion",mt=48,jr=mt*mt*mt*3,Qr=1.4,aa=Math.PI/180,Jr=Math.PI*2,es=8,ra=120,ts={ultraLow:{maxHalf:8,minHalf:5,adaptStart:.1,adaptSpan:.5,sharpBandScale:.85},low:{maxHalf:10,minHalf:6,adaptStart:.12,adaptSpan:.55,sharpBandScale:.85},medium:{maxHalf:16,minHalf:8,adaptStart:.15,adaptSpan:.65,sharpBandScale:1},high:{maxHalf:24,minHalf:12,adaptStart:.2,adaptSpan:.8,sharpBandScale:1}},sa=/swiftshader|llvmpipe|softpipe|lavapipe|basic render|microsoft basic|subzero|software render|mesa offscreen|\bwarp\b/i,oi=/adreno(?!\D*x1)|mali|powervr|img\s|xclipse/i,is=/\badreno(?:\s*\(tm\))?\s*(?:[345]\d\d|60\d|610)\b|\bmali-(?:[2-4]\d\d|t\d+|g3\d|g5[12])\b|\b(?:powervr|img)[^\n]*\b(?:sgx|g6\d{3}|ge\d{3,4}|gm\d{3,4}|gt\d{3,4}|axm|rogue)\b|\bvivante\b|\btegra\s*[2-4k]\b|\bvideocore\b/i,as=/\badreno(?:\s*\(tm\))?\s*(?:61[2-9]|62\d|63\d|64\d)\b|\bmali-(?:g57|g68|g7[126])\b|\b(?:powervr|img)[^\n]*\bbxm\b|\bxclipse\s*5\d\d\b/i,rs=/apple\s*m[1-9]\s*(?:pro|max|ultra)|apple\s*m[3-9]\b|geforce\s*rtx|nvidia\s*rtx|\brtx\s*[2-9]\d{3}|gtx\s*(?:16[56]|10[78]|98)|quadro\s*rtx|radeon\s*rx\s*(?:5[67]|[6-9]\d)\d{2}|radeon\s*pro\s*w[6-9]|intel.*arc\s*[ab][5-9]\d{2}/i,ss=/intel.*(?:u?hd\s*graphics|iris\s*plus|iris\s*graphics\s*[56]\d{2}|gma)|geforce\s*mx|radeon.*vega\s*[3-8]\b|radeon\s*r[2-7]\b|gtx\s*(?:[6-9]\d{2}m|1050)/i,ns=["uWorldMap","uRingCount","uAdaptParams","uRingGeom","uRingXform","uRingIntensity","uArcColorSin","uArcColorCos","uArcTapColor","uCameraDist"],os=["uAltArcColorSin","uAltArcColorCos","uAltArcTapColor"],ls=["uRingCount","uRingGeom","uRingXform","uRingField","uRingField2","uRingFieldB","uHasTwinField","uRingExtra","uNoiseParams","uNoiseAnim","uParticleCount","uParticles","uMouseMask","uMouseTriggerWeights","uMouseEffect","uTrailCount","uTrails","uInterLightGradParams","uLightGradArea","uLumAnimParams","uLumAnimTime","uLumInterParams"],us=["uRingCount","uHasAltGrad","uRingGeom","uRingXform"],cs=[["uRingZTex",0]],hs=["uHalfWorld","uCameraDist"],li=["uDiffAxes","uDiffOriginUv","uSpecCount","uSpecColor","uSpecOpt1","uSpecOpt2"],fs=[["uBrightTex",2]],ds=li,ms=[...li,"uInvResolution"],gs=[],ps=["uInvResolution"],vs=[["uRadianceTex",0],["uBrightTex",2],["uAcesLut",5]],xs=[["uRadianceTex",0],["uFluidTex",1],["uBrightTex",2],["uAcesLut",5]],Ts=[["uRadianceTex",0],["uSpectralTex",2],["uAcesLut",5]],bs=[["uRadianceTex",0],["uFluidTex",1],["uSpectralTex",2],["uAcesLut",5]],Rs=["uFluidTexelSize","uAspectPair","uFluidParams","uFluidTiming","uFluidAnimPosDir","uFluidAnimParams","uFluidMouse","uFluidMousePrev","uFluidInit"],Ms=[["uPrevFluidTex",0]],ys=["uInvResolution"],As=[["uLiveTex",0],["uFluidTex",1],["uAcesLut",5]],Fs=["uHalfSrcTexel","uThreshParams"],Ps=["uHalfSrcTexel","uThreshParams","uInvResolution"],ws=[["uRadianceTex",0]],Cs=[["uRadianceTex",0],["uFluidTex",1]],Ss=["uOffsets"],Es=[["uBrightRawTex",0]],na=new Float32Array(1),Ls=new Uint32Array(na.buffer);class Ds{constructor(){f(this,"lo",2166136261),f(this,"hi",2654435769)}reset(){this.lo=2166136261,this.hi=2654435769}u32(e){const t=e>>>0;this.lo=Math.imul(this.lo^t,16777619)>>>0,this.hi=Math.imul(this.hi^(t>>>16|t<<16),2246822507)>>>0}f32(e){na[0]=e===0||Number.isNaN(e)?0:e;const t=Ls[0];this.u32(t===2147483648?0:t)}bool(e){this.u32(e?1:0)}u32View(e,t){for(let i=0;i<t;i++){const s=e[i],n=s===2147483648?0:s;this.lo=Math.imul(this.lo^n,16777619)>>>0,this.hi=Math.imul(this.hi^(n>>>16|n<<16),2246822507)>>>0}}arr(e){for(let t=0;t<e.length;t++)this.f32(e[t])}}const oa=new WeakMap;function Is(r,e,t){if(r.length===0){t[0]=1,t[1]=1,t[2]=1;return}if(e<=r[0].position){t[0]=r[0].color[0],t[1]=r[0].color[1],t[2]=r[0].color[2];return}const i=r[r.length-1];if(e>=i.position){t[0]=i.color[0],t[1]=i.color[1],t[2]=i.color[2];return}for(let s=0;s<r.length-1;s++){const n=r[s],u=r[s+1];if(e>=n.position&&e<=u.position){const c=Math.max(u.position-n.position,1e-6),o=Math.min(Math.max((e-n.position)/c,0),1),h=Math.min(Math.max(n.bias,.005),.995),l=Math.pow(o,Math.log(.5)/Math.log(h));t[0]=n.color[0]+(u.color[0]-n.color[0])*l,t[1]=n.color[1]+(u.color[1]-n.color[1])*l,t[2]=n.color[2]+(u.color[2]-n.color[2])*l;return}}t[0]=i.color[0],t[1]=i.color[1],t[2]=i.color[2]}function la(r){const e=r.length>1?[...r].sort((h,l)=>h.position-l.position):r,t=new Float32Array(3),i=new Float32Array(3),s=new Float32Array(Jt*3),n=[0,0,0],u=ei*aa,c=(Ni-ei)*aa,o=32;for(let h=0;h<Jt;h++){const l=Gi[h],g=Gi[h+1];let p=0,d=0,a=0;for(let A=0;A<o;A++)Is(e,l+(A+.5)/o*(g-l),n),p+=n[0],d+=n[1],a+=n[2];const v=Cr[h],b=p/o*v,L=d/o*v,S=a/o*v;s[h*3+0]=b,s[h*3+1]=L,s[h*3+2]=S;const D=u+c*zi[h],w=Math.sin(D),m=Math.cos(D);t[0]+=b*w,t[1]+=L*w,t[2]+=S*w,i[0]+=b*m,i[1]+=L*m,i[2]+=S*m}return{sin:t,cos:i,tapRgb:s}}function ks(r){var e;const t=oa.get(r);if(t)return t;const i=la(r.stops),s=(e=r.interact.lightGradient)==null?void 0:e.stops,n=s?la(s):i,u={baseSin:i.sin,baseCos:i.cos,altSin:n.sin,altCos:n.cos,baseTapRgb:i.tapRgb,altTapRgb:n.tapRgb};return oa.set(r,u),u}let gt=null,At;function _s(r,e){return e.aborted?Promise.reject(e.reason??new DOMException("Aborted","AbortError")):new Promise((t,i)=>{const s=()=>i(e.reason??new DOMException("Aborted","AbortError"));e.addEventListener("abort",s,{once:!0}),r.then(n=>{e.removeEventListener("abort",s),t(n)},n=>{e.removeEventListener("abort",s),i(n)})})}let pmIsDark=!0;const pmLutCache={dark:null,light:null};function pmBuildLut(dark){const key=dark?"dark":"light";if(pmLutCache[key])return pmLutCache[key];const N=mt,out=new Uint8Array(N*N*N*3),invN=1/(N-1),shaperDenom=20.000001375861,invK=1/1024,bgR=dark?25/255:250/255,bgG=dark?19/255:245/255,bgB=dark?17/255:239/255;const tone=x=>(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);const toSrgb=c=>c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055;const clamp01=v=>v<0?0:v>1?1:v;const linVals=new Float32Array(N);for(let i=0;i<N;i++)linVals[i]=(Math.pow(2,i*invN*shaperDenom)-1)*invK;let p=0;for(let iz=0;iz<N;iz++){const ab=linVals[iz];for(let iy=0;iy<N;iy++){const ag=linVals[iy];for(let ix=0;ix<N;ix++){const ar=linVals[ix];const lr=Math.max(0,1.70505099*ar-.62179212*ag-.08325887*ab);const lg=Math.max(0,-.13025642*ar+1.14080474*ag-.01054832*ab);const lb=Math.max(0,-.02400336*ar-.12896898*ag+1.15297233*ab);const exp=dark?.52:.56;const sr=clamp01(toSrgb(tone(lr*exp))*Qi+Wr);const sg=clamp01(toSrgb(tone(lg*exp))*Qi+Wr);const sb=clamp01(toSrgb(tone(lb*exp))*Qi+Wr);let or,og,ob;if(dark){const st=Math.max(sr,sg,sb);const body=Math.pow(st,.72);const invS=st>1e-4?1/st:0;const hr=st>1e-4?sr*invS:1,hg=st>1e-4?sg*invS:.78,hb=st>1e-4?sb*invS:.66;const lm=.299*hr+.587*hg+.114*hb;const tr=hr*.84+lm*.16,tg=hg*.84+lm*.16,tb=hb*.84+lm*.16;const g=.58*body;or=bgR+tr*g*(1-bgR);og=bgG+tg*g*(1-bgG);ob=bgB+tb*g*(1-bgB)}else{const st=Math.max(sr,sg,sb);const a=Math.min(1,Math.pow(st,.62)*.68);const u=clamp01((st-.10)/.82);const t=u*u*(3-2*u);const bR=.88*(1-t)+.62*t,bG=.60*(1-t)+.32*t,bB=.46*(1-t)+.20*t;const invS=st>1e-4?1/st:0;const hr=st>1e-4?sr*invS:1,hg=st>1e-4?sg*invS:.82,hb=st>1e-4?sb*invS:.72;or=bgR*(1-a)+bR*(.86+.14*hr)*a;og=bgG*(1-a)+bG*(.86+.14*hg)*a;ob=bgB*(1-a)+bB*(.86+.14*hb)*a}out[p++]=Math.round(clamp01(or)*255);out[p++]=Math.round(clamp01(og)*255);out[p++]=Math.round(clamp01(ob)*255)}}}return pmLutCache[key]=out,out}function setThemeMode(dark){const next=!!dark;if(pmIsDark===next&&K?.lutReady)return;pmIsDark=next;if(K&&!xe){K.uploadLut(pmBuildLut(pmIsDark));K.lastRendered.tickSeq=-1;for(const h of Ve)h.destroyed||h.onRestored()}}async function ua(r){r.throwIfAborted();return pmBuildLut(pmIsDark)}function kt(){var r,e;return typeof window>"u"?!1:!!((e=(r=window.matchMedia)==null?void 0:r.call(window,"(pointer: coarse) and (hover: none)"))!=null&&e.matches)}function ca(){var r,e;if(!kt())return!1;const t=Math.min(((r=window.screen)==null?void 0:r.width)||window.innerWidth||0,((e=window.screen)==null?void 0:e.height)||window.innerHeight||0);if(t>0&&t<768)return!0;const i=pt()??At??"";return oi.test(i)}function ui(){var r,e;return typeof document>"u"?!1:((e=(r=document.documentElement)==null?void 0:r.dataset)==null?void 0:e.lowPower)==="false"}function ha(){if(typeof navigator>"u")return!1;const r=navigator.connection;return!!(r!=null&&r.saveData||typeof r?.effectiveType=="string"&&/2g/i.test(r.effectiveType))}function fa(){if(typeof navigator>"u"||!kt()||pt()!==null)return!1;const r=navigator.deviceMemory;return typeof r=="number"&&r<=2}function _t(r){return r?sa.test(r)||is.test(r):!1}function pt(){var r,e;if(typeof document>"u")return null;const t=(e=(r=document.documentElement)==null?void 0:r.dataset)==null?void 0:e.gpu;return typeof t=="string"?t:null}function ci(r){const e=pt();if(e!==null)return e;try{const t=r.getExtension("WEBGL_debug_renderer_info"),i=t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER);return typeof i=="string"&&i.length>0?i:null}catch{return null}}function da(r){if(!r||typeof document>"u"||ui())return!1;if(ha()||fa())return!0;const e=pt();if(e!==null)return _t(e);if(ve&&!ve.isContextLost()){const t=ci(ve);return At=t,_t(t)}return At!==void 0?_t(At):!1}function Bs(r){var e,t;const i=ci(r);if(pt()===null&&(At=i),typeof navigator<"u"){const s=navigator;if((e=s.connection)!=null&&e.saveData||typeof((t=s.connection)==null?void 0:t.effectiveType)=="string"&&/2g|3g/i.test(s.connection.effectiveType)||typeof s.deviceMemory=="number"&&s.deviceMemory<=4||s.hardwareConcurrency>0&&s.hardwareConcurrency<=4)return"low"}return!i||sa.test(i)||oi.test(i)||ss.test(i)?"low":rs.test(i)?"high":"medium"}function Us(r){const e=r.createTexture();return e?(r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindTexture(r.TEXTURE_2D,null),e):null}function hi(r,e){const t=r.createTexture();return t?(r.bindTexture(r.TEXTURE_2D,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,e,Wi,0,r.RGBA,r.HALF_FLOAT,null),r.bindTexture(r.TEXTURE_2D,null),t):null}function $e(r,e,t,i,s,n,u=!1){const c=r.createFramebuffer(),o=Us(r);if(!c||!o)return c&&r.deleteFramebuffer(c),o&&r.deleteTexture(o),null;r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,i,e,t,0,s,n,null),r.bindFramebuffer(r.FRAMEBUFFER,c),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);const h=!u||r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindTexture(r.TEXTURE_2D,null),h?{fbo:c,tex:o}:(r.deleteFramebuffer(c),r.deleteTexture(o),null)}function Os(r,e,t,i){const s=$e(r,1,1,e,t,i,!0);return s?(r.deleteFramebuffer(s.fbo),r.deleteTexture(s.tex),!0):!1}function ma(r,e){e.brightRawFbo&&r.deleteFramebuffer(e.brightRawFbo),e.brightRawTex&&r.deleteTexture(e.brightRawTex),e.brightPackFbo&&r.deleteFramebuffer(e.brightPackFbo),e.brightPackTex&&r.deleteTexture(e.brightPackTex),e.brightRawFbo=null,e.brightRawTex=null,e.brightPackFbo=null,e.brightPackTex=null,e.brightW=0,e.brightH=0}function ga(r,e){e.hdrFbo&&r.deleteFramebuffer(e.hdrFbo),e.hdrTex&&r.deleteTexture(e.hdrTex),e.hdrFbo=null,e.hdrTex=null,ma(r,e)}function pa(r,e){e.farFbo&&r.deleteFramebuffer(e.farFbo),e.farTex&&r.deleteTexture(e.farTex),e.coarseFbo&&r.deleteFramebuffer(e.coarseFbo),e.coarseTex&&r.deleteTexture(e.coarseTex),e.midFbo&&r.deleteFramebuffer(e.midFbo),e.midTex&&r.deleteTexture(e.midTex),ga(r,e)}function Bt(r,e,t,i){r&&i&&e.generation===t&&!r.isContextLost()&&(e.fboA&&r.deleteFramebuffer(e.fboA),e.fboB&&r.deleteFramebuffer(e.fboB),e.texA&&r.deleteTexture(e.texA),e.texB&&r.deleteTexture(e.texB)),e.fboA=null,e.fboB=null,e.texA=null,e.texB=null,e.w=0,e.h=0,e.ping=0;const s=e.valid;e.valid=!1,s&&(e.primedZero=!1),e.mouseWasActive=!1,e.lastStepMs=0,e.lastSimMs=0}const Ws={base:0,mid:1,fine:2,direct:3};function Ns(r,e,t){return Ws[r]|(e?4:0)|(t?8:0)}class Gt{constructor(e,t,i,s,n,u,c,o,h,l,g,p,d,a,v,b,L,S){f(this,"glCanvas"),f(this,"gl"),f(this,"isMobile"),f(this,"isMobileGpu"),f(this,"isConstrainedMobile"),f(this,"preferStatic"),f(this,"profileW"),f(this,"maxHalfCap"),f(this,"baseQuality"),f(this,"isWeakGpu"),f(this,"useR16fFill"),f(this,"sharedVs"),f(this,"vao"),f(this,"zFbo"),f(this,"zTex"),f(this,"bakeFbo"),f(this,"posTex"),f(this,"frameTex"),f(this,"lutTex"),f(this,"lutReady",!1),f(this,"ringZ",null),f(this,"ringBake",null),f(this,"fill",null),f(this,"brightExtract",null),f(this,"brightExtractFluid",null),f(this,"brightPack",null),f(this,"spectral",null),f(this,"compFull",null),f(this,"compFullFluid",null),f(this,"compHalf",null),f(this,"compHalfFluid",null),f(this,"fluidUpdate",null),f(this,"fluidWarpDisp",null),f(this,"radianceProgs",new Map),f(this,"parallelExt"),f(this,"inv0"),f(this,"inv01"),f(this,"runtimeWarmed",!1),f(this,"interactWarmed",!1),f(this,"fluidWarmed",!1),f(this,"fillCache",new Map),f(this,"scratchPool",new Map),f(this,"useRg8Bright",!0),f(this,"frameCounter",0),f(this,"hasher",new Ds),f(this,"cachedProfileValid",!1),f(this,"cachedProfileLo",0),f(this,"cachedProfileHi",0),f(this,"cachedProfileAltGrad",!1),f(this,"profileMeta",{ringCount:0,flickerMult:1,hasAltGrad:!1,lo:0,hi:0}),f(this,"lastRendered",{tickSeq:-1,width:0,height:0,styleId:"",quality:"high",profileLo:0,profileHi:0,flickerMult:1,hasAltGrad:!1,offsetU:0,offsetV:0,zoom:1}),f(this,"ringGeom",new Float32Array(me*4)),f(this,"ringXform",new Float32Array(me*4)),f(this,"ringIntensity",new Float32Array(me)),f(this,"ringExtra",new Float32Array(me*4)),f(this,"ringField",new Float32Array(me*4)),f(this,"ringField2",new Float32Array(me*4)),f(this,"ringFieldB",new Float32Array(me*4)),f(this,"ringGeomU32",new Uint32Array(this.ringGeom.buffer)),f(this,"ringXformU32",new Uint32Array(this.ringXform.buffer)),f(this,"ringExtraU32",new Uint32Array(this.ringExtra.buffer)),f(this,"ringFieldU32",new Uint32Array(this.ringField.buffer)),f(this,"ringField2U32",new Uint32Array(this.ringField2.buffer)),f(this,"ringFieldBU32",new Uint32Array(this.ringFieldB.buffer)),f(this,"cachedParticlesRef",null),f(this,"cachedParticlesU32",null),f(this,"cachedTrailsRef",null),f(this,"cachedTrailsU32",null),this.glCanvas=e,this.gl=t,this.isMobile=i,this.isMobileGpu=s,this.isConstrainedMobile=n,this.preferStatic=u,this.profileW=c,this.baseQuality=o,this.isWeakGpu=h;const D=o==="low"||o==="ultraLow";this.maxHalfCap=i||D?10:24,this.useR16fFill=l,this.sharedVs=g,this.vao=p,this.zFbo=d,this.zTex=a,this.bakeFbo=v,this.posTex=b,this.frameTex=L,this.lutTex=S,this.parallelExt=t.getExtension("KHR_parallel_shader_compile"),this.inv0=[t.COLOR_ATTACHMENT0],this.inv01=[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]}static create(e,t,i){const s=!!t.getExtension("EXT_color_buffer_float");if(!(s||t.getExtension("EXT_color_buffer_half_float")))return console.warn(`[${yt}] Half-float framebuffer support is unavailable.`),null;const n=ci(t),u=_t(n),c=!!(n&&oi.test(n)),o=i||c&&kt(),h=!ui(),l=h&&(u||ha()||fa()),g=typeof navigator<"u"?navigator:null,p=pt()!==null,d=o&&!p&&g!==null&&g.hardwareConcurrency>0&&g.hardwareConcurrency<=4&&(g.deviceMemory===void 0||g.deviceMemory<=4),a=o&&h&&(d||!!(n&&as.test(n))),v=Bs(t),b=o||v==="low"||v==="ultraLow"?wr:Pr,L=s&&Os(t,t.R16F,t.RED,t.HALF_FLOAT),S=t.createShader(t.VERTEX_SHADER),D=t.createVertexArray(),w=hi(t,b),m=hi(t,b),A=hi(t,b),F=t.createTexture(),C=t.createFramebuffer(),I=t.createFramebuffer();if(!S||!D||!w||!m||!A||!F||!C||!I)return S&&t.deleteShader(S),D&&t.deleteVertexArray(D),w&&t.deleteTexture(w),m&&t.deleteTexture(m),A&&t.deleteTexture(A),F&&t.deleteTexture(F),C&&t.deleteFramebuffer(C),I&&t.deleteFramebuffer(I),null;t.shaderSource(S,Gr),t.compileShader(S),t.bindFramebuffer(t.FRAMEBUFFER,C),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,w,0);const P=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;t.bindFramebuffer(t.FRAMEBUFFER,I),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,m,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,A,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]);const N=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;return t.bindFramebuffer(t.FRAMEBUFFER,null),!P||!N?(t.deleteShader(S),t.deleteVertexArray(D),t.deleteTexture(w),t.deleteTexture(m),t.deleteTexture(A),t.deleteTexture(F),t.deleteFramebuffer(C),t.deleteFramebuffer(I),console.warn(`[${yt}] Ring profile framebuffers are incomplete.`),null):new Gt(e,t,o,c,a,l,b,v,u,L,S,D,C,w,I,m,A,F)}uploadLut(e){const t=this.gl;t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,this.lutTex),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_3D,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage3D(t.TEXTURE_3D,0,t.RGB8,mt,mt,mt,0,t.RGB,t.UNSIGNED_BYTE,e),this.lutReady=!0}submitProgram(e,t,i){const s=this.gl,n=s.createShader(s.FRAGMENT_SHADER),u=s.createProgram();return!n||!u?(n&&s.deleteShader(n),u&&s.deleteProgram(u),{program:null,fs:null,uniformNames:t,samplers:i,u:null,failed:!0}):(s.shaderSource(n,e),s.compileShader(n),s.attachShader(u,this.sharedVs),s.attachShader(u,n),s.linkProgram(u),{program:u,fs:n,uniformNames:t,samplers:i,u:null,failed:!1})}finishProgram(e){if(e.u&&e.program)return{program:e.program,u:e.u};if(e.failed||!e.program)return null;const t=this.gl,i=e.program,s=e.fs;if(!t.getProgramParameter(i,t.LINK_STATUS)){const u=t.getProgramInfoLog(i)||"",c=t.getShaderInfoLog(this.sharedVs)||"",o=s&&t.getShaderInfoLog(s)||"";return console.warn(`[${yt}] Shader link failed: ${u}
${c}
${o}`),s&&(t.detachShader(i,s),t.deleteShader(s)),t.detachShader(i,this.sharedVs),t.deleteProgram(i),e.program=null,e.fs=null,e.failed=!0,null}s&&(t.detachShader(i,s),t.deleteShader(s),e.fs=null),t.detachShader(i,this.sharedVs);const n={};for(let u=0;u<e.uniformNames.length;u++){const c=e.uniformNames[u];n[c]=t.getUniformLocation(i,c)}if(e.samplers.length>0){t.useProgram(i);for(let u=0;u<e.samplers.length;u++){const[c,o]=e.samplers[u],h=t.getUniformLocation(i,c);h&&t.uniform1i(h,o)}}return e.u=n,{program:i,u:n}}isProgramReady(e){return e.u||e.failed||!e.program||!this.parallelExt?!0:!!this.gl.getProgramParameter(e.program,this.parallelExt.COMPLETION_STATUS_KHR)}getOrSubmitRadiance(e,t,i){const s=Ns(e,t,i),n=this.radianceProgs.get(s);if(n)return n;const u=e==="mid"||e==="fine",c=e==="base"||e==="direct",o=e==="base"||e==="mid",h=e==="mid"||e==="fine",l=[...ns];c&&l.push("uFillColor"),i&&l.push(...os),o&&l.push("uInnerBand"),h&&l.push("uOuterBand");const g=[["uRingPosTex",1],["uRingFrameTex",2]];c&&g.push(["uFillTex",3]),u&&g.push(["uPrevTex",4]),t&&g.push(["uAcesLut",5]);const p=this.submitProgram(Vr({tier:e,includeDisplay:t,hasAltGrad:i,maxHalfSamples:this.maxHalfCap}),l,g);return this.radianceProgs.set(s,p),p}submitRingZ(){return this.ringZ??(this.ringZ=this.submitProgram(Xr(this.profileW),ls,[]))}submitRingBake(){return this.ringBake??(this.ringBake=this.submitProgram(Hr(this.profileW),us,cs))}submitFill(){return this.fill??(this.fill=this.submitProgram($r,hs,[]))}submitBrightExtract(e){return e?this.brightExtractFluid??(this.brightExtractFluid=this.submitProgram(ta(!0),Ps,Cs)):this.brightExtract??(this.brightExtract=this.submitProgram(ta(!1),Fs,ws))}submitBrightPack(){return this.brightPack??(this.brightPack=this.submitProgram(qr,Ss,Es))}submitSpectral(){return this.spectral??(this.spectral=this.submitProgram(Zr,li,fs))}submitComp(e,t){return t?e?this.compHalfFluid??(this.compHalfFluid=this.submitProgram(It(!0,!0),ps,bs)):this.compHalf??(this.compHalf=this.submitProgram(It(!1,!0),gs,Ts)):e?this.compFullFluid??(this.compFullFluid=this.submitProgram(It(!0,!1),ms,xs)):this.compFull??(this.compFull=this.submitProgram(It(!1,!1),ds,vs))}submitFluidUpdate(){return this.fluidUpdate??(this.fluidUpdate=this.submitProgram(Yr,Rs,Ms))}submitFluidWarpDisp(){return this.fluidWarpDisp??(this.fluidWarpDisp=this.submitProgram(Kr,ys,As))}prewarmFrameOne(e,t){this.submitRingZ(),this.submitRingBake(),this.submitFill(),t>=220&&e>0?(this.getOrSubmitRadiance("base",!1,!1),(e>=2&&t>=320||e>=1&&t>=720)&&this.getOrSubmitRadiance("mid",!1,!1),this.getOrSubmitRadiance("fine",!0,!1)):this.getOrSubmitRadiance("direct",!0,!1),this.gl.flush()}prewarmRuntime(e,t){let i=!1;if(this.runtimeWarmed||(this.runtimeWarmed=!0,i=!0,this.getOrSubmitRadiance("fine",!1,!1),t&&this.getOrSubmitRadiance("mid",!1,!1)),e&&!this.fluidWarmed&&(this.fluidWarmed=!0,i=!0,this.submitFluidUpdate(),this.submitFluidWarpDisp(),this.interactWarmed&&(this.submitBrightExtract(!0),this.submitComp(!0,!0))),!this.isMobile&&!this.interactWarmed){this.prewarmInteraction(t);return}i&&this.gl.flush()}prewarmInteraction(e){this.interactWarmed||(this.interactWarmed=!0,this.getOrSubmitRadiance("base",!1,!0),this.getOrSubmitRadiance("fine",!0,!0),this.getOrSubmitRadiance("fine",!1,!0),(e||!this.isMobile)&&this.getOrSubmitRadiance("mid",!1,!0),this.submitBrightExtract(!1),this.submitBrightPack(),this.submitSpectral(),this.submitComp(!1,!0),!this.isMobile&&this.baseQuality!=="low"&&this.baseQuality!=="ultraLow"&&this.submitComp(!1,!1),this.fluidWarmed&&(this.submitBrightExtract(!0),this.submitComp(!0,!0)),this.gl.flush())}allocHdrFbo(e,t){const i=this.gl;return $e(i,e,t,i.RGBA16F,i.RGBA,i.HALF_FLOAT)}getOrBakeFill(e,t,i,s){const n=(Math.round(t*100)/100).toFixed(2),u=`${e}|${n}`,c=this.fillCache.get(u);if(c)return this.fillCache.delete(u),this.fillCache.set(u,c),c;const o=this.finishProgram(this.submitFill());if(!o)return null;const h=this.isMobile?64:128,l=this.isMobile?128:256,g=t>=1?Math.min(l,Math.max(h,Math.round(h*t))):h,p=t>=1?h:Math.min(l,Math.max(h,Math.round(h/t)));if(this.fillCache.size>=es){const v=this.fillCache.keys().next().value;if(v!==void 0){const b=this.fillCache.get(v);this.fillCache.delete(v),b&&this.gl.deleteTexture(b)}}const d=this.gl,a=this.useR16fFill?$e(d,g,p,d.R16F,d.RED,d.HALF_FLOAT):$e(d,g,p,d.RGBA16F,d.RGBA,d.HALF_FLOAT);return a?(d.bindFramebuffer(d.FRAMEBUFFER,a.fbo),d.viewport(0,0,g,p),d.useProgram(o.program),d.uniform2f(o.u.uHalfWorld,i,s),d.uniform1f(o.u.uCameraDist,e),d.drawArrays(d.TRIANGLES,0,3),d.bindFramebuffer(d.FRAMEBUFFER,null),d.deleteFramebuffer(a.fbo),this.fillCache.set(u,a.tex),a.tex):null}getScratchSet(e,t){const i=`${e}x${t}`,s=this.scratchPool.get(i);if(s)return this.scratchPool.delete(i),this.scratchPool.set(i,s),s;const n={w:e,h:t,farFbo:null,farTex:null,farW:0,farH:0,coarseFbo:null,coarseTex:null,coarseW:0,coarseH:0,midFbo:null,midTex:null,midW:0,midH:0,hdrFbo:null,hdrTex:null,brightRawFbo:null,brightRawTex:null,brightPackFbo:null,brightPackTex:null,brightW:0,brightH:0,lastHdrFrame:this.frameCounter,lastDiffFrame:this.frameCounter};return this.scratchPool.set(i,n),n}ensureScratchMid(e){if(e.midFbo&&e.midTex)return!0;const t=Math.max(1,e.w+1>>1),i=Math.max(1,e.h+1>>1),s=this.allocHdrFbo(t,i);return s?(e.midFbo=s.fbo,e.midTex=s.tex,e.midW=t,e.midH=i,!0):!1}ensureScratchCoarse(e){if(e.coarseFbo&&e.coarseTex)return!0;const t=Math.max(1,e.w+1>>1),i=Math.max(1,e.h+1>>1),s=this.isMobile?48:128,n=Math.min(t,Math.max(s,e.w+3>>2)),u=Math.min(i,Math.max(s,e.h+3>>2)),c=this.allocHdrFbo(n,u);return c?(e.coarseFbo=c.fbo,e.coarseTex=c.tex,e.coarseW=n,e.coarseH=u,!0):!1}ensureScratchFar(e){if(e.farFbo&&e.farTex)return!0;const t=Math.min(e.coarseW,Math.max(64,e.w+7>>3)),i=Math.min(e.coarseH,Math.max(64,e.h+7>>3)),s=this.allocHdrFbo(t,i);return s?(e.farFbo=s.fbo,e.farTex=s.tex,e.farW=t,e.farH=i,!0):!1}ensureScratchHdr(e){if(e.lastHdrFrame=this.frameCounter,e.hdrFbo&&e.hdrTex)return!0;const t=this.allocHdrFbo(e.w,e.h);return t?(e.hdrFbo=t.fbo,e.hdrTex=t.tex,!0):!1}ensureScratchBright(e){if(e.lastDiffFrame=this.frameCounter,e.brightRawFbo&&e.brightRawTex&&e.brightPackFbo&&e.brightPackTex)return!0;const t=this.gl,i=Math.max(1,e.w+1>>1),s=Math.max(1,e.h+1>>1);let n=null,u=null;return this.useRg8Bright&&(n=$e(t,i,s,t.R8,t.RED,t.UNSIGNED_BYTE,!0),u=n?$e(t,i,s,t.RG8,t.RG,t.UNSIGNED_BYTE,!0):null,(!n||!u)&&(n&&(t.deleteFramebuffer(n.fbo),t.deleteTexture(n.tex)),u&&(t.deleteFramebuffer(u.fbo),t.deleteTexture(u.tex)),this.useRg8Bright=!1,n=null,u=null)),(!n||!u)&&(n=$e(t,i,s,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,!0),u=n?$e(t,i,s,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,!0):null),!n||!u?(n&&(t.deleteFramebuffer(n.fbo),t.deleteTexture(n.tex)),u&&(t.deleteFramebuffer(u.fbo),t.deleteTexture(u.tex)),!1):(e.brightRawFbo=n.fbo,e.brightRawTex=n.tex,e.brightPackFbo=u.fbo,e.brightPackTex=u.tex,e.brightW=i,e.brightH=s,!0)}ensureFluidBuffers(e,t,i,s){const n=this.isMobile?Math.max(96,Math.min(256,t+3>>2)):Math.max(128,t+1>>1),u=this.isMobile?Math.max(96,Math.min(256,i+3>>2)):Math.max(128,i+1>>1);if(e.generation===s&&e.fboA&&e.fboB&&e.texA&&e.texB&&e.w===n&&e.h===u)return!0;const c=e.primedZero;Bt(this.gl,e,s,!0);const o=this.gl,h=$e(o,n,u,o.RGBA16F,o.RGBA,o.HALF_FLOAT),l=h?$e(o,n,u,o.RGBA16F,o.RGBA,o.HALF_FLOAT):null;return!h||!l?(h&&(o.deleteFramebuffer(h.fbo),o.deleteTexture(h.tex)),!1):(e.generation=s,e.fboA=h.fbo,e.texA=h.tex,e.fboB=l.fbo,e.texB=l.tex,e.w=n,e.h=u,e.valid=!1,e.primedZero=c,e.ping=0,!0)}uploadRadianceUniforms(e,t,i,s,n,u,c,o,h,l,g){const p=this.gl;p.uniform4f(e.uWorldMap,t,i,s,n),p.uniform1i(e.uRingCount,u),p.uniform4f(e.uAdaptParams,Math.min(c.maxHalf,this.maxHalfCap),Math.min(c.minHalf,this.maxHalfCap),c.adaptStart,1/Math.max(c.adaptSpan,1e-4)),p.uniform4fv(e.uRingGeom,this.ringGeom),p.uniform4fv(e.uRingXform,this.ringXform),p.uniform4fv(e.uRingIntensity,this.ringIntensity),p.uniform3fv(e.uArcColorSin,o.baseSin),p.uniform3fv(e.uArcColorCos,o.baseCos),p.uniform3fv(e.uArcTapColor,o.baseTapRgb),h&&(p.uniform3fv(e.uAltArcColorSin,o.altSin),p.uniform3fv(e.uAltArcColorCos,o.altCos),p.uniform3fv(e.uAltArcTapColor,o.altTapRgb)),e.uFillColor&&p.uniform3f(e.uFillColor,l[0],l[1],l[2]),p.uniform1f(e.uCameraDist,g)}computeProfileAndUniforms(e,t){const i=Math.min(t.ringCount,me);let s=1;i>0&&t.ringFlicker[0][3]>=.5&&(s=t.ringFlicker[0][0]);for(let l=0;l<me;l++)this.ringIntensity[l]=0;for(let l=0;l<i;l++){const g=t.rings[l],p=t.ringXform[l],d=t.fieldA[l],a=t.fieldB[l],v=l*4,b=Math.max(g.radius,.1),L=Math.min(Math.max(p[2],.025),1);this.ringGeom[v+0]=g.center[0],this.ringGeom[v+1]=g.center[1],this.ringGeom[v+2]=b,this.ringGeom[v+3]=b*L,this.ringXform[v+0]=p[0],this.ringXform[v+1]=p[1],this.ringXform[v+2]=L,this.ringXform[v+3]=1/b,this.ringIntensity[l]=g.intensity*Qr*s,this.ringExtra[v+0]=0,this.ringExtra[v+1]=0,this.ringExtra[v+2]=t.ringLumWave[l],this.ringExtra[v+3]=t.interRingLumWave[l],this.ringField[v+0]=d[0],this.ringField[v+1]=d[1],this.ringField[v+2]=d[2],this.ringField[v+3]=g.fieldSize,this.ringField2[v+0]=g.fieldInnerOffset,this.ringField2[v+1]=g.fieldPower,this.ringField2[v+2]=1,this.ringField2[v+3]=0,this.ringFieldB[v+0]=a[0],this.ringFieldB[v+1]=a[1],this.ringFieldB[v+2]=g.pullZ,this.ringFieldB[v+3]=a[2]}const n=e.interact.lightGradient;let u=!1;if(n&&n.amount>.001&&i>0){const l=n.trigger==="click";if((l?t.mouseTriggerWeights[1]:n.trigger==="both"?t.mouseTriggerWeights[2]:t.mouseTriggerWeights[0])>.001){const g=t.mouseMask[0],p=t.mouseMask[1],d=Math.max(t.lightGradArea[0],1);for(let a=0;a<i;a++){const v=a*4,b=g-this.ringGeom[v],L=p-this.ringGeom[v+1],S=this.ringGeom[v+2]+d;if(b*b+L*L<S*S){u=!0;break}}}if(!u&&t.trailCount>0){const g=t.mouseEffect[2]>.5,p=Math.max(t.mouseEffect[3],3),d=t.trails;for(let a=0;a<t.trailCount&&!u;a++){const v=a*4,b=d[v+2];if(l&&b>=0)continue;const L=Math.abs(b),S=g?L+p:L,D=d[v],w=d[v+1];for(let m=0;m<i;m++){const A=m*4,F=D-this.ringGeom[A],C=w-this.ringGeom[A+1],I=this.ringGeom[A+2]+S;if(F*F+C*C<I*I){u=!0;break}}}}}if(i===0){const l=this.profileMeta;return l.ringCount=0,l.flickerMult=s,l.hasAltGrad=u,l.lo=0,l.hi=0,l}this.cachedParticlesRef!==t.particles&&(this.cachedParticlesRef=t.particles,this.cachedParticlesU32=new Uint32Array(t.particles.buffer,t.particles.byteOffset,t.particles.length)),this.cachedTrailsRef!==t.trails&&(this.cachedTrailsRef=t.trails,this.cachedTrailsU32=new Uint32Array(t.trails.buffer,t.trails.byteOffset,t.trails.length));const c=this.hasher;c.reset(),c.u32(i),c.bool(u),c.bool(t.hasTwinField),c.arr(t.interLightGradParams),c.arr(t.lightGradArea),c.arr(t.lumAnimParams),c.arr(t.lumAnimTime),c.arr(t.lumInterParams),c.bool(e.noise!==null),c.f32(e.noise?e.noise.scale:0),c.f32(t.noiseStrength),c.f32(t.noiseDrift[0]),c.f32(t.noiseDrift[1]),c.f32(t.noisePhase),c.arr(t.mouseMask),c.arr(t.mouseTriggerWeights),c.arr(t.mouseEffect),c.u32(t.particleCount),c.u32(t.trailCount);const o=i*4;c.u32View(this.ringExtraU32,o),c.u32View(this.ringGeomU32,o),c.u32View(this.ringXformU32,o),c.u32View(this.ringFieldU32,o),c.u32View(this.ringField2U32,o),c.u32View(this.ringFieldBU32,o),t.particleCount>0&&this.cachedParticlesU32&&c.u32View(this.cachedParticlesU32,t.particleCount*4),t.trailCount>0&&this.cachedTrailsU32&&c.u32View(this.cachedTrailsU32,t.trailCount*4);const h=this.profileMeta;return h.ringCount=i,h.flickerMult=s,h.hasAltGrad=u,h.lo=c.lo,h.hi=c.hi,h}render(e,t,i,s,n,u,c,o,h,l,g,p,d){if(!this.lutReady)return!1;this.frameCounter+=1;const a=this.gl,{ringCount:v,flickerMult:b,hasAltGrad:L,lo:S,hi:D}=this.computeProfileAndUniforms(i,o),w=Math.max(e,t),m=w>=220&&v>0,A=m&&(v>=2&&w>=320||v>=1&&w>=720);l.lastStyleId!==i.id&&(l.lastStyleId=i.id,l.valid=!1,l.primedZero=!1,l.mouseWasActive=!1,l.lastStepMs=0);const F=i.viscousFluid,C=i.interact.viscousFluid,I=!!(F||C);let P=!1,N=0;I?p?(l.primedZero=!0,P=!1):l.valid?P=!0:l.primedZero?(P=!0,N=2):(l.primedZero=!0,P=!1):(l.valid=!1,l.primedZero=!1,l.mouseWasActive=!1,l.lastStepMs=0);const H=i.interact.diffraction;let k=!!(!p&&H&&o.diffractionOpen>5e-4&&H.intensity>5e-4),x=L;if(x&&this.isMobile&&d>=0){const q=P||k;(m?this.isProgramReady(this.getOrSubmitRadiance("base",!1,!0))&&this.isProgramReady(this.getOrSubmitRadiance("fine",!q,!0))&&(!A||this.isProgramReady(this.getOrSubmitRadiance("mid",!1,!0))):this.isProgramReady(this.getOrSubmitRadiance("direct",!q,!0)))||(x=!1)}const R=h.offsetU,M=h.offsetV,_=Math.max(h.zoom,.01),E=this.lastRendered;if(d>=0&&!P&&!k&&E.tickSeq===d&&E.width===e&&E.height===t&&E.styleId===i.id&&E.quality===s&&E.profileLo===S&&E.profileHi===D&&E.flickerMult===b&&E.hasAltGrad===x&&E.offsetU===R&&E.offsetV===M&&E.zoom===_)return!0;const j=e/Math.max(t,1),Q=yi(i.cameraDistance),Z=Math.sqrt(Math.max(j,1e-4)),re=Q*Z,z=Q/Z,$=1/_,se=re*$,ae=z*$,he=2*se,ge=2*ae,oe=-(.5+R)*he,le=-(.5+M)*ge,ue=ts[s],ce=ks(i);if(a.bindVertexArray(this.vao),v>0&&(!this.cachedProfileValid||S!==this.cachedProfileLo||D!==this.cachedProfileHi||x!==this.cachedProfileAltGrad)){const q=this.finishProgram(this.submitRingZ()),te=this.finishProgram(this.submitRingBake());if(!q||!te)return!1;this.cachedProfileValid=!0,this.cachedProfileLo=S,this.cachedProfileHi=D,this.cachedProfileAltGrad=x,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null);const G=q.u;a.bindFramebuffer(a.FRAMEBUFFER,this.zFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,this.profileW,v),a.useProgram(q.program),a.uniform1i(G.uRingCount,v),a.uniform4fv(G.uRingGeom,this.ringGeom),a.uniform4fv(G.uRingXform,this.ringXform),a.uniform4fv(G.uRingField,this.ringField),a.uniform4fv(G.uRingField2,this.ringField2),a.uniform4fv(G.uRingFieldB,this.ringFieldB),a.uniform1i(G.uHasTwinField,o.hasTwinField?1:0),a.uniform4fv(G.uRingExtra,this.ringExtra),a.uniform2f(G.uNoiseParams,i.noise?1:0,i.noise?i.noise.scale:0),a.uniform4f(G.uNoiseAnim,o.noiseStrength,o.noiseDrift[0],o.noiseDrift[1],o.noisePhase),a.uniform1i(G.uParticleCount,o.particleCount),o.particleCount>0&&a.uniform4fv(G.uParticles,o.particles),a.uniform4f(G.uMouseMask,o.mouseMask[0],o.mouseMask[1],o.mouseMask[2],o.mouseMask[3]),a.uniform4f(G.uMouseTriggerWeights,o.mouseTriggerWeights[0],o.mouseTriggerWeights[1],o.mouseTriggerWeights[2],o.mouseTriggerWeights[3]),a.uniform4f(G.uMouseEffect,o.mouseEffect[0],o.mouseEffect[1],o.mouseEffect[2],o.mouseEffect[3]),a.uniform1i(G.uTrailCount,o.trailCount),o.trailCount>0&&a.uniform4fv(G.uTrails,o.trails),a.uniform4f(G.uInterLightGradParams,o.interLightGradParams[0],o.interLightGradParams[1],o.interLightGradParams[2],o.interLightGradParams[3]),a.uniform4f(G.uLightGradArea,o.lightGradArea[0],o.lightGradArea[1],o.lightGradArea[2],o.lightGradArea[3]),a.uniform4f(G.uLumAnimParams,o.lumAnimParams[0],o.lumAnimParams[1],o.lumAnimParams[2],o.lumAnimParams[3]),a.uniform4f(G.uLumAnimTime,o.lumAnimTime[0],o.lumAnimTime[1],o.lumAnimTime[2],o.lumAnimTime[3]),a.uniform4f(G.uLumInterParams,o.lumInterParams[0],o.lumInterParams[1],o.lumInterParams[2],o.lumInterParams[3]),a.drawArrays(a.TRIANGLES,0,3);const J=te.u;a.bindFramebuffer(a.FRAMEBUFFER,this.bakeFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv01),a.viewport(0,0,this.profileW,v),a.useProgram(te.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.zTex),a.uniform1i(J.uRingCount,v),a.uniform1i(J.uHasAltGrad,x?1:0),a.uniform4fv(J.uRingGeom,this.ringGeom),a.uniform4fv(J.uRingXform,this.ringXform),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,null)}const Ue=this.getOrBakeFill(i.cameraDistance,j,re,z);if(!Ue)return!1;const T=m||P||k?this.getScratchSet(e,t):null;let fe=null,Le=null,de=null,Te=null,Oe=null,ne=null;const be=!!(H&&(this.isMobile||s==="low"||s==="ultraLow"||H.spread<=.03));if(k){const q=this.submitBrightExtract(P),te=this.submitBrightPack(),G=be?this.submitSpectral():null,J=this.submitComp(P,be);this.isMobile&&d>=0&&(!this.isProgramReady(q)||!this.isProgramReady(te)||G!==null&&!this.isProgramReady(G)||!this.isProgramReady(J))?k=!1:(Oe=this.finishProgram(q),ne=this.finishProgram(te),Te=G?this.finishProgram(G):null,de=this.finishProgram(J),(!Oe||!ne||be&&!Te||!de||!T||!this.ensureScratchHdr(T)||!this.ensureScratchBright(T)||be&&!this.ensureScratchMid(T))&&(k=!1))}P&&(fe=this.finishProgram(this.submitFluidUpdate()),Le=k?null:this.finishProgram(this.submitFluidWarpDisp()),(!fe||!k&&!Le||!T||!this.ensureScratchHdr(T)||!this.ensureFluidBuffers(l,e,t,g))&&(k&&(k=!1),P=!1));const We=P||k;T&&(!k&&T.brightRawFbo&&this.frameCounter-T.lastDiffFrame>ra&&ma(a,T),!We&&T.hdrFbo&&this.frameCounter-T.lastHdrFrame>ra&&ga(a,T));let ze=!1,U=!1,ee=null,Re=null,Ce=null;if(m&&T&&this.ensureScratchMid(T)&&(ee=this.finishProgram(this.getOrSubmitRadiance("base",!1,x)),Ce=this.finishProgram(this.getOrSubmitRadiance("fine",!We,x)),ee&&Ce&&(ze=!0,A&&this.ensureScratchCoarse(T)&&(Re=this.finishProgram(this.getOrSubmitRadiance("mid",!1,x)),Re&&(U=!0)))),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.posTex),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,this.frameTex),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Ue),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_3D,this.lutTex),ze&&T&&ee&&Ce){const q=Math.max(2*se/Math.max(T.midW,1),2*ae/Math.max(T.midH,1)),te=ue.sharpBandScale,G=Math.max(.28,Math.max(q*3,.42)*te),J=Math.max(G+q*4,Math.max(q*6,.84)*te),Fe=q*2.5;if(U&&T.coarseFbo&&T.coarseTex&&Re){const Pe=Math.max(2*se/Math.max(T.coarseW,1),2*ae/Math.max(T.coarseH,1)),De=Math.max(J,Math.max(Pe*4,1.6)*te),pe=Math.max(De+Pe*4,J+Fe+.05,Math.max(Pe*7.5,2.9)*te),Se=Pe*2.5;if(!this.isMobile&&v>=3&&w>=900&&this.ensureScratchFar(T)&&T.farW<T.coarseW&&T.farH<T.coarseH&&T.farFbo&&T.farTex){const Me=Math.max(2*se/Math.max(T.farW,1),2*ae/Math.max(T.farH,1)),we=Math.max(pe,Math.max(Me*5,4.8)*te),Ae=Math.max(we+Me*4,pe+Se+.05,Math.max(Me*9,8)*te),Ie=Me*2.5;a.bindFramebuffer(a.FRAMEBUFFER,T.farFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.farW,T.farH),a.useProgram(ee.program),this.uploadRadianceUniforms(ee.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.uniform2f(ee.u.uInnerBand,we,Ae),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,T.coarseFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.coarseW,T.coarseH),a.useProgram(Re.program),this.uploadRadianceUniforms(Re.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,T.farTex),a.uniform2f(Re.u.uInnerBand,De,pe),a.uniform4f(Re.u.uOuterBand,we,Ae,Ae+Mt,Ae+Ie),a.drawArrays(a.TRIANGLES,0,3)}else a.bindFramebuffer(a.FRAMEBUFFER,T.coarseFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.coarseW,T.coarseH),a.useProgram(ee.program),this.uploadRadianceUniforms(ee.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.uniform2f(ee.u.uInnerBand,De,pe),a.drawArrays(a.TRIANGLES,0,3);a.bindFramebuffer(a.FRAMEBUFFER,T.midFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.midW,T.midH),a.useProgram(Re.program),this.uploadRadianceUniforms(Re.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,T.coarseTex),a.uniform2f(Re.u.uInnerBand,G,J),a.uniform4f(Re.u.uOuterBand,De,pe,pe+Mt,pe+Se),a.drawArrays(a.TRIANGLES,0,3)}else a.bindFramebuffer(a.FRAMEBUFFER,T.midFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.midW,T.midH),a.useProgram(ee.program),this.uploadRadianceUniforms(ee.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.uniform2f(ee.u.uInnerBand,G,J),a.drawArrays(a.TRIANGLES,0,3);We&&T.hdrFbo?(a.bindFramebuffer(a.FRAMEBUFFER,T.hdrFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0)):a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(Ce.program),this.uploadRadianceUniforms(Ce.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,T.midTex),a.uniform4f(Ce.u.uOuterBand,G,J,J+Mt,J+Fe),a.drawArrays(a.TRIANGLES,0,3),a.bindTexture(a.TEXTURE_2D,null)}else{const q=this.finishProgram(this.getOrSubmitRadiance("direct",!We,x));if(!q)return!1;We&&T!=null&&T.hdrFbo?(a.bindFramebuffer(a.FRAMEBUFFER,T.hdrFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0)):a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(q.program),this.uploadRadianceUniforms(q.u,he,ge,oe,le,v,ue,ce,x,i.fillColor,i.cameraDistance),a.drawArrays(a.TRIANGLES,0,3)}if(We&&T!=null&&T.hdrTex){const q=T.hdrTex;let te=null;const G=l.lastSimMs>0?Math.min(Math.max((u-l.lastSimMs)/1e3,1/144),1/20):1/60;if(l.lastSimMs=u,P&&fe&&l.fboA&&l.fboB&&l.texA&&l.texB){const J=c.x/se*.5+.5+R,Fe=c.y/ae*.5+.5+M,Pe=C?o.fluidTriggerWeight:0,De=Pe>.02;De&&!l.mouseWasActive&&(l.prevMouseU=J,l.prevMouseV=Fe),l.mouseWasActive=De;const pe=l.ping===0?l.fboA:l.fboB,Se=l.ping===0?l.texA:l.texB,Me=l.ping===0?l.texB:l.texA,we=l.lastStepMs>0?u-l.lastStepMs:999;if(te=Me,!l.valid||we>=14.5){const Ae=l.lastStepMs<=0?G:Math.min(Math.max(we/1e3,.006944444444444444),.05),Ie=Ae*60;l.lastStepMs=u;const qe=C&&Pe>.05?C:F??C,Ke=Math.min(Math.max(qe.viscosity,.05),.95),ut=Math.max(qe.restoreSpeed,.05),ke=Math.exp(-ut*Ae*1.45),y=Math.pow(.84+.1*Ke,Ie),B=Math.min(Math.max(Ke*.44*Ie,0),.48),O=Math.max(j,.1),W=1/O,Y=Math.max((C?.radius??18)/(2*ae),.03),_e=Math.max((F?.radius??18)/(2*ae),.04),ye=n/Math.max(i.loopDuration,.5)*Jr,ie=(.5+R+.24*_*Math.cos(ye))*O,Ne=.5+M+.2*_*Math.sin(ye*1.5),Ge=-.24*_*Math.sin(ye)*W,je=.3*_*Math.cos(ye*1.5),ct=F&&F.strength>.001?F.strength*.012*Ie:0,Xt=ct>0&&F&&F.swirl>.001?F.swirl*F.strength*.004*Ie:0,Ee=fe.u;a.bindFramebuffer(a.FRAMEBUFFER,pe),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,l.w,l.h),a.useProgram(fe.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Me),a.uniform2f(Ee.uFluidTexelSize,1/Math.max(l.w,1),1/Math.max(l.h,1)),a.uniform2f(Ee.uAspectPair,O,W),a.uniform4f(Ee.uFluidParams,C?.strength??1.2,Ke,ke,C?.swirl??.25),a.uniform4f(Ee.uFluidTiming,Ie,y,B,1/(2*Y*Y)),a.uniform4f(Ee.uFluidAnimPosDir,ie,Ne,Ge,je),a.uniform4f(Ee.uFluidAnimParams,ct,1/(2*_e*_e),Xt,0),a.uniform4f(Ee.uFluidMouse,J,Fe,Y,Pe),a.uniform2f(Ee.uFluidMousePrev,l.prevMouseU,l.prevMouseV),a.uniform1i(Ee.uFluidInit,l.valid?0:N||1),a.drawArrays(a.TRIANGLES,0,3),l.prevMouseU=J,l.prevMouseV=Fe,l.ping=l.ping===0?1:0,l.valid=!0,l.primedZero=!1,te=Se}if(!k&&Le){const Ae=Le.u;a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(Le.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,q),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,te),a.uniform2f(Ae.uInvResolution,1/Math.max(e,1),1/Math.max(t,1)),a.drawArrays(a.TRIANGLES,0,3)}}if(k&&H&&Oe&&ne&&de&&T.brightRawFbo&&T.brightRawTex&&T.brightPackFbo&&T.brightPackTex){const J=1/Math.max(e,1),Fe=1/Math.max(t,1),Pe=Math.max(H.threshold,.05),De=Math.max(Pe*.36,.06),pe=1/(4*De+1e-5);a.bindFramebuffer(a.FRAMEBUFFER,T.brightRawFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.brightW,T.brightH),a.useProgram(Oe.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,q),P&&te&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,te),a.uniform2f(Oe.u.uInvResolution,J,Fe)),a.uniform2f(Oe.u.uHalfSrcTexel,.5*J,.5*Fe),a.uniform3f(Oe.u.uThreshParams,Pe,De,pe),a.drawArrays(a.TRIANGLES,0,3);const Se=1/Math.max(T.brightW,1),Me=1/Math.max(T.brightH,1),we=Me>=Se?Se/Math.max(Me,1e-6):1,Ae=Me>=Se?1:Me/Math.max(Se,1e-6),Ie=Math.min(Math.max(.0014*we,Se*.75),Se*2.5),qe=Math.min(Math.max(.0014*Ae,Me*.75),Me*2.5),Ke=Math.min(Math.max(.0032*we,Se*1.5),Se*5),ut=Math.min(Math.max(.0032*Ae,Me*1.5),Me*5);a.bindFramebuffer(a.FRAMEBUFFER,T.brightPackFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.brightW,T.brightH),a.useProgram(ne.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,T.brightRawTex),a.uniform4f(ne.u.uOffsets,Ie,qe,Ke,ut),a.drawArrays(a.TRIANGLES,0,3);const ke=H.spectrum,y=Math.min(Math.max(o.diffractionOpen/.08,0),1),B=y*y*(3-2*y),O=o.diffractionOriginWorld[0]/se*.5+.5+R,W=o.diffractionOriginWorld[1]/ae*.5+.5+M,Y=o.diffractionOpen*H.spread*1.45,_e=H.intensity*B*ke.densityNorm,ye=1/Math.max(j,1e-4);if(be&&Te&&T.midFbo&&T.midTex){const ie=Te.u;a.bindFramebuffer(a.FRAMEBUFFER,T.midFbo),a.invalidateFramebuffer(a.FRAMEBUFFER,this.inv0),a.viewport(0,0,T.midW,T.midH),a.useProgram(Te.program),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,T.brightPackTex),a.uniform4f(ie.uDiffAxes,j,ye,Y,_e),a.uniform2f(ie.uDiffOriginUv,O,W),a.uniform1i(ie.uSpecCount,ke.count),a.uniform4fv(ie.uSpecColor,ke.color),a.uniform4fv(ie.uSpecOpt1,ke.opt1),a.uniform4fv(ie.uSpecOpt2,ke.opt2),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(de.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,q),P&&te&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,te),a.uniform2f(de.u.uInvResolution,J,Fe)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,T.midTex),a.drawArrays(a.TRIANGLES,0,3)}else{const ie=de.u;a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,e,t),a.useProgram(de.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,q),P&&te&&(a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,te),a.uniform2f(ie.uInvResolution,J,Fe)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,T.brightPackTex),a.uniform4f(ie.uDiffAxes,j,ye,Y,_e),a.uniform2f(ie.uDiffOriginUv,O,W),a.uniform1i(ie.uSpecCount,ke.count),a.uniform4fv(ie.uSpecColor,ke.color),a.uniform4fv(ie.uSpecOpt1,ke.opt1),a.uniform4fv(ie.uSpecOpt2,ke.opt2),a.drawArrays(a.TRIANGLES,0,3)}}a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}return a.bindVertexArray(null),d>=0&&!P&&!k?(E.tickSeq=d,E.width=e,E.height=t,E.styleId=i.id,E.quality=s,E.profileLo=S,E.profileHi=D,E.flickerMult=b,E.hasAltGrad=x,E.offsetU=R,E.offsetV=M,E.zoom=_):E.tickSeq=-1,!0}pruneScratchPool(e){const t=this.gl;if(t.isContextLost()){this.scratchPool.clear();return}for(const[i,s]of this.scratchPool)e.has(i)||(pa(t,s),this.scratchPool.delete(i))}releaseAllTransient(){const e=this.gl;if(this.cachedProfileValid=!1,this.lastRendered.tickSeq=-1,e.isContextLost()){this.scratchPool.clear(),this.fillCache.clear();return}for(const t of this.scratchPool.values())pa(e,t);this.scratchPool.clear();for(const t of this.fillCache.values())e.deleteTexture(t);this.fillCache.clear()}deleteHandle(e){if(!e)return;const t=this.gl;e.fs&&t.deleteShader(e.fs),e.program&&t.deleteProgram(e.program)}dispose(){const e=this.gl;if(e.isContextLost()){this.fillCache.clear(),this.scratchPool.clear(),this.radianceProgs.clear();return}e.deleteTexture(this.lutTex),e.deleteTexture(this.zTex),e.deleteTexture(this.posTex),e.deleteTexture(this.frameTex),e.deleteFramebuffer(this.zFbo),e.deleteFramebuffer(this.bakeFbo),e.deleteVertexArray(this.vao),this.releaseAllTransient(),this.deleteHandle(this.ringZ),this.deleteHandle(this.ringBake),this.deleteHandle(this.fill),this.deleteHandle(this.brightExtract),this.deleteHandle(this.brightExtractFluid),this.deleteHandle(this.brightPack),this.deleteHandle(this.spectral),this.deleteHandle(this.compFull),this.deleteHandle(this.compFullFluid),this.deleteHandle(this.compHalf),this.deleteHandle(this.compHalfFluid),this.deleteHandle(this.fluidUpdate),this.deleteHandle(this.fluidWarpDisp);for(const t of this.radianceProgs.values())this.deleteHandle(t);this.radianceProgs.clear(),e.deleteShader(this.sharedVs)}}let V=null,ve=null,K=null,st=null,Ye=null,xe=!1,tt=0,Ut=0,Be=0,nt=0,ot=0,va=0,fi=-1;const Ve=new Set,lt=[],Ot=new Set;function Ft(){nt&&(cancelAnimationFrame(nt),nt=0),ot=0}function xa(r){if(nt=0,Be===0||xe){ot=0;return}const e=ot>0?r-ot:16.67;ot=r,va+=1,fi=va,lt.length=0;for(const t of Ve)t.running&&!t.destroyed&&lt.push(t);lt.length>2&&lt.sort((t,i)=>t.canvas.width-i.canvas.width||t.canvas.height-i.canvas.height);try{for(let t=0;t<lt.length;t++){const i=lt[t];i.running&&!i.destroyed&&i.onTick(r,e)}}finally{lt.length=0,fi=-1,Be>0&&!xe?nt=requestAnimationFrame(xa):ot=0}}function Ta(){nt||Be===0||xe||(ot=performance.now(),nt=requestAnimationFrame(xa))}function Wt(){Be>0||!V||xe||(K&&ve&&!ve.isContextLost()&&K.releaseAllTransient(),(V.width!==1||V.height!==1)&&(V.width=1,V.height=1))}function Nt(){if(!V||!K||xe||ve!=null&&ve.isContextLost())return;if(Be===0){Wt();return}let r=1,e=1;Ot.clear();for(const t of Ve){if(!t.running||t.destroyed)continue;const i=t.canvas.width,s=t.canvas.height;i>r&&(r=i),s>e&&(e=s),i>0&&s>0&&Ot.add(`${i}x${s}`)}K.pruneScratchPool(Ot),Ot.clear(),(V.width>r||V.height>e)&&(V.width=r,V.height=e,K.lastRendered.tickSeq=-1)}function di(){var r;Ft(),Ye?.abort(),Ye=null,st?.abort(),st=null,ve&&(K&&!xe&&K.dispose(),ve.isContextLost()||(r=ve.getExtension("WEBGL_lose_context"))==null||r.loseContext()),V&&(V.width=0,V.height=0),V=null,ve=null,K=null,xe=!1,Be=0}function zs(r){if(K)return!0;if(xe)return!1;V=document.createElement("canvas"),V.width=1,V.height=1;const e=V.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"default",preserveDrawingBuffer:!1});if(!e)return console.warn(`[${yt}] WebGL2 is not available.`),V.width=0,V.height=0,V=null,!1;ve=e,xe=!1,tt+=1,st?.abort(),st=new AbortController;const{signal:t}=st;return V.addEventListener("webglcontextlost",i=>{i.preventDefault(),xe=!0,Ft(),Ye?.abort(),Ye=null,K=null;for(const s of Ve)Bt(null,s.fluid,tt,!1)},{signal:t}),V.addEventListener("webglcontextrestored",()=>{if(!ve||!V||Ve.size===0)return;const i=ve,s=V,n=++tt;Ye?.abort();const u=new AbortController;Ye=u;const c=Gt.create(s,i,ca());c&&(c.prewarmFrameOne(1,Math.max(s.width,s.height,400)),ua(u.signal).then(o=>{if(u.signal.aborted||n!==tt||ve!==i||V!==s||i.isContextLost()||Ve.size===0){i.isContextLost()||c.dispose();return}c.uploadLut(o),xe=!1,K=c;for(const h of Ve)h.destroyed||h.onRestored();Be>0?Ta():Wt()}).catch(()=>{i.isContextLost()||c.dispose()}))},{signal:t}),K=Gt.create(V,e,r),K?!0:(di(),!1)}async function Gs(r,e){const t=e.logId??yt,{signal:i,initialRingCount:s,maxDimHint:n,isMobile:u,hasPoster:c}=e;if(i.throwIfAborted(),da(c))return null;const o=r.getContext("2d",{alpha:!1});if(!o)return console.warn(`[${t}] Canvas 2D context is not available.`),null;Ut+=1;try{if(!zs(u)||!K)return null;const h=K;if(c&&h.isWeakGpu&&!ui())return null;if(h.lutReady)h.prewarmFrameOne(s,n);else{h.prewarmFrameOne(s,n);let p;try{p=await ua(i)}catch(d){return i.aborted&&i.throwIfAborted(),console.warn(`[${t}] Failed to load ACES 2.0 LUT.`,d),null}i.throwIfAborted(),K===h&&!h.lutReady&&!xe&&h.uploadLut(p)}if(i.throwIfAborted(),!K||xe)return null;const l={generation:tt,fboA:null,fboB:null,texA:null,texB:null,w:0,h:0,ping:0,valid:!1,primedZero:!1,prevMouseU:.5,prevMouseV:.5,mouseWasActive:!1,lastStyleId:"",lastStepMs:0,lastSimMs:0},g={canvas:r,fluid:l,onRestored:e.onContextRestored,onTick:e.onTick,running:!1,destroyed:!1};return Ve.add(g),{get baseQuality(){return K?.baseQuality??"medium"},get isMobileGpu(){return K?.isMobileGpu??!1},get isConstrainedMobile(){return K?.isConstrainedMobile??!1},get preferStatic(){return K?.preferStatic??!1},render(p,d,a,v,b,L,S,D=!1){if(g.destroyed||xe||!K||!V||!ve)return!0;if(ve.isContextLost())return xe=!0,Ft(),!0;const w=r.width,m=r.height;if(w<1||m<1)return!0;if((V.width<w||V.height<m)&&(V.width=Math.max(V.width,w),V.height=Math.max(V.height,m),K.lastRendered.tickSeq=-1),!K.render(w,m,p,d,a,v,b,L,S,l,tt,D,fi))return!1;const A=V.height-m;return o.drawImage(V,0,A,w,m,0,0,w,m),!0},setRunning(p){g.destroyed||g.running===p||(g.running=p,p?(Be+=1,Ta()):(Be=Math.max(0,Be-1),Be===0?(Ft(),Wt()):Nt()))},warmRuntime(p,d){g.destroyed||xe||!K||K.prewarmRuntime(p,d)},warmInteraction(p){g.destroyed||xe||!K||K.prewarmInteraction(p)},notifyResize(){g.destroyed||xe||Nt()},releaseTransient(){Bt(ve,l,tt,!xe),Nt()},resetFluidClock(){l.lastStepMs=0,l.lastSimMs=0,l.mouseWasActive=!1},destroy(){g.destroyed||(g.destroyed=!0,g.running&&(g.running=!1,Be=Math.max(0,Be-1)),Bt(ve,l,tt,!xe),Ve.delete(g),Ve.size===0&&Ut===0?di():Be===0?(Ft(),Wt()):Nt())}}}finally{Ut-=1,Ve.size===0&&Ut===0&&ve&&di()}}function Xs(r,e,t,i,s){const n=new Float32Array(vt*4),u=new Float32Array(vt*4),c=new Float32Array(vt*4);return n.set(t),u.set(i),c.set(s),{count:r,densityNorm:e,color:n,opt1:u,opt2:c}}function Hs(r){return{id:r.id,center:[r.center[0],r.center[1]],radius:r.radius,rotationDeg:r.rotationDeg,tiltDeg:r.tiltDeg,arcRadius:r.arcRadius,arcStartDeg:r.arcStartDeg,arcEndDeg:r.arcEndDeg,pullZ:r.pullZ,fieldCenter:[r.fieldCenter[0],r.fieldCenter[1],r.fieldCenter[2]],fieldSize:r.fieldSize,fieldInnerOffset:r.fieldInnerOffset,fieldPower:r.fieldPower,intensity:r.intensity}}function ba(r){var e;return{style:r,workingRings:r.rings.map(Hs),shapeShiftAmount:((e=r.shapeShift)==null?void 0:e.amount)??0}}const $s=':host{display:block;width:100%;height:100%;overflow:hidden;background:transparent}.ion-stage{position:relative;width:100%;height:100%;overflow:hidden;background:transparent;cursor:default;user-select:none;-webkit-user-select:none;touch-action:pan-y pinch-zoom}.ion-stage.is-held{cursor:grabbing}.ion-stage.is-static{cursor:default}.ion-canvas{display:block;width:100%;height:100%}.ion-logo-overlay{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;align-items:center;justify-content:center;pointer-events:none}.ion-logo-lockup{position:absolute;top:0;right:0;bottom:0;left:0;margin:auto;display:block;flex-shrink:0;overflow:visible}.ion-logo-part{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible;transform-origin:50% 50%;backface-visibility:hidden}.ion-logo-part.is-animating{will-change:transform}.ion-logo-part svg{width:100%;height:100%;display:block;overflow:visible}.ion-logo-part text,.ion-logo-measure text,.ion-logo-measure canvas{font-optical-sizing:none;font-variation-settings:"opsz" 18}.ion-logo-measure{position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none}.ion-logo-measure text{white-space:pre}',Ra=4.4,Vs=Ra*1e3,Ma=.8,qs=.85,Zs=.95,ya=90,Ys=5.5,Ks=2.6,Aa=.5,js=1,Qs=.8,Fa=.6,Pa=.75,Js=.5,en=.375,Pt=Math.max(.0625,.25*Aa),tn=24e5,wa=42e4,an=2e5,Ca=6e5,Sa=64,rn=1e3/30,sn=1e3/60,nn=.35,on=6,ln=500,un=250,cn=55,hn=2.5,Ea=1600;function mi(r){return Math.round(r/Pt)*Pt}function fn(r,e){if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t].style.id!==e[t].style.id)return!1;return!0}function dn(r,e){if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t].style.id!==e[t].style.id||r[t].name!==e[t].name)return!1;return!0}const zt={ndcX:0,wx:0,wy:0},La={aspectRatio:"16-9",isPresentational:!1};function mn(r){const{sceneId:e,config:t,resolveSlots:i}=r,s=r.defaults?{...La,...r.defaults}:La;return za({config:t,styles:[$s],defaults:s,capabilities:{colorModes:["dark"],poster:!0,reducedMotion:!0,lowPower:!0},async mount(n){var u,c;n.signal.throwIfAborted();pmIsDark=n.colorMode==="dark";const o=!!n.hasPoster&&n.config.lockup==="none";if(da(o))return null;let h=ca(),l=!1,g=!1,p=!1;const d=document.createElement("div");d.className="ion-stage";const a=document.createElement("canvas");a.className="ion-canvas",a.setAttribute("aria-hidden","true");const v=document.createElement("div");v.className="ion-logo-overlay",v.setAttribute("aria-hidden","true"),d.append(a,v),n.root.replaceChildren(d);let b=n.config.lockup,L=n.config.lockup_position,S=n.config.position_x,D=n.config.position_y,w=n.config.zoom;const m={offsetU:S/100,offsetV:-D/100,zoom:w/100};let A=i(n.config),F=A.map(y=>ba(y.style)),C=n.reducedMotion,I=n.lowPower;const P=()=>C||I||g||p,N=()=>F.some(y=>y.style.viscousFluid!==null||y.style.interact.viscousFluid!==null),H=()=>F.some(y=>y.style.rings.length>=2),k=new hr({elementCount:A.length,cycleDurationSec:Ra,easeInfluence:Ma}),x=new Ja,R=or();let M=0,_=0,E=null,j=0,Q=0,Z=!1,re=null,z=!1,$=!1,se=0,ae=0,he=0,ge=!1,oe=16.67,le=0,ue=0,ce=0,Ue=!1,T=0,fe=0,Le=!1,de=Math.max(1,Math.round(d.clientWidth||300)),Te=Math.max(1,Math.round(d.clientHeight||169));const Oe=()=>{const y=window.devicePixelRatio||1;let B=js,O=tn;I||g||p?(B=l||p?Math.min(Pa,Fa):Pa,O=h?Math.min(Ca,wa):Ca):l?(B=Fa,O=an):h&&(B=Qs,O=wa);const W=Math.min(y*Aa,B),Y=de*W*(Te*W);return Y>O?W*Math.sqrt(O/Y):W};let ne=Oe();const be=y=>{const B=Oe();(!y||ne>B)&&(ne=B);const O=Math.max(Sa,Math.round(de*ne)),W=Math.max(Sa,Math.round(Te*ne));(a.width!==O||a.height!==W)&&(a.width=O,a.height=W)};be(!1);let We=null,ze=null,U;try{U=await Gs(a,{logId:e,signal:n.signal,initialRingCount:((u=F[0])==null?void 0:u.style.rings.length)??1,maxDimHint:Math.max(a.width,a.height),isMobile:h,hasPoster:o,onContextRestored:()=>{$||We==null||We()},onTick:(y,B)=>{$||ze==null||ze(y,B)}})}catch(y){throw a.width=0,a.height=0,n.root.replaceChildren(),y}if(n.signal.aborted||!U)return U?.destroy(),a.width=0,a.height=0,n.root.replaceChildren(),n.signal.aborted&&n.signal.throwIfAborted(),null;!h&&U.isMobileGpu&&kt()&&(h=!0),l=U.isConstrainedMobile,g=U.preferStatic,be(!1);const ee=new Ar(v,A,b,{easeInfluence:Ma,sparkEase:qs,wordmarkEase:Zs}),Re=()=>P()||I?"low":l?"ultraLow":h?"low":U.baseQuality,Ce=(y,B=!1)=>{const O=k.getSnapshot(!1),W=F[O.activeIndex]??F[0],Y=x.getSnapshot();Vt(W,M,O.theta,j),Kt(W,M,Y,R);const _e=U.render(W.style,Re(),M,y,Y,R,m,B);return ee.update(O.activeIndex,O.thetaDeg,O.phase),_e},q=y=>{const B=Math.max(1,F.length);_=(y%B+B)%B;const O=F[_]??F[0],W=x.getSnapshot();Vt(O,0,0,0),Kt(O,0,W,R);const Y=U.render(O.style,Re(),0,0,W,R,m,!0);return ee.update(_,0,0,!0),U.releaseTransient(),Y},te=()=>{const y=Za(A,b);y?(d.removeAttribute("aria-hidden"),d.setAttribute("role","img"),d.setAttribute("aria-label",y)):(d.removeAttribute("role"),d.removeAttribute("aria-label"),d.setAttribute("aria-hidden","true")),d.classList.toggle("is-static",P())},G=()=>{v.style.transform=b!=="none"&&L==="follow"&&(S!==0||D!==0)?`translate(${S}%, ${D}%)`:""},J=()=>{var y;if(b==="none"||!((y=document.fonts)!=null&&y.load))return;const B=A.map(O=>ki(O,b)??"").join(" ");document.fonts.load('500 18px "Google Sans Flex"',B||"Gemini").then(()=>{$||ee.remeasure()}).catch(()=>{})},Fe=Math.max(1,Math.round(d.clientWidth||de)),Pe=Math.max(1,Math.round(d.clientHeight||Te));if((Fe!==de||Pe!==Te)&&(de=Fe,Te=Pe,be(!1)),te(),G(),ee.resize(de,Te),!(P()?q(0):Ce(0,!0)))return ee.dispose(),U.destroy(),a.width=0,a.height=0,n.root.replaceChildren(),null;P()||queueMicrotask(()=>{queueMicrotask(()=>{!$&&!z&&U.releaseTransient()})});const De=new AbortController,{signal:pe}=De;J(),(c=document.fonts)!=null&&c.ready&&(document.fonts.ready.then(()=>{$||ee.remeasure()}),document.fonts.addEventListener("loadingdone",()=>{$||ee.remeasure()},{signal:pe}));const Se=y=>{const B=F[k.activeIndex]??F[0],O=de/Math.max(Te,1),W=yi(B.style.cameraDistance)/Math.max(m.zoom,.01),Y=Math.sqrt(Math.max(O,1e-4)),_e=W*Y,ye=W/Y,rect=d.getBoundingClientRect(),ie=Math.min(1,Math.max(0,(y.clientX-rect.left)/Math.max(rect.width||de,1))),Ne=Math.min(1,Math.max(0,1-(y.clientY-rect.top)/Math.max(rect.height||Te,1)));return zt.ndcX=ie*2-1,zt.wx=(ie-(.5+m.offsetU))*2*_e,zt.wy=(Ne-(.5+m.offsetV))*2*ye,zt},Me=y=>{if(P()||!z||y.pointerType==="touch"&&!k.isHeld)return;const{ndcX:B,wx:O,wy:W}=Se(y);Z=!0,Q=B*ya,x.setPointerTarget(O,W,!0)},we=y=>{var B;if(!(y&&re!==null&&y.pointerId!==re)){if(re!==null){try{(B=a.hasPointerCapture)!=null&&B.call(a,re)&&a.releasePointerCapture(re)}catch{}re=null}k.isHeld&&(k.release(),d.classList.remove("is-held"),x.triggerClickUp()),(!y||y.pointerType==="touch")&&(Z=!1,Q=0,x.setPointerTarget(x.targetX,x.targetY,!1))}};window.addEventListener("pointermove",Me,{passive:!0,signal:pe}),document.addEventListener("pointerleave",()=>{k.isHeld||(Z=!1,Q=0,x.setPointerTarget(x.targetX,x.targetY,!1))},{signal:pe}),a.addEventListener("pointerdown",y=>{if(P()||!z||y.button!==0&&y.pointerType==="mouse")return;if(re=y.pointerId,y.pointerType!=="touch")try{a.setPointerCapture(y.pointerId)}catch{}k.press(),U.warmInteraction(H()),d.classList.add("is-held");const{ndcX:B,wx:O,wy:W}=Se(y);Z=!0,Q=B*ya;const Y=F[k.activeIndex]??F[0];x.triggerClickDown(O,W,Y.style.interact.diffraction)},{signal:pe}),window.addEventListener("pointerup",we,{signal:pe}),window.addEventListener("pointercancel",we,{signal:pe}),window.addEventListener("blur",()=>we(),{signal:pe});const Ae=()=>{E!==null&&(window.clearInterval(E),E=null)},Ie=()=>{$||!z||!P()||A.length<=1||E!==null||(E=window.setInterval(()=>{if($||!z||!P()||A.length<=1){Ae();return}q(_+1)},Vs))},qe=()=>{U.setRunning(!1),se=0,ae=0,he=0,ge=!1,T=0,fe=0},Ke=()=>{$||!z||P()||(se=0,ae=0,he=0,ge=!1,T=0,fe=0,U.resetFluidClock(),U.warmRuntime(N(),H()),U.setRunning(!0))};We=()=>{P()?q(_):(Ce(z?performance.now():0,!z),z||U.releaseTransient())},ze=(y,B)=>{if($||!z||P())return;if(ge&&B>4&&B<ln){const Ne=Math.min(B,un);if(Ne<24?(Le=!1,T=0,fe=0):Math.abs(Ne-33.33)<2.2?T+=1:T=0,he+=1,he>on){oe=oe*.9+Ne*.1;const Ge=Oe(),je=Math.min(h||I?en:Js,Ge),ct=h||Le?42:25,Xt=h?28:Le?35.5:18,Ee=Math.min(Ne/1e3,.1);if(oe>ct&&ne>je+.01)le+=Ee,ue=0,ce=0,le>=1.2&&(!h&&!Le&&T>=18?(fe+=1,fe>=2?(Le=!0,ne=Ge,le=0,ue=0,be(!0),U.notifyResize()):(ne=Math.max(je,mi(ne-Pt)),le=0,oe=16.67,be(!0),U.notifyResize())):(fe=0,ne=Math.max(je,mi(ne-Pt)),h&&(Ue=!0),le=0,oe=h||Le?33.33:16.67,be(!0),U.notifyResize()));else if(h&&ne<=je+.01&&oe>cn){if(ce+=Ee,ue=0,ce>=hn){p=!0,ce=0;const Da=k.activeIndex%Math.max(1,A.length);qe(),d.classList.add("is-static"),ke(),be(!1),U.notifyResize(),q(Da),z&&Ie();return}}else oe<Xt&&ne<Ge-.01?(ue+=Ee,le=0,ce=Math.max(0,ce-Ee*.5),ue>=3&&(ne=Math.min(Ge,mi(ne+Pt)),h&&ne>=Ge-.01&&(Ue=!1),ue=0,be(!0),U.notifyResize())):(le=Math.max(0,le-Ee*.5),ce=Math.max(0,ce-Ee*.5),ue=0)}}if(h){const Ne=!l&&!Ue&&(k.isHeld||Math.abs(k.omega)>nn||x.getSnapshot().diffractionOpen>5e-4)?sn:rn;if(ae>0&&y-ae<Ne-1.5){ge=!1;return}}const O=se>0?y-se:B,W=Math.min(Math.max(O/1e3,0),.1);se=y,ae=y,ge=!0,M+=W;const Y=k.step(W);Y.didSnap&&M>=Ea&&(M-=Ea);const _e=Z?Ys:Ks;j+=(Q-j)*(1-Math.exp(-_e*W));const ye=F[Y.activeIndex]??F[0];Vt(ye,M,Y.theta,j);const ie=x.step(W,ye.style.interact.residual,ye.style.interact.diffraction);Kt(ye,M,ie,R),U.render(ye.style,Re(),M,y,ie,R,m,!1),ee.update(Y.activeIndex,Y.thetaDeg,Y.phase)};const ut=new ResizeObserver(y=>{if($)return;const B=y[y.length-1];if(!B)return;const O=Math.max(1,Math.round(B.contentRect.width)),W=Math.max(1,Math.round(B.contentRect.height));O===de&&W===Te||(de=O,Te=W,be(!1),U.notifyResize(),ee.resize(de,Te),P()?q(_):(Ce(z?performance.now():0,!z),z||U.releaseTransient()))});ut.observe(d);const ke=()=>{we(),k.reset(),x.reset(),M=0,_=0,j=0,Q=0,Z=!1,U.resetFluidClock()};return{resume(){$||z||(z=!0,P()?Ie():Ke())},pause(){$||!z||(z=!1,we(),Z=!1,Q=0,x.setPointerTarget(x.targetX,x.targetY,!1),qe(),Ae(),U.releaseTransient())},update(y){if($)return;const B=P();let O=!1;typeof y.reducedMotion=="boolean"&&y.reducedMotion!==C&&(C=y.reducedMotion),typeof y.lowPower=="boolean"&&y.lowPower!==I&&(I=y.lowPower,O=!0,oe=16.67,le=0,ue=0,ce=0,Ue=!1,be(!1),U.notifyResize());const W=P();if(W!==B)if(d.classList.toggle("is-static",W),W)qe(),ke(),q(0),z&&Ie();else{Ae();const Y=_%Math.max(1,A.length);k.reset(),k.activeIndex=Y,M=0,z?Ke():(Ce(0,!0),U.releaseTransient())}else O&&(W?q(_):z||(Ce(0,!0),U.releaseTransient()))},updateConfig(y){if($)return!1;const B=y.lockup,O=y.lockup_position,W=y.position_x,Y=y.position_y,_e=y.zoom,ye=i(y),ie=!fn(A,ye),Ne=B!==b||!dn(A,ye),Ge=W!==S||Y!==D||_e!==w,je=B!==b||O!==L||W!==S||Y!==D;return b=B,L=O,S=W,D=Y,w=_e,Ge&&(m.offsetU=S/100,m.offsetV=-D/100,m.zoom=w/100),A=ye,ie&&(F=A.map(ct=>ba(ct.style)),we(),x.reset(),k.setElementCount(A.length,!0),_=0,M=0,U.releaseTransient(),z&&!P()&&U.warmRuntime(N(),H())),Ne&&(ee.setSlots(A,b),te(),J()),je&&G(),P()?(ie&&Ae(),(!z||ie||Ge)&&q(_),z&&ie&&Ie()):(!z||ie)&&(Ce(z?performance.now():0,!z),z||U.releaseTransient()),!0},destroy(){$||($=!0,z=!1,qe(),Ae(),we(),De.abort(),ut.disconnect(),ee.dispose(),U.destroy(),a.width=0,a.height=0,n.root.replaceChildren())}}}})}function gn(r){const{sceneId:e,style:t,defaults:i}=r;return mn({sceneId:e,config:Va(),resolveSlots:s=>qa(s,t),defaults:i})}const pn={id:"style_1",rings:[{id:"r1",center:[0,0],radius:18,rotationDeg:0,tiltDeg:30,arcRadius:.85,arcStartDeg:0,arcEndDeg:30,pullZ:-3,fieldCenter:[0,-36.8,0],fieldSize:58,fieldInnerOffset:.42,fieldPower:2.1,intensity:780}],stops:[{position:0,bias:.051,color:[.80,.60,.48]},{position:.307,bias:.5,color:[.52,.33,.24]},{position:1,bias:.114,color:[.20,.12,.09]}],fillColor:[.22,.14,.10],cameraDistance:150,loopDuration:8,noise:{scale:.025,strength:.04,evolutionSpeed:0,directionDeg:90,moveSpeed:11.5},translate:null,particles:{count:2,radius:12.5,strength:.09,speed:.5},rotate:{locus:[0,0],spinMode:"wobble",baseAngleDeg:0,spinSpeed:1,spinAmplitudeDeg:5,flipMode:"wobble",baseTiltDeg:0,flipSpeed:1,flipAmplitudeDeg:5,flipPhaseOffset:1,stagger:0,moveField:!0},shapeShift:{amount:.25,speed:1,phaseSpread:0,moveField:!0},luminance:null,viscousFluid:{strength:.1,radius:7,viscosity:.05,restoreSpeed:1,swirl:0},interact:{residual:{behavior:"buoyant",radius:24,life:2.2,speed:1,smoothing:.04},particles:null,lightGradient:{stops:[{position:0,bias:.051,color:[.80,.60,.48]},{position:.307,bias:.5,color:[.44,.27,.20]},{position:1,bias:.114,color:[.26,.16,.12]}],amount:1,interactRadius:18,interactSoftness:.55,trigger:"hover"},luminance:{mode:"uniform",amount:.5,speed:1,stagger:.35,phaseOffset:0,noiseScale:.08,noiseContrast:.35,trigger:"hover"},viscousFluid:{strength:.15,radius:9,viscosity:.05,restoreSpeed:.65,swirl:.25,trigger:"hover"},flicker:null,blur:{mode:"diffuse",strength:.4,trigger:"hover"},diffraction:{spread:.007,intensity:.45,threshold:.6,attackSec:.96,decaySec:3.7,spectrum:Xs(8,.8333333,[.01069908,0,.06484288,-.4335294,.03182444,0,.43006,-.3026471,0,.009210773,.1976561,-.2314706,0,.2628727,.298346,-.17,0,.6311433,.2751785,-.1423529,.9235841,.4018514,.004248487,.1105882,.3849563,0,.002194251,.3464706,.1059636,0,.0006039923,.4602941],[4.245,1.96,.535,.112,2.782,1.466,.896,.2032,4.322,1.986,.516,.1072,4.014,1.882,.592,.1264,3.244,1.622,.782,.1744,1.858,1.154,1.124,.2608,2.628,1.414,.934,.2128,3.783,1.804,.649,.1408],[.0317,2.225,2.8,0,.080112,1.75,2.04,0,.030192,2.25,2.84,0,.036848,2.15,2.68,0,.060768,1.9,2.28,0,.130032,1.45,1.56,0,.087392,1.7,1.96,0,.042932,2.075,2.56,0])}}},vn=gn({sceneId:"gemini-ion-style-1",style:pn});export{vn as default,setThemeMode};
