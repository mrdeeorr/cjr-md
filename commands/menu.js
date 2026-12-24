module.exports={name:"menu",run:async(sock,msg)=>{
const t=`*╭─═══════════════⊷❍*
*┋ BOT: CJR-MD*
*┋ COMMANDS: 120+*
*┋ OWNER: Collins Junior*
*┋ MODE: PUBLIC*
*╰══════════════════⍟*

╭─⧼ OWNER ⧽─┈≽
*│✾├─⋄* *alive*  *│✾├─⋄* *owner*  *│✾├─⋄* *ping*
*│✾├─⋄* *uptime*  *│✾├─⋄* *gclist*  *│✾├─⋄* *ai*
╰──────────┈⊷
╭─⧼ GROUP ⧽─┈≽
*│✾├─⋄* *kick*  *│✾├─⋄* *promote*  *│✾├─⋄* *demote*
*│✾├─⋄* *tagall*  *│✾├─⋄* *ginfo*  *│✾├─⋄* *glink*
╰──────────┈⊷
╭─⧼ FUN ⧽─┈≽
*│✾├─⋄* *joke*  *│✾├─⋄* *meme*  *│✾├─⋄* *fact*
*│✾├─⋄* *8ball*  *│✾├─⋄* *ship*  *│✾├─⋄* *truth*
╰──────────┈⊷
╭─⧼ TOOLS ⧽─┈≽
*│✾├─⋄* *qr*  *│✾├─⋄* *wiki*  *│✾├─⋄* *calc*
*│✾├─⋄* *crypto*  *│✾├─⋄* *fancy*  *│✾├─⋄* *password*
╰──────────┈⊷
╭─⧼ DOWNLOAD ⧽─┈≽
*│✾├─⋄* *tiktok*  *│✾├─⋄* *song*
╰──────────┈⊷
╭─⧼ ISLAMIC ⧽─┈≽
*│✾├─⋄* *quran*  *│✾├─⋄* *praytime*  *│✾├─⋄* *dua*
*│✾├─⋄* *hadith*  *│✾├─⋄* *zakat*
╰──────────┈⊷
> Powered By CJR MD`
await sock.sendMessage(msg.key.remoteJid,{text:t},{quoted:msg})
}}
