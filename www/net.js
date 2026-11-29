/* ФОТОСЛЕД · сеть, рассылка дел, пульт ведущего */
(function(){
"use strict";
if(window.__FSNET)return;window.__FSNET=1;
var F=window.FS;
if(!F){var er=document.getElementById("err");if(er){er.style.display="block";document.getElementById("errMsg").textContent="net.js: в index.html нет строки-моста window.FS";}return;}
var DB=F.D,Q=function(s){return document.querySelector(s)};
var css=document.createElement("style");
css.textContent='#v-squad.on{display:grid;grid-template-columns:minmax(272px,1fr) minmax(272px,1fr);gap:13px;align-items:start}#v-squad .two{grid-template-columns:1fr}#sqL{display:none}[data-act="addp"],[data-act="allin"],[data-act="nonein"],[data-act="switch"],[data-act="delp"]{display:none!important}#netLobby .ncode{font-size:34px;font-weight:900;letter-spacing:10px;color:var(--pk2);text-align:center;background:#fff;border-radius:16px;padding:9px 6px;box-shadow:0 4px 0 var(--sh);margin:9px 0}#netLobby .nstat{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:900;color:var(--mu)}#netLobby .ndot,#netDeliver .ndot{width:11px;height:11px;border-radius:50%;background:var(--lm);box-shadow:0 0 0 3px #E9F9D8;flex:none;animation:npulse 1.8s ease-in-out infinite}#netLobby .ndot.wait,#netDeliver .ndot.wait{background:var(--sun);box-shadow:0 0 0 3px #FFF0C9}#netLobby .ndot.off,#netDeliver .ndot.off{background:#C9BBA6;box-shadow:0 0 0 3px #F0E6D4;animation:none}#netLobby .ndot.bad,#netDeliver .ndot.bad{background:#FF6B6B;box-shadow:0 0 0 3px #FFE0E0;animation:none}@keyframes npulse{50%{box-shadow:0 0 0 6px rgba(139,212,80,.28)}}#netLobby .ncnt{margin-left:auto;font-size:11px;font-weight:900;color:#fff;background:var(--lm);border-radius:10px;padding:3px 9px}#netRoster{max-height:34vh;overflow-y:auto;padding-right:4px;scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#netLobby .nrow{display:flex;gap:8px;flex-wrap:wrap}#netLobby .njoin{display:flex;gap:8px;margin-top:10px;align-items:stretch}#netCode{flex:1;min-width:0;text-align:center;font-size:26px!important;font-weight:900!important;letter-spacing:9px;padding:12px 8px!important;color:var(--pk2)}#netCode::placeholder{font-size:13px;letter-spacing:0;font-weight:800}#netLobby .np{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:16px;background:#fff;box-shadow:0 3px 0 var(--sh);margin-bottom:6px}#netLobby .np.me{background:#FFE9F3;box-shadow:0 3px 0 var(--pk)}#netLobby .np.ld{background:#FFF0C9;box-shadow:0 3px 0 var(--sun)}#netLobby .np.off{opacity:.5}#netLobby .np .nm{font-weight:900;font-size:12.5px}#netLobby .np .s{font-size:9.5px;color:var(--mu)}#netDeliver{background:#FFF3E0;border-radius:18px;padding:11px;margin:0 0 11px;box-shadow:0 4px 0 rgba(180,150,110,.2)}#netDeliver.ok{background:#E9F9D8}#netDeliver.bad{background:#FFE0E0}#netDeliver .nrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.rh i{display:block;font-style:normal;font-size:7.5px;font-weight:800;color:var(--mu);margin-top:2px;line-height:1.15}#hhBtn{margin-left:6px}#hhLegend{font-size:10px;color:var(--mu);font-weight:800;margin:-2px 0 8px}#huntHelp{position:fixed;inset:0;z-index:80;display:none;background:rgba(74,53,32,.55);padding:14px}#huntHelp.on{display:flex;align-items:center;justify-content:center}#hhCard{width:min(96vw,780px);max-height:92dvh;overflow-y:auto;background:var(--pp);border:5px solid #fff;border-radius:26px;padding:16px;box-shadow:0 12px 0 rgba(180,150,110,.35);scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#hhCard::-webkit-scrollbar{width:12px}#hhCard::-webkit-scrollbar-track{background:#FFE9C4;border-radius:10px}#hhCard::-webkit-scrollbar-thumb{background:linear-gradient(var(--pk),var(--pu));border-radius:10px;border:3px solid #FFE9C4}#hhCard h3{font-size:17px;font-weight:900;color:var(--pk2);display:flex;align-items:center;gap:9px;margin-bottom:4px}#hhCard h4{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:var(--mu);margin:14px 0 8px}#hhCard .lead{color:var(--mu);font-size:12px;margin-bottom:10px;line-height:1.5}.hhSteps{display:grid;gap:7px}.hhStep{display:flex;gap:10px;align-items:flex-start;background:#FFF3E0;border-radius:16px;padding:9px 11px}.hhStep b{width:26px;height:26px;border-radius:50%;background:var(--pk);color:#fff;font-size:12px;display:grid;place-items:center;flex:none}.hhStep span{font-size:12px;font-weight:800;line-height:1.4}.hhDemo{display:flex;gap:12px;flex-wrap:wrap;align-items:center;background:linear-gradient(135deg,#DFF7C9,#8FD96A);border-radius:18px;padding:12px;border:4px solid #fff}.hhDemo .d{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.88);border-radius:14px;padding:8px 11px;flex:1;min-width:196px}.hhDemo .d span{font-size:11.5px;font-weight:800;line-height:1.35}.hhGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.hhM{background:#fff;border-radius:16px;padding:9px 11px;box-shadow:0 3px 0 var(--sh)}.hhM b{display:block;font-size:12px;font-weight:900;color:var(--pk2)}.hhM em{font-style:normal;font-size:10.5px;color:var(--mu);font-weight:800;display:block;margin-top:3px;line-height:1.35}.hhM u{text-decoration:none;display:inline-block;margin-top:5px;font-size:10px;font-weight:900;color:#fff;background:var(--lm);border-radius:8px;padding:2px 7px}.hhKeys{display:grid;gap:7px}.hhK{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:14px;padding:8px 10px;box-shadow:0 3px 0 var(--sh)}.hhK i{font-style:normal;font-size:16px;width:30px;text-align:center;flex:none}.hhK span{font-size:11.5px;font-weight:800;line-height:1.4}.hhK span b{color:var(--pk2)}.hhFormula{background:#FFF0C9;border-radius:16px;padding:11px;font-size:12px;font-weight:800;line-height:1.5}.hhFormula code{display:block;margin-top:6px;background:#fff;border-radius:10px;padding:7px 9px;font-size:11px;font-weight:900;color:var(--or2);word-break:break-word}.hhLive{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}.hhLive span{font-size:10.5px;font-weight:900;color:#fff;background:var(--pu);border-radius:10px;padding:4px 9px}.hhWarn{background:#FFE9F3;border-radius:14px;padding:9px 11px;font-size:11.5px;font-weight:800;line-height:1.45;margin-top:9px}@keyframes hhping{0%{transform:scale(.85);opacity:.55}70%{transform:scale(1.25);opacity:0}100%{opacity:0}}.hhBlip{position:relative;width:34px;height:34px;flex:none}.hhBlip i{position:absolute;inset:0;border-radius:50%;animation:hhping 1.6s ease-out infinite}.hhBlip b{position:absolute;left:9px;top:9px;width:16px;height:16px;border-radius:50%}.hhBlip.g i{background:#3E9B4F}.hhBlip.g b{background:#3E9B4F;box-shadow:0 0 0 3px #fff}.hhBlip.p i{background:#FF5FA2}.hhBlip.p b{background:#FF5FA2;box-shadow:0 0 0 3px #fff}.hhBlip.p b:after{content:"✕";position:absolute;inset:0;color:#fff;font-size:10px;font-weight:900;display:grid;place-items:center}@media(max-width:760px){#v-squad.on{grid-template-columns:1fr}#netRoster{max-height:none}}';
document.head.appendChild(css);

var TE=new TextEncoder(),TD=new TextDecoder();
var BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
var N={ws:null,state:"off",room:"",host:false,me:"",buf:new Uint8Array(0),broker:0,t1:0,t2:0,t3:0,last:0,msg:""};
var DEL={},rep={},pending=false;
function typing(){var a=document.activeElement;if(!a)return false;var t=(a.tagName||"").toLowerCase();return t==="input"||t==="textarea"||a.isContentEditable===true}

function mstr(s){var b=TE.encode(s),a=[b.length>>8,b.length&255],i;for(i=0;i<b.length;i++)a.push(b[i]);return a}
function mlen(n){var a=[],d;do{d=n%128;n=Math.floor(n/128);if(n>0)d|=128;a.push(d)}while(n>0);return a}
function mpk(t,b){var h=[t].concat(mlen(b.length)),u=new Uint8Array(h.length+b.length),i;u.set(h,0);for(i=0;i<b.length;i++)u[h.length+i]=b[i];return u}
function topic(s){return"fs16/r/"+N.room+"/"+s}
function pub(s,o,ret){if(!N.ws||N.state!=="on")return false;try{var p=TE.encode(JSON.stringify(o)),b=mstr(topic(s)),i;for(i=0;i<p.length;i++)b.push(p[i]);N.ws.send(mpk(ret?0x31:0x30,b));return true}catch(e){return false}}
function meP(){return F.BY(N.me)||F.ME()}
function prof(){var p=meP();return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}
function stop(){clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.t1=N.t2=N.t3=0;if(N.ws){try{N.ws.onclose=null;N.ws.close()}catch(e){}}N.ws=null;N.buf=new Uint8Array(0)}
function solo(){var m=F.ME();if(!m)return;DB.players=[m];DB.inGame=[m.id];if(DB.leaderId&&DB.leaderId!==m.id)DB.leaderId=null;DB.hunt=null;F.SAVE()}

function start(code,asHost){
code=String(code||"").replace(/\D/g,"");
if(code.length!==4){F.TS("🔑","Код — 4 цифры");return}
stop();N.room=code;N.host=!!asHost;N.me=DB.activeId;rep={};
if(asHost){solo();DB.missions=DB.missions.filter(function(m){return!!m.scene})}
DB.net={room:code,me:N.me,host:N.host};F.SAVE();open()}
function open(){
N.state="conn";N.msg="Подключаюсь…";lobby();paint();
var ws;try{ws=new WebSocket(BROKERS[N.broker%BROKERS.length],"mqtt")}catch(e){N.state="off";N.msg="Нет сети";lobby();paint();return}
N.ws=ws;ws.binaryType="arraybuffer";
ws.onopen=function(){ws.send(mpk(0x10,mstr("MQTT").concat([4,2,0,60],mstr("fs"+N.me+F.U()))))};
ws.onmessage=function(ev){feed(new Uint8Array(ev.data))};
ws.onerror=function(){};
ws.onclose=function(){if(!N.room)return;N.state="recon";N.msg="Переподключаюсь…";lobby();paint();clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.broker++;setTimeout(function(){if(N.room)open()},1800)}}
function ready(){
N.state="on";N.msg="В сети";N.last=Date.now();
N.ws.send(mpk(0x82,[0,1].concat(mstr(topic("#")),[0])));
clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);
N.t1=setInterval(function(){if(N.ws&&N.state==="on"){try{N.ws.send(new Uint8Array([192,0]))}catch(e){}}},25000);
N.t2=setInterval(function(){if(N.host){prune();broadcast()}else pub("a",{t:"hb",from:N.me,p:prof()});push();sync()},5000);
N.t3=setInterval(function(){if(N.host||!N.last)return;if(Date.now()-N.last>26000){var o=DB.players.filter(function(p){return p.id!==N.me&&Date.now()-(p.seen||0)<45000});if(!o.length){N.host=true;DB.net.host=true;F.TS("👑","Хост пропал — ты теперь хост");broadcast()}}},9000);
if(N.host)broadcast();else pub("a",{t:"join",from:N.me,p:prof()});
push(true);lobby();locks();paint();F.TOP();if(!typing())F.DRAW();F.S.p("ok");F.TS("🌐","Игра "+N.room+" — на связи")}
function feed(ch){
var m=new Uint8Array(N.buf.length+ch.length);m.set(N.buf);m.set(ch,N.buf.length);N.buf=m;
for(;;){if(N.buf.length<2)return;var i=1,mu=1,len=0,b;
for(;;){if(i>=N.buf.length)return;b=N.buf[i++];len+=(b&127)*mu;mu*=128;if(!(b&128))break}
if(N.buf.length<i+len)return;
var t=N.buf[0]>>4,body=N.buf.subarray(i,i+len);N.buf=N.buf.slice(i+len);
if(t===2)ready();
else if(t===3){var tl=(body[0]<<8)|body[1],tp=TD.decode(body.subarray(2,2+tl)),tx=TD.decode(body.subarray(2+tl));if(tx)handle(tp,tx)}}}
function handle(tp,tx){var k=tp.split("/")[3],o;try{o=JSON.parse(tx)}catch(e){return}
if(k==="s"){if(N.host&&o.host!==N.me&&o.ts>(DB.nts||0)){N.host=false;DB.net.host=false}if(!N.host)apply(o)}
else if(k==="m")addMission(o);
else if(k==="a"&&N.host&&o.from!==N.me)action(o)}
function apply(o){
N.last=Date.now();DB.nts=o.ts;
var mine=F.BY(N.me),prev=DB.leaderId,ids={};
(o.ms||[]).forEach(function(x){ids[x]=1;if(DEL[x]&&DEL[x].st!=="sent"){DEL[x].st="sent";F.S.p("ok")}});
DB.players=(o.pl||[]).map(function(p){return{id:p.id,name:p.name,look:Object.assign(F.DL(),p.look),xp:p.xp||0,solved:p.solved||0,created:p.created||0,led:p.led||0,best:p.best||0,clean:0,field:0,badges:[],seen:Date.now()}});
var at=-1,i;for(i=0;i<DB.players.length;i++)if(DB.players[i].id===N.me)at=i;
if(mine){mine.seen=Date.now();if(at>=0)DB.players[at]=mine;else DB.players.push(mine)}
DB.activeId=N.me;DB.inGame=DB.players.map(function(p){return p.id});
DB.leaderId=o.leader;DB.leaderMode=o.mode;DB.hunt=o.hunt;
DB.missions=DB.missions.filter(function(m){return m.scene||ids[m.id]||m.authorId===N.me});
F.SAVE();F.TOP();if(!typing())F.DRAW();if(F.RS)F.RS();lobby();locks();paint();
if(prev!==DB.leaderId&&DB.leaderId){var L=F.BY(DB.leaderId);if(L){F.S.p("crown");F.BU(innerWidth/2,innerHeight/2,110);F.TS("👑","Ведущий: "+F.E(L.name))}}}
function broadcast(){if(!N.host||N.state!=="on")return;
pub("s",{t:"s",host:N.me,ts:Date.now(),pl:DB.players.map(function(p){return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}),leader:DB.leaderId,mode:DB.leaderMode,hunt:DB.hunt,ms:DB.missions.filter(function(m){return!m.scene}).map(function(m){return m.id})},true)}
function action(o){
if(o.t==="join"||o.t==="hb"){var p=F.BY(o.p.id);
if(!p){p={id:o.p.id,name:o.p.name,look:F.DL(),xp:0,solved:0,created:0,led:0,best:0,clean:0,field:0,badges:[],seen:0};DB.players.push(p);F.S.p("ok");F.BU(innerWidth*.3,innerHeight*.4,60);F.TS("🎉",F.E(o.p.name)+" присоединился!")}
p.name=o.p.name;p.look=Object.assign(F.DL(),o.p.look);p.xp=o.p.xp;p.solved=o.p.solved;p.created=o.p.created;p.led=o.p.led;p.best=o.p.best;p.seen=Date.now();
DB.inGame=DB.players.map(function(x){return x.id});
F.SAVE();broadcast();F.TOP();if(!typing())F.DRAW();lobby();locks();paint()}
else if(o.t==="leave"){DB.players=DB.players.filter(function(x){return x.id!==o.from});DB.inGame=DB.players.map(function(x){return x.id});if(DB.leaderId===o.from)DB.leaderId=null;F.SAVE();broadcast();if(!typing())F.DRAW();lobby();paint()}
else if((o.t==="found"||o.t==="gave")&&DB.hunt){var s=DB.hunt.seek.filter(function(x){return x.id===o.from})[0];
if(s){s.st=o.t==="found"?"ok":"no";s.at=Date.now();F.SAVE();broadcast();if(F.RS)F.RS();if(o.t==="found"){F.S.p("win");var w=F.BY(o.from);F.TS("🎉",F.E(w?w.name:"Игрок")+" нашёл место!")}}}
else if(o.t==="mis"){if(addMission(o.m))broadcast()}}
function prune(){var now=Date.now();DB.players=DB.players.filter(function(p){return p.id===N.me||now-(p.seen||0)<120000});DB.inGame=DB.players.map(function(p){return p.id});if(DB.leaderId&&!F.BY(DB.leaderId))DB.leaderId=null}
function addMission(m){if(!m||!m.id)return false;if(DB.missions.some(function(x){return x.id===m.id}))return false;
m.author=m.author||{name:"Друг",look:F.DL()};m.author.look=Object.assign(F.DL(),m.author.look);if(m.author.look.g!=="m")m.author.look.g="f";
m.net=true;DB.missions.unshift(m);F.SAVE();if(!typing())F.DRAW();paint();
F.S.p("ok");F.BU(innerWidth*.7,innerHeight*.35,70);
F.TS("📥","Дело "+F.CN(m)+" от "+F.E(m.author.name)+" — уже на доске!");return true}

function mine(){return DB.missions.filter(function(m){return m.authorId===N.me&&!m.scene})}
function push(force){
mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:N.state==="on"?"wait":"off",n:0}});
if(N.state!=="on"){mine().forEach(function(m){if(DEL[m.id].st!=="sent")DEL[m.id].st="off"});paint();return}
var changed=false;
mine().forEach(function(m){var d=DEL[m.id];
if(d.st==="sent"&&!force)return;if(d.st==="fail"&&!force)return;
d.n++;var ok=pub("m/"+m.id,m,true);
if(!ok){d.st="wait";return}
if(N.host){if(d.st!=="sent")changed=true;d.st="sent";broadcast()}
else{pub("a",{t:"mis",from:N.me,m:m});d.st=d.n>5?"fail":"wait"}});
if(changed){F.S.p("ok");F.BU(innerWidth*.5,innerHeight*.5,60)}
paint()}
function sync(){if(N.state!=="on")return;
Object.keys(DB.prog).forEach(function(k){if(k.indexOf(":"+N.me)<0)return;var pr=DB.prog[k];
if(pr.state==="solved"&&!rep[k]){rep[k]=1;
if(N.host){if(DB.hunt){var s=DB.hunt.seek.filter(function(x){return x.id===N.me})[0];if(s){s.st="ok";s.at=Date.now()}}}else pub("a",{t:"found",from:N.me})}});
if(N.host)broadcast();else pub("a",{t:"hb",from:N.me,p:prof()});F.SAVE()}
function leave(){if(N.state==="on"){pub("a",{t:"leave",from:N.me});if(N.host)pub("s","",true)}
stop();N.room="";N.host=false;N.state="off";DB.net=null;DEL={};solo();F.SAVE();lobby();paint();F.TOP();F.DRAW();locks()}

function locks(){
var on=N.state==="on",host=N.host||!on,L=F.LD();
["sqR","leadB"].forEach(function(id){var box=document.getElementById(id);if(!box)return;
[].forEach.call(box.querySelectorAll("[data-act]"),function(b){var a=b.dataset.act;
if(on&&!host&&(a==="lmode"||a==="roll"||a==="unlead")){b.disabled=true;b.style.opacity=".45"}
if(a==="hunt"&&L&&L.id!==N.me){b.disabled=true;b.style.opacity=".45"}})})}

function paint(){decorateBoard();decorateModal();lobbyCount()}
function tagFor(m){
if(m.authorId!==N.me)return m.net?{t:"🌐 из отряда",bg:"#35B6F5",c:"#fff",k:"net"}:null;
var d=DEL[m.id]||{st:N.state==="on"?"wait":"off"};
if(d.st==="sent")return{t:"📡 у всех",bg:"#8BD450",c:"#fff",k:"sent"};
if(d.st==="wait")return{t:"⏳ отправка",bg:"#FFD84D",c:"#7A5C00",k:"wait"};
if(d.st==="fail")return{t:"⚠️ не ушло",bg:"#FF6B6B",c:"#fff",k:"fail"};
return{t:"📴 локально",bg:"#FFE9C4",c:"#8A7256",k:"off"}}
function decorateBoard(){
var b=document.getElementById("board");if(!b)return;
[].forEach.call(b.querySelectorAll(".case[data-id]"),function(card){
var m=DB.missions.filter(function(x){return x.id===card.dataset.id})[0];if(!m)return;
var info=tagFor(m),meta=card.querySelector(".meta");if(!meta)return;
var old=meta.querySelector("[data-net-tag]");
if(!info){if(old)old.remove();return}
if(old&&old.dataset.k===info.k)return;
if(old)old.remove();
var s=document.createElement("span");s.className="tag";s.setAttribute("data-net-tag","1");s.dataset.k=info.k;
s.style.background=info.bg;s.style.color=info.c;s.textContent=info.t;meta.appendChild(s)})}
function decorateModal(){
var mc=document.getElementById("mc");if(!mc)return;
if(!mc.querySelector('[data-act="shfile"]')){var stray=document.getElementById("netDeliver");if(stray)stray.remove();return}
var m=window.MM;if(!m)return;
var d=DEL[m.id]||{st:N.state==="on"?"wait":"off",n:0};
var on=N.state==="on",cnt=DB.players.length;
var cls=d.st==="sent"?"ok":(d.st==="fail"?"bad":""),dot=d.st==="sent"?"":(d.st==="fail"?" bad":(on?" wait":" off"));
var title,body,btns="";
if(!on){title="📴 Отряд не подключён";body="Дело сохранено только у тебя. Создай сетевую игру — и оно улетит всем сразу. Или отправь файлом через чат.";btns='<button class="btn bg sm" data-nd="create">🌐 Создать игру</button>'}
else if(d.st==="sent"){title="📡 Дело уже у всего отряда";body="Получили "+Math.max(0,cnt-1)+" игрок(ов). Файл ниже — запасной путь для тех, кто без сети."}
else if(d.st==="fail"){title="⚠️ Не доставлено";body="Сеть моргнула. Попробуй ещё раз или отправь файлом.";btns='<button class="btn bo sm" data-nd="retry">↺ Повторить отправку</button>'}
else{title="⏳ Отправляю отряду…";body="Дело уходит всем участникам игры "+N.room+". Файл можно не отправлять."}
var sig=cls+"|"+d.st+"|"+cnt+"|"+N.room;
var box=document.getElementById("netDeliver");
if(!box){box=document.createElement("div");box.id="netDeliver";mc.insertBefore(box,mc.children[1]||null);
box.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-nd]"):null;if(!t)return;F.S.p("tap");
if(t.dataset.nd==="create"){F.CM();F.GO("squad");start(String(Math.floor(1000+Math.random()*9000)),true)}
else{DEL[m.id]={st:"wait",n:0};push(true)}})}
if(box.dataset.sig===sig)return;
box.dataset.sig=sig;box.className=cls;
box.innerHTML='<div class="nstat"><span class="ndot'+dot+'"></span>'+title+'</div><p class="note" style="margin-top:6px">'+body+'</p>'+(btns?'<div class="nrow">'+btns+'</div>':"")}
function lobbyCount(){var e=document.getElementById("netShared");if(e)e.textContent="📡 Моих дел в отряде: "+mine().filter(function(m){return DEL[m.id]&&DEL[m.id].st==="sent"}).length+" из "+mine().length}

function lobby(){
if(typing()){pending=true;return}
var top=document.getElementById("netTop"),list=document.getElementById("netList"),join=document.getElementById("netJoin");
if(!top||!list||!join)return;
var on=N.state==="on",busy=N.state==="conn"||N.state==="recon",host=N.host||!on;
join.style.display=(on||busy)?"none":"block";
var head;
if(on||busy){var dc=on?"":(N.state==="conn"?" wait":" off");
head='<div class="nstat"><span class="ndot'+dc+'"></span>'+N.msg+" · "+(N.host?"ты хост":"подключён")+'<span class="ncnt">'+DB.players.length+'</span></div>'+
'<div class="ncode">'+N.room+'</div>'+
'<div class="nrow"><button class="btn bs sm g2" data-net="copy">📋 Код</button><button class="btn sm g2" data-net="invite">💬 Пригласить</button><button class="btn bw sm" data-net="leave">Выйти</button></div>'}
else{head='<h2 class="sub" style="margin-top:0">🌐 СЕТЕВАЯ ИГРА</h2>'+
'<p class="tn mu">Один телефон — один игрок. Создай игру и дай друзьям код: дела будут приходить всем сами.</p>'+
'<button class="btn big w" data-net="create" style="margin-top:9px">🌐 Создать игру</button>'}
if(top.dataset.sig!==head){top.dataset.sig=head;top.innerHTML=head}
var roster=DB.players.map(function(p){
var online=!on||p.id===N.me||Date.now()-(p.seen||0)<45000;
var isL=DB.leaderId===p.id,cls=(p.id===N.me?" me":"")+(isL?" ld":"")+(online?"":" off");
var act=isL?'<span class="chip on">👑</span>':(host?'<button class="btn bo sm" data-net="lead" data-id="'+p.id+'">👑</button>':"");
return '<div class="np'+cls+'">'+F.AW(p,36)+'<div class="g2"><div class="nm">'+F.E(p.name)+(p.id===N.me?' <span class="tn mu">(ты)</span>':"")+'</div><div class="s">'+F.E(p.xp+" XP")+'</div></div><span class="ndot'+(online?"":" off")+'"></span>'+act+'</div>'}).join("");
var tail=(on||busy)
?'<div class="nrow" style="margin-top:8px"><button class="btn bg sm w" data-net="push">📡 Разослать мои дела</button></div><p class="note" id="netShared"></p>'+
 (DB.players.length<2?'<p class="note">Ждём друзей: «Отряд» → код <b>'+N.room+'</b> → «Войти».</p>':'<p class="note">Новые дела улетают всем автоматически — файл через чат больше не обязателен.</p>')
:'<p class="note">Без сети можно тренироваться одному: назначь себя ведущим 👑 и открой дело «Тренировка».</p>';
var html='<h2 class="sub">'+((on||busy)?"ПРИСОЕДИНИЛИСЬ":"В ОТРЯДЕ")+' · '+DB.players.length+'</h2><div id="netRoster">'+roster+'</div>'+tail;
if(list.dataset.sig!==html){list.dataset.sig=html;list.innerHTML=html}
lobbyCount()}

function codeEl(){return document.getElementById("netCode")}
function setCode(v){var el=codeEl();if(!el)return;el.value=String(v||"").replace(/\D/g,"").slice(0,4);
var e=document.getElementById("netErr");if(e)e.textContent="";
var b=document.getElementById("netGo");if(b)b.style.opacity=el.value.length===4?"1":".6"}
function doJoin(){
var el=codeEl();if(!el)return;
var c=(el.value||"").replace(/\D/g,"");
if(c.length!==4){var e=document.getElementById("netErr");if(e)e.textContent="Нужно 4 цифры";el.focus();return}
var e2=document.getElementById("netErr");if(e2)e2.textContent="";
el.blur();start(c,false)}

function mount(){
var sq=document.getElementById("v-squad");if(!sq)return;
if(!document.getElementById("netLobby")){
var d=document.createElement("div");d.id="netLobby";sq.insertBefore(d,sq.firstChild);
d.innerHTML='<div class="pan"><div id="netTop"></div>'+
'<div id="netJoin"><div class="njoin"><input id="netCode" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Код из 4 цифр" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button class="btn bw sm" data-net="paste" title="Вставить код">📋</button><button class="btn bg" id="netGo" data-net="join">🔑 Войти</button></div><div class="err2" id="netErr"></div></div>'+
'<div id="netList"></div></div>';
var inp=d.querySelector("#netCode");
inp.addEventListener("input",function(){var v=inp.value.replace(/\D/g,"").slice(0,4);if(inp.value!==v)inp.value=v;
var e=document.getElementById("netErr");if(e)e.textContent="";
var b=document.getElementById("netGo");if(b)b.style.opacity=v.length===4?"1":".6"});
inp.addEventListener("keydown",function(e){if(e.key==="Enter"||e.keyCode===13){e.preventDefault();doJoin()}});
inp.addEventListener("focus",function(){pending=true});
inp.addEventListener("blur",function(){setTimeout(refresh,80)});
d.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("#netJoin"))e.stopPropagation()},true);
d.addEventListener("click",function(e){
var t=e.target.closest?e.target.closest("[data-net]"):null;if(!t)return;
e.stopPropagation();
var a=t.dataset.net;F.S.p("tap");
if(a==="create")start(String(Math.floor(1000+Math.random()*9000)),true);
else if(a==="join")doJoin();
else if(a==="paste"){
 if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(x){setCode(x);F.TS("📋","Код вставлен");var el=codeEl();if(el)el.focus()},function(){F.TS("⚠️","Вставь код вручную")});
 else F.TS("⚠️","Вставь код вручную")}
else if(a==="leave")leave();
else if(a==="push"){mine().forEach(function(m){DEL[m.id]={st:"wait",n:0}});push(true);F.TS("📡","Отправляю дела отряду")}
else if(a==="lead"){F.SETL(t.dataset.id);DB.leaderMode="manual";F.SAVE();sync();lobby();locks()}
else if(a==="copy"){if(navigator.clipboard)navigator.clipboard.writeText(N.room).then(function(){F.TS("📋","Код скопирован")}).catch(function(){F.TS("🔑","Код: "+N.room)});else F.TS("🔑","Код: "+N.room)}
else if(a==="invite"){F.TS("🔑","Код игры: "+N.room);F.CHAT()}})}
setCode("");lobby();locks();paint();
var mo=new MutationObserver(function(){if(typing()){pending=true;return}locks();paint();huntUI()});
["sqR","leadB","board","mc","hunt"].forEach(function(id){var el=document.getElementById(id);if(el)mo.observe(el,{childList:true,subtree:true})})}

function refresh(){
if(typing()){pending=true;return}
if(N.state==="on"){push();sync()}else{mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:"off",n:0}})}
paint();lobby();pending=false}

var CAP=["за перехват","серия подряд","промах = −1","каждые 20 с","смена 90 с","10⚡ = подсказка"];
function huntUI(){
var h=document.getElementById("hunt");if(!h||!h.classList.contains("on")){closeHelp();return}
var ph=h.querySelector(".ph");
if(ph&&!ph.querySelector("#hhBtn")){
var b=document.createElement("button");b.id="hhBtn";b.className="ib";b.textContent="❓";b.title="Как управлять пультом";
b.onclick=function(){F.S.p("tap");openHelp()};ph.appendChild(b)}
[].forEach.call(h.querySelectorAll(".rhud .rh"),function(c,i){if(c.querySelector("i")||!CAP[i])return;
var e=document.createElement("i");e.textContent=CAP[i];c.appendChild(e)});
var seek=h.querySelector("#hS");
if(seek&&!h.querySelector("#hhLegend")){
var l=document.createElement("div");l.id="hhLegend";l.textContent="✓ — нашёл место · ✕ — сдался. В сетевой игре отметка приходит сама.";
seek.parentNode.insertBefore(l,seek)}
try{if(!localStorage.getItem("fs_hh_seen")){localStorage.setItem("fs_hh_seen","1");setTimeout(openHelp,400)}}catch(e){}}
var resumeAfter=false;
function ov(){return document.getElementById("rOv")}
function running(){var o=ov();return !!o&&o.style.display==="none"}
function paused(){var o=ov();return !!o&&o.style.display!=="none"&&o.textContent.indexOf("ПАУЗА")>=0}
function pauseBtn(){var h=document.getElementById("hunt");return h?h.querySelector('[data-act="rpause"]'):null}
function closeHelp(){var o=document.getElementById("huntHelp");if(o)o.classList.remove("on");
if(resumeAfter){resumeAfter=false;var b=pauseBtn();if(b&&paused())b.click()}}
function live(id,def){var e=document.getElementById(id);return e?e.textContent:def}
function openHelp(){
var o=document.getElementById("huntHelp");
if(!o){o=document.createElement("div");o.id="huntHelp";document.body.appendChild(o);
o.addEventListener("click",function(e){if(e.target===o||(e.target.closest&&e.target.closest("[data-hh-close]"))){F.S.p("tap");closeHelp()}})}
if(running()){var pb=pauseBtn();if(pb){pb.click();resumeAfter=true}}
var h=DB.hunt||{energy:0,hints:0,score:0,seek:[]};
var found=(h.seek||[]).filter(function(s){return s.st==="ok"}).length;
var est=Math.min(240,Math.floor((h.score||0)/8)+found*30+(h.hints||0)*5+20);
o.innerHTML='<div id="hhCard"><h3>📡 Пульт ведущего<button class="btn bw sm" data-hh-close style="margin-left:auto">✕</button></h3>'+
'<p class="lead">Пока отряд бегает по улице и ищет загаданное место, ведущий не скучает: он ловит сигналы на радаре, копит энергию и выдаёт подсказки. Всё происходит на этом экране.</p>'+
'<h4>Три шага</h4><div class="hhSteps">'+
'<div class="hhStep"><b>1</b><span>Нажми <b>▶ Старт</b> (или «Поехали» на радаре). Появится зелёный огонёк — тапни по нему пальцем.</span></div>'+
'<div class="hhStep"><b>2</b><span>Копи <b>энергию ⚡</b>. Каждые 10⚡ жми «Дать подсказку» и помогай отряду голосом или в чате.</span></div>'+
'<div class="hhStep"><b>3</b><span>Когда все нашли — <b>🏁 Завершить охоту</b> и забрать свой XP.</span></div></div>'+
'<h4>Что ловить на радаре</h4><div class="hhDemo">'+
'<div class="d"><span class="hhBlip g"><i></i><b></b></span><span><b>Зелёный сигнал</b><br>Тапай! +очки, +1⚡, комбо растёт.</span></div>'+
'<div class="d"><span class="hhBlip p"><i></i><b></b></span><span><b>Розовая помеха ✕</b><br>Не трогай! Нажал её или пропустил зелёный — минус жизнь.</span></div></div>'+
'<div class="hhWarn">Кольцо вокруг огонька — его таймер. Кольцо дошло до нуля: зелёный считается промахом, розовый просто исчезает безопасно.</div>'+
'<h4>Показатели сверху</h4><div class="hhGrid">'+
'<div class="hhM"><b>ОЧКИ</b><em>10 × множитель за перехват. Дожил до конца смены — ещё +120.</em><u>сейчас '+live("rSc","0")+'</u></div>'+
'<div class="hhM"><b>КОМБО</b><em>Множитель = 1 + серия÷3. Обнуляется при промахе, помехе и тапе мимо.</em><u>сейчас '+live("rCb","×1")+'</u></div>'+
'<div class="hhM"><b>ЖИЗНИ</b><em>Их 3. Ноль — «Связь пропала», смена обрывается.</em><u>сейчас '+live("rLv","3")+'</u></div>'+
'<div class="hhM"><b>ВОЛНА</b><em>Каждые 20 с сигналы чаще и гаснут быстрее.</em><u>сейчас '+live("rWv","1")+'</u></div>'+
'<div class="hhM"><b>ВРЕМЯ</b><em>Смена — 90 секунд радара. Досидел до конца — бонус.</em><u>осталось '+live("rTm","90")+' с</u></div>'+
'<div class="hhM"><b>ЭНЕРГИЯ ⚡</b><em>+1 за перехват и ещё очки÷12 в конце смены. Тратится на подсказки.</em><u>сейчас '+(h.energy||0)+'⚡</u></div></div>'+
'<h4>Кнопки справа</h4><div class="hhKeys">'+
'<div class="hhK"><i>▶</i><span><b>Старт</b> — запускает смену. <b>⏸ Пауза</b> — замораживает радар и его 90 секунд. <b>↺ Заново</b> — обнуляет очки, жизни и волну текущей смены.</span></div>'+
'<div class="hhK"><i>🎚</i><span><b>Скорость</b>: Спокойно — сигнал раз в 1.5 с, живёт 4.2 с, помех 14%. Обычно — 1.05 с / 3.2 с / 24%. Быстро — 0.72 с / 2.4 с / 34%. Менять можно прямо на ходу.</span></div>'+
'<div class="hhK"><i>📡</i><span><b>Дать подсказку</b> — стоит 10⚡. Счётчик «дано» растёт, каждая подсказка даёт +5 XP в финале.</span></div>'+
'<div class="hhK"><i>✓</i><span><b>Искатели</b>: ✓ — человек нашёл место, ✕ — сдался. В сетевой игре отметка прилетает сама, когда он решает дело на своём телефоне.</span></div>'+
'<div class="hhK"><i>🏁</i><span><b>Завершить охоту</b> — закрывает радар, показывает разбор и выдаёт награду. Закончить можно в любой момент.</span></div>'+
'<div class="hhK"><i>💬</i><span><b>Чат отряда</b> — открывает MAX, чтобы написать подсказку тем, кто далеко.</span></div></div>'+
'<h4>Сколько XP получит ведущий</h4><div class="hhFormula">Считаются очки за все смены этой охоты:<code>XP = очки÷8 + нашли×30 + подсказки×5 + 20, максимум 240</code>'+
'<div class="hhLive"><span>очков '+(h.score||0)+'</span><span>нашли '+found+'</span><span>подсказок '+(h.hints||0)+'</span><span>энергия '+(h.energy||0)+'⚡</span><span>≈ '+est+' XP</span></div></div>'+
'<div class="hhWarn">⏱ Верхний таймер «ОХОТА» идёт от начала охоты и на паузе радара не останавливается. Подсказку ведущий объявляет голосом или в чате — само место не выдаёт, иначе охота закончится.</div>'+
'<div class="row" style="margin-top:12px"><button class="btn bg big w" data-hh-close>Понятно, играем 👑</button></div></div>';
o.classList.add("on")}

document.addEventListener("click",function(e){
var inLobby=e.target.closest&&e.target.closest("#netLobby");
var t=e.target.closest?e.target.closest('[data-act="case"]'):null;
if(t){var m=DB.missions.filter(function(x){return x.id===t.dataset.id})[0];
if(m&&m.authorId===N.me){e.stopPropagation();e.preventDefault();F.TS("🙈","Своё дело искать нельзя — ты его снял!");return}}
if(inLobby)return;
setTimeout(refresh,120)},true);
document.addEventListener("focusout",function(){setTimeout(refresh,90)});
window.addEventListener("beforeunload",function(){try{if(N.state==="on")pub("a",{t:"leave",from:N.me})}catch(e){}});
if(!(DB.net&&DB.net.room))solo();
mount();F.TOP();F.DRAW();huntUI();
if(DB.net&&DB.net.room){N.me=DB.net.me||DB.activeId;start(DB.net.room,!!DB.net.host)}
})();
