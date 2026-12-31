const L=require('./_lib');
module.exports=L.post(async({id,token,note})=>{
 if(!/^p\d+$/.test(id))L.fail(400,'Yanlış sorğu');
 const s=(await L.db.ref('private/'+id+'/session').get()).val();
 if(!s||s!==L.hash(token))L.fail(403,'Yenidən daxil olun');
 await L.db.ref('public/p/'+id+'/note').set(String(note||'').trim().slice(0,200)||null);
});
