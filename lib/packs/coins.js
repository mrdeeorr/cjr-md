const fs = require('fs');
let db = {};
try { db = JSON.parse(fs.readFileSync('./coins.json')); } catch(e){ db={}; }
function save(){ fs.writeFileSync('./coins.json', JSON.stringify(db)); }
function get(u){ if(!db[u]) db[u]={bal:0,lastDaily:0}; return db[u]; }
module.exports={
 coins: async(sock,msg,args)=>{
  const jid=msg.key.remoteJid; const sender=msg.key.participant||msg.key.remoteJid;
  const sub=(args[0]||"balance").toLowerCase(); const user=get(sender);
  if(sub==="balance"){ await sock.sendMessage(jid,{text:`🪙 *CJR COIN*\n\nYour Balance: *${user.bal} CJR*\nTotal Supply: 1,000,000 CJR\nYou own: ${((user.bal/1000000)*100).toFixed(4)}%\n\n.coins daily - Claim 1 CJR\n.coins mine - Mine 1 CJR\n.coins send @user 1\n.coins top`},{quoted:msg}); }
  else if(sub==="daily"){ const now=Date.now(); const day=24*60*60*1000; if(now-user.lastDaily<day) return sock.sendMessage(jid,{text:`⏳ Already claimed today!\nBalance: ${user.bal} CJR`},{quoted:msg}); user.bal+=1; user.lastDaily=now; save(); await sock.sendMessage(jid,{text:`✅ Daily Claimed!\n+1 CJR 💎\nNew Balance: *${user.bal} CJR*`},{quoted:msg}); }
  else if(sub==="mine"){ if(Math.random()>0.5){ user.bal+=1; save(); await sock.sendMessage(jid,{text:`⛏️ Mining SUCCESS!\n+1 CJR\nBalance: *${user.bal} CJR*`},{quoted:msg}); } else await sock.sendMessage(jid,{text:`⛏️ Mining FAILED! Try again.\nBalance: ${user.bal} CJR`},{quoted:msg}); }
  else if(sub==="send"){ const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]; const amt=parseInt(args[2]||args[1])||0; if(!target||amt<=0) return sock.sendMessage(jid,{text:`Usage: .coins send @user 1`},{quoted:msg}); if(user.bal<amt) return sock.sendMessage(jid,{text:`❌ Not enough. You have ${user.bal} CJR`},{quoted:msg}); user.bal-=amt; get(target).bal+=amt; save(); await sock.sendMessage(jid,{text:`✅ Sent *${amt} CJR* to @${target.split('@')[0]}\nYour Balance: ${user.bal} CJR`,mentions:[target]},{quoted:msg}); }
  else if(sub==="top"){ let sorted=Object.entries(db).sort((a,b)=>b[1].bal-a[1].bal).slice(0,5); let txt=`🏆 *CJR COIN LEADERBOARD*\nSupply: 1,000,000 CJR\n\n`; sorted.forEach((e,i)=>{ txt+=`${i+1}. @${e[0].split('@')[0]} - ${e[1].bal} CJR\n`; }); await sock.sendMessage(jid,{text:txt,mentions:sorted.map(e=>e[0])},{quoted:msg}); }
 },
 balance: async(sock,msg)=>{ const u=get(msg.key.participant||msg.key.remoteJid); await sock.sendMessage(msg.key.remoteJid,{text:`🪙 Balance: *${u.bal} CJR*`},{quoted:msg}); },
 daily: async(sock,msg)=>{ const jid=msg.key.remoteJid; const s=msg.key.participant||msg.key.remoteJid; const u=get(s); const now=Date.now(); const day=24*60*60*1000; if(now-u.lastDaily<day) return sock.sendMessage(jid,{text:`⏳ Already claimed!\nBalance: ${u.bal} CJR`},{quoted:msg}); u.bal+=1; u.lastDaily=now; save(); await sock.sendMessage(jid,{text:`✅ +1 CJR 💎\nBalance: *${u.bal} CJR*`},{quoted:msg}); },
 mine: async(sock,msg)=>{ const u=get(msg.key.participant||msg.key.remoteJid); if(Math.random()>0.5){ u.bal+=1; save(); await sock.sendMessage(msg.key.remoteJid,{text:`⛏️ SUCCESS +1 CJR\nBalance: *${u.bal} CJR*`},{quoted:msg}); } else await sock.sendMessage(msg.key.remoteJid,{text:`⛏️ FAILED! Try again.\nBalance: ${u.bal} CJR`},{quoted:msg}); },
 top: async(sock,msg)=>{ let s=Object.entries(db).sort((a,b)=>b[1].bal-a[1].bal).slice(0,5); let t=`🏆 *CJR TOP HOLDERS*\n\n`; s.forEach((e,i)=>{ t+=`${i+1}. @${e[0].split('@')[0]} - ${e[1].bal} CJR\n`; }); await sock.sendMessage(msg.key.remoteJid,{text:t,mentions:s.map(e=>e[0])},{quoted:msg}); }
}
