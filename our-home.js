/* Our home: a full-screen Home Assistant app. Entities come from the card config, never from this file. */
(()=>{
const CSS=`
/* One material in both themes: the hour decides light or dark. */
:host{color-scheme:light;--ink:#2a2119;--stone:#d9ccb6;--line:#2a211938}
:host(.night){color-scheme:dark;--ink:#fbf3e6;--stone:#1c1712;--line:#fbf3e63d}
*{box-sizing:border-box;min-width:0}
::selection{background:var(--line)}
:host{display:block;position:fixed;inset:0;z-index:7;background:var(--stone);color:var(--ink);font:400 17px/1.5 "Albert Sans",system-ui,sans-serif;transition:color .6s;overflow:hidden}
#wall{position:fixed;inset:0;width:100%;height:100%}
button,input{font:inherit;color:inherit}
button{background:none;border:0;min-height:48px;padding:0;cursor:pointer}
:focus-visible{outline:2px solid var(--ink);outline-offset:6px;border-radius:6px}
h1,h2,h3,p{margin:0;font-weight:400}
section{position:absolute;inset:0;--g:clamp(24px,5vw,64px);padding:max(var(--g),calc(env(safe-area-inset-top,0px) + 12px)) var(--g) max(var(--g),env(safe-area-inset-bottom,0px));overflow:auto;transition:opacity .45s}
section[hidden]{display:none!important}
@starting-style{section{opacity:0}}
#home{display:flex;flex-direction:column}
#menu{align-self:flex-end}
#mid{margin:auto 0}
#clock{font-size:clamp(92px,25vw,216px);font-weight:200;line-height:.95;letter-spacing:-.045em;margin-left:-.045em;font-variant-numeric:tabular-nums}
#say{font-size:clamp(20px,2.6vw,28px);font-weight:300;margin-top:20px}
#hint{min-height:112px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 32px}
#hint p{flex:1 1 240px;max-width:30em}
#hint span{display:flex;gap:24px}
.pill{background:var(--ink);color:var(--stone);padding:0 26px;border-radius:99px;font-weight:500}
.act{border:1px solid var(--line);padding:0 20px;border-radius:99px}
.act.on{background:var(--ink);color:var(--stone)}
#body{max-width:520px;margin:0 auto}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:clamp(20px,5vh,56px)}
h2{font-size:40px;font-weight:200;line-height:1.1;letter-spacing:-.02em}
h3{font-weight:500;margin:36px 0 4px}
.row{display:flex;width:100%;justify-content:space-between;align-items:center;gap:16px;min-height:72px;border-bottom:1px solid var(--line);text-align:start}
.row small{display:block;font-size:15px}.row>.act,.row>.pill{flex:none}
.nav{font-size:28px;font-weight:300}.nav span{font-size:16px;font-weight:400}
.moments{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:32px 0}
.demo{font-size:15px}.demo label{display:block;margin-top:10px}
.big{font-size:72px;font-weight:200;line-height:1;letter-spacing:-.03em}
.step{display:flex;align-items:center;gap:14px}.step .r{width:48px;border:1px solid var(--line);border-radius:50%;font-size:20px}
input[type=range]{appearance:none;width:100%;height:48px;margin:0;background:none;cursor:pointer;--v:50%}
input[type=range]::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,var(--ink) var(--v),var(--line) var(--v))}
input[type=range]::-moz-range-track{height:2px;background:linear-gradient(90deg,var(--ink) var(--v),var(--line) var(--v))}
input[type=range]::-webkit-slider-thumb{appearance:none;width:26px;height:26px;margin-top:-12px;border-radius:50%;background:var(--ink)}
input[type=range]::-moz-range-thumb{width:26px;height:26px;border:0;border-radius:50%;background:var(--ink)}
.hold{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.hold::before{content:"";position:absolute;inset:0;background:var(--line);transform:scaleX(0);transform-origin:left}
.hold.go::before{transform:none;transition:transform 1s linear}
.bars{display:flex;align-items:flex-end;gap:4px;height:140px;margin:36px 0 6px}.bars i{flex:1;background:var(--ink);opacity:.45;min-height:1px}.bars i.hi{opacity:1}
form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:28px 0}form label{font-size:15px}form label:first-child,form button{grid-column:1/-1}
form input{width:100%;min-height:46px;background:none;border:0;border-bottom:1px solid var(--ink);padding:0;font-size:17px;border-radius:0}
#toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:var(--ink);color:var(--stone);border-radius:99px;padding:0 24px;display:flex;align-items:center;gap:20px;min-height:52px;width:max-content;max-width:92vw;z-index:3}
#toast[hidden]{display:none}#toast button{font-weight:500;text-decoration:underline;text-underline-offset:4px}
@media(prefers-reduced-motion:reduce){*,::before{transition:none!important}}
h2{outline:0}.grow{flex:1;text-align:start}.cut{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:55%}.song{font-size:30px;font-weight:300;line-height:1.2}.under{margin-top:12px}.quiet{font-size:15px;text-decoration:underline;text-underline-offset:4px}b{font-weight:500}
section{touch-action:pan-y;--top:calc(max(14px,env(safe-area-inset-top,0px) + 8px) + 56px)}#panel{padding-top:calc(var(--top) + 12px)}#panel .head{margin-bottom:clamp(16px,4vh,40px)}
#bar{position:absolute;z-index:4;inset:0 0 auto;padding:max(14px,calc(env(safe-area-inset-top,0px) + 8px)) clamp(12px,3vw,36px) 0;display:flex;justify-content:space-between;align-items:center;pointer-events:none}#bar>*{pointer-events:auto}
#menu{width:52px;height:52px;display:grid;place-items:center;align-self:auto}#menu svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;overflow:visible}#menu path{transform-box:fill-box;transform-origin:center;transition:transform .35s cubic-bezier(.3,0,.2,1),opacity .2s}[aria-expanded=true] path:nth-child(1){transform:translateY(7px) rotate(45deg) scaleX(.95)}[aria-expanded=true] path:nth-child(2){opacity:0;transform:scaleX(.2)}[aria-expanded=true] path:nth-child(3){transform:translateY(-7px) rotate(-45deg) scaleX(.95)}
#sheet{position:absolute;z-index:3;inset:0;overflow:auto;padding:calc(max(14px,env(safe-area-inset-top,0px) + 8px) + 72px) clamp(24px,5vw,64px) max(28px,env(safe-area-inset-bottom,0px));background:color-mix(in srgb,var(--stone) 80%,transparent);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);transition:opacity .28s}#sheet[hidden]{display:none}@starting-style{#sheet{opacity:0}#sheet nav button{opacity:0;transform:translateY(-10px)}}
#sheet nav{display:grid;max-width:340px}#sheet nav button{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:46px;font-size:17px;font-weight:400;text-align:start;transition:opacity .35s calc(var(--i)*28ms),transform .35s calc(var(--i)*28ms)}#sheet nav span{font-size:14px;opacity:.8}#sheet [aria-current]{font-weight:600}
#sheet .moments{display:grid;grid-template-columns:repeat(2,max-content);gap:0 32px;max-width:340px;margin:20px 0 0;padding-top:14px;border-top:1px solid var(--line)}#sheet .moments .act{border:0;background:none;padding:0;min-height:44px;font-size:15px;font-weight:400;text-align:start;justify-content:flex-start}#sheet #exit{font-size:14px;margin-top:10px;min-height:44px}
#dots{position:absolute;z-index:2;inset:auto 0 max(7px,env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:7px;pointer-events:none}#dots i{width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.32}#dots .on{opacity:1}
#home{padding:var(--top) clamp(12px,3vw,36px) max(24px,calc(env(safe-area-inset-bottom,0px) + 18px));display:grid;grid-template-rows:minmax(0,1fr) auto;gap:10px;overflow:hidden}#panel{padding-bottom:max(48px,calc(env(safe-area-inset-bottom,0px) + 32px))}
#floors{display:flex;border:1px solid var(--line);border-radius:99px;padding:3px}#floors[hidden],#hint[hidden],#say[hidden],#card[hidden]{display:none}#floors button{padding:0 16px;border-radius:99px;min-height:44px;font-size:16px}#floors [aria-pressed=true]{background:var(--ink);color:var(--stone)}
#card{flex:1;display:grid;grid-template-columns:auto minmax(120px,1fr) minmax(0,1.4fr);align-items:center;gap:4px 28px}#who{display:flex;align-items:center;gap:14px;white-space:nowrap}#who button{text-decoration:underline;text-underline-offset:4px}#o-c{min-width:4.6em}.scroll{display:flex;gap:8px;overflow-x:auto;touch-action:pan-x;scrollbar-width:none;padding:4px}.scroll .act{flex:none;min-height:44px;padding:0 16px}.wrap{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.room i{font-style:normal;opacity:.85}.room i:empty{display:none}
#flaps{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:2px;background:#0d0d0d;padding:10px;border-radius:8px;container-type:inline-size}#flaps i{aspect-ratio:.72;background:#1d1d1d;color:#f3efe6;border-radius:2px;display:grid;place-items:center;font:500 calc(74cqw/var(--c)) "Albert Sans",sans-serif}form textarea,form select{width:100%;background:none;border:0;border-bottom:1px solid var(--ink);border-radius:0;padding:6px 0;font:inherit;font-size:17px;color:inherit;resize:none}form select{min-height:46px}form textarea:focus-visible,form select:focus-visible{outline:0;border-bottom-width:2px}[data-board] label{display:grid;gap:6px}form select option{color:#2a2119;background:#fff}[data-board] label,[data-board] p{grid-column:1/-1}#bnote:empty{display:none}
#stage{position:relative}#plan{position:absolute;filter:drop-shadow(0 14px 18px #0006)}#rooms{position:absolute}
.room{position:absolute;border-radius:6px;display:grid;place-items:center;min-height:0;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.room span{background:#17120dc4;color:#fff;border-radius:99px;padding:3px 10px;font-size:14px;line-height:1.3;display:flex;gap:7px;align-items:center;white-space:nowrap}.room span::before{content:"";width:8px;height:8px;border-radius:50%;border:1px solid #fff}.room[aria-pressed=true] span::before{background:#ffd08a;border-color:#ffd08a}.room.dead span{opacity:.6}.room:focus-visible{outline-color:#fff;outline-offset:-3px}
#low{display:flex;align-items:center;justify-content:space-between;gap:6px 40px;padding:0 8px;min-height:56px}#say{font-size:17px;font-weight:400;margin:0;flex:none}#say:empty,#hint:empty{display:none}#hint{min-height:0;flex-wrap:nowrap;gap:12px 24px}#hint p{flex:0 1 auto}#hint span{flex:none;gap:18px}.pill,#no{white-space:nowrap}
@media(max-width:900px){#low{flex-direction:column;align-items:stretch;min-height:152px;justify-content:flex-end}#hint{flex-wrap:wrap}#hint p{flex:1 1 200px;font-size:16px}#card{grid-template-columns:minmax(0,1fr);align-content:end}#o-c{flex:1}.scroll{margin:0 -20px;padding:4px 20px}.room span{font-size:13px;padding:2px 8px;gap:5px}#floors button{padding:0 13px}}
@media(max-height:500px) and (orientation:landscape){#home{grid-template:minmax(0,1fr)/minmax(0,1fr) 230px;padding-top:14px;padding-left:64px}#low{justify-content:flex-end;padding:0}#hint{flex-direction:column;align-items:flex-start}#hint p{flex:none;font-size:15px}#say{font-size:15px}#floors button{padding:0 11px;font-size:14px}#who{flex-wrap:wrap;gap:0 14px;white-space:normal}.scroll{margin:0;padding:4px 0}}
.act:disabled{opacity:.5}.row small{text-transform:none}
form input[type=date]{min-width:0;appearance:none}.row>span:last-child:not(.nav):not(.grow){flex:none}.row>.cut:last-child{flex:0 1 auto!important}`;
const HTML=`<style>${CSS}</style><canvas id="wall" aria-hidden="true"></canvas><section id="home"><div id="stage"><canvas id="plan" aria-hidden="true"></canvas><div id="rooms"></div></div><div id="low"><p id="say" role="status"></p><div id="hint"></div><div id="card" hidden></div></div></section><section id="panel" hidden><div id="body"></div></section><div id="sheet" role="dialog" aria-modal="true" aria-label="Menu" hidden></div><div id="bar"><button id="menu" data-menu aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 9.2c4.6-1.7 8.3.9 12.4.3s7-1.6 11.4-.5"/><path d="M4.4 16.4c3.8 1.3 7.2-.7 11-.5s5.6 1.3 9.4.2"/><path d="M4.1 23.3c4.9-.9 7.6-1.2 11.9-.2s7.8.6 11.6-.4"/></svg></button><div id="floors" role="group" aria-label="Floor"><button id="f-ground" data-floor="ground">Downstairs</button><button id="f-upper" data-floor="upper">Upstairs</button></div></div><div id="dots" aria-hidden="true"></div><div id="toast" role="status" hidden></div>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),DEAD=['unavailable','unknown'];
const SECT=[['home','Home'],['rooms','Rooms'],['music','Music'],['board','Message board'],['pool','Pool'],['safety','Safety'],['plans','Plans'],['energy','Energy']],calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

function makeWall(c,src){const g=c.getContext('webgl',{antialias:false});if(!g||!src)return()=>{};
 const FS=`precision highp float;uniform sampler2D t;uniform vec2 r;uniform float h,day,lamp,sunny;
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 p=gl_FragCoord.xy/r;float m=max(r.x,r.y);vec2 q=gl_FragCoord.xy/m;vec4 s=texture2D(t,vec2(q.x,1.-q.y));
 vec2 sl=(s.rg-.502)/.8;vec3 n=normalize(vec3(-sl.x,sl.y,1.05));
 float tone=s.b/.62;vec3 al=mix(vec3(.62,.51,.38),vec3(.82,.74,.61),clamp((s.b-.36)*2.6,0.,1.))*mix(1.,tone,.5);
 float k=clamp((h-6.)/13.,0.,1.),low=abs(k-.5)*2.;
 vec3 L=normalize(vec3(mix(-.9,.9,k),.62,.62));float d=max(dot(n,L),0.)/L.z;
 float tilt=mix(.75,-.75,k);float x=(gl_FragCoord.x-r.x*.5)/m+(p.y-.5)*tilt*r.y/m;float cx=mix(.26,-.26,k)*r.x/m;float w=.30*mix(1.,r.x/m,.6);
 float soft=mix(.018,.10,1.-p.y);float beam=smoothstep(cx-w-soft,cx-w+soft,x)*(1.-smoothstep(cx+w-soft,cx+w+soft,x));
 vec3 sun=mix(vec3(1.,.95,.86),vec3(1.,.80,.58),low*low);
 vec3 amb=vec3(.60,.60,.62)*(.8+.2*n.y)*(.62+.38*max(dot(n,normalize(vec3(L.x,.5,1.))),0.));
 vec3 lit=(amb+sun*beam*d*.55*sunny)*day;
 vec2 e=vec2((p.x-.5)*r.x/m,(1.03-p.y)*r.y/m);vec3 N=normalize(vec3(-e.x*.6,.9,.8));float dn=max(dot(n,N),0.)/N.z;
 float wash=exp(-e.y*3.6)*exp(-e.x*e.x*2.2)+.10*exp(-e.y*1.2);
 lit+=(1.-day)*(vec3(.020,.023,.030)*(.6+.4*n.y)+vec3(1.,.74,.48)*lamp*wash*dn*.42);
 vec3 o=pow(al*lit,vec3(.4545));o+=(hash(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(o,1.);}`;
 const P=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(o));return()=>{}}g.attachShader(P,o)}
 g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');g.vertexAttribPointer(g.getAttribLocation(P,'a'),2,g.FLOAT,false,0,0);
 const U=Object.fromEntries(['r','h','day','lamp','sunny'].map(n=>[n,g.getUniformLocation(P,n)]));let to=null,at=null,raf=0,ok=false;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function frame(){raf=0;if(!ok||!to)return;let go=false;at=at?at.map((v,i)=>{const d=to[i]-v;if(still||Math.abs(d)<.002)return to[i];go=true;return v+d*.09}):[...to];
  const q=Math.min(devicePixelRatio||1,2),w=innerWidth*q|0,hh=innerHeight*q|0;if(c.width!==w||c.height!==hh){c.width=w;c.height=hh}
  g.viewport(0,0,w,hh);g.uniform2f(U.r,w,hh);g.uniform1f(U.h,at[0]);g.uniform1f(U.day,at[1]);g.uniform1f(U.lamp,at[2]);g.uniform1f(U.sunny,at[3]);g.drawArrays(g.TRIANGLES,0,3);if(go)kick()}
 const kick=()=>{raf||=requestAnimationFrame(frame)};
 const im=new Image();im.onload=()=>{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);ok=true;kick()};im.src=src;
 addEventListener('resize',kick);c.addEventListener('webglcontextlost',()=>{ok=false;c.style.display='none'});
 const set=(...v)=>{to=v;kick()};set.stop=()=>{removeEventListener('resize',kick);ok=false;g.getExtension('WEBGL_lose_context')?.loseContext()};return set}

/* The house from above. One picture per light, added together, so the glow follows the real lamps. */
function makePlan(c,floors){const g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false});if(!g)return{load:async()=>{},draw(){},stop(){}};
 const FS=`precision highp float;varying vec2 u;uniform sampler2D t[13];uniform float l[8];uniform float day,k,rot;
 vec3 q(vec3 c){return pow(c,vec3(2.2));}
 void main(){vec2 p=rot>.5?vec2(u.y,1.-u.x):u;float m=texture2D(t[12],p).r;vec3 o=(q(texture2D(t[0],p).rgb)*(1.-abs(k))+q(texture2D(t[10],p).rgb)*max(-k,0.)+q(texture2D(t[11],p).rgb)*max(k,0.))*day+q(texture2D(t[1],p).rgb)*(1.-day)*1.5;
 float e=mix(1.35,.4,day);${Array.from({length:8},(_,i)=>`if(l[${i}]>.001)o+=q(texture2D(t[${i+2}],p).rgb)*l[${i}]*e;`).join('')}
 o=mix(o,.7+.3*(1.-exp(-(o-.7)/.3)),step(.7,o));gl_FragColor=vec4(pow(o,vec3(.4545))*m,m);}`;
 const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,FS]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);g.attachShader(P,o)}
 g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const A=g.getAttribLocation(P,'a');g.enableVertexAttribArray(A);g.vertexAttribPointer(A,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(P,n),u={day:U('day'),k:U('k'),rot:U('rot'),l:U('l')},still=matchMedia('(prefers-reduced-motion:reduce)').matches,T={},ready={},base=[['day',0],['night',1],['am',10],['pm',11],['mask',12]];g.uniform1iv(U('t'),[0,1,2,3,4,5,6,7,8,9,10,11,12]);let to,at,raf=0,off=false;
 const B=g.createTexture();g.bindTexture(g.TEXTURE_2D,B);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
 const load=f=>ready[f]||=(async()=>{for(const[n,src]of Object.entries(floors[f].img)){const im=new Image();im.src=src;await im.decode();if(off)return;const t=g.createTexture();g.activeTexture(g.TEXTURE0+13);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);T[f+n]=t}ready[f].done=true})().catch(e=>{delete ready[f];throw e});
 function frame(){raf=0;if(!to||off||!ready[to.f]?.done)return;let go=false;at=at&&at.f===to.f?{...to,v:at.v.map((v,i)=>{const d=to.v[i]-v;if(still||Math.abs(d)<.003)return to.v[i];go=true;return v+d*.12})}:{...to,v:[...to.v]};
  for(const[n,i]of[...base,...to.r.map((n,i)=>[n,i+2])]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[to.f+n]||B)}for(let i=to.r.length+2;i<10;i++){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,B)}
  if(c.width!==to.w||c.height!==to.h){c.width=to.w;c.height=to.h}g.viewport(0,0,to.w,to.h);g.uniform1f(u.day,at.v[0]);g.uniform1f(u.k,at.v[1]);g.uniform1f(u.rot,to.rot);const l=new Float32Array(8);at.v.slice(2).forEach((v,i)=>l[i]=v);g.uniform1fv(u.l,l);g.drawArrays(g.TRIANGLES,0,3);if(go)raf=requestAnimationFrame(frame)}
 return{load,draw(x){to=x;raf||=requestAnimationFrame(frame)},stop(){off=true;cancelAnimationFrame(raf);g.getExtension('WEBGL_lose_context')?.loseContext()}}}

class App{
 constructor(host,cfg){this.host=host;this.c=cfg;this.view=null;this.trail=[];this.sec='home';this.floor='ground';this.near={};this.board=null;this.msg='';this.scn={};this.opt={};this.lists={};this.events=null;this.busy=false;this.seen='';this.off=this.load();
  const el=this.el=document.createElement('div');el.id='our-home';this.r=el.attachShadow({mode:'open'});this.r.innerHTML=HTML;document.body.append(el);
  this.$=i=>this.r.getElementById(i);this.canvases();this.bind();this.ro=new ResizeObserver(()=>this.house());this.ro.observe(this.$('stage'));
  // phones drop graphics while the app is in the background: draw again on return
  this.wake=()=>{if(!document.hidden&&this.lost){this.lost=false;this.canvases();this.paint()}};document.addEventListener('visibilitychange',this.wake);
  this.bar();this.t=setInterval(()=>{this.paint();if(this.pick!=null&&Date.now()-this.touch>25000&&!this.busy)this.choose(null);if((this.view||this.floor!=='ground'||this.open)&&Date.now()-this.touch>120000&&!this.typing()){this.floor='ground';this.sheet(false);this.show(null)}},15000);this.touch=Date.now();
  this.t2=setInterval(()=>this.fetch(),300000)}
 stop(){clearInterval(this.t);clearInterval(this.t2);clearTimeout(this.tt);clearTimeout(this.ht);clearTimeout(this.lt);this.ro.disconnect();document.removeEventListener('visibilitychange',this.wake);this.wall.stop?.();this.plan.stop();this.el.remove()}
 canvases(){this.wall?.stop?.();this.plan?.stop();for(const i of['wall','plan']){const c=this.$(i),n=c.cloneNode();n.addEventListener('webglcontextlost',e=>{e.preventDefault();if(this.$(i)===n){this.lost=true;setTimeout(this.wake,1500)}});c.replaceWith(n)}
  this.wall=makeWall(this.$('wall'),this.c.stone);this.plan=makePlan(this.$('plan'),this.c.plan)}
 load(){try{const o=JSON.parse(localStorage.getItem('our-home-off'));if(o?.d===key(new Date()))return o}catch{}return{d:key(new Date())}}
 dismiss(k){this.off[k]=1;try{localStorage.setItem('our-home-off',JSON.stringify(this.off))}catch{}}
 /* state */
 s(e){const o=this.opt[e],x=this.h?.states[e];if(o&&Date.now()<o.until&&x&&x===o.was)return{...x,state:o.state??x.state,attributes:{...x.attributes,...o.a}};return x||{state:'unavailable',attributes:{}}}
 guess(e,state,a={}){this.opt[e]={state,a,was:this.h.states[e],until:Date.now()+5000};setTimeout(()=>this.all(),5100)}
 async call(d,s,data,quiet){try{return await this.h.callService(d,s,data)}catch(e){console.warn('our-home',d,s,e);if(!quiet)this.toast('That didn’t work. Please try again.');throw e}}
 set hass(h){const first=!this.h;this.h=h;const ids=this.ids||=this.c.watch.concat('sun.sun');const sig=ids.map(i=>h.states[i]?.last_updated||'').join()+h.connected;if(first)this.fetch();if(sig!==this.seen){this.seen=sig;this.all()}}
 async fetch(){const h=this.h;if(!h)return;for(const k of['bills','shopping']){const e=this.c[k];if(e&&h.states[e])try{this.lists[k]=(await h.callWS({type:'todo/item/list',entity_id:e})).items.filter(i=>i.status!=='completed')}catch(x){console.warn('our-home',x)}}
  try{const[A,D,E]=await Promise.all([h.callWS({type:'config/area_registry/list'}),h.callWS({type:'config/device_registry/list'}),h.callWS({type:'config/entity_registry/list_for_display'})]);const dev=Object.fromEntries(D.map(d=>[d.id,d])),an=Object.fromEntries(A.map(a=>[a.area_id,a.name.trim().toLowerCase()])),near={};
   for(const x of E.entities){const st=this.h.states[x.ei];if(!x.ei.startsWith('sensor.')||x.hb||st?.attributes.device_class!=='temperature')continue;const a=an[x.ai||dev[x.di]?.area_id];if(a&&!/chip|cpu|processor|battery|set.?point/i.test(x.ei))near[a]||=x.ei}
   this.near=near;const b=D.find(d=>d.identifiers?.some(i=>i[0]==='vestaboard')&&!d.disabled_by);this.board=b?{id:b.id,...(/flagship/i.test(b.model||'')?{rows:6,cols:22}:{rows:3,cols:15})}:null}catch(x){console.warn('our-home',x)}
  const cal=this.c.calendars||{};if(cal.you&&cal.partner)try{const a=new Date();a.setHours(0,0,0,0);const b=new Date(a);b.setDate(b.getDate()+1);const get=e=>h.callApi('GET',`calendars/${e}?start=${a.toISOString()}&end=${b.toISOString()}`);const[y,p]=await Promise.all([get(cal.you),get(cal.partner)]);
   const f=(l,w)=>l.filter(x=>x.start.dateTime).map(x=>({w,n:x.summary,a:Math.max(0,(new Date(x.start.dateTime)-a)/36e5),b:Math.min(24,(new Date(x.end.dateTime)-a)/36e5)}));this.events=[...f(y,'You'),...f(p,this.c.partner)].sort((m,n)=>m.a-n.a)}catch(x){console.warn('our-home',x);this.events=null}
  this.all()}
 lunch(){if(!this.events)return null;let a=11.5;for(const[s,e]of[...this.events.map(x=>[x.a,x.b]),[14.5,15]]){if(Math.min(s,14.5)-a>=.5)return[a,Math.min(s,14.5,a+1)];a=Math.max(a,e)}return null}
 time(h){const d=new Date();if(h!=null)d.setHours(0,Math.round(h*60),0,0);const o={hour:'numeric',minute:'2-digit'},f=this.h?.locale?.time_format;if(f==='12')o.hour12=true;if(f==='24')o.hourCycle='h23';return new Intl.DateTimeFormat(this.h?.language||undefined,o).formatToParts(d).filter(p=>p.type!=='dayPeriod').map(p=>p.value).join('').trim()}
 due(d){const[y,m,x]=d.slice(0,10).split('-'),t=new Date(y,m-1,x),n=new Date();n.setHours(0,0,0,0);const k=Math.round((t-n)/864e5);return{k,s:k<0?'overdue':k===0?'due today':k===1?'due tomorrow':'due '+t.toLocaleDateString(this.h.language,{weekday:'short',day:'numeric',month:'short'})}}
 /* lights */
 pct(e){const x=this.s(e);return x.state==='on'?Math.max(1,Math.round((x.attributes.brightness??255)/2.55)):0}
 room(r){const on=r.lights.map(e=>this.pct(e)).filter(Boolean);return on.length?Math.round(on.reduce((a,b)=>a+b)/on.length):0}
 dead(l){return l.every(e=>DEAD.includes(this.s(e).state))}
 temp(r){const e=(r.areas||[]).map(a=>this.near[a.toLowerCase()]).find(Boolean)||r.temp,x=e&&this.s(e);if(!x)return null;const v=+(e.startsWith('weather.')?x.attributes.temperature:x.state);return Number.isFinite(v)&&!DEAD.includes(x.state)?Math.round(v)+'°':null}
 chips(r,i){return(r.scenes||[]).map((x,j)=>`<button class="act ${this.scn[r.id]===x.e?'on':''}" id="sc-${j}" data-scene="${i}.${j}" aria-pressed="${this.scn[r.id]===x.e}">${esc(x.n)}</button>`).join('')}
 /* the room you last touched: dimmer and scenes, right on the plan */
 choose(i){this.pick=i;this.ck='';this.card()}
 card(){const c=this.$('card'),i=this.pick,r=this.c.rooms[i];this.$('hint').hidden=this.$('say').hidden=!!r;c.hidden=!r;if(!r)return void(c.innerHTML='');const k=i+'|'+this.scn[r.id];if(k!==this.ck){this.ck=k;const at=this.$('chips')?.scrollLeft||0,f=this.r.activeElement?.id;
   c.innerHTML=`<div id="who"><b>${esc(r.n)}</b><span id="o-c"></span><button id="more" data-open="room:${i}">All lights</button><button id="shut" data-shut aria-label="Close ${esc(r.n)}">Done</button></div>${this.slider('l-c',0,r.n+' brightness',`data-dim="${i}" data-out="o-c" data-live`)}<div id="chips" class="scroll" role="group" aria-label="${esc(r.n)} scenes">${this.chips(r,i)}</div>`;this.$('chips').scrollLeft=at;if(f)this.$(f)?.focus({preventScroll:true})}
  if(!this.busy){const p=this.room(r),t=this.temp(r);this.$('l-c').value=p;this.fill(this.$('l-c'));this.$('o-c').textContent=(p?p+'%':'Off')+(t?', '+t:'')}}
 setLights(l,p){l=l.filter(e=>!DEAD.includes(this.s(e).state));if(!l.length)return;for(const e of l)this.guess(e,p?'on':'off',p?{brightness:Math.round(p*2.55)}:{});this.all();this.call('light',p?'turn_on':'turn_off',p?{entity_id:l,brightness_pct:p}:{entity_id:l}).catch(()=>{this.opt={};this.all()})}
 /* music */
 lead(){const P=this.c.speakers.map(s=>s.e),len=e=>(this.s(e).attributes.group_members||[]).length;const on=P.filter(e=>this.s(e).state==='playing').sort((a,b)=>len(b)-len(a))[0]||P.filter(e=>len(e)>1)[0]||P.find(e=>this.s(e).attributes.media_title)||P[0];const g=this.s(on).attributes.group_members||[on];return{e:g[0]||on,g:g.length?g:[on],on:this.s(g[0]||on).state==='playing'}}
 playing(){return this.c.speakers.map(s=>s.e).filter(e=>this.s(e).state==='playing')}
 leads(){return[...new Set(this.playing().map(e=>this.s(e).attributes.group_members?.[0]||e))]}
 vol(e){return Math.round((this.s(e).attributes.volume_level||0)*100)}
 /* moments */
 async moment(k){const m=this.c.moments[k],lights=this.c.rooms.flatMap(r=>r.members.map(x=>x.e)).filter(e=>!DEAD.includes(this.s(e).state)),music=m.pause?this.leads():[];
  let can=true;try{await this.call('scene','create',{scene_id:'our_home_before',snapshot_entities:lights},true)}catch{can=false}
  const jobs=[];if(m.scene)jobs.push(this.call('scene','turn_on',{entity_id:m.scene},true));if(m.off)jobs.push(this.call('light','turn_off',{entity_id:m.off},true));for(const[e,p]of Object.entries(m.on||{}))jobs.push(this.call('light','turn_on',{entity_id:e,brightness_pct:p},true));if(music.length)jobs.push(this.call('media_player','media_pause',{entity_id:music},true));
  const bad=(await Promise.allSettled(jobs)).filter(x=>x.status==='rejected').length;this.dismiss(k);this.sheet(false);this.choose(null);if(this.view)this.show(null);this.all();
  const gate=this.gateOpen()&&m.gate?' The front gate is open.':'';
  this.toast(bad?`${m.n}: something didn’t respond.${gate}`:`${m.n} is set.${gate}`,can&&(async()=>{await Promise.allSettled([this.call('scene','turn_on',{entity_id:'scene.our_home_before'}),...(music.length?[this.call('media_player','media_play',{entity_id:music})]:[])])}))}
 gateOpen(){return this.c.gate&&['open','opening'].includes(this.s(this.c.gate).state)}
 spaOn(){const p=this.c.pool;return p&&this.s(p.spa).state==='heat'}
 hint(){const h=new Date().getHours(),M=this.c.moments,lit=this.c.rooms.some(r=>this.room(r)),f=this.lunch(),b=(this.lists.bills||[]).filter(x=>x.due).sort((x,y)=>x.due<y.due?-1:1)[0],n=h+new Date().getMinutes()/60;let r=null;
  if(this.off.d!==key(new Date()))this.off={d:key(new Date())};
  if((h>=22||h<4)&&(lit||this.playing().length))r=['night',M.night.ask,M.night.n,1];
  else if(h>=5&&h<10&&!this.room(this.c.rooms.find(x=>x.id===M.morning.room)))r=['morning',M.morning.ask,M.morning.n,1];
  else if(h>=10&&h<14&&f&&f[1]>n)r=['lunch',`You and ${this.c.partner} are both free from ${this.time(f[0])} to ${this.time(f[1])}.`,'See the day'];
  else if(h>=10&&b&&this.due(b.due).k<=3)r=['bill',`${b.summary} is ${this.due(b.due).s}.`,'See bills'];
  if((!r||this.off[r[0]])&&h>=18&&h<22&&this.room(this.c.rooms.find(x=>x.id===M.movie.room))>30)r=['movie',M.movie.ask,M.movie.n,1];
  return r&&!this.off[r[0]]?r:null}
 light(){const x=this.s('sun.sun').attributes,el=x.elevation??10,now=Date.now();let k=.5;if(x.next_setting){const set=+new Date(x.next_setting),up=+new Date(x.next_rising),rise=up<set?up:up-864e5;k=clamp((now-rise)/(set-rise))}
  const w=this.s(this.c.weather).state,sun={sunny:1,'clear-night':1,partlycloudy:.75,windy:.8,cloudy:.3,fog:.12,rainy:.12,pouring:.06,snowy:.2,lightning:.08,'lightning-rainy':.06}[w]??.7,d=clamp((el+4)/7),day=d*d*(3-2*d);
  const ls=this.c.rooms.map(r=>this.room(r));return[6+13*k,day,Math.min(1,Math.max(0,...ls)/100*.4+ls.reduce((a,b)=>a+b,0)/ls.length/100*.7),sun]}
 paint(){if(!this.h)return;const L=this.light();this.house(L);if(this.pick!=null)this.card();this.el.classList.toggle('night',L[1]<.3);this.wall(...L);const say=this.h.connected===false?'Reconnecting to your home.':this.gateOpen()?'The front gate is open.':this.spaOn()?`The spa is heating to ${this.s(this.c.pool.spa).attributes.temperature}°.`:'';if(this.$('say').textContent!==say)this.$('say').textContent=say;
  const t=this.hint(),k=t?t.join('|'):'';if(k!==this.hk){this.hk=k;this.$('hint').innerHTML=t?`<p>${esc(t[1])}</p><span><button class="pill" id="do" ${t[3]?`data-moment="${t[0]}"`:'data-open="plans"'}>${esc(t[2])}</button><button id="no" data-no="${t[0]}">Not now</button></span>`:''}}
 house(L=this.h&&this.light()){const s=this.$('stage').getBoundingClientRect();if(!L||!s.width||!s.height)return;const f=this.floor,b=this.c.plan[f].box,W=b[1]-b[0],H=b[3]-b[2],R=this.c.rooms.filter(r=>r.at?.floor===f);
  const rot=f==='ground'&&s.height>s.width?1:0,a=rot?H/W:W/H,w=Math.min(s.width,s.height*a),h=w/a,q=Math.min(devicePixelRatio||1,2);for(const e of[this.$('plan'),this.$('rooms')])Object.assign(e.style,{left:(s.width-w)/2+'px',top:(s.height-h)/2+'px',width:w+'px',height:h+'px'});
  const k=f+rot;if(k!==this.placed){this.placed=k;this.$('rooms').innerHTML=R.map(r=>{const[x0,y0,x1,y1]=r.at.area;let l=(x0-b[0])/W,e=(x1-b[0])/W,t=(b[3]-y1)/H,m=(b[3]-y0)/H;if(rot)[l,e,t,m]=[1-m,1-t,l,e];return`<button class="room" id="p-${r.id}" data-spot="${this.c.rooms.indexOf(r)}" style="left:${l*100}%;top:${t*100}%;width:${(e-l)*100}%;height:${(m-t)*100}%"><span>${esc(r.at.n)}<i id="t-${r.id}"></i></span></button>`}).join('');
   for(const x of['ground','upper'])this.$('f-'+x).setAttribute('aria-pressed',x===f)}
  for(const r of R){const e=this.$('p-'+r.id),p=this.room(r),d=this.dead(r.lights),t=this.temp(r)||'';if(this.$('t-'+r.id).textContent!==t)this.$('t-'+r.id).textContent=t;e.setAttribute('aria-pressed',p>0);e.setAttribute('aria-label',`${r.n} lights, ${d?'not responding':p?p+'%':'off'}${t?', '+t:''}`);e.classList.toggle('dead',d)}
  this.plan.load(f).then(()=>{if(this.floor===f)this.plan.draw({f,rot,r:R.map(r=>r.id),w:Math.round(w*q),h:Math.round(h*q),v:[L[1],clamp((L[0]-12.5)/4.5,-1,1),...R.map(r=>{const p=this.room(r)/100;return p?.2+.7*p:0})]})}).catch(e=>console.warn('our-home picture',e))}
 typing(){return this.r.activeElement?.matches?.('form input,form textarea')}
 all(){this.paint();if(this.view&&!this.busy&&!this.typing())this.draw()}
 note(k){const n=this.c.rooms.filter(r=>this.room(r)).length,m=this.lead(),b=(this.lists.bills||[]).length,p=this.c.pool,v=this.s(this.c.solar).state,t=this.s(p.temp).state;return{home:'',rooms:n?n+' lit':'Lights off',music:m.on?this.s(m.e).attributes.media_title||'Playing':'Paused',board:'',pool:this.spaOn()?'Spa heating':DEAD.includes(t)?'':Math.round(t)+'°',safety:this.gateOpen()?'Gate open':'Gate closed',plans:b?b+' to pay':'',energy:DEAD.includes(v)?'':(+v).toFixed(1)+' kW solar'}[k]}
 sheet(on){if(!!on===!!this.open)return;this.open=!!on;const m=this.$('menu'),x=this.$('sheet');m.setAttribute('aria-expanded',this.open);m.setAttribute('aria-label',on?'Close menu':'Menu');for(const i of['home','panel'])this.$(i).inert=this.open;x.hidden=!on;this.bar();
  if(on){x.innerHTML=`<nav>${SECT.map(([k,n],i)=>`<button id="n-${k}" data-go="${k}" style="--i:${i}" ${k===this.sec?'aria-current="page"':''}>${n}<span class="cut">${esc(this.note(k))}</span></button>`).join('')}</nav><div class="moments">${Object.entries(this.c.moments).map(([k,v])=>`<button class="act" id="s-${k}" data-moment="${k}">${esc(v.n)}</button>`).join('')}</div><button class="quiet" id="exit" data-exit>Open Home Assistant</button>`;x.scrollTop=0}else m.focus({preventScroll:true})}
 bar(){this.$('floors').hidden=!!this.view||!!this.open;this.$('dots').innerHTML=this.open?'':SECT.map(([k])=>`<i class="${k===this.sec?'on':''}"></i>`).join('')}
 go(k){this.sheet(false);this.trail=[];this.sec=k;this.show(k==='home'?null:k,true)}
 /* swipe to the next section */
 async slide(d,x=0){const n=SECT.findIndex(q=>q[0]===this.sec)+d,cur=()=>this.$(this.view?'panel':'home'),el=cur();if(this.moving)return;const o={duration:calm()?0:190,easing:'cubic-bezier(.3,0,.3,1)'};
  if(!SECT[n]||!d){el.style.transform='';if(x&&!calm())el.animate([{transform:`translateX(${x}px)`},{transform:'none'}],o);return}
  this.moving=true;try{await el.animate([{transform:`translateX(${x}px)`,opacity:1},{transform:`translateX(${-d*45}%)`,opacity:0}],o).finished}catch{}el.style.transform='';this.go(SECT[n][0]);cur().animate([{transform:`translateX(${d*45}%)`,opacity:0},{transform:'none',opacity:1}],o);this.moving=false}
 /* message board */
 lay(t){const{rows,cols}=this.board||{rows:3,cols:15};t=t.toUpperCase().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^A-Z0-9 \n!@#$()\-+&=;:'"%,./?°]/g,'');const L=[];
  for(const line of t.trim().split('\n')){let c='';for(let w of line.split(/ +/)){while(w.length>cols){if(c){L.push(c);c=''}L.push(w.slice(0,cols));w=w.slice(cols)}if((c+' '+w).trim().length>cols){L.push(c);c=w}else c=(c+' '+w).trim()}L.push(c)}
  const over=L.length>rows,k=L.slice(0,rows),top=Math.floor((rows-k.length)/2);return{text:t.trim(),over,grid:Array.from({length:rows},(_,i)=>{const x=k[i-top]||'',l=Math.floor((cols-x.length)/2);return(' '.repeat(l)+x).padEnd(cols)})}}
 flaps(){const m=this.lay(this.msg);this.$('flaps').innerHTML=m.grid.join('').split('').map(c=>`<i>${c===' '?'':esc(c)}</i>`).join('');this.$('bnote').textContent=m.over?'Too long for the board. Try fewer words.':'';this.$('bsend').disabled=!m.text||m.over||Date.now()<(this.sent||0)}
 /* views */
 slider(id,v,label,attr,min=0){return`<input type="range" id="${id}" min="${min}" max="100" value="${v}" aria-label="${esc(label)}" ${attr}>`}
 sw(id,on,label,attr,dead){return dead?'<span>Not responding</span>':`<button class="act ${on?'on':''}" id="${id}" ${attr} aria-pressed="${!!on}" aria-label="${esc(label)}">${on?'On':'Off'}</button>`}
 stepper(v,label,attr){return`<div class="step" style="justify-content:space-between"><p class="big">${v==null?'--':v+'°'}</p><span class="step"><button class="r" id="dn" ${attr} data-by="-1" aria-label="${label} down">−</button><button class="r" id="up" ${attr} data-by="1" aria-label="${label} up">+</button></span></div>`}
 draw(){const[k,i]=this.view.split(':'),V={
  rooms:()=>{const t=this.s(this.c.climate).attributes,v=this.c.vacuum,vs=this.s(v).state,run=['cleaning','returning'].includes(vs);return['Rooms',this.c.rooms.map((r,i)=>`<div class="row"><button id="r-${i}" data-open="room:${i}" class="nav grow">${esc(r.n)}${this.temp(r)?`<small>${this.temp(r)}</small>`:''}</button>${this.sw('g-'+i,this.room(r),r.n+' lights',`data-room="${i}"`,this.dead(r.lights))}</div>`).join('')+`<button class="row nav" id="r-cl" data-open="climate" style="margin-top:32px">Temperature<span>${t.current_temperature!=null?Math.round(t.current_temperature)+'°':''}</span></button><div class="row"><span class="nav">Vacuum<small>${esc(vs)}</small></span>${DEAD.includes(vs)?'':`<button class="act" id="vac" data-vac="${run?'return_to_base':'start'}">${run?'Send home':'Start'}</button>`}</div>`]},
  room:()=>{const r=this.c.rooms[i],p=this.room(r);return[r.n,`<p class="big" id="o-m">${p?p+'%':'Off'}</p>${this.slider('l-m',p,r.n+' lights',`data-dim="${i}" data-out="o-m"`)}${r.scenes?.length?`<h3>Scenes</h3><div class="wrap">${this.chips(r,i)}</div>`:''}<h3>Lights</h3>${r.members.map((m,j)=>`<div class="row"><button class="grow" id="lm-${j}" data-open="light:${i}.${j}">${esc(m.n)}</button>${this.sw('lt-'+j,this.pct(m.e),m.n,`data-light="${m.e}"`,DEAD.includes(this.s(m.e).state))}</div>`).join('')}${r.speaker?`<button class="row nav" id="rs" data-open="speaker:${this.c.speakers.findIndex(x=>x.e===r.speaker)}" style="margin-top:32px">Speaker volume<span>${this.vol(r.speaker)}%</span></button>`:''}${r.climate?`<button class="row nav" id="rc" data-open="climate">Temperature<span>${this.s(this.c.climate).attributes.current_temperature!=null?Math.round(this.s(this.c.climate).attributes.current_temperature)+'°':''}</span></button>`:''}`]},
  light:()=>{const[a,b]=i.split('.'),m=this.c.rooms[a].members[b],p=this.pct(m.e);return[m.n,DEAD.includes(this.s(m.e).state)?'<p>This light isn’t responding. Check that it’s switched on at the wall.</p>':`<p class="big" id="o-m">${p?p+'%':'Off'}</p>${this.slider('l-m',p,m.n,`data-one="${m.e}" data-out="o-m"`)}`]},
  climate:()=>{const x=this.s(this.c.climate),a=x.attributes,one=a.temperature!=null;return['Temperature',`${one?this.stepper(a.temperature,'Temperature',`data-temp="${this.c.climate}"`):'<p>Set a single target in Home Assistant to adjust it here.</p>'}<p class="under">Target, ${esc(a.current_temperature??'--')}° now</p><h3>Mode</h3><div class="moments">${[['heat','Heat'],['cool','Cool'],['heat_cool','Auto'],['off','Off']].filter(m=>a.hvac_modes?.includes(m[0])).map(m=>`<button class="act ${x.state===m[0]?'on':''}" id="hv-${m[0]}" data-hvac="${m[0]}" aria-pressed="${x.state===m[0]}">${m[1]}</button>`).join('')}</div>`]},
  music:()=>{const m=this.lead(),a=this.s(m.e).attributes,v=Math.round(m.g.reduce((x,e)=>x+this.vol(e),0)/m.g.length);return['Music',`<p class="song">${esc(a.media_title||'Nothing playing')}</p><p>${esc(a.media_artist||a.media_channel||'')}</p><div class="step" style="margin:28px 0;flex-wrap:wrap"><button class="pill" id="pp" data-mp="media_play_pause">${m.on?'Pause':'Play'}</button><button class="act" id="pv" data-mp="media_previous_track">Previous</button><button class="act" id="nx" data-mp="media_next_track">Next</button></div><p>Volume <span id="o-m">${v}%</span></p>${this.slider('vol',v,'Volume','data-gvol data-out="o-m"')}<div class="row"><b>Playing in</b><button class="act" id="ev" data-every>Everywhere</button></div>${this.c.speakers.map((s,j)=>`<div class="row"><button class="grow" id="sp-${j}" data-open="speaker:${j}">${esc(s.n)}<small>${this.vol(s.e)}%</small></button>${this.sw('sj-'+j,m.g.includes(s.e),'Play in '+s.n,`data-join="${s.e}"`,DEAD.includes(this.s(s.e).state))}</div>`).join('')}`]},
  speaker:()=>{const s=this.c.speakers[i],v=this.vol(s.e);return[s.n,`<p class="big" id="o-m">${v}%</p>${this.slider('vol',v,s.n+' volume',`data-svol="${s.e}" data-out="o-m"`)}`]},
  pool:()=>{const p=this.c.pool,t=this.s(p.temp),sp=this.s(p.spa),pl=this.s(p.heat),on=this.spaOn();return['Pool',`<p class="big">${DEAD.includes(t.state)?'--':Math.round(t.state)+'°'}</p><p class="under">Pool now</p><h3>Spa</h3><div class="row"><span>${on?'Heating to':'Heats to'} ${sp.attributes.temperature??'--'}°</span><span class="step"><button class="r" id="dn" data-temp="${p.spa}" data-by="-1" aria-label="Spa cooler">−</button><button class="r" id="up" data-temp="${p.spa}" data-by="1" aria-label="Spa warmer">+</button></span></div><div class="row"><span>${on?'The spa is warming up':'Warm up the spa'}</span>${on?'<button class="pill" id="spa" data-spa="off">Stop</button>':'<button class="act hold" id="spa" data-hold="spa">Hold to start</button>'}</div><h3>Pool heater</h3><div class="row"><span>${pl.state==='heat'?'Heating to':'Off, set to'} ${pl.attributes.temperature??'--'}°</span>${pl.state==='heat'?'<button class="pill" id="ph" data-poolheat>Stop</button>':'<button class="act hold" id="ph" data-hold="pool">Hold to start</button>'}</div><h3>Lights and water</h3>${p.extras.map((x,j)=>`<div class="row"><span>${esc(x.n)}</span>${this.sw('px-'+j,this.s(x.e).state==='on',x.n,`data-sw="${x.e}"`,DEAD.includes(this.s(x.e).state))}</div>`).join('')}`]},
  safety:()=>{const g=this.s(this.c.gate).state,o=this.gateOpen();return['Safety',`<div class="row"><span class="nav">Front gate<small>${esc(DEAD.includes(g)?'Not responding':g[0].toUpperCase()+g.slice(1))}</small></span>${DEAD.includes(g)?'':`<button class="${o?'pill':'act'} hold" id="gate" data-hold="${o?'shut':'gate'}">Hold to ${o?'close':'open'}</button>`}</div><h3>Cameras</h3>${this.c.cameras.map((x,j)=>{const b=+this.s(x.battery).state;return`<div class="row"><span>${esc(x.n)}${b?`<small>${b<=15?'Charge soon, ':''}battery ${b}%</small>`:''}</span><button class="act" id="c-${j}" data-cam="${x.e}" aria-label="View ${esc(x.n)}">View</button></div>`}).join('')}`]},
  plans:()=>{const f=this.lunch(),B=this.lists.bills,S=this.lists.shopping;return['Plans',`${this.events?`<div class="row"><span>Lunch together<small>${f?`${this.time(f[0])} to ${this.time(f[1])}, you’re both free`:'No shared gap today'}</small></span></div>`:''}${B?`<h3>Bills</h3>${[...B].sort((a,b)=>(a.due||'9')<(b.due||'9')?-1:1).map(b=>`<div class="row"><span>${esc(b.summary)}<small>${esc([b.description,b.due&&this.due(b.due).s].filter(Boolean).join(', '))}</small></span><button class="act" id="b-${esc(b.uid)}" data-done="${esc(b.uid)}" data-list="bills" aria-label="Mark ${esc(b.summary)} paid">Paid</button></div>`).join('')||'<p>Nothing to pay.</p>'}<form data-add="bills"><label>New bill<input id="bn" required maxlength="60"></label><label>Amount<input id="ba" inputmode="decimal" maxlength="20"></label><label>Due<input id="bd" type="date" required></label><button class="act">Add bill</button></form>`:''}${S?`<h3>Shopping</h3>${S.map(b=>`<div class="row"><span>${esc(b.summary)}</span><button class="act" id="b-${esc(b.uid)}" data-done="${esc(b.uid)}" data-list="shopping" aria-label="${esc(b.summary)} bought">Got it</button></div>`).join('')}<form data-add="shopping"><label>Add an item<input id="si" required maxlength="80"></label><button class="act">Add</button></form>`:''}${this.events?`<h3>Today</h3>${this.events.map(e=>`<div class="row"><span>${esc(e.n)}<small>${esc(e.w)}</small></span><span>${this.time(e.a)} to ${this.time(e.b)}</span></div>`).join('')||'<p>Nothing scheduled.</p>'}`:`<p class="under" style="margin-top:32px">Connect Google Calendar to see your day and find time for lunch with ${esc(this.c.partner)}.</p>`}`]},
  board:()=>['Message board',this.board?`<div id="flaps" style="--c:${this.board.cols}" aria-hidden="true"></div><form data-board><label>Message<textarea id="bmsg" rows="3" maxlength="${this.board.rows*this.board.cols+20}">${esc(this.msg)}</textarea></label><label>Show it<select id="bfor">${[['','Until the next message'],[600,'For 10 minutes'],[3600,'For 1 hour']].map(([v,n])=>`<option value="${v}" ${String(v)===(this.bfor||'')?'selected':''}>${n}</option>`).join('')}</select></label><p id="bnote" role="status"></p><button class="pill" id="bsend">Send to the board</button></form>`:'<p>Your Vestaboard isn’t connected yet. Once it’s added to Home Assistant, you can write to it here.</p>'],
  energy:()=>{const v=this.s(this.c.solar),l=this.s(this.c.solar_total),up=this.c.inverters.filter(e=>+this.s(e).state>0).length;return['Energy',`<p class="big">${DEAD.includes(v.state)?'--':(+v.state).toFixed(1)+' kW'}</p><p class="under">Solar power</p><div class="row" style="margin-top:36px"><span>Panels reporting power</span><span>${up} of ${this.c.inverters.length}</span></div>${DEAD.includes(l.state)?'':`<div class="row"><span>Made since installed</span><span>${(+l.state).toFixed(1)} ${esc(l.attributes.unit_of_measurement)}</span></div>`}`]}
 };const[t,b]=V[k](),id=this.r.activeElement?.id;this.$('body').innerHTML=`<div class="head"><h2 id="title" tabindex="-1">${esc(t)}</h2>${this.trail.length?'<button id="back" data-back>Back</button>':''}</div>${b}`;this.r.querySelectorAll('#body [type=range]').forEach(e=>this.fill(e));if(k==='board'&&this.board)this.flaps();if(id)this.$(id)?.focus({preventScroll:true})}
 fill(e){e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%')}
 /* trail: where Back leads. Sections swiped or chosen from the menu have none. */
 show(v,top){if(!v){this.trail=[];this.sec='home'}else if(!top)this.trail.push(this.view||'home');this.view=v;this.busy=false;this.$('home').hidden=!!v;this.$('panel').hidden=!v;this.bar();if(v){if(v==='plans'||v==='board')this.fetch();this.draw();this.$('panel').scrollTop=0;this.$('title').focus({preventScroll:true})}else{this.r.activeElement?.blur();this.paint()}}
 back(){const v=this.trail.pop();this.show(!v||v==='home'?null:v,true)}
 toast(m,undo){clearTimeout(this.tt);this.undo=undo||null;const t=this.$('toast');t.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-undo>Undo</button>':''}`;t.hidden=false;this.tt=setTimeout(()=>t.hidden=true,8000)}
 later(id,fn){clearTimeout((this.q||={})[id]);this.q[id]=setTimeout(fn,700)}
 async held(k){const p=this.c.pool;if(navigator.vibrate)try{navigator.vibrate(20)}catch{}
  try{if(k==='gate'||k==='shut'){await this.call('cover',k==='gate'?'open_cover':'close_cover',{entity_id:this.c.gate});this.toast(k==='gate'?'Opening the gate.':'Closing the gate.')}
  if(k==='spa'){await this.call('switch','turn_on',{entity_id:p.spa_pump});await this.call('climate','set_hvac_mode',{entity_id:p.spa,hvac_mode:'heat'});this.toast('Warming up the spa.')}
  if(k==='pool'){await this.call('climate','set_hvac_mode',{entity_id:p.heat,hvac_mode:'heat'});this.toast('Heating the pool.')}}catch{}}
 bind(){const r=this.r,ok=p=>p.catch(()=>{});
  r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(this.open&&e.target.closest('#sheet'))this.sheet(false);return}const d=b.dataset,h=k=>k in d;
   if(h('menu'))return this.sheet(!this.open);if(d.go)return this.go(d.go);if(h('shut'))return this.choose(null);
   if(d.scene){const[a,c]=d.scene.split('.'),x=this.c.rooms[a],q=x.scenes[c];this.scn[x.id]=q.e;this.all();return ok(this.call('scene','turn_on',{entity_id:q.e}))}
   if(d.moment){b.disabled=true;return this.moment(d.moment).finally(()=>b.disabled=false)}if(d.open){if(d.open==='plans'&&!this.view){const n=this.hint();if(n)this.dismiss(n[0])}return this.show(d.open)}if(h('back'))return this.back();
   if(h('undo')){const u=this.undo;this.$('toast').hidden=true;return u?.()}if(d.no){this.dismiss(d.no);return this.paint()}
   if(d.floor){this.floor=d.floor;return this.house()}
   if(d.spot){if(this.opened){this.opened=false;return}const x=this.c.rooms[d.spot];delete this.scn[x.id];if(!this.dead(x.lights))this.choose(+d.spot);return this.dead(x.lights)?this.toast(`The ${x.n.toLowerCase()} lights aren’t responding. Check they’re switched on at the wall.`):this.setLights(x.lights,this.room(x)?0:x.level||70)}
   if(d.room){const x=this.c.rooms[d.room];delete this.scn[x.id];return this.setLights(x.lights,this.room(x)?0:x.level||70)}
   if(d.light)return this.setLights([d.light],this.pct(d.light)?0:70);
   if(d.sw){const on=this.s(d.sw).state==='on';this.guess(d.sw,on?'off':'on');this.all();return ok(this.call('homeassistant',on?'turn_off':'turn_on',{entity_id:d.sw}))}
   if(d.temp){const a=this.s(d.temp).attributes,v=clamp((a.temperature??70)+ +d.by,a.min_temp??45,a.max_temp??95);this.guess(d.temp,null,{temperature:v});this.all();return this.later(d.temp,()=>ok(this.call('climate','set_temperature',{entity_id:d.temp,temperature:v})))}
   if(d.hvac){this.guess(this.c.climate,d.hvac);this.all();return ok(this.call('climate','set_hvac_mode',{entity_id:this.c.climate,hvac_mode:d.hvac}))}
   if(d.mp){const m=this.lead();if(d.mp==='media_play_pause'){for(const x of m.g)this.guess(x,m.on?'paused':'playing');this.all()}return ok(this.call('media_player',d.mp,{entity_id:m.e}))}
   if(d.join){const m=this.lead(),inn=m.g.includes(d.join);if(inn&&m.g.length===1)return this.toast('That’s the last speaker. Use Pause instead.');return ok(inn?this.call('media_player','unjoin',{entity_id:d.join}):this.call('media_player','join',{entity_id:m.e,group_members:[d.join]}))}
   if(h('every')){const m=this.lead();return ok(this.call('media_player','join',{entity_id:m.e,group_members:this.c.speakers.map(s=>s.e).filter(x=>x!==m.e&&!DEAD.includes(this.s(x).state))}))}
   if(d.vac)return ok(this.call('vacuum',d.vac,{entity_id:this.c.vacuum}));
   if(d.spa)return ok(this.call('climate','set_hvac_mode',{entity_id:this.c.pool.spa,hvac_mode:'off'}).then(()=>this.call('switch','turn_off',{entity_id:this.c.pool.spa_pump})));
   if(h('poolheat'))return ok(this.call('climate','set_hvac_mode',{entity_id:this.c.pool.heat,hvac_mode:'off'}));
   if(d.cam)return this.host.dispatchEvent(new CustomEvent('hass-more-info',{bubbles:true,composed:true,detail:{entityId:d.cam}}));
   if(d.done){const e=this.c[d.list],i=this.lists[d.list].find(x=>x.uid===d.done);return ok(this.call('todo','update_item',{entity_id:e,item:d.done,status:'completed'}).then(()=>{this.toast(d.list==='bills'?`${i.summary} is paid.`:`${i.summary}, got it.`,()=>ok(this.call('todo','update_item',{entity_id:e,item:d.done,status:'needs_action'}).then(()=>this.fetch())));return this.fetch()}))}
   if(h('exit')){if(!this.host.dispatchEvent(new CustomEvent('our-home-exit',{cancelable:true})))return;history.pushState(null,'','/config/dashboard');window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}))}});
  r.addEventListener('submit',e=>{e.preventDefault();if('board'in e.target.dataset){const m=this.lay(this.msg);if(!m.text||m.over||!this.board)return;const D={device_id:[this.board.id],message:m.text};if(this.bfor)D.duration=+this.bfor;this.sent=Date.now()+15000;this.flaps();setTimeout(()=>this.$('flaps')&&this.flaps(),15100);r.activeElement?.blur();return ok(this.call('vestaboard','message',D).then(()=>{this.msg='';this.all();this.toast('Sent to the board.')},x=>{this.sent=0;throw x}))}
   const k=e.target.dataset.add,D={entity_id:this.c[k]};if(k==='bills'){D.item=this.$('bn').value.trim();D.due_date=this.$('bd').value;const a=this.$('ba').value.trim();if(a)D.description=/^[\d.,]+$/.test(a)?this.c.currency+a:a}else D.item=this.$('si').value.trim();if(!D.item)return;r.activeElement?.blur();ok(this.call('todo','add_item',D).then(()=>this.fetch()))});
  r.addEventListener('input',e=>{const i=e.target;if(i.id==='bmsg'){this.msg=i.value;return this.flaps()}if(i.id==='bfor'){this.bfor=i.value;return}if(i.type!=='range')return;this.busy=true;this.touch=Date.now();if('live'in i.dataset){for(const e of this.c.rooms[i.dataset.dim].lights)if(!DEAD.includes(this.s(e).state))this.guess(e,+i.value?'on':'off',{brightness:Math.round(i.value*2.55)});this.house()}this.fill(i);this.$(i.dataset.out).textContent=+i.value||i.dataset.dim==null&&i.dataset.one==null?i.value+'%':'Off'});
  r.addEventListener('change',e=>{const i=e.target,d=i.dataset,v=+i.value;if(i.type!=='range')return;this.busy=false;
   if(d.dim){delete this.scn[this.c.rooms[d.dim].id];this.setLights(this.c.rooms[d.dim].lights,v)}else if(d.one)this.setLights([d.one],v);
   else{const g=d.svol?[d.svol]:this.lead().g,was=g.map(x=>this.vol(x)),mean=was.reduce((a,b)=>a+b,0)/g.length;g.forEach((x,j)=>{const n=clamp(d.svol?v:mean?was[j]*v/mean:v,0,100)/100;this.guess(x,null,{volume_level:n});ok(this.call('media_player','volume_set',{entity_id:x,volume_level:+n.toFixed(3)}))});this.all()}});
  const drop=()=>{if(this.ht){clearTimeout(this.ht);this.ht=0;this.busy=false}r.querySelectorAll('.go').forEach(b=>b.classList.remove('go'))},press=b=>{this.busy=true;b.classList.add('go');this.ht=setTimeout(()=>{const k=b.dataset.hold;drop();this.held(k)},1000)};
  r.addEventListener('pointerdown',e=>{this.touch=Date.now();this.opened=false;const b=e.target.closest('.hold'),m=e.target.closest('.room');if(b)press(b);if(m&&!e.button){this.px=[e.clientX,e.clientY];clearTimeout(this.lt);this.lt=setTimeout(()=>{this.lt=0;this.opened=true;if(navigator.vibrate)try{navigator.vibrate(12)}catch{}this.choose(+m.dataset.spot);this.$('l-c').focus({preventScroll:true})},450)}});
  r.addEventListener('pointermove',e=>{if(this.lt&&Math.hypot(e.clientX-this.px[0],e.clientY-this.px[1])>12){clearTimeout(this.lt);this.lt=0}});for(const n of['pointerup','pointercancel'])r.addEventListener(n,()=>{clearTimeout(this.lt);this.lt=0});for(const n of['pointerup','pointercancel','keyup'])r.addEventListener(n,drop);r.addEventListener('pointerout',e=>{if(e.target.closest('.hold')&&!e.relatedTarget?.closest?.('.hold'))drop()});
  let sw=null;const free=e=>this.open||this.moving||this.typing()||e.target.closest('input,select,textarea,.scroll,.hold,#bar');
  r.addEventListener('pointerdown',e=>{this.swiped=false;sw=e.isPrimary&&!e.button&&!free(e)?{x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId}:null});
  r.addEventListener('pointermove',e=>{if(!sw||e.pointerId!==sw.id)return;const x=e.clientX-sw.x,y=e.clientY-sw.y;if(!sw.on){if(Math.hypot(x,y)<14)return;if(Math.abs(x)<Math.abs(y)*1.4)return void(sw=null);sw.on=true;this.swiped=true}const i=SECT.findIndex(q=>q[0]===this.sec),end=x>0&&!i||x<0&&i===SECT.length-1;sw.dx=end?x*.2:x*.75;if(!calm())this.$(this.view?'panel':'home').style.transform=`translateX(${sw.dx}px)`});
  const lift=e=>{const q=sw;sw=null;if(!q?.on)return;const x=e.clientX-q.x,fast=Math.abs(x)/(Date.now()-q.t)>.4&&Math.abs(x)>36,yes=e.type==='pointerup'&&(fast||Math.abs(x)>innerWidth*.22);this.slide(yes?(x<0?1:-1):0,q.dx||0)};r.addEventListener('pointerup',lift);r.addEventListener('pointercancel',lift);
  r.addEventListener('click',e=>{if(this.swiped){this.swiped=false;e.stopImmediatePropagation();e.preventDefault()}},true);
  r.addEventListener('contextmenu',e=>{if(e.target.closest('.hold,.room'))e.preventDefault()});
  r.addEventListener('keydown',e=>{e.stopPropagation();this.touch=Date.now();if(e.key==='Escape')return this.open?this.sheet(false):this.pick!=null&&!this.view?this.choose(null):this.trail.length?this.back():this.view?this.go('home'):0;if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!free(e))return this.slide(e.key==='ArrowRight'?1:-1);if(this.open&&e.key==='Tab'){const f=[this.$('menu'),...this.$('sheet').querySelectorAll('button')],i=f.indexOf(this.r.activeElement);e.preventDefault();f.at((i+(e.shiftKey?-1:1)+f.length)%f.length).focus();return}if((e.key==='Enter'||e.key===' ')&&!e.repeat){const b=e.target.closest('.hold');if(b)press(b)}})}
}
if(!customElements.get('our-home-2'))customElements.define('our-home-2',class extends HTMLElement{
 setConfig(c){if(!c.rooms)throw new Error('Our home needs its rooms in the card configuration');this.c=c;if(this.app){this.app.stop();this.app=null;this.start()}}
 start(){if(this.app||!this.c||!this.isConnected||new URLSearchParams(location.search).get('edit')==='1')return;
  if(!document.getElementById('our-home-font')){const l=document.createElement('link');l.id='our-home-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Albert+Sans:wght@200;300;400;500&display=swap';document.head.append(l)}
  this.app=new App(this,this.c);if(this.h)this.app.hass=this.h}
 set hass(h){this.h=h;if(this.app)this.app.hass=h;else this.start()}
 connectedCallback(){this.style.display='block';this.start()}
 disconnectedCallback(){this.app?.stop();this.app=null}
 get ready(){return Promise.resolve(this.app?.plan?.load('ground')).catch(()=>{})}
 getCardSize(){return 12}});
})();
