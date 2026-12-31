const L=require('./_lib');
module.exports=L.post(async({id,token,pos})=>{
 if(!/^p\d+$/.test(id)||![0,1,2,3,4,5,6,7,8,9].includes(pos))L.fail(400,'Yer seçin');
 const s=(await L.db.ref('private/'+id+'/session').get()).val();
 if(!s||s!==L.hash(token))L.fail(403,'Yenidən daxil olun');
 let why;
 const r=await L.db.ref('public').transaction(d=>{if(!d)return d;const p=d.p&&d.p[id];why='Oyuncağınız artıq ağacdadır';if(!p||p.at)return;why='Bu yer tutulub, başqasını seçin';if(Object.values(d.p).some(x=>x.at&&(x.pos??x.slot%10)===pos))return;p.pos=pos;p.at=Date.now();if(Object.values(d.p).every(x=>x.at))d.finalAt=d.finalAt||Date.now();return d});
 if(!r.committed)L.fail(409,why);
});
