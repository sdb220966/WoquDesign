/* figmingo 插件桥中继(REST 限流时的 Figma 读取通道,2026-11-26 验证可用)
   协议:插件 ui.html → ws://127.0.0.1:39220
     插件发 {type:'hello',protocol:1,...} → 回 {type:'welcome',protocol:1}
     我方发 {type:'command',id,command,params} → 插件回 {type:'result',id,ok,result,error}
   用法:node figma-capture/bridge-relay.js 后台跑;
        配合 bridge-cmd.sh 提交命令,结果落 bridge/res-*.json
   前置:① Figma 桌面端运行 figmingo 插件(manifest 已修为数字 id,
        C:\Users\woqutech\Desktop\figmingo-plugin\manifest.json);
        ② 若 39220 被残留 MCP 占用,先 taskkill 该 PID 再起本中继(插件 15s 内自动重连)。 */
const WebSocket = require('C:/Users/woqutech/AppData/Roaming/npm/node_modules/figmingo-mcp/node_modules/ws');
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, '..', 'scroll-test', 'bridge');
fs.mkdirSync(DIR, { recursive: true });
for (const f of fs.readdirSync(DIR)) fs.unlinkSync(path.join(DIR, f));

const wss = new WebSocket.Server({ host: '127.0.0.1', port: 39220 }, () => console.log('RELAY_LISTENING'));
let client = null;
wss.on('connection', ws => {
  console.log('PLUGIN_CONNECTED');
  client = ws;
  ws.on('message', data => {
    let msg;
    try { msg = JSON.parse(String(data)); } catch (e) { return; }
    if (msg.type === 'hello') {
      console.log('HELLO file=' + msg.fileName + ' protocol=' + msg.protocol);
      ws.send(JSON.stringify({ type: 'welcome', protocol: 1, serverVersion: 'manual-relay' }));
    } else if (msg.type === 'result') {
      fs.writeFileSync(path.join(DIR, 'res-' + msg.id + '.json'),
        JSON.stringify({ ok: msg.ok, result: msg.result, error: msg.error }));
      console.log('RESULT ' + msg.id + ' ok=' + msg.ok);
    }
  });
  ws.on('close', () => { client = null; console.log('PLUGIN_DISCONNECTED'); });
});

let seq = 0;
setInterval(() => {
  if (!client || client.readyState !== 1) return;
  for (const f of fs.readdirSync(DIR)) {
    if (f.indexOf('cmd-') !== 0) continue;
    const p = path.join(DIR, f);
    let body;
    try { body = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { continue; }
    fs.unlinkSync(p);
    const id = 'r' + (++seq);
    client.send(JSON.stringify({ type: 'command', id, command: body.command, params: body.params || {} }));
    console.log('SENT ' + body.command + ' ' + id);
  }
}, 300);
console.log('RELAY_READY dir=' + DIR);
