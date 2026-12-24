export default async function handler(req,res){
 if(req.method!=="POST") return res.status(405).json({error:"Method not allowed"});
 if(!process.env.OPENAI_API_KEY) return res.status(503).json({error:"AI is not configured"});
 try{
  const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4o-mini",messages:[{role:"system",content:"You are a bilingual Nissei Eco website assistant. Answer in the user's language. Only use facts provided in the prompt or verified public company content. Never invent product specifications, certifications, customers, locations or availability. If unsure, ask the user to contact Nissei Eco."},...(req.body.messages||[])]})});
  const data=await r.json(); if(!r.ok) return res.status(r.status).json({error:data.error?.message||"AI request failed"});
  return res.status(200).json({answer:data.choices?.[0]?.message?.content||""});
 }catch(e){return res.status(500).json({error:"Unable to process request"});}
}