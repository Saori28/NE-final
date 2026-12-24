export default async function handler(req,res){
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
 const {name,email,company,type,message}=req.body||{};
 if(!name||!email||!message) return res.status(400).json({error:"Name, email and message are required"});
 if(!process.env.RESEND_API_KEY||!process.env.INQUIRY_TO_EMAIL||!process.env.INQUIRY_FROM_EMAIL) return res.status(503).json({error:"Inquiry email is not configured"});
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.INQUIRY_FROM_EMAIL,to:[process.env.INQUIRY_TO_EMAIL],reply_to:email,subject:`Website inquiry: ${type||"General"}`,text:`Name: ${name}\nEmail: ${email}\nCompany: ${company||"-"}\nType: ${type||"-"}\n\n${message}`})});
  const data=await r.json(); if(!r.ok) return res.status(r.status).json({error:data.message||"Email delivery failed"});
  return res.status(200).json({ok:true,id:data.id});
 }catch(e){return res.status(500).json({error:"Unable to send inquiry"});}
}