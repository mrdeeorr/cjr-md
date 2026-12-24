// Global toggles - shared with index.js
global.CJR = global.CJR || {
  autoViewStatus: true,
  autoReactStatus: true,
  antiDelete: true,
  antiLink: true,
  antiCall: true,
  welcome: true
}

const statusText = () => `⚙️ CJR SETTINGS
👀 Auto View Status: ${global.CJR.autoViewStatus ? "ON ✅" : "OFF ❌"}
❤️ Auto React Status: ${global.CJR.autoReactStatus ? "ON ✅" : "OFF ❌"}
👁️ Anti-Delete: ${global.CJR.antiDelete ? "ON ✅" : "OFF ❌"}
🛡️ Anti-Link: ${global.CJR.antiLink ? "ON ✅" : "OFF ❌"}
📵 Anti-Call: ${global.CJR.antiCall ? "ON ✅" : "OFF ❌"}
👋 Welcome: ${global.CJR.welcome ? "ON ✅" : "OFF ❌"}

Commands:
.autoview on/off
.autoreact on/off
.autosreact on/off
.antidelete on/off
.antilink on/off
.anticall on/off
.welcome on/off
.settings`

const toggle = (key, label) => async (sock, msg, args) => {
  const v = (args[0]||"").toLowerCase()
  if (v !== "on" && v !== "off") return await sock.sendMessage(msg.key.remoteJid, { text: `Usage: .${label} on/off\nCurrent: ${global.CJR[key] ? "ON" : "OFF"}` }, { quoted: msg })
  global.CJR[key] = v === "on"
  await sock.sendMessage(msg.key.remoteJid, { text: `✅ ${label} is now ${v.toUpperCase()}\n\n${statusText()}` }, { quoted: msg })
}

module.exports = {
  settings: async (sock, msg) => { await sock.sendMessage(msg.key.remoteJid, { text: statusText() }, { quoted: msg }) },
  autoview: toggle("autoViewStatus", "autoview"),
  autoreact: toggle("autoReactStatus", "autoreact"),
  autosreact: toggle("autoReactStatus", "autosreact"),
  autostatus: toggle("autoViewStatus", "autostatus"),
  antidelete: toggle("antiDelete", "antidelete"),
  antilink: toggle("antiLink", "antilink"),
  anticall: toggle("antiCall", "anticall"),
  welcome: toggle("welcome", "welcome"),
}
