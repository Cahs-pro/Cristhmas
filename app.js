const $=i=>document.getElementById(i),T=THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=new T.Scene,cam=new T.PerspectiveCamera(35,1,.1,200),R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),world=new T.Group;
R.setPixelRatio(Math.min(devicePixelRatio,2));$('stage').prepend(R.domElement);scene.add(world,new T.HemisphereLight(0xcfdcff,0x332211,1));
const sun=new T.DirectionalLight(0xfff0d0,.6);sun.position.set(4,8,9);scene.add(sun);
const size=()=>{const w=$('stage').clientWidth,h=$('stage').clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.position.set(0,5.4,Math.max(18,11/cam.aspect+4));cam.lookAt(0,4.7,0);cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const tl=new T.TextureLoader,tex=f=>tl.load('a/'+f);
let slots=[],P={},spr={},sel,finalOn=false,ready=false;
// front-facing slots: [height 0..1, angle]
const P2=Math.PI,S=[[.24,0],[.24,P2/2],[.24,P2],[.24,-P2/2],[.43,P2/4],[.43,3*P2/4],[.43,-3*P2/4],[.43,-P2/4],[.62,0],[.62,P2]];
const BR=.55;const posOf=p=>p.pos??p.slot%10,getMe=()=>JSON.parse(localStorage.getItem('me')||'null');let G;
const geo=fetch('a/ball.json').then(r=>r.json()).then(d=>G=Object.fromEntries(Object.entries(d).map(([k,v])=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.p,3));g.setIndex(v.i);g.computeVertexNormals();return[k,g]})));
const mgr=new T.LoadingManager;mgr.setURLModifier(u=>/normal[^/]*\.png$/i.test(u)?'data:image/gif;base64,R0lGODlhAQABAIAAAICA/wAAACwAAAAAAQABAAACAkQBADs=':u);
new T.FBXLoader(mgr).load('a/tree.fbx',o=>{
 const m1=new T.MeshStandardMaterial({map:tex('c1.jpg'),alphaMap:tex('m1.png'),alphaTest:.5,emissiveMap:tex('e1.jpg'),emissive:0xffffff,side:T.DoubleSide}),m2=new T.MeshStandardMaterial({map:tex('c2.jpg'),side:T.DoubleSide}),leaves=[];
 o.traverse(n=>{if(n.isLight||n.isCamera)n.visible=false;if(!n.isMesh)return;const f=m=>/set2/i.test(m.name)?m2:m1,a=[].concat(n.material).map(f);if(a.includes(m2))leaves.push(n);n.material=Array.isArray(n.material)?a:a[0]});
 let b=new T.Box3().setFromObject(o);o.scale.multiplyScalar(10/(b.max.y-b.min.y));b.setFromObject(o);const c=b.getCenter(new T.Vector3);o.position.sub(new T.Vector3(c.x,b.min.y,c.z));world.add(o);world.updateMatrixWorld(true);
 b.setFromObject(o);const rad=(b.max.x-b.min.x)/2,ray=new T.Raycaster;
 const V3=[],q=new T.Vector3;(leaves.length?leaves:[o]).forEach(m=>{const at=m.geometry.attributes.position;for(let i=0;i<at.count;i++){q.fromBufferAttribute(at,i);q.applyMatrix4(m.matrixWorld);V3.push([Math.hypot(q.x,q.z),Math.atan2(q.x,q.z),q.y])}});
 const far=(a,y,dy)=>{let best=null;for(const v of V3)if(Math.abs(Math.atan2(Math.sin(v[1]-a),Math.cos(v[1]-a)))<.22&&Math.abs(v[2]-y)<dy&&(!best||v[0]>best[0]))best=v;return best};
 slots=S.map(([h,a])=>{const y=h*10,t=far(a,y,.5)||far(a,y,1.5);return new T.Vector3(Math.sin(a),0,Math.cos(a)).multiplyScalar(t?t[0]:rad*(1-h)).setY(y)});
 geo.then(()=>{ slots.forEach((p,i)=>{const m=holo(i);m.position.copy(p);marks.push(m);balls.add(m)});ready=true;draw()})},undefined,()=>$('stats').textContent='Ağac modeli yüklənmədi. Səhifəni yeniləyin.');
function ball(p,i){const b=new T.Group,col=[0xd40f16,0x1726d8,0x0f8a4a,0xe0a11b,0x8a2be2][i%5],ph=new T.Group;
 b.add(new T.Mesh(G.body,new T.MeshPhongMaterial({color:col,emissive:col,emissiveIntensity:.22,specular:0xffffff,shininess:90,side:T.DoubleSide})),new T.Mesh(G.metal,new T.MeshPhongMaterial({color:0xe8e8e8,emissive:0x333333,specular:0xffffff,shininess:120,side:T.DoubleSide})));
 const a=.8,d=new T.RingGeometry(.001,a,48,12),v=d.attributes.position;for(let k=0;k<v.count;k++)v.setZ(k,Math.sqrt(1.04*1.04-v.getX(k)**2-v.getY(k)**2));
 const rim=new T.Mesh(new T.TorusGeometry(a,.06,10,64),new T.MeshPhongMaterial({color:0xf4cf73,emissive:0x5a4210,shininess:100}));rim.position.z=Math.sqrt(1.04*1.04-a*a);
 ph.add(new T.Mesh(d,new T.MeshBasicMaterial({map:tl.load(p.img)})),rim);b.add(ph);b.scale.setScalar(BR);return b}
function label(t){const c=document.createElement('canvas');c.width=320;c.height=64;const g=c.getContext('2d');g.fillStyle='#07112bdd';g.fillRect(0,0,320,64);g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('@'+t,160,44,305);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(2.3,.46,1);s.position.y=-1.3;return s}
const mini=new T.WebGLRenderer({alpha:true,antialias:true}),ms=new T.Scene,mc=new T.PerspectiveCamera(30,1,.1,20);mini.setSize(360,360,false);mc.position.z=5;const ml=new T.DirectionalLight(0xffffff,.8);ml.position.set(2,3,4);ms.add(ml,new T.HemisphereLight(0xffffff,0x333355,.8));let shown;
function preview(p){if(!G)return;ms.remove(shown);shown=ball(p,p.slot);shown.scale.setScalar(1);ms.add(shown);$('prev').replaceChildren(mini.domElement)}
function draw(){const a=Object.entries(P).sort((x,y)=>x[1].slot-y[1].slot),n=a.filter(x=>x[1].at).length;
 $('stats').textContent=a.length?`${a.length} iştirakçı, ${n} bəzəyib, ${a.length-n} gözləyir. ${(n/a.length*100).toFixed(1)}% tamamlanıb.`:'İştirakçılar hələ əlavə edilməyib.';
 $('list').replaceChildren(...a.map(([id,p])=>{const li=document.createElement('li'),im=new Image,b=document.createElement('button');im.src=p.img;im.alt='';im.loading='lazy';b.textContent=`@${p.name} ${p.at?'✅ bəzəyib':'⏳ hələ bəzəməyib'}`;li.className=p.at?'on':'';b.onclick=()=>open_(id);li.append(im,b);return li}));
 $('notes').replaceChildren(...a.filter(x=>x[1].note).map(([,p])=>{const li=document.createElement('li');li.textContent=`@${p.name}: ${p.note}`;return li}));
 if(!ready)return;
 taken=new Set(a.filter(x=>x[1].at).map(x=>posOf(x[1])));const key=p=>p.name+p.img+posOf(p);
 for(const id in spr)if(!P[id]?.at||spr[id].key!==key(P[id])){balls.remove(spr[id]);delete spr[id]}
 for(const[id,p]of a)if(p.at&&!spr[id]){const s=ball(p,p.slot);s.add(label(p.name));s.key=key(p);s.to=slots[posOf(p)];
  const fresh=!calm&&Date.now()-p.at<6000;s.position.copy(fresh?new T.Vector3(0,3,12):s.to);if(fresh)ding([880,1320]);spr[id]=s;balls.add(s)}}
function open_(id){const p=P[id],me=JSON.parse(localStorage.getItem('me')||'null'),mine=me?.id===id;sel=id;$('who').textContent='@'+p.name;preview(p);
 $('msg').textContent=p.at?'Oyuncaq artıq ağacdadır.':me&&!mine?'Yalnız öz oyuncağını yerləşdirə bilərsən.':'';
 $('said').textContent=p.note?'💬 '+p.note:'';$('note').value=p.note||'';$('note').hidden=$('save').hidden=!mine;
 $('act').hidden=!(!me||mine&&!p.at);$('code').hidden=!!me;$('act').textContent=mine?'Yer seç':'Daxil ol';$('show').hidden=!p.at;$('dlg').showModal()}
// overlay pass: ornaments are never buried inside the branches
const over=new T.Scene,balls=new T.Group,tl2=new T.DirectionalLight(0xffffff,.6);tl2.position.set(3,6,9);over.add(balls,tl2,new T.HemisphereLight(0xffffff,0x333355,.9));R.autoClear=false;
const marks=[];
function holo(i){const h=new T.Group,mat=(o,w)=>new T.MeshBasicMaterial({color:0x5ff3ff,transparent:true,opacity:o,wireframe:!!w,blending:T.AdditiveBlending,depthWrite:false});
 h.add(new T.Mesh(G.body,mat(.3)),new T.Mesh(G.body,mat(.12,true)),new T.Mesh(G.metal,mat(.8)),new T.Mesh(new T.TorusGeometry(1.35,.05,8,48),mat(.8)));h.i=i;return h}
let taken=new Set,pick=null,spin=null,glow,until=0;
function frame(noMarks){const r=world.rotation.y,now=Date.now();balls.rotation.y=r;for(const c of balls.children)c.visible=Math.cos(Math.atan2(c.position.x,c.position.z)+r)>-.1;
 marks.forEach(m=>{m.visible=m.visible&&!noMarks&&!taken.has(m.i);m.scale.setScalar(BR*(pick===m.i?1.35+.12*Math.sin(now/150):.9+.04*Math.sin(now/500+m.i)))});R.clear();R.render(scene,cam);R.clearDepth();R.render(over,cam)}
function tick(){if(spin!==null){const d=Math.atan2(Math.sin(spin-world.rotation.y),Math.cos(spin-world.rotation.y));world.rotation.y+=calm?d:d*.08;if(Math.abs(d)<.01)spin=null}
 for(const id in spr)spr[id].scale.setScalar(BR*(id===glow&&Date.now()<until?1.3+.2*Math.sin(Date.now()/150):1))}
const showAt=(i,id)=>{spin=-Math.atan2(slots[i].x,slots[i].z);glow=id;until=Date.now()+5000;$('stage').scrollIntoView({behavior:'smooth'})};
function bar(t,can){$('bar').hidden=false;$('hint').textContent=t;$('hang').hidden=!can}
function tap(e){const b=R.domElement.getBoundingClientRect(),ray=new T.Raycaster;ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);over.updateMatrixWorld();
 const h=ray.intersectObjects(marks.filter(m=>m.visible),true)[0];if(!h)return;const me=getMe(),p=me&&P[me.id];
 if(!p)return bar('Əvvəlcə siyahıda adına basıb daxil ol.');if(p.at)return bar('Oyuncağın artıq ağacdadır.');pick=h.object.parent.i;bar('Bu yeri seçdin.',true)}
$('cancel').onclick=()=>{$('bar').hidden=true;pick=null};
$('hang').onclick=async()=>{const me=getMe();$('hang').disabled=true;try{await api('place',{...me,pos:pick});$('bar').hidden=true;showAt(pick,me.id);pick=null}catch(e){bar(e.message);pick=null;if(e.message==='Yenidən daxil olun'){localStorage.removeItem('me');open_(me.id)}}$('hang').disabled=false};
$('show').onclick=()=>{$('dlg').close();if(ready)showAt(posOf(P[sel]),sel)};
const api=async(u,b)=>{const r=await fetch('/api/'+u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}),j=await r.json();if(!r.ok)throw Error(j.error);return j};
$('x').onclick=()=>$('dlg').close();
$('save').onclick=async()=>{try{await api('note',{...JSON.parse(localStorage.getItem('me')),note:$('note').value});$('msg').textContent='Not saxlanıldı';$('said').textContent=$('note').value&&'💬 '+$('note').value}catch(e){$('msg').textContent=e.message;if(e.message==='Yenidən daxil olun'){localStorage.removeItem('me');$('dlg').close();open_(sel)}}};
$('act').onclick=async()=>{const me=JSON.parse(localStorage.getItem('me')||'null');$('act').disabled=true;try{
 if(me?.id===sel){$('dlg').close();bar('Ağacda mavi holoqrama toxun. Ağacı fırlada bilərsən.')}else{const{token}=await api('login',{id:sel,code:$('code').value});localStorage.setItem('me',JSON.stringify({id:sel,token}));$('dlg').close();open_(sel)}
}catch(e){$('msg').textContent=e.message;if(e.message==='Yenidən daxil olun'){localStorage.removeItem('me');$('code').hidden=false;$('act').textContent='Daxil ol'}}$('act').disabled=false};
// audio: synthesized Jingle Bells (1857, public domain)
let ac,gain,loop;const audio=()=>{ac||(ac=new AudioContext,gain=ac.createGain(),gain.gain.value=$('vol').value,gain.connect(ac.destination));ac.resume()};
function tone(f,t,d){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(gain);o.start(t);o.stop(t+d)}
const ding=a=>{if(ac)a.forEach((f,i)=>tone(f,ac.currentTime+i*.15,.6))};
const song=()=>'EEE-EEE-EGCDE---FFFFFEEEEDDEDG--'.split('').forEach((n,i)=>n!=='-'&&tone({C:523,D:587,E:659,F:698,G:784}[n],ac.currentTime+i*.22,.4));
$('mus').onclick=()=>{audio();if(loop){clearInterval(loop);loop=0;ac.suspend()}else{song();loop=setInterval(song,7100)}$('mus').textContent=loop?'Musiqini bağla':'Musiqini aç'};
$('vol').oninput=e=>gain&&(gain.gain.value=e.target.value);addEventListener('pointerdown',()=>audio(),{once:true});
function cloud(n,color,s){const a=new Float32Array(n*3).map((_,i)=>i%3===1?Math.random()*14:(Math.random()-.5)*18),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.Points(g,new T.PointsMaterial({color,size:s,vertexColors:!color}));scene.add(m);return m}
const snow=cloud(600,0xffffff,.06),party=cloud(500,0,.16);party.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(1500).map(()=>Math.random()),3));party.visible=false;
// gifts
const gifts=[[-3.2,0xb3202e],[-2,0x0f7a4a],[2.3,0x2451b3],[3.4,0xf4cf73]].map(([x,col])=>{const g=new T.Group,box=(w,h,d,c,y)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.y=y;return m};const lid=new T.Group;lid.add(box(1,.18,1,col,0),box(.18,.2,1.02,0xfff3c4,0));lid.position.y=.8;g.add(box(.9,.75,.9,col,.37),lid);g.position.set(x,0,3);g.lid=lid;world.add(g);return g});
function fall(c,v){const a=c.geometry.attributes.position;for(let i=1;i<a.array.length;i+=3)a.array[i]=a.array[i]<0?14:a.array[i]-v;a.needsUpdate=true}
let drag=null;let start;R.domElement.onpointerdown=e=>{drag=e.clientX;start=[e.clientX,e.clientY];spin=null};R.domElement.onpointerup=e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<8)tap(e)};addEventListener('pointerup',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null){world.rotation.y+=(e.clientX-drag)*.008;drag=e.clientX}});
addEventListener('pointercancel',()=>drag=null);addEventListener('keydown',e=>{if(!$('dlg').open)world.rotation.y+=e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0});
R.setAnimationLoop(()=>{if(!calm){fall(snow,.015);if(finalOn){fall(party,.04);sun.intensity=.9+Math.sin(Date.now()/250)*.4}}for(const s of Object.values(spr)){s.position.lerp(s.to,.05);s.rotation.y=-world.rotation.y}if(shown&&$('dlg').open){shown.rotation.y=calm?0:Math.sin(Date.now()/900)*.5;mini.render(ms,mc)}if(finalOn)gifts.forEach(g=>g.lid.position.y+=(1.35-g.lid.position.y)*.03);tick();frame()});
$('dl').onclick=()=>{const c=document.createElement('canvas'),el=R.domElement,w=c.width=1080,g=c.getContext('2d'),keep=world.rotation.y;c.height=1920;g.fillStyle='#07112b';g.fillRect(0,0,w,1920);
 [0,Math.PI].forEach((r,i)=>{world.rotation.y=r;Object.values(spr).forEach(b=>b.rotation.y=-r);frame(true);const k=Math.min(w/el.width,850/el.height);g.drawImage(el,(w-el.width*k)/2,200+i*850+(850-el.height*k)/2,el.width*k,el.height*k)});world.rotation.y=keep;
 g.fillStyle='#f4cf73';g.textAlign='center';g.font='bold 68px serif';g.fillText('Christmas Tree Together 2027',w/2,140,1020);const a=document.createElement('a');a.href=c.toDataURL();a.download='tree-2027.png';a.click()};
fetch('/api/config').then(r=>r.json()).then(cfg=>{firebase.initializeApp(cfg);const db=firebase.database();let seen=false;
 db.ref('.info/connected').on('value',s=>{if(s.val())seen=true;$('off').hidden=!seen||s.val()});
 db.ref('public').on('value',s=>{const d=s.val()||{};P=d.p||{};const end=!!d.finalAt;if(end&&!finalOn)ding([523,659,784,1047,1319]);finalOn=end;party.visible=end&&!calm;$('final').hidden=!end;document.body.classList.toggle('end',end);draw()})
}).catch(()=>$('stats').textContent='Firebase qoşulmayıb. README-ni yoxlayın.');
