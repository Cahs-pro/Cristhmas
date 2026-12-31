const A=require('firebase-admin'),C=require('crypto'),E=process.env,W=require('./_config');
if(!A.apps.length)A.initializeApp({credential:A.credential.cert({projectId:W.projectId,clientEmail:E.FIREBASE_CLIENT_EMAIL,privateKey:(E.FIREBASE_PRIVATE_KEY||'').replace(/\\n/g,'\n')}),databaseURL:W.databaseURL});
exports.db=A.database();exports.A=A;
exports.hash=s=>C.createHash('sha256').update(String(s)).digest('hex');
exports.rand=n=>C.randomBytes(n).toString('base64url');
exports.fail=(s,m)=>{throw Object.assign(Error(m),{s})};
exports.post=f=>async(q,r)=>{try{if(q.method!=='POST')exports.fail(405,'POST');r.json(await f(q.body||{},q)||{ok:1})}catch(e){if(!e.s)console.error(e);r.status(e.s||500).json({error:e.s?e.message:'Server xətası'})}};
