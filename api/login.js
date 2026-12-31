const L=require('./_lib');
module.exports=L.post(async({id,code})=>{
 if(!/^p\d+$/.test(id))L.fail(400,'İştirakçı seçin');
 const t=L.rand(24),h=L.hash(String(code).trim());
 const r=await L.db.ref('private/'+id).transaction(v=>{if(!v)return v;if(v.code!==h||v.session)return;return{...v,session:L.hash(t)}});
 if(!r.committed||!r.snapshot.val())L.fail(403,'Kod səhvdir və ya artıq istifadə olunub');
 return{token:t};
});
