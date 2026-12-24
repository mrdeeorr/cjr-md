const menu=require("../menu"); const os=require("os"); const cfg=require("../../config")
module.exports={
 menu: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:menu},{quoted:msg}) },
 alive: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`✅ CJR MD V3 ALIVE\nBot: ${cfg.botName}\nOwner: ${cfg.ownerName}\nUptime: ${(process.uptime()/60).toFixed(1)} mins\nRAM: ${(os.freemem()/1024/1024).toFixed(0)}MB free`},{quoted:msg}) },
 owner: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`👑 Owner: ${cfg.ownerName}\nNumber: ${cfg.owner}\n\n> CJR MD`},{quoted:msg}) },
 ping: async (sock,msg)=>{ const s=Date.now(); await sock.sendMessage(msg.key.remoteJid,{text:`🏓 Pong! ${Date.now()-s}ms`},{quoted:msg}) },
 uptime: async (sock,msg)=>{ await sock.sendMessage(msg.key.remoteJid,{text:`⏱️ Uptime: ${(process.uptime()/60).toFixed(1)} mins`},{quoted:msg}) },
 gclist: async (sock,msg)=>{ const g=await sock.groupFetchAllParticipating(); await sock.sendMessage(msg.key.remoteJid,{text:`👥 Groups: ${Object.keys(g).length}\n${Object.values(g).map(x=>"- "+x.subject).join("\n")}`},{quoted:msg}) }
}
