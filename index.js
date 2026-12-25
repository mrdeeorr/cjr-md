const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const readline = require("readline");

const menu = require("./lib/menu");
const menuOwner = require("./lib/menu_owner");
const packs = require("./lib/packs");

const OWNER_NUMBER = "254712609551";
const BOT_NUMBER = "254102875268"; // 0102875268
const PREFIX = ".";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const question = (q) => new Promise(res => rl.question(q, res));

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState("./session");
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false,
    browser: ["CJR-MD V3", "Chrome", "1.0"],
    markOnlineOnConnect: true,
  });

  sock.ev.on("creds.update", saveCreds);

  if (!sock.authState.creds.registered) {
    console.log("\n🤖 CJR-MD V3 - PAIRING");
    console.log("Bot Number: 0102875268");
    let phone = await question("Enter bot number with country code (e.g 254102875268): ");
    phone = phone.replace(/[^0-9]/g, "");
    setTimeout(async () => {
      try {
        let code = await sock.requestPairingCode(phone);
        console.log("\n🔑 YOUR PAIRING CODE: " + code);
        console.log("Go to WhatsApp > Linked Devices > Link with phone number");
      } catch (e) { console.log("Pairing failed:", e.message); }
    }, 3000);
  }

  sock.ev.on("connection.update", (u) => {
    const { connection, lastDisconnect } = u;
    if (connection === "open") {
      console.log("\n✅ CJR-MD V3 CONNECTED!");
      console.log("🤖 Bot: 0102875268");
      console.log("👑 Owner: 254712609551");
      console.log("🪙 CJR COIN LIVE - 1,000,000 Supply");
    }
    if (connection === "close") {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log("Connection closed, reconnecting:", shouldReconnect);
      if (shouldReconnect) start();
    }
  });

  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;
    for (let msg of messages) {
      try {
        // === SILENT AUTO VIEW STATUS - FOR NOW, NO FORWARD ===
        if (msg.key.remoteJid === "status@broadcast") {
          try { await sock.readMessages([msg.key]); } catch(e){}
          continue;
        }

        if (!msg.message || msg.key.fromMe) continue;
        const jid = msg.key.remoteJid;
        const sender = msg.key.participant || msg.key.remoteJid;
        const senderNum = sender.replace(/[^0-9]/g, "");
        const isOwner = senderNum.includes(OWNER_NUMBER);
        const isGroup = jid.endsWith("@g.us");

        const text = msg.message.conversation || msg.message.extendedTextMessage?.text || msg.message.imageMessage?.caption || msg.message.videoMessage?.caption || "";
        if (!text.startsWith(PREFIX)) continue;

        const parts = text.slice(1).trim().split(" ");
        const name = parts[0].toLowerCase();
        const args = parts.slice(1);

        // === MENU - OWNER vs PUBLIC ===
        if (name === "menu" || name === "help") {
          const showMenu = isOwner ? menuOwner : menu;
          await sock.sendMessage(jid, { text: showMenu }, { quoted: msg });
          continue;
        }

        // === ALIVE / PING / OWNER ===
        if (name === "alive") { await sock.sendMessage(jid, { text: "✅ *CJR-MD V3 ALIVE!*\n\n🤖 Bot: 0102875268\n👑 Owner: Collins Junior\n🪙 CJR Coin: 1,000,000 Supply\n\nType .menu" }, { quoted: msg }); continue; }
        if (name === "ping") { await sock.sendMessage(jid, { text: "🏓 Pong! CJR-MD V3 is fast!" }, { quoted: msg }); continue; }
        if (name === "owner") { await sock.sendMessage(jid, { text: "👑 *OWNER*\nCollins Junior\n📱 254712609551\n🤖 Bot: 0102875268\n🪙 CJR Coin Founder" }, { quoted: msg }); continue; }
        if (name === "uptime") { await sock.sendMessage(jid, { text: `⏱️ Uptime: ${(process.uptime()/60).toFixed(1)} minutes` }, { quoted: msg }); continue; }

        // === CJR COIN ADMIN - OWNER ONLY ===
        if (name === "givecoins") {
          if (!isOwner) { await sock.sendMessage(jid, { text: "❌ Owner only!" }, { quoted: msg }); continue; }
          await sock.sendMessage(jid, { text: "Use: .coins send @user amount\nOwner give is coming in coins.js" }, { quoted: msg }); continue;
        }

        // === PACKS - coins, fun, tools, etc ===
        if (packs[name]) {
          await packs[name](sock, msg, args, { isOwner, isGroup, sender, jid });
          continue;
        }

        // === UNKNOWN ===
        // await sock.sendMessage(jid, { text: "❌ Unknown command. Type .menu" }, { quoted: msg });

      } catch (e) { console.log("Error:", e.message); }
    }
  });
}

start();
