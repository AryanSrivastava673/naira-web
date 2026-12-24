const V3='def6cc64',STILLS='/site/app/nogl.css?v=def6cc64',IMG=Object.fromEntries(['bowl','naan','raita','jamun','logo','qr'].map(k=>[k,`/site/3d/${k}.jpg?v=${V3}`]));
{
const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion: reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const PINK='#c8107a',INK='#181114',F2="'Plus Jakarta Sans','Anek Latin',sans-serif";

/* ---------- shared order: what the visitor adds shows up on the phone, the bill and the plate ---------- */
const DISH=[{id:'naan',p:60,n:'Garlic naan'},{id:'raita',p:70,n:'Raita'},{id:'jamun',p:70,n:'Gulab jamun'}];
const S={open:0,add:new Set(),sold:0,ready:0,name:'',pc:0,rate:0};
const sub=()=>380+DISH.reduce((s,d)=>s+(S.add.has(d.id)?d.p:0),0);
const pic={};for(const k in IMG){pic[k]=new Image();if($('#gl')){pic[k].onload=()=>paint();pic[k].src=IMG[k]}}
const FF="'Anek Latin',sans-serif";
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const phoneC=cv(640,1330),billC=cv(640,1500),topC=cv(1024,1024),topHero=cv(1024,1024),cardC=cv(1032,648),backC=cv(1032,648),topHex=cv(1024,1024),standC=cv(800,1160),kdsC=cv(1200,800);

function drawPhone(){
 const g=phoneC.getContext('2d'),W=640;g.textBaseline='alphabetic';
 const tx=(s,x,y,f,c=INK,al='left')=>{g.font=f+' '+FF;g.fillStyle=c;g.textAlign=al;g.fillText(s,x,y)};
 if(!S.open){g.fillStyle='#171113';g.fillRect(0,0,W,1330);tx('9:41',W/2,330,'300 170px','#fff','center');
  g.strokeStyle=PINK;g.lineWidth=16;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();g.arc(W/2-70,800,60+i*58,-.75,.75);g.stroke()}
  g.fillStyle='#fff';g.beginPath();g.arc(W/2-80,800,22,0,7);g.fill();tx('Touch the coaster',W/2,1110,'600 46px','#fff','center')}
 else{g.fillStyle='#fff';g.fillRect(0,0,W,1330);
  g.fillStyle='#171113';g.fillRect(0,0,W,470);
  if(pic.bowl.naturalWidth){const i=pic.bowl,h=470,w=h*i.naturalWidth/i.naturalHeight;g.drawImage(i,(W-Math.max(w,W))/2,0,Math.max(w,W),Math.max(w,W)*i.naturalHeight/i.naturalWidth)}
  g.fillStyle='#fff';rr(g,0,430,W,900,44);
  tx('Butter chicken',40,530,'700 58px');tx('₹380',600,530,'700 54px',INK,'right');tx('Rich, creamy tomato gravy',40,584,'500 32px','#6f6569');
  g.fillStyle='#f5f3f2';rr(g,24,626,592,528,44);tx('Pairs well with',56,694,'700 38px');
  DISH.forEach((d,i)=>{const y=722+i*140,on=S.add.has(d.id),so=d.id=='jamun'&&S.sold;g.globalAlpha=so?.55:1;g.fillStyle='#fff';rr(g,44,y,552,122,61);
   const im=pic[d.id];if(im.naturalWidth){g.save();g.beginPath();g.arc(105,y+61,50,0,7);g.clip();const k=Math.max(104/im.naturalWidth,104/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;g.drawImage(im,105-w/2,y+61-h/2,w,h);g.restore()}
   tx(d.n,172,y+57,'650 34px');tx('₹'+d.p,172,y+97,'500 30px','#6f6569');
   g.globalAlpha=1;if(so){tx('Sold out',576,y+73,'700 32px',INK,'right');return}g.fillStyle=on?INK:PINK;rr(g,446,y+27,130,68,34);if(on){g.strokeStyle='#fff';g.lineWidth=8;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(495,y+62);g.lineTo(507,y+74);g.lineTo(530,y+48);g.stroke()}else tx('Add',511,y+73,'650 32px','#fff','center')});
  g.fillStyle=INK;rr(g,24,1180,592,108,54);tx('Order',64,1248,'700 40px','#fff');tx('₹'+sub(),576,1248,'700 44px','#fff','right')}
 g.fillStyle='#000';rr(g,W/2-88,26,176,48,24)}

function drawBill(){
 const g=billC.getContext('2d'),W=640;g.fillStyle='#fffdfb';g.fillRect(0,0,W,1500);
 const tx=(s,x,y,f='500 38px',al='left')=>{g.font=f+" 'Anek Latin',sans-serif";g.fillStyle=INK;g.textAlign=al;g.fillText(s,x,y)};
 const line=y=>{g.strokeStyle=INK;g.lineWidth=4;g.setLineDash([12,10]);g.beginPath();g.moveTo(44,y);g.lineTo(W-44,y);g.stroke();g.setLineDash([])};
 const it=[['Butter chicken',380],...DISH.filter(d=>S.add.has(d.id)).map(d=>[d.n,d.p])],s=sub(),gst=s*.025;
 tx((S.name||'Your restaurant').slice(0,22),W/2,150,'800 '+(S.name.length>15?46:60)+'px','center');tx('Table 7, dine-in',W/2,206,'500 36px','center');line(250);
 let y=325;for(const[n,p]of it){tx('1  '+n,44,y,'600 42px');tx('₹'+p,W-44,y,'600 42px','right');y+=72}
 line(y-20);y+=48;tx('Subtotal',44,y);tx('₹'+s,W-44,y,undefined,'right');y+=58;tx('CGST 2.5%',44,y);tx('₹'+gst.toFixed(2),W-44,y,undefined,'right');y+=58;tx('SGST 2.5%',44,y);tx('₹'+gst.toFixed(2),W-44,y,undefined,'right');
 line(y+36);y+=130;tx('Total',44,y,'800 76px');tx('₹'+Math.round(s*1.05),W-44,y,'800 76px','right');y+=95;tx('Paid at the table. Thank you!',W/2,y,'500 36px','center')}

/* the pieces sold today: coasters with Tap, cards and standees in Quick Solutions */
const PC=[{n:'Marble and wood',k:'half',o:0},{n:'White marble',k:'marble',o:0},{n:'Brass',k:'brass',o:0},{n:'Review card',o:1,p:'₹399 each. Customers tap, your Google review page opens.'},{n:'Wi-Fi card',o:1,p:'₹399 each. Guests tap and connect, no password to read out.'},{n:'Counter standee',o:2,p:'₹749 each. NFC and QR on one stand, so every phone is covered.'}];
const TAPP='Comes with a Naira Tap plan, from ₹1,100 a month. No battery, no charging.';
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const nm=()=>S.name||'Your business';
const fitT=(g,t,w,z,wt=600)=>{g.font=`${wt} ${z}px ${F2}`;const m=g.measureText(t).width;if(m>w){z*=w/m;g.font=`${wt} ${z}px ${F2}`}return z};
const waves=(g,x,y,s,c)=>{g.strokeStyle=c;g.lineWidth=s*.16;g.lineCap='round';for(let i=1;i<4;i++){g.beginPath();g.arc(x,y,s*i*.36,-.8,.8);g.stroke()}};
/* engraving only: dark where the tool cut, white where the stone or wood shows */
function drawTop(c,k,name){
 const g=c.getContext('2d'),t=name||'Your cafe',half=k=='half'||k=='hex';g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,1024,1024);
 const e=half?'#4a2a18':k=='marble'?'#8d6326':'#4a3008',y=half?664:492,rot=k=='hex'?-.2:half?-.12:0;
 g.save();g.translate(512,512);g.rotate(rot);g.translate(-512,-512);g.fillStyle=e;g.textAlign='center';g.textBaseline='middle';fitT(g,t,half?540:560,108);g.fillText(t,505,y);const w=g.measureText(t).width;waves(g,505+w/2+2,y-58,34,e);g.font='600 36px '+F2;g.fillText('T A P',512,y+100);g.fillRect(372,y+96,64,5);g.fillRect(588,y+96,64,5);g.restore();
 if(k=='marble'){g.strokeStyle=e;g.lineWidth=5;g.beginPath();g.arc(512,512,380,0,7);g.stroke()}}
const star=(g,x,y,R)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()};
function drawCards(){
 let g=cardC.getContext('2d');const wifi=S.pc==4;g.textAlign='center';g.textBaseline='middle';
 g.fillStyle=wifi?INK:'#fff';g.fillRect(0,0,1032,648);
 if(wifi){g.save();g.translate(516,268);g.rotate(-Math.PI/2);g.strokeStyle='#c8943a';g.lineCap='round';g.lineWidth=26;for(let i=1;i<4;i++){g.beginPath();g.arc(-60,0,i*52,-.78,.78);g.stroke()}g.fillStyle='#c8943a';g.beginPath();g.arc(-60,0,18,0,7);g.fill();g.restore();g.fillStyle='#fff';fitT(g,nm(),860,92);g.fillText(nm(),516,420);g.fillStyle='#c8943a';g.font='600 50px '+FF;g.fillText('Tap to connect to Wi-Fi',516,520)}
 else{g.fillStyle=INK;fitT(g,nm(),860,92,600);g.fillText(nm(),516,150);g.fillStyle=PINK;g.fillRect(476,232,80,5);g.font='650 54px '+FF;g.fillText('Loved it? Review us on Google',516,312);g.fillStyle='#c8943a';for(let i=0;i<5;i++)star(g,316+i*100,410,46);g.fillStyle=INK;rr(g,286,496,460,104,52);g.fillStyle='#fff';g.font='700 50px '+FF;g.fillText('Tap to review',490,553);waves(g,664,548,38,'#fff')}
 g=backC.getContext('2d');g.fillStyle=wifi?INK:'#fff';g.fillRect(0,0,1032,648);if(pic.qr.naturalWidth){g.save();g.beginPath();g.arc(516,324,250,0,7);g.clip();g.drawImage(pic.qr,266,74,500,500);g.restore()}
 g=standC.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillRect(0,0,800,1160);g.fillStyle=INK;g.fillRect(0,0,800,270);g.fillStyle='#fff';fitT(g,nm(),660,84,600);g.fillText(nm(),400,145);g.fillStyle=INK;g.font='600 60px '+FF;g.fillText('Review us on Google',400,366);g.fillStyle='#c8943a';for(let i=0;i<5;i++)star(g,220+i*90,466,42);if(pic.qr.naturalWidth){g.save();g.beginPath();g.arc(400,770,208,0,7);g.clip();g.drawImage(pic.qr,192,562,416,416);g.restore()}g.fillStyle=INK;g.font='700 60px '+FF;g.fillText('Tap or scan',400,1072)}
function drawKds(){
 const g=kdsC.getContext('2d'),tx=(t,x,y,f,c=INK,al='left')=>{g.font=f+' '+FF;g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y)};
 g.fillStyle='#fff';g.fillRect(0,0,1200,800);tx('Kitchen display',56,104,'750 64px');g.fillStyle=PINK;rr(g,940,46,204,76,38);tx('2 orders',1042,97,'600 36px','#fff','center');
 const it=['Butter chicken',...DISH.filter(d=>S.add.has(d.id)).map(d=>d.n)];
 const card=(x,no,tb,items,st,c,bt)=>{g.fillStyle='#f5f3f2';rr(g,x,160,530,584,36);g.fillStyle=c;rr(g,x+302,192,196,60,30);tx(st,x+400,234,'600 32px',INK,'center');tx(no,x+36,240,'750 54px');tx(tb,x+36,296,'550 36px','#6f6569');items.forEach((n,i)=>tx('1 x '+n,x+36,378+i*64,'650 46px'));g.fillStyle=INK;rr(g,x+30,628,470,88,18);tx(bt,x+265,687,'600 40px','#fff','center')};
 card(56,'#156','Table 7, from Tap',it,S.ready?'Ready':'New',S.ready?'#bfe3cd':'#f1dcb4',S.ready?'Floor has been told':'Mark ready');card(614,'#155','Table 2, from Tap',['Iced vanilla latte'],'Preparing','#dfd9da','Mark ready')}

/* ---------- photographic scenes ----------
   Every picture is a path-traced frame of the modelled products. The menu, bill, kitchen screen and
   engraved names are drawn live and laid on with the camera's own perspective, then the whole picture
   moves with real depth as the page scrolls or the pointer moves. */
let G=null;
/* no WebGL, or the browser dropped it: show still pictures of the same scenes */
function still(){const l=document.createElement('link');l.rel='stylesheet';l.href=STILLS;document.head.append(l);$('#gl').hidden=true;G=null;S.open=1}
function init3D(){
 const canvas=$('#gl'),gl=canvas.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)throw Error('no webgl2');canvas.addEventListener('webglcontextlost',()=>{lost=1;still()});let lost=0;
 const IW=1920,IH=1080,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'t');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
 /* picture-space painter: plain pictures, soft-edged patches, and live surfaces */
 const PV=`in vec3 p;in vec2 t;out vec2 uv;void main(){uv=t;gl_Position=vec4((p.x*2.-1.)*p.z,(p.y*2.-1.)*p.z,0.,p.z);}`;
 const A=prog(PV,`in vec2 uv;out vec4 o;uniform sampler2D T,U;uniform float a,L;uniform vec2 f,rr;uniform int m;uniform vec4 tint;
  float box(vec2 q,vec2 r){vec2 d=abs(q-.5)*vec2(1.,r.y)-vec2(.5,.5*r.y)+r.x;return length(max(d,0.))+min(max(d.x,d.y),0.)-r.x;}
  void main(){
   if(m==0){float e=1.;if(f.x>0.){vec2 d=min(uv,1.-uv)/f;e=clamp(min(d.x,d.y),0.,1.);e=e*e*(3.-2.*e);}o=vec4(texture(T,uv).rgb,1.)*a*e;}
   else if(m==1){float d=box(uv,rr),w=fwidth(d);float k=1.-smoothstep(-w,w*.5,d);vec3 c=texture(T,uv).rgb*tint.rgb;o=vec4(c*k,k*tint.a)*a;}
   else if(m==2){vec3 c=texture(T,uv).rgb;o=vec4(mix(vec3(1.),c,a),1.);}
   else if(m==3){if(uv.y>L)discard;float w=fwidth(uv.y);vec3 c=texture(T,vec2(uv.x,1.-(L-uv.y))).rgb;vec3 b=texelFetch(U,ivec2(gl_FragCoord.xy*vec2(textureSize(U,0))/vec2(${IW}.,${IH}.)),0).rgb;o=vec4(b*mix(vec3(1.),c,.94),1.)*smoothstep(0.,w*1.5,L-uv.y);}
   else if(m==4){vec3 b=texelFetch(U,ivec2(gl_FragCoord.xy*vec2(textureSize(U,0))/vec2(${IW}.,${IH}.)),0).rgb;o=vec4(b,1.);}
   else if(m==5){float k=texture(T,uv+vec2(0.,.0035)).g-texture(T,uv).g;o=vec4(vec3(1.,.86,.66)*max(k,0.)*a,0.);}
   else{vec2 q=uv*2.-1.;float e=1.-smoothstep(.86,1.,length(q));o=vec4(texture(T,mix(f,rr,uv)).rgb,1.)*e*a;}}`);
 /* screen painter: fits the picture, shifts near things more than far things */
 const B=prog(`in vec3 p;in vec2 t;out vec2 uv;void main(){uv=t;gl_Position=vec4(p.xy*2.-1.,0.,1.);}`,`in vec2 uv;out vec4 o;uniform sampler2D T,Z;uniform vec4 r;uniform vec2 par;uniform float a,foc,fade,g,dk;
  void main(){vec2 q=r.xy+uv*r.zw,s=q;for(int i=0;i<4;i++)s=q+par*(foc-texture(Z,s).r);s=clamp(s,.001,.999);vec3 c=texture(T,s).rgb*(1.-dk*smoothstep(.54,.2,uv.x));
   float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+g)*43758.5453);c+=(n-.5)*.014;float k=a*smoothstep(0.,max(fade,.0001),uv.y);if(r.w>1.)k*=smoothstep(0.,.1,q.y)*smoothstep(1.,.9,q.y);o=vec4(c*k,k);}`);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
 const mesh=(v,mode=gl.TRIANGLE_STRIP)=>{gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.DYNAMIC_DRAW);gl.drawArrays(mode,0,v.length/5)};
 const flat=(b=[0,1,0,1])=>[b[0],b[2],1,0,0,b[1],b[2],1,1,0,b[0],b[3],1,0,1,b[1],b[3],1,1,1];
 /* a live rectangle, cut into strips so its perspective stays exact */
 const quad=c=>{const[a,b,d,e]=c;return[...a,0,0,...b,1,0,...e,0,1,...d,1,1]};
 const tex=(mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);return t};
 const up=(t,src,mip)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);mip&&gl.generateMipmap(gl.TEXTURE_2D);return t};
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 const live=new Map(),L=c=>{let e=live.get(c);if(!e){e={t:tex(1),d:1};if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,8);live.set(c,e)}if(e.d){up(e.t,c,1);e.d=0}return e.t};
 const bind=(n,t)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);gl.activeTexture(gl.TEXTURE0)};
 const draw=(m,t,v,o={})=>{const u=A.u;bind(0,t);gl.uniform1i(u.m,m);gl.uniform1f(u.a,o.a??1);gl.uniform1f(u.L,o.L??1);gl.uniform2fv(u.f,o.f||[0,0]);gl.uniform2fv(u.rr,o.rr||[0,1]);gl.uniform4fv(u.tint,o.tint||[1,1,1,1]);if(o.u)bind(1,o.u);
  m==2?gl.blendFunc(gl.DST_COLOR,gl.ZERO):m==5?gl.blendFunc(gl.ONE,gl.ONE):gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);mesh(v);bind(0,null)};
 const mixq=(a,b,t)=>a.map((p,i)=>p.map((v,j)=>lerp(v,b[i][j],t)));

 /* ---- assets, one small script per scene, fetched when the visitor gets near ---- */
 const RD={},wait={},load=(k,d)=>{const n=Object.entries(d.img);Promise.all(n.map(async([i,s])=>{const m=new Image();m.src=s;await m.decode();d.img[i]=m})).then(()=>{RD[k]=d;d.t={};wait[k]&&wait[k].forEach(f=>f());st.forEach(s=>s.dirty=1)}).catch(e=>console.error(e))};
 const need=k=>{if(k in RD||wait[k])return;wait[k]=[];const u=n=>`/site/3d/${k}${n}?v=${V3}`;fetch(u('.json')).then(r=>{if(!r.ok)throw Error(k+' '+r.status);return r.json()}).then(d=>{d.img=Object.fromEntries(d.img.map(i=>[i,u('-'+i+'.webp')]));load(k,d)}).catch(e=>{console.error(e);setTimeout(()=>delete wait[k],4000)})};
 const T=(d,k)=>d.t[k]||(d.t[k]=up(tex(),d.img[k]));

 /* ---- the scenes ---- */
 const st=new Map(),NAME=['hero','tap','billing','growth','studio','cta'],SIDE=[1,1,-1,1,1,1],BGC=['#171113','#171113','#e9e6e4','#e9e6e4','#171113','#171113'],FOC=[.23,.2,.24,.3,.3,.5],PAR=[.05,.05,.04,.045,.006,.05];
 let now=0,tp=9,want=9,lamp=0,rise=0,bl=0,spin=-1.9,vel=0,front=0,drag=null,seqT=0,shown={};
 const pieceKey=()=>['half','white','brass','review','wifi','standee'][S.pc];
 const SCREEN={tint:[.93,.915,.9,.86],rr:[.150,2.0714]};
 const paintS=[
  s=>{const d=RD.hero;draw(0,T(d,'off'),flat());const i=Math.min(8,Math.floor(tp)),f=tp-i,b=d.b,F=[.05,.05];if(tp<9){draw(0,T(d,'p'+i),flat(b),{f:F});if(f>.01)i<8?draw(0,T(d,'p'+(i+1)),flat(b),{f:F,a:f}):draw(0,T(d,'off'),flat(),{a:f})}
   if(lamp>.003)draw(0,T(d,'on'),flat(),{a:lamp});draw(1,L(phoneC),quad(mixq(d.geo.phone[i],d.geo.phone[i+1],f)),SCREEN)},
  s=>{const d=RD.tap;draw(0,T(d,'a'),flat());draw(1,L(phoneC),quad(d.geo.phone[0]),SCREEN)},
  s=>{const d=RD.billing,g=d.geo,k=bl;draw(0,T(d,'a0'),flat());const v=[],n=g.bill.length/2;for(let i=0;i<n;i++)v.push(...g.bill[i*2],0,i/(n-1),...g.bill[i*2+1],1,i/(n-1));if(k>.002){draw(0,T(d,'a1'),flat(),{a:k});if(k<.998){const w=v.slice();for(let i=0;i<n;i++){const l=i*10,q=w[l+5]-w[l];w[l]-=q*.07;w[l+5]+=q*.07}for(let j=0;j<2;j++)w[(n-1)*10+j*5+1]+=.012;draw(4,T(d,'a0'),w,{u:T(d,'a0')})}draw(3,L(billC),v,{u:T(d,'a1'),L:k})}
   draw(1,L(kdsC),quad(g.kds),{tint:[.97,.965,.96,1],rr:[.016,.6628]})},
  s=>{const d=RD.growth,Y=[0.17994, 0.23333, 0.287, 0.34095, 0.38914, 0.40364, 0.42058, 0.43755, 0.45455, 0.47401],col=(k,y,a)=>{const b=k<9?d.b:[0,1,0,1],U=x=>(x-b[0])/(b[1]-b[0]),W=v=>(v-b[2])/(b[3]-b[2]),v=[];for(const[p,q]of[[0.1386,0.1386],[y,Y[k]],[.94+y-Y[k],.94]])for(const x of[0.64238,0.80428])v.push(x,p,1,U(x),W(q));draw(0,T(d,'g'+k),v,{a})};draw(0,T(d,'g9'),flat());const h=clamp(rise,0,9),i=Math.min(8,Math.floor(h)),f=h-i,F=[.04,.03];if(h<9){draw(0,T(d,'g'+i),flat(d.b),{f:F});if(f>.01)i<8?draw(0,T(d,'g'+(i+1)),flat(d.b),{f:F,a:f}):draw(0,T(d,'g9'),flat(),{a:f})}
   if(f>.01&&h<9){const y=lerp(Y[i],Y[i+1],f);col(i,y,1);col(i+1,y,f)}
   d.geo.stars.forEach((c,n)=>{const a=1-(s.lit[n]||0);if(a<.004)return;const[x,y]=c[0],rx=.031,ry=rx*IW/IH,b=d.db,q=[x-rx,x+rx,y-ry,y+ry],U=v=>(v-b[0])/(b[1]-b[0]),W=v=>(v-b[2])/(b[3]-b[2]);draw(6,T(d,'dim'),flat(q),{a,f:[U(q[0]),W(q[2])],rr:[U(q[1]),W(q[3])]})})},
  s=>{const k=pieceKey(),d=RD['turn-'+k],co=S.pc<3,z=RD.studio;draw(0,T(z,co?'c':'u'),flat());if(!d){need('turn-'+k);wait['turn-'+k].push(()=>{s.dirty=1});return}
   const n=32,fr=((spin/6.28319*n)%n+n)%n,i=Math.round(fr)%n;if(s.k!=k||s.i!=i){up(s.t||(s.t=tex()),d.img['f'+i]);s.k=k;s.i=i}draw(0,s.t,flat(d.b),{f:[.03,.03]});const g=d.g[i],face=q=>(q[1][0]-q[0][0])*(q[3][1]-q[0][1])-(q[1][1]-q[0][1])*(q[3][0]-q[0][0])>0;
   if(co){draw(2,L(topC),quad(g.a),{a:.93});draw(5,L(topC),quad(g.a),{a:.3})}
   else if(S.pc==4){const o={tint:[.9,.88,.86,.0],rr:[.047,.628]};face(g.a)&&draw(1,L(cardC),quad(g.a),o);face(g.b)&&draw(1,L(backC),quad(g.b),o)}
   else{const[a,b]=S.pc==5?[standC,standC]:[cardC,backC];face(g.a)&&draw(2,L(a),quad(g.a),{a:.96});face(g.b)&&draw(2,L(b),quad(g.b),{a:.96})}},
  s=>{const d=RD.cta,g=d.geo;draw(0,T(d,'a'),flat());for(const[c,q]of[[topHero,g.half],[topHex,g.hex]]){draw(2,L(c),quad(q),{a:.93});draw(5,L(c),quad(q),{a:.25})}draw(1,L(phoneC),quad(g.phone[0]),SCREEN)}];
 const get=k=>{let s=st.get(k);if(!s){s={dirty:1,lit:[0,0,0,0,0],in:0,t2:tex(),fb:gl.createFramebuffer()};gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,IW,IH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,s.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,s.t2,0);st.set(k,s)}return s};
 const ready=k=>{need(NAME[k]);return RD[NAME[k]]};
 const compose=k=>{const s=get(k);if(!s.dirty)return s;s.dirty=0;gl.bindFramebuffer(gl.FRAMEBUFFER,s.fb);gl.viewport(0,0,IW,IH);gl.useProgram(A.p);gl.uniform1i(A.u.T,0);gl.uniform1i(A.u.U,1);gl.enable(gl.BLEND);paintS[k](s);return s};

 /* ---- page position ---- */
 const ST=[...document.querySelectorAll('[data-k]')],KI=ST.map(e=>+e.dataset.k);let W=0,H=0,D=1,stack=false,mx=0,my=0,sx=0,sy=0,last=0,cur=0,col='';
 const size=()=>{W=innerWidth;H=canvas.clientHeight||innerHeight;stack=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches;D=Math.min(devicePixelRatio||1,stack?2:1.5);canvas.width=Math.round(W*D);canvas.height=Math.round(H*D)};
 /* where the picture sits in a box w x h: returns the visible part of it as x, y, width, height */
 const fitBox=(k,w,h,zoom)=>{const R=IW/IH,sq=stack?R*h/w*0+1:1;let vw,vh,x,y=.5;if(stack){const s=.5625,a=w/h;vw=a>1?s:s*a;vh=a>1?1/a:1;const c=SIDE[k]<0?.27:[.7,.66,0,.735,.715,.72][k];x=c-vw/2;y=[.47,.46,.46,.455,k==4&&S.pc>2?.5:.42,.5][k]-vh/2}
  else{const a=w/h;if(a>=R){vw=1;vh=R/a;x=0;y=(1-vh)*.45}else{vw=Math.max(a/R,[.9,.76,.8,.9,.76,.9][k]);vh=vw*R/a;x=clamp(SIDE[k]>0?[.95,.86,0,1,.94,1][k]-vw:.51-.54*vw,0,1-vw);y=(1-vh)*.6}}
  const c=[x+vw/2,y+vh/2];const z=1/zoom;let X=c[0]-vw*z/2,Y=c[1]-vh*z/2;return[clamp(X,0,1-vw*z),vh*z>1?Y:clamp(Y,0,1-vh*z),vw*z,vh*z]};
 const views=()=>{const o=[];ST.forEach((e,i)=>{const b=e.getBoundingClientRect();if(b.bottom<-40||b.top>H+40)return;const p=clamp((H-b.top)/(H+b.height));if(stack){const t=b.top+(e.classList.contains('first')?56:0),h=Math.min(b.bottom,b.top+H*.455)-t;if(h>20&&t<H&&t+h>0)o.push({i,k:KI[i],x:0,y:t,w:W,h,p,a:1})}else o.push({i,k:KI[i],x:0,y:0,w:W,h:H,p,a:clamp(Math.min(H,b.bottom)-Math.max(0,b.top),0,H)/H})});
  if(!stack&&o.length>1){o.sort((a,b)=>b.a-a.a);const s=o[0].a+o[1].a,t=smooth(.3,.7,o[1].a/s*1);o.length=2;o[0].a=1;o[1].a=t}return o};
 const near=()=>{ST.forEach((e,i)=>{const b=e.getBoundingClientRect();if(b.top<H*2.2&&b.bottom>-H*1.2)need(NAME[KI[i]])})};
 let slow=0,fr=0,tk=0;
 const frame=ms=>{if(lost)return;requestAnimationFrame(frame);now=ms/1000;const dt=Math.min(.05,now-last),raw=now-last;last=now;if((tk++&15)==0)near();
  const V=views();if(!V.length)return;const still=rm.matches;sx+=(mx-sx)*Math.min(1,dt*4);sy+=(my-sy)*Math.min(1,dt*4);const c0=V[0];cur=c0.k;
  const bg=BGC[c0.k];if(bg!=col){col=bg;document.body.style.backgroundColor=bg}
  /* tap: lift the phone, bring it down, light the lamp on contact */
  const o0=tp,l0=lamp;if(seqT>0){const q=now-seqT;if(q<.55){tp=9*(1-smooth(0,.55,q));lamp=Math.min(lamp,1-smooth(0,.35,q))}else if(q<1.75)tp=9*smooth(.65,1.7,q);else{tp=9;seqT=0}if(q>1.6&&!S.open){S.open=1;paint()}}
  if(KI.includes(0)&&S.open&&!seqT)lamp+=(1-lamp)*(still?1:Math.min(1,dt*3.2));if(Math.abs(1-lamp)<.004&&S.open)lamp=1;if(tp!=o0||lamp!=l0){const s=st.get(0);if(s)s.dirty=1}
  if(cur==1&&!S.open){S.open=1;paint()}
  for(const v of V){const s=v.k in RD||1?get(v.k):0;if(!ready(v.k))continue;const near=v.p>.22;s.in=Math.min(1,s.in+Math.min(raw,.3)/.7);
   if(v.k==2){const a=still?1:near?1:0,o=bl;bl=a?Math.min(1,bl+dt/1.9):bl;if(bl!=o)s.dirty=1}
   if(v.k==3){const g=near?(S.rate?4+S.rate:4.4):0,o=rise,goal=S.rate?g:Math.min(g,4);rise=still?goal:rise+(goal-rise)*Math.min(1,dt*2.6);if(Math.abs(rise-goal)<.01)rise=goal;if(rise!=o)s.dirty=1;for(let n=0;n<5;n++){const w=near&&(!S.rate||n<S.rate)&&(S.rate||rise>n*.75)?1:0,q=s.lit[n];s.lit[n]=still?w:q+clamp(w-q,-dt*3.5,dt*3.5);if(s.lit[n]!=q)s.dirty=1}}
   if(v.k==4){const o=spin;if(!drag){if(front>0){front-=dt;const n=Math.round(spin/6.28319)*6.28319;spin=still?n:lerp(spin,n,Math.min(1,dt*5))}else{spin+=vel;vel*=.94;if(Math.abs(vel)<.0004)vel=0;if(!shown[4]&&near){shown[4]=1;front=3}}}if(Math.round(o*5.093)!=Math.round(spin*5.093))s.dirty=1}
   compose(v.k)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(B.p);gl.uniform1i(B.u.T,0);gl.uniform1i(B.u.Z,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  for(const v of V){const d=RD[NAME[v.k]];if(!d)continue;const s=st.get(v.k),m=(v.p-.5)*(still?0:1),r=fitBox(v.k,v.w,v.h,1.02+(still?0:smooth(.3,1,v.p)*.07));v.r=r;if(v.k==4&&S.pc==5&&!stack)r[1]+=.055;const zt=T(d,'z');bind(0,s.t2);bind(1,zt);gl.uniform4fv(B.u.r,r);gl.uniform2f(B.u.par,(still?0:-sx*.8-m*.5)*PAR[v.k],(still?0:sy*.35-m*.9)*PAR[v.k]);gl.uniform1f(B.u.a,v.a*smooth(0,1,s.in));gl.uniform1f(B.u.foc,FOC[v.k]);gl.uniform1f(B.u.dk,!stack&&BGC[v.k]=='#171113'?.62:0);gl.uniform1f(B.u.fade,stack?.16:0);gl.uniform1f(B.u.g,still?0:(tk>>2)%64);
   const y=1-(v.y+v.h)/H,b=[v.x/W,(v.x+v.w)/W,y,y+v.h/H];mesh(flat(b))}
  bind(0,null);bind(1,null);VV=V;
  if(stack&&raw<.2&&++fr>30){slow+=((raw>.034?1:0)-slow)*.04;if(slow>.7&&D>1){D=Math.max(1,D-.35);canvas.width=Math.round(W*D);canvas.height=Math.round(H*D);slow=0;fr=0}}};
 let VV=[];
 /* pointer to picture, and picture to a point on a live surface */
 const at=e=>{for(const v of VV){if(!v.r||v.a<.5)continue;const x=(e.clientX-v.x)/v.w,y=1-(e.clientY-v.y)/v.h;if(x<0||x>1||y<0||y>1)continue;return{k:v.k,x:v.r[0]+x*v.r[2],y:v.r[1]+y*v.r[3]}}return{}};
 const inq=(q,x,y)=>{const uv=[[0,0],[1,0],[1,1],[0,1]];for(const t of[[0,1,2],[0,2,3]]){const[a,b,c]=t.map(i=>q[i]),d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]),l1=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d,l2=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d,l0=1-l1-l2;if(l0<0||l1<0||l2<0)continue;const w=[l0/a[2],l1/b[2],l2/c[2]],s=w[0]+w[1]+w[2];return[0,1].map(j=>t.reduce((n,i,m)=>n+uv[i][j]*w[m],0)/s)}};
 const row=p=>{if(p.k!=1||!RD.tap)return;const h=inq(RD.tap.geo.phone[0],p.x,p.y);if(!h)return;const n=Math.floor(((1-h[1])*1330-722)/140);return DISH[n]};
 const heroHit=p=>p.k==0&&p.x>.42&&p.x<.8&&p.y>.12&&p.y<.85;
 addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1;if(drag!=null){const dx=e.clientX-drag;spin+=vel=dx*.0095;drag=e.clientX}else if(e.target===canvas){const p=at(e);canvas.style.cursor=heroHit(p)||row(p)?'pointer':p.k==4?'grab':''}});
 canvas.addEventListener('pointerdown',e=>{if(at(e).k==4){front=0;vel=0;drag=e.clientX;canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{drag=null});
 canvas.addEventListener('click',e=>{const p=at(e);if(heroHit(p))G.tap();else{const d=row(p);d&&toggle(d.id)}});
 addEventListener('resize',size);size();
 G={dirty(){live.forEach(e=>e.d=1);st.forEach(s=>s.dirty=1)},face(){front=3;vel=0;const s=st.get(4);if(s)s.dirty=1},tap(){if(rm.matches){S.open=1;paint();return}S.open=0;paint();seqT=tp<9&&seqT?seqT:Math.max(.001,last)},get u(){return cur}};
 near();requestAnimationFrame(frame);
}

/* ---------- page ---------- */
const on=(q,f)=>{const e=$(q);e&&f(e);return e};
function paint(){drawPhone();drawBill();drawKds();drawCards();drawTop(topC,PC[S.pc].k||'half',S.name);drawTop(topHero,'half',S.name);drawTop(topHex,'hex',S.name);G&&G.dirty()}
function toggle(id){if(id=='jamun'&&S.sold)return;S.add.has(id)?S.add.delete(id):S.add.add(id);S.ready=0;sync()}
function sync(){document.querySelectorAll('.dish').forEach(b=>{b.setAttribute('aria-pressed',S.add.has(b.dataset.id));const so=b.dataset.id=='jamun'&&S.sold;b.disabled=!!so;b.children[2].textContent=so?'Sold out':'₹'+DISH.find(d=>d.id==b.dataset.id).p});
 const n=1+S.add.size;on('#billline',e=>e.textContent=(n>2?`All ${n} dishes are`:n>1?'Both dishes are':'Your butter chicken is')+` already on the kitchen screen. The bill is ready too: ₹${Math.round(sub()*1.05)}.`);
 on('#ready',e=>{e.textContent=S.ready?'Order is ready':'Mark order ready';e.setAttribute('aria-pressed',!!S.ready)});on('#sold',e=>e.setAttribute('aria-pressed',!!S.sold));paint()}
on('#dishes',e=>{e.innerHTML=DISH.map(d=>`<button class="dish" data-id="${d.id}" aria-pressed="false"><img alt="" src="${IMG[d.id]}"><span>${d.n}</span><span>₹${d.p}</span><i aria-hidden="true"></i></button>`).join('');e.onclick=v=>{const b=v.target.closest('.dish');b&&toggle(b.dataset.id)}});
on('#sold',e=>e.onclick=()=>{S.sold=S.sold?0:1;S.add.delete('jamun');S.open=1;sync()});
on('#ready',e=>e.onclick=()=>{S.ready=S.ready?0:1;sync()});
{const p=document.querySelector('[data-pc]');if(p)S.pc=+p.dataset.pc}
on('#pcs',e=>{e.innerHTML=PC.map((f,i)=>`<button class="chip" aria-pressed="${i==S.pc}">${f.n}</button>`).join('');const price=()=>$('#pp').textContent=PC[S.pc].p||'Comes with a Naira Tap plan, from ₹1,100 a month. No battery, no charging.';e.onclick=v=>{const b=v.target.closest('.chip');if(!b)return;S.pc=[...e.children].indexOf(b);[...e.children].forEach((c,j)=>c.setAttribute('aria-pressed',j==S.pc));price();G&&G.face();paint()};price()});
for(const q of['#nm','#fName'])on(q,e=>e.addEventListener('input',()=>{S.name=e.value.trim();G&&G.face();paint()}));
on('#rate',e=>{e.innerHTML=[1,2,3,4,5].map(n=>`<button aria-label="${n} star${n>1?'s':''}" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg></button>`).join('');e.onclick=v=>{const b=v.target.closest('button');if(!b)return;const all=[...e.children];S.rate=all.indexOf(b)+1;all.forEach((c,i)=>{c.classList.toggle('on',i<S.rate);c.setAttribute('aria-pressed',i==S.rate-1)});$('#rmsg').textContent='Thank you. Every honest review helps the next guest choose.'}});
on('#lanes',l=>{const Q=[['Unlock',14],['Open the camera',20],['Aim',16],['Wait for it',28],['Tap the link',22]];let acc=0,rt=0;$('#qrt').innerHTML=Q.map(([t,w])=>{const h=`<span style="width:${w}%;--d:${w*.05}s;--s:${acc*.05}s">${t}</span>`;acc+=w;return h}).join('');
 $('#run').onclick=()=>{const q=$('#tq'),t=$('#tt');cancelAnimationFrame(rt);l.classList.remove('go');if(rm.matches)return;void l.offsetWidth;l.classList.add('go');const s=performance.now(),f=()=>{const e=(performance.now()-s)/1000;t.textContent=e<.85?e.toFixed(1)+' s':'under 1 s';q.textContent=e<5?e.toFixed(1)+' s':'3 to 6 s';if(e<5)rt=requestAnimationFrame(f)};f()}});
on('#tapit',e=>e.onclick=()=>{G&&G.tap();e.textContent='Tap it again'});
if($('#gl')&&document.querySelector('[data-k]')){try{init3D()}catch(e){console.error(e);still()}
sync();document.fonts.ready.then(paint);Promise.all([document.fonts.load('700 40px "Anek Latin"','N₹'),document.fonts.load('600 40px "Plus Jakarta Sans"')]).then(paint,()=>{});
if(G&&!rm.matches&&$('[data-k="0"]'))setTimeout(()=>{if(G.u<.3&&!S.open)G.tap()},2600);else{S.open=1;paint()}}
}
