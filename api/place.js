const L=require('./_lib');
module.exports=L.post(async({id,token})=>{
 if(!/^p\d+$/.test(id))L.fail(400,'Yanlış sorğu');
 const s=(await L.db.ref('private/'+id+'/session').get()).val();
 if(!s||s!==L.hash(token))L.fail(403,'Yenidən daxil olun');
 const r=await L.db.ref('public').transaction(d=>{if(!d)return d;const p=d.p&&d.p[id];if(!p||p.at)return;p.at=Date.now();if(Object.values(d.p).every(x=>x.at))d.finalAt=d.finalAt||Date.now();return d});
 if(!r.committed)L.fail(409,'Oyuncağınız artıq ağacdadır');
});
