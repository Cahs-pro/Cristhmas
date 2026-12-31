const $=i=>document.getElementById(i),T=THREE,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=new T.Scene,cam=new T.PerspectiveCamera(35,1,.1,200),R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),world=new T.Group;
R.setPixelRatio(Math.min(devicePixelRatio,2));$('stage').prepend(R.domElement);scene.add(world,new T.HemisphereLight(0xcfdcff,0x332211,1));
const sun=new T.DirectionalLight(0xfff0d0,.6);sun.position.set(4,8,9);scene.add(sun);
const size=()=>{const w=$('stage').clientWidth,h=$('stage').clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.position.set(0,5.4,Math.max(18,11/cam.aspect+4));cam.lookAt(0,4.7,0);cam.updateProjectionMatrix()};addEventListener('resize',size);size();
const tl=new T.TextureLoader,tex=f=>tl.load('a/'+f);
let slots=[],P={},spr={},sel,finalOn=false,ready=false;
// front-facing slots: [height 0..1, angle]
const S=[[.2,-.8],[.2,0],[.2,.8],[.33,-.4],[.33,.45],[.46,-.7],[.46,.05],[.6,-.35],[.6,.55],[.74,0],[.26,-.4],[.26,.4],[.4,-.15],[.4,.55],[.53,-.3],[.53,.35],[.67,-.55],[.67,.15],[.8,-.35],[.8,.35]];
new T.FBXLoader().load('a/tree.fbx',o=>{
 const m1=new T.MeshStandardMaterial({map:tex('c1.jpg'),alphaMap:tex('m1.png'),alphaTest:.5,emissiveMap:tex('e1.jpg'),emissive:0xffffff,side:T.DoubleSide}),m2=new T.MeshStandardMaterial({map:tex('c2.jpg'),side:T.DoubleSide}),leaves=[];
 o.traverse(n=>{if(n.isLight||n.isCamera)n.visible=false;if(!n.isMesh)return;const f=m=>/set2/i.test(m.name)?m2:m1,a=[].concat(n.material).map(f);if(a.includes(m2))leaves.push(n);n.material=Array.isArray(n.material)?a:a[0]});
 let b=new T.Box3().setFromObject(o);o.scale.multiplyScalar(10/(b.max.y-b.min.y));b.setFromObject(o);const c=b.getCenter(new T.Vector3);o.position.sub(new T.Vector3(c.x,b.min.y,c.z));world.add(o);world.updateMatrixWorld(true);
 b.setFromObject(o);const rad=(b.max.x-b.min.x)/2,ray=new T.Raycaster;
 slots=S.map(([h,a])=>{const y=h*10,d=new T.Vector3(Math.sin(a),0,Math.cos(a));ray.set(d.clone().multiplyScalar(30).setY(y),d.clone().negate());const hit=ray.intersectObjects(leaves.length?leaves:[o],true)[0];
  const r=hit?30-hit.distance:rad*(1-h);return d.multiplyScalar(r+.45).setY(y)});
 ready=true;draw()},undefined,()=>$('stats').textContent='Ağac modeli yüklənmədi. Səhifəni yeniləyin.');
function bauble(p,i){const c=document.createElement('canvas');c.width=256;c.height=320;const g=c.getContext('2d'),gold=i%2?['#fff','#aab4c8']:['#fff0b0','#b8841f'];
 const gr=g.createLinearGradient(20,60,236,260);gr.addColorStop(0,gold[0]);gr.addColorStop(.5,gold[1]);gr.addColorStop(1,gold[0]);
 const paint=img=>{g.clearRect(0,0,256,320);g.strokeStyle=g.fillStyle=gr;g.lineWidth=7;g.beginPath();g.arc(128,24,17,0,7);g.stroke();g.fillRect(104,36,48,26);
  g.beginPath();g.arc(128,160,108,0,7);g.fill();g.save();g.beginPath();g.arc(128,160,94,0,7);g.clip();if(img)g.drawImage(img,34,66,188,188);
  const s=g.createRadialGradient(90,110,5,90,110,100);s.addColorStop(0,'#fff9');s.addColorStop(.5,'#fff0');g.fillStyle=s;g.fillRect(34,66,188,188);g.restore();
  g.fillStyle=['#c8102e','#0f7a4a','#7b2cbf','#d97706','#0369a1'][i%5];for(const d of[-1,1]){g.beginPath();g.moveTo(128,58);g.lineTo(128+d*48,40);g.lineTo(128+d*48,78);g.fill()}
  g.fillStyle='#07112be6';g.fillRect(0,272,256,42);g.fillStyle='#fff';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('@'+p.name,128,302,246)};
 paint();const im=new Image;im.onload=()=>{paint(im);c.tex&&(c.tex.needsUpdate=true)};im.src=p.img;return c}
function draw(){const a=Object.entries(P).sort((x,y)=>x[1].slot-y[1].slot),n=a.filter(x=>x[1].at).length;
 $('stats').textContent=a.length?`${a.length} iştirakçı, ${n} bəzəyib, ${a.length-n} gözləyir. ${(n/a.length*100).toFixed(1)}% tamamlanıb.`:'İştirakçılar hələ əlavə edilməyib.';
 $('list').replaceChildren(...a.map(([id,p])=>{const li=document.createElement('li'),im=new Image,b=document.createElement('button');im.src=p.img;im.alt='';im.loading='lazy';b.textContent=`@${p.name} ${p.at?'✅ bəzəyib':'⏳ hələ bəzəməyib'}`;li.className=p.at?'on':'';b.onclick=()=>open_(id);li.append(im,b);return li}));
 if(!ready)return;
 for(const id in spr)if(!P[id]?.at||spr[id].key!==P[id].name+P[id].img){world.remove(spr[id]);delete spr[id]}
 for(const[id,p]of a)if(p.at&&!spr[id]){const c=bauble(p,p.slot),t=c.tex=new T.CanvasTexture(c),s=new T.Sprite(new T.SpriteMaterial({map:t}));s.scale.set(1,1.25,1);s.key=p.name+p.img;s.to=slots[p.slot];
  const fresh=!calm&&Date.now()-p.at<6000;s.position.copy(fresh?new T.Vector3(0,3,12):s.to);if(fresh)ding([880,1320]);spr[id]=s;world.add(s)}}
function open_(id){const p=P[id],me=JSON.parse(localStorage.getItem('me')||'null'),mine=me?.id===id;sel=id;$('who').textContent='@'+p.name;$('prev').replaceChildren(bauble(p,p.slot));
 $('msg').textContent=p.at?'Oyuncaq artıq ağacdadır.':me&&!mine?'Yalnız öz oyuncağını yerləşdirə bilərsən.':'';
 const can=!p.at&&(!me||mine);$('act').hidden=!can;$('code').hidden=!can||mine;$('act').textContent=mine?'Ağaca əlavə et':'Daxil ol';$('dlg').showModal()}
const api=async(u,b)=>{const r=await fetch('/api/'+u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}),j=await r.json();if(!r.ok)throw Error(j.error);return j};
$('x').onclick=()=>$('dlg').close();
$('act').onclick=async()=>{const me=JSON.parse(localStorage.getItem('me')||'null');$('act').disabled=true;try{
 if(me?.id===sel){await api('place',me);$('dlg').close()}else{const{token}=await api('login',{id:sel,code:$('code').value});localStorage.setItem('me',JSON.stringify({id:sel,token}));$('dlg').close();open_(sel)}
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
let drag=null;R.domElement.onpointerdown=e=>drag=e.clientX;addEventListener('pointerup',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null){world.rotation.y=Math.max(-.7,Math.min(.7,world.rotation.y+(e.clientX-drag)*.006));drag=e.clientX}});
R.setAnimationLoop(()=>{if(!calm){fall(snow,.015);if(finalOn){fall(party,.04);sun.intensity=.9+Math.sin(Date.now()/250)*.4}}for(const s of Object.values(spr))s.position.lerp(s.to,.05);if(finalOn)gifts.forEach(g=>g.lid.position.y+=(1.35-g.lid.position.y)*.03);R.render(scene,cam)});
$('dl').onclick=()=>{R.render(scene,cam);const c=document.createElement('canvas'),s=R.domElement,w=c.width=1080,h=c.height=1920,g=c.getContext('2d');g.fillStyle='#07112b';g.fillRect(0,0,w,h);const k=Math.min(w/s.width,1600/s.height);g.drawImage(s,(w-s.width*k)/2,220+(1600-s.height*k)/2,s.width*k,s.height*k);g.fillStyle='#f4cf73';g.textAlign='center';g.font='bold 68px serif';g.fillText('Christmas Tree Together 2027',w/2,150,1020);const a=document.createElement('a');a.href=c.toDataURL();a.download='tree-2027.png';a.click()};
fetch('/api/config').then(r=>r.json()).then(cfg=>{firebase.initializeApp(cfg);const db=firebase.database();let seen=false;
 db.ref('.info/connected').on('value',s=>{if(s.val())seen=true;$('off').hidden=!seen||s.val()});
 db.ref('public').on('value',s=>{const d=s.val()||{};P=d.p||{};const end=!!d.finalAt;if(end&&!finalOn)ding([523,659,784,1047,1319]);finalOn=end;party.visible=end&&!calm;$('final').hidden=!end;document.body.classList.toggle('end',end);draw()})
}).catch(()=>$('stats').textContent='Firebase qoşulmayıb. README-ni yoxlayın.');
