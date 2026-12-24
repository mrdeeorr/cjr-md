const fs = require("fs")
function get(){ return JSON.parse(fs.readFileSync("./settings.json")) }
function set(d){ fs.writeFileSync("./settings.json", JSON.stringify(d,null,2)) }
function isOwner(sender, config){
  const num = sender.split("@")[0].split(":")[0]
  return num === config.ownerNumber || get().sudo.includes(num)
}
module.exports = { get, set, isOwner }
