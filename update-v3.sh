#!/bin/bash
mkdir -p lib/packs

# ===== CONFIG =====
cat > config.js << 'EOF'
module.exports = {
  botName: "CJR MD",
  owner: "254712609551",
  ownerName: "Collins Junior",
  prefix: ".",
  groqKey: "gsk_PASTE_HERE",
  autoViewStatus: true,
  autoReactStatus: true,
  antiDelete: true,
  antiLink: true,
  antiCall: true,
  welcome: true
}
EOF

# ===== MENU =====
cat > lib/menu.js << 'EOF'
module.exports = `╭─═══════════════⊷❍
┋ BOT: CJR-MD V3
┋ OWNER: Collins Junior
┋ MODE: PUBLIC
╰══════════════════⍟

╭─⧼ OWNER ⧽─┈≽
│✾├─⋄ .alive .owner .ping .uptime .gclist .ai
╰──────────┈⊷
╭─⧼ GROUP ⧽─┈≽
│✾├─⋄ .kick .promote .demote .tagall .hidetag
│✾├─⋄ .ginfo .glink .revoke .warn .warnings .antilink
╰──────────┈⊷
╭─⧼ FUN + GAME ⧽─┈≽
│✾├─⋄ .joke .meme .fact .roast .truth .dare
│✾├─⋄ .8ball .ship .rps .quiz .math .slots .dice .flip
╰──────────┈⊷
╭─⧼ TOOLS ⧽─┈≽
│✾├─⋄ .qr .wiki .calc .crypto .fancy .password .sticker .translate
╰──────────┈⊷
╭─⧼ DOWNLOAD ⧽─┈≽
│✾├─⋄ .tiktok .song .ytmp3 .igdl .fb
╰──────────┈⊷
╭─⧼ ISLAMIC ⧽─┈≽
│✾├─⋄ .quran .praytime .dua .hadith .zakat
╰──────────┈⊷
╭─⧼ AUTO ⧽─┈≽
│✾├─⋄ Auto View Status 👀
│✾├─⋄ Auto React ❤️
│✾├─⋄ Anti-Delete 👁️
│✾├─⋄ Anti-Link 🛡️ Anti-Call 📵
╰──────────┈⊷
> Powered By CJR MD V3`
EOF

# ===== FUN =====
cat > lib/packs/fun.js << 'EOF'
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
EOF

# ===== GAME =====
cat > lib/packs/game.js << 'EOF'
module.exports={
 rps: async (sock,msg,args)=>{ const c=["rock","paper","scissors"]; const bot=c[Math.floor(Math.random()*3)]; const u=(args[0]||"rock").toLowerCase(); const win=(u==="rock"&&bot==="scissors")||(u==="paper"&&bot==="rock")||(u==="scissors"&&bot==="paper"); await sock.sendMessage(msg.key.remoteJid,{text:`✂️ You: ${u}\n🤖 CJR: ${bot}\n${u===bot?"Draw 🤝":win?"You Win 🎉":"You Lose 😂"}`},{quoted:msg}) },
 quiz: async (sock,msg)=>{ const q=[{q:"Capital of Kenya?",a:"Nairobi"},{q:"15 x 3 = ?",a:"45"},{q:"Who sang Komasava?",a:"Diamond"},{q:"Largest lake in Africa?",a:"Victoria"},{q:"Eldoret is in which county?",a:"Uasin Gishu"}]; const i=q[Math.floor(Math.random()*q.length)]; await sock.sendMessage(msg.key.remoteJid,{text:`🧠 QUIZ:\n${i.q}\nAnswer: ${i.a}\n\n> CJR MD`},{quoted:msg}) },
 math: async (sock,msg)=>{ const a=Math.floor(Math.random()*20)+1; const b=Math.floor(Math.random()*20)+1; await sock.sendMessage(msg.key.remoteJid,{text:`➗ MATH\n${a} + ${b} = ?`},{quoted:msg}) },
 slots: async (sock,msg)=>{ const e=["🍒","🍋","⭐","🔥","💎","🍇"]; const r=[e[Math.floor(Math.random()*e.length)],e[Math.floor(Math.random()*e.length)],e[Math.floor(Math.random()*e.length)]]; await sock.sendMessage(msg.key.remoteJid,{text:`🎰 | ${r.join(" | ")} |\n${r[0]===r[1]&&r[1]===r[2]?"JACKPOT 🎉":"Try again 😂"}`},{quoted:msg}) },
 dice: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`🎲 You rolled: ${Math.floor(Math.random()*6)+1}`},{quoted:msg}) },
 flip: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:Math.random()>0.5?"🪙 Heads":"🪙 Tails"},{quoted:msg}) }
}
EOF

# ===== GROUP =====
cat > lib/packs/group.js << 'EOF'
let warnings={}
module.exports={
 kick: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return await sock.sendMessage(msg.key.remoteJid,{text:"❌ Admins only"},{quoted:msg}); const t=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(!t) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .kick @user"},{quoted:msg}); await sock.groupParticipantsUpdate(msg.key.remoteJid,[t],"remove"); await sock.sendMessage(msg.key.remoteJid,{text:"👢 Kicked"},{quoted:msg}) },
 promote: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return; const t=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(!t) return; await sock.groupParticipantsUpdate(msg.key.remoteJid,[t],"promote"); await sock.sendMessage(msg.key.remoteJid,{text:"⬆️ Promoted"},{quoted:msg}) },
 demote: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return; const t=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(!t) return; await sock.groupParticipantsUpdate(msg.key.remoteJid,[t],"demote"); await sock.sendMessage(msg.key.remoteJid,{text:"⬇️ Demoted"},{quoted:msg}) },
 tagall: async (sock,msg,args,ctx)=>{ if(!ctx.isGroup) return; const meta=await sock.groupMetadata(msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:`📢 ${args.join(" ")||"Attention!"}\n\n${meta.participants.map(p=>"@"+p.id.split("@")[0]).join("\n")}`,mentions:meta.participants.map(p=>p.id)},{quoted:msg}) },
 hidetag: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return; if(!ctx.isGroup) return; const meta=await sock.groupMetadata(msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:args.join(" ")||"👋",mentions:meta.participants.map(p=>p.id)}) },
 ginfo: async (sock,msg,args,ctx)=>{ if(!ctx.isGroup) return; const meta=await sock.groupMetadata(msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:`👥 ${meta.subject}\nMembers: ${meta.participants.length}\nAdmins: ${meta.participants.filter(p=>p.admin).length}\n\n> CJR MD`},{quoted:msg}) },
 glink: async (sock,msg)=>{ try{ const code=await sock.groupInviteCode(msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:`🔗 https://chat.whatsapp.com/${code}`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Bot must be admin"},{quoted:msg}) } },
 revoke: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return; await sock.groupRevokeInvite(msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:"🔄 Link revoked! Use .glink"},{quoted:msg}) },
 warn: async (sock,msg,args,ctx)=>{ if(!ctx.isAdmin) return; const t=msg.message.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; if(!t) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .warn @user"},{quoted:msg}); warnings[t]=(warnings[t]||0)+1; if(warnings[t]>=3){ await sock.groupParticipantsUpdate(msg.key.remoteJid,[t],"remove"); warnings[t]=0; await sock.sendMessage(msg.key.remoteJid,{text:`👢 @${t.split("@")[0]} kicked after 3 warns`,mentions:[t]},{quoted:msg}) } else await sock.sendMessage(msg.key.remoteJid,{text:`⚠️ @${t.split("@")[0]} warned ${warnings[t]}/3`,mentions:[t]},{quoted:msg}) },
 warnings: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`⚠️ Warnings:\n${Object.entries(warnings).map(([k,v])=>`@${k.split("@")[0]}: ${v}/3`).join("\n")||"No warnings"}`},{quoted:msg}) },
 antilink: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:"🛡️ Antilink ON: Bot deletes links from non-admins"},{quoted:msg}) }
}
EOF

# ===== TOOLS =====
cat > lib/packs/tools.js << 'EOF'
const axios=require("axios"); const QRCode=require("qrcode"); const crypto=require("crypto")
module.exports={
 qr: async (sock,msg,args)=>{ if(!args.join(" ")) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .qr Hello"},{quoted:msg}); const buf=await QRCode.toBuffer(args.join(" ")); await sock.sendMessage(msg.key.remoteJid,{image:buf,caption:`QR for: ${args.join(" ")}\n> CJR MD`},{quoted:msg}) },
 wiki: async (sock,msg,args)=>{ if(!args.join(" ")) return; try{ const {data}=await axios.get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(args.join(" "))}`); await sock.sendMessage(msg.key.remoteJid,{text:`📚 ${data.title}\n${data.extract}\n${data.content_urls?.desktop?.page}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Not found"},{quoted:msg}) } },
 calc: async (sock,msg,args)=>{ try{ const r=eval(args.join(" ").replace(/[^0-9+\-*/(). ]/g,"")); await sock.sendMessage(msg.key.remoteJid,{text:`🧮 ${args.join(" ")} = ${r}`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Invalid"},{quoted:msg}) } },
 crypto: async (sock,msg,args)=>{ try{ const coin=(args[0]||"bitcoin").toLowerCase(); const {data}=await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd,kes`); await sock.sendMessage(msg.key.remoteJid,{text:`💰 ${coin.toUpperCase()}\n$${data[coin].usd}\nKSh ${data[coin].kes}`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Try .crypto bitcoin"},{quoted:msg}) } },
 fancy: async (sock,msg,args)=>{ const t=args.join(" "); const map={a:"𝒶",b:"𝒷",c:"𝒸",d:"𝒹",e:"𝑒",f:"𝒻",g:"𝑔",h:"𝒽",i:"𝒾",j:"𝒿",k:"𝓀",l:"𝓁",m:"𝓂",n:"𝓃",o:"𝑜",p:"𝓅",q:"𝓆",r:"𝓇",s:"𝓈",t:"𝓉",u:"𝓊",v:"𝓋",w:"𝓌",x:"𝓍",y:"𝓎",z:"𝓏"}; const out=t.toLowerCase().split("").map(c=>map[c]||c).join(""); await sock.sendMessage(msg.key.remoteJid,{text:`✨ ${out}`},{quoted:msg}) },
 password: async (sock,msg,args)=>{ const len=parseInt(args[0])||12; await sock.sendMessage(msg.key.remoteJid,{text:`🔐 Password: ${crypto.randomBytes(len).toString("base64").slice(0,len)}`},{quoted:msg}) },
 sticker: async (sock,msg)=>{ const q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage; if(!q?.imageMessage&&!msg.message.imageMessage) return await sock.sendMessage(msg.key.remoteJid,{text:"Reply to image with .sticker"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{text:"⏳ Making sticker..."},{quoted:msg}); try{ const dl=await sock.downloadMediaMessage({key:msg.key,message:q||msg.message}); await sock.sendMessage(msg.key.remoteJid,{sticker:dl},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Sticker failed"},{quoted:msg}) } },
 translate: async (sock,msg,args)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`🌍 Translate coming in V3.1\nText: ${args.join(" ")}`},{quoted:msg}) }
}
EOF

# ===== DOWNLOAD =====
cat > lib/packs/download.js << 'EOF'
const axios=require("axios"); const {exec}=require("child_process")
module.exports={
 tiktok: async (sock,msg,args)=>{ if(!args[0]) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .tiktok <link>"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{text:"⏳ Downloading TikTok..."},{quoted:msg}); try{ const {data}=await axios.get(`https://www.tikwm.com/api/?url=${encodeURIComponent(args[0])}`); await sock.sendMessage(msg.key.remoteJid,{video:{url:data.data.play},caption:`✅ TikTok Done\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Failed, link may be private"},{quoted:msg}) } },
 song: async (sock,msg,args)=>{ if(!args.join(" ")) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .song Komasava"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{text:`🎵 Downloading: ${args.join(" ")}\nWait 30s...`},{quoted:msg}); exec(`yt-dlp -x --audio-format mp3 -o "/data/data/com.termux/files/home/cjr-md/song.mp3" "ytsearch1:${args.join(" ")}"`, async (err)=>{ if(err) return await sock.sendMessage(msg.key.remoteJid,{text:"❌ Song failed. Install yt-dlp: pip install yt-dlp"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{audio:{url:"./song.mp3"},mimetype:"audio/mpeg",fileName:args.join(" ")+".mp3"},{quoted:msg}) }) },
 ytmp3: async (sock,msg,args)=>{ await module.exports.song(sock,msg,args) },
 igdl: async (sock,msg,args)=>{ await sock.sendMessage(msg.key.remoteJid,{text:"📌 IG DL in V3.1. Use .tiktok for now"},{quoted:msg}) },
 fb: async (sock,msg,args)=>{ await sock.sendMessage(msg.key.remoteJid,{text:"📘 FB DL in V3.1"},{quoted:msg}) }
}
EOF

# ===== ISLAMIC =====
cat > lib/packs/islamic.js << 'EOF'
const axios=require("axios")
module.exports={
 quran: async (sock,msg,args)=>{ const [s,a]=args; if(!s||!a) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .quran 1 1"},{quoted:msg}); try{ const {data}=await axios.get(`https://api.alquran.cloud/v1/ayah/${s}:${a}/en.asad`); await sock.sendMessage(msg.key.remoteJid,{text:`📖 Quran ${s}:${a}\n${data.data.text}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Try .quran 2 255"},{quoted:msg}) } },
 praytime: async (sock,msg,args)=>{ const city=args.join(" ")||"Nairobi"; try{ const {data}=await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Kenya&method=5`); const t=data.data.timings; await sock.sendMessage(msg.key.remoteJid,{text:`🕌 Praytime ${city}\nFajr: ${t.Fajr}\nDhuhr: ${t.Dhuhr}\nAsr: ${t.Asr}\nMaghrib: ${t.Maghrib}\nIsha: ${t.Isha}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:"❌ Try .praytime Nairobi"},{quoted:msg}) } },
 dua: async (sock,msg)=>{ const duas=["O Allah, grant me success","O Allah, forgive my sins","O Allah, protect my family"]; await sock.sendMessage(msg.key.remoteJid,{text:`🤲 Dua:\n${duas[Math.floor(Math.random()*duas.length)]}`},{quoted:msg}) },
 hadith: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:"📜 Hadith:\nThe best among you are those who learn Quran and teach it. - Bukhari"},{quoted:msg}) },
 zakat: async (sock,msg,args)=>{ const amt=parseFloat(args[0])||0; await sock.sendMessage(msg.key.remoteJid,{text:`💰 Zakat (2.5%):\nWealth: ${amt}\nZakat: ${amt*0.025}`},{quoted:msg}) }
}
EOF

# ===== AI + OWNER =====
cat > lib/packs/ai.js << 'EOF'
const axios=require("axios"); const cfg=require("../../config")
module.exports={
 ai: async (sock,msg,args)=>{ if(!args.join(" ")) return await sock.sendMessage(msg.key.remoteJid,{text:"Usage: .ai what is love?"},{quoted:msg}); await sock.sendMessage(msg.key.remoteJid,{text:"🤖 CJR AI thinking..."},{quoted:msg}); try{ if(!cfg.groqKey||cfg.groqKey.includes("PASTE")) throw new Error("no key"); const {data}=await axios.post("https://api.groq.com/openai/v1/chat/completions",{model:"llama-3.3-70b-versatile",messages:[{role:"user",content:args.join(" ")}]},{headers:{Authorization:`Bearer ${cfg.groqKey}`}}); await sock.sendMessage(msg.key.remoteJid,{text:`🤖 CJR AI:\n${data.choices[0].message.content}\n\n> CJR MD`},{quoted:msg}) }catch{ await sock.sendMessage(msg.key.remoteJid,{text:`🤖 You asked: "${args.join(" ")}"\nAdd Groq key in config.js for smart AI. Get free at groq.com`},{quoted:msg}) } },
 gpt: async (sock,msg,args)=>{ await module.exports.ai(sock,msg,args) },
 ask: async (sock,msg,args)=>{ await module.exports.ai(sock,msg,args) }
}
EOF
cat > lib/packs/owner.js << 'EOF'
const menu=require("../menu"); const os=require("os"); const cfg=require("../../config")
module.exports={
 menu: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:menu},{quoted:msg}) },
 alive: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`✅ CJR MD V3 ALIVE\nBot: ${cfg.botName}\nOwner: ${cfg.ownerName}\nUptime: ${(process.uptime()/60).toFixed(1)} mins\nRAM: ${(os.freemem()/1024/1024).toFixed(0)}MB free`},{quoted:msg}) },
 owner: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`👑 Owner: ${cfg.ownerName}\nNumber: ${cfg.owner}\n\n> CJR MD`},{quoted:msg}) },
 ping: async (sock,msg)=>{ const s=Date.now(); await sock.sendMessage(msg.key.remoteJid,{text:`🏓 Pong! ${Date.now()-s}ms`},{quoted:msg}) },
 uptime: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`⏱️ Uptime: ${(process.uptime()/60).toFixed(1)} mins`},{quoted:msg}) },
 gclist: async (sock,msg)=>{ const g=await sock.groupFetchAllParticipating(); await sock.sendMessage(msg.key.remoteJid,{text:`👥 Groups: ${Object.keys(g).length}\n${Object.values(g).map(x=>"- "+x.subject).join("\n")}`},{quoted:msg}) }
}
EOF

echo "✅ PACKS DONE - Now updating index.js..."
EOF
