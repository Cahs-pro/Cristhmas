const L=require('./_lib');
module.exports=L.post(async(b,q)=>{
 const u=await L.A.auth().verifyIdToken((q.headers.authorization||'').slice(7),true).catch(()=>L.fail(401,'Giriş tələb olunur'));
 const want=String(process.env.ADMIN_UID||'').replace(/["'\s]/g,'');
 if(!want)L.fail(403,'ADMIN_UID Vercel-də yoxdur. Əlavə edib Redeploy edin');
 if(u.uid!==want)L.fail(403,'Admin deyilsiniz. Sizin UID: '+u.uid+' ('+u.email+'). ADMIN_UID '+want.slice(0,4)+'… ilə başlayır');
 const db=L.db,{act,id}=b,pub=db.ref('public');
 const name=String(b.name||'').trim().replace(/^@/,'').slice(0,30);
 const img=/^data:image\/jpeg;base64,/.test(b.img)&&b.img.length<2e5?b.img:null;
 const ok=()=>/^p\d+$/.test(id)||L.fail(400,'ID');
 if(act==='init'){if((await pub.get()).exists())L.fail(409,'Artıq qurulub');const p={};require('./_people.json').forEach((x,i)=>p[x.id]={name:x.name,img:x.img,slot:i});await pub.set({p})}
 else if(act==='add'){if(!name||!img)L.fail(400,'Ad və şəkil lazımdır');const r=await pub.transaction(d=>{if(!d)return d;const n=Object.keys(d.p).length;if(n>=10)return;d.p['p'+String(n+1).padStart(2,'0')]={name,img,slot:n};delete d.finalAt;return d});if(!r.committed)L.fail(409,'Maksimum 10')}
 else if(act==='edit'){ok();if(!(await pub.child('p/'+id).get()).exists())L.fail(404,'Tapılmadı');await pub.child('p/'+id).update({...name&&{name},...img&&{img}})}
 else if(act==='code'){ok();const own=String(b.code||'').trim();if(own&&own.length<8)L.fail(400,'Kod ən azı 8 simvol olmalıdır');const code=own||L.rand(9);await db.ref('private/'+id).set({code:L.hash(code)});return{code}}
 else if(act==='reset'){if(b.confirm!=='SIFIRLA')L.fail(400,'Təsdiq yanlışdır');await pub.transaction(d=>{if(!d)return d;delete d.finalAt;Object.values(d.p).forEach(x=>{delete x.at;delete x.note});return d})}
 else L.fail(400,'Əməliyyat');
});
