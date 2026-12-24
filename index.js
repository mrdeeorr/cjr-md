const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys")
const pino = require("pino")
const cfg = require("./config")
require("./lib/packs/settings")
const menu = require("./lib/menu")

const packs = {
  ...require("./lib/packs/owner"),
  ...require("./lib/packs/fun"),
  ...require("./lib/packs/game"),
  ...require("./lib/packs/tools"),
  ...require("./lib/packs/group"),
  ...require("./lib/packs/download"),
  ...require("./lib/packs/islamic"),
  ...require("./lib/packs/ai"),
  ...require("./lib/packs/settings"),
}

const STATUS_EMOJIS = ["❤️","🔥","😂","😮","👍","💯"]
let antiDeleteStore = {}

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState("session")
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, logger: pino({ level: "silent" }), auth: state, printQRInTerminal: false, browser: ["CJR MD", "Chrome", "1.0"] })

  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode(cfg.owner)
    console.log("PAIRING CODE:", code)
  }
  sock.ev.on("creds.update", saveCreds)

  sock.ev.on("call", async (calls) => {
    for (const c of calls) {
      if (global.CJR.antiCall && c.status === "offer") {
        await sock.sendMessage(c.from, { text: "📵 CJR MD does not accept calls. You are blocked." })
        await sock.updateBlockStatus(c.from, "block")
        console.log("📵 Blocked caller:", c.from)
      }
    }
  })

  sock.ev.on("group-participants.update", async ({ id, participants, action }) => {
    if (!global.CJR.welcome) return
    for (const p of participants) {
      if (action === "add") await sock.sendMessage(id, { text: `👋 Welcome @${p.split("@")[0]} to the group!\nType .menu for commands\n\n> CJR MD`, mentions: [p] })
      if (action === "remove") await sock.sendMessage(id, { text: `👋 Goodbye @${p.split("@")[0]} 👋`, mentions: [p] })
    }
  })

  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return
    for (const msg of messages) {
      if (!msg.message) continue
      const jid = msg.key.remoteJid
      if (global.CJR.antiDelete && msg.message.conversation) antiDeleteStore[msg.key.id] = msg.message.conversation
      if (jid === "status@broadcast") {
        try {
          if (global.CJR.autoViewStatus) { await sock.readMessages([msg.key]); console.log("👀 Viewed status:", msg.key.participant?.split("@")[0]) }
          if (global.CJR.autoReactStatus && msg.key.participant) {
            const e = STATUS_EMOJIS[Math.floor(Math.random()*STATUS_EMOJIS.length)]
            await sock.sendMessage(jid, { react: { text: e, key: msg.key } })
          }
        } catch {}
        continue
      }
      if (msg.message.protocolMessage?.type === 0) {
        const deletedId = msg.message.protocolMessage.key.id
        const oldText = antiDeleteStore[deletedId]
        if (global.CJR.antiDelete && oldText) {
          await sock.sendMessage(jid, { text: `👁️ ANTI-DELETE\n@${msg.key.participant?.split("@")[0]||"Someone"} deleted:\n"${oldText}"\n\n> CJR MD`, mentions: msg.key.participant?[msg.key.participant]:[] })
        }
        continue
      }
      if (msg.key.fromMe) continue
      const text = msg.message.conversation || msg.message.extendedTextMessage?.text || ""
      if (!text) continue
      if (global.CJR.antiLink && jid.endsWith("@g.us") && /https?:\/\/|chat\.whatsapp\.com/.test(text)) {
        const meta = await sock.groupMetadata(jid).catch(()=>null)
        const isAdmin = meta?.participants.find(p=>p.id===msg.key.participant)?.admin
        if (!isAdmin) {
          await sock.sendMessage(jid, { delete: msg.key })
          await sock.sendMessage(jid, { text: `🛡️ @${msg.key.participant.split("@")[0]} Link deleted! No links allowed.`, mentions: [msg.key.participant] })
          continue
        }
      }
      try { await sock.sendMessage(jid, { react: { text: "❤️", key: msg.key } }) } catch {}
      if (!text.startsWith(cfg.prefix)) continue
      const [cmd, ...args] = text.slice(1).trim().split(" ")
      const name = cmd.toLowerCase()
      if (name === "menu" || name === "help") { await sock.sendMessage(jid, { text: menu }, { quoted: msg }); continue }
      const fn = packs[name]
      if (!fn) { await sock.sendMessage(jid, { text: `❌ Command .${name} not found\nType .menu` }, { quoted: msg }); continue }
      let isGroup = jid.endsWith("@g.us")
      let isAdmin = false
      if (isGroup) { const meta = await sock.groupMetadata(jid).catch(()=>null); isAdmin = !!meta?.participants.find(p=>p.id===msg.key.participant)?.admin }
      try { await fn(sock, msg, args, { isGroup, isAdmin }) } catch (e) { console.log("CMD ERROR", name, e.message); await sock.sendMessage(jid, { text: `❌ Error in .${name}: ${e.message}` }, { quoted: msg }) }
    }
  })

  sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
    if (connection === "close") {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      console.log("Closed, reconnect:", shouldReconnect)
      if (shouldReconnect) start()
    } else if (connection === "open") console.log("✅ CJR MD V3.1 CONNECTED!")
  })
}
start()
