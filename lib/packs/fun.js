const axios=require("axios")
const roasts=["Your WiFi is faster than your brain 😂","You have personality of a loading screen","Even Google can't find your brain","You look like a 'before' picture","Your jokes are like your data - finished too fast"]
const truths=["Who is your crush? Send initials","Most embarrassing moment?","Have you ever stalked your ex?","Last lie you told?","Who do you hate in this group?"]
const dares=["Send voice note singing Komasava","Change DP to funny face for 1hr","Text your crush 'I miss you'","Send your last screenshot","Do 10 pushups video"]
module.exports={
 joke: async (sock,msg)=>{ try{ const {data}=await axios.get("https://official-joke-api.appspot.com/random_joke"); await sock.sendMessage(msg.key.remoteJid,{text:`😂 ${data.setup}\n${data.punchline}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"😂 Why did chicken cross road? To get to CJR MD!"},{quoted:msg}) } },
 fact: async (sock,msg)=>{ try{ const {data}=await axios.get("https://uselessfacts.jsph.pl/random.json?language=en"); await sock.sendMessage(msg.key.remoteJid,{text:`🧠 ${data.text}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"🧠 Kenya has 47 counties"},{quoted:msg}) } },
 meme: async (sock,msg)=>{ try{ const {data}=await axios.get("https://meme-api.com/gimme"); await sock.sendMessage(msg.key.remoteJid,{image:{url:data.url},caption:`${data.title}\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Meme failed"},{quoted:msg}) } },
 roast: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`🔥 ${roasts[Math.floor(Math.random()*roasts.length)]}\n\n> CJR MD`},{quoted:msg}) },
 truth: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`😏 Truth:\n${truths[Math.floor(Math.random()*truths.length)]}\n\n> CJR MD`},{quoted:msg}) },
 dare: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`🔥 Dare:\n${dares[Math.floor(Math.random()*dares.length)]}\n\n> CJR MD`},{quoted:msg}) },
 "8ball": async (sock,msg,args)=>{ const a=["Yes 🔥","No ❌","Maybe 🤔","Definitely!","Ask again","100% Yes","Never 😂"]; await sock.sendMessage(msg.key.remoteJid,{text:`🎱 Q: ${args.join(" ")}\nA: ${a[Math.floor(Math.random()*a.length)]}`},{quoted:msg}) },
 ship: async (sock,msg,args)=>{ const p=Math.floor(Math.random()*101); await sock.sendMessage(msg.key.remoteJid,{text:`💘 Ship ${args.join(" ")}: ${p}% ${p>80?"PERFECT MATCH 💍":p>50?"Maybe 🤔":"Nah ❌"}`},{quoted:msg}) }
}
