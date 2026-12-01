export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).end();
 const {paymentId,txid}=req.body;
 try{
  const r=await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`,{method:'POST',headers:{Authorization:`Key ${process.env.PI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({txid})});
  const d=await r.json(); return res.status(r.status).json(d);
 }catch(e){return res.status(500).json({error:e.message});}
    }
