export default async function handler(req,res){
 const t=req.headers.authorization?.replace('Bearer ','');
 if(!t)return res.status(401).json({error:'No token'});
 try{
  const r=await fetch('https://api.minepi.com/v2/me',{headers:{Authorization:`Bearer ${t}`}});
  if(!r.ok)return res.status(401).json({error:'Invalid'});
  const u=await r.json(); return res.json({uid:u.uid,username:u.username});
 }catch(e){return res.status(500).json({error:e.message});}
}
