const axios=require("axios"); const cfg=require("../../config")
module.exports={
 ai: async (sock,msg,args)=>{ if(!args.join(" ")) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .ai what is love?"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{text:"🤖 CJR AI thinking..."},{quoted:msg}); try{ if(!cfg.groqKey||cfg.groqKey.includes("PASTE")) throw new Error("no key"); const {data}=await axios.post("https://api.groq.com/openai/v1/chat/completions",{model:"llama-3.3-70b-versatile",messages:[{role:"user",content:args.join(" ")}]},{headers:{Authorization:`Bearer ${cfg.groqKey}`}}); await sock.sendMessage(msg.key.remoteJid,{text:`🤖 CJR AI:\n${data.choices[0].message.content}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:`🤖 You asked: "${args.join(" ")}"\nAdd Groq key in config.js for smart AI. Get free at groq.com`},{quoted:msg}) } },
 gpt: async (sock,msg,args)=>{ await module.exports.ai(sock,msg,args) },
 ask: async (sock,msg,args)=>{ await module.exports.ai(sock,msg,args) }
}
