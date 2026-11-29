/* ФОТОСЛЕД · фото-охота, сеть, обновления по воздуху */
(function(){
"use strict";
if(window.__FSNET)return;window.__FSNET=1;
var F=window.FS;
if(!F){var er=document.getElementById("err");if(er){er.style.display="block";document.getElementById("errMsg").textContent="net.js: в index.html нет строки-моста window.FS";}return;}
var DB=F.D,Q=function(s){return document.querySelector(s)};
if(!DB.subs)DB.subs=[];
var css=document.createElement("style");
css.textContent='#v-squad.on{display:grid;grid-template-columns:minmax(272px,1fr) minmax(272px,1fr);gap:13px;align-items:start}#v-squad .two{grid-template-columns:1fr}#sqL{display:none}[data-act="addp"],[data-act="allin"],[data-act="nonein"],[data-act="switch"],[data-act="delp"],[data-act="decdice"],.dr{display:none!important}#netLobby .ncode{font-size:34px;font-weight:900;letter-spacing:10px;color:var(--pk2);text-align:center;background:#fff;border-radius:16px;padding:9px 6px;box-shadow:0 4px 0 var(--sh);margin:9px 0}#netLobby .nstat{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:900;color:var(--mu)}#netLobby .ndot{width:11px;height:11px;border-radius:50%;background:var(--lm);box-shadow:0 0 0 3px #E9F9D8;flex:none;animation:npulse 1.8s ease-in-out infinite}#netLobby .ndot.wait{background:var(--sun);box-shadow:0 0 0 3px #FFF0C9}#netLobby .ndot.off{background:#C9BBA6;box-shadow:0 0 0 3px #F0E6D4;animation:none}@keyframes npulse{50%{box-shadow:0 0 0 6px rgba(139,212,80,.28)}}#netLobby .ncnt{margin-left:auto;font-size:11px;font-weight:900;color:#fff;background:var(--lm);border-radius:10px;padding:3px 9px}#netRoster{max-height:34vh;overflow-y:auto;padding-right:4px;scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#netLobby .nrow{display:flex;gap:8px;flex-wrap:wrap}#netLobby .njoin{display:flex;gap:8px;margin-top:10px;align-items:stretch}#netCode{flex:1;min-width:0;text-align:center;font-size:26px!important;font-weight:900!important;letter-spacing:9px;padding:12px 8px!important;color:var(--pk2)}#netCode::placeholder{font-size:13px;letter-spacing:0;font-weight:800}#netLobby .np{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:16px;background:#fff;box-shadow:0 3px 0 var(--sh);margin-bottom:6px}#netLobby .np.me{background:#FFE9F3;box-shadow:0 3px 0 var(--pk)}#netLobby .np.ld{background:#FFF0C9;box-shadow:0 3px 0 var(--sun)}#netLobby .np.off{opacity:.5}#netLobby .np .nm{font-weight:900;font-size:12.5px}#netLobby .np .s{font-size:9.5px;color:var(--mu)}#labGps{display:flex;align-items:center;gap:8px;background:#FFF0C9;border-radius:16px;padding:9px 11px;margin-top:10px;font-size:11.5px;font-weight:900;color:var(--mu)}#fsSeek,#fsLead,#fsHelp{position:fixed;inset:0;z-index:78;display:none;background:linear-gradient(#9FE4FF,#DFF7C9)}#fsSeek.on,#fsLead.on{display:block}#fsHelp.on{display:flex;align-items:center;justify-content:center;background:rgba(74,53,32,.55);padding:14px;z-index:84}.fsIn{height:100%;overflow-y:auto;padding:12px 15px calc(26px + env(safe-area-inset-bottom));scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}.fsIn::-webkit-scrollbar{width:13px}.fsIn::-webkit-scrollbar-track{background:#FFE9C4;border-radius:10px}.fsIn::-webkit-scrollbar-thumb{background:linear-gradient(var(--pk),var(--pu));border-radius:10px;border:3px solid #FFE9C4}.fsWrap{max-width:1240px;margin:0 auto}.fsHead{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:11px}.fsT{font-size:16px;font-weight:900;color:var(--pk2)}.fsT small{display:block;font-size:10.5px;color:var(--mu);font-weight:800}.fsCols{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(292px,.92fr);gap:13px;align-items:start}.fsPhoto{border:6px solid #fff;border-radius:24px;overflow:hidden;background:#BFE9FF;box-shadow:0 8px 0 rgba(180,150,110,.28);position:relative}.fsPhoto img{width:100%;display:block}.fsPhoto .cap{position:absolute;left:10px;bottom:10px;background:rgba(74,53,32,.72);color:#fff;font-size:10.5px;font-weight:900;padding:5px 10px;border-radius:12px}.fsPair{display:grid;grid-template-columns:1fr 1fr;gap:9px}.fsPair .fsPhoto{border-width:4px;border-radius:18px}.fsLab{text-align:center;font-size:10px;font-weight:900;color:var(--mu);margin-top:5px;text-transform:uppercase;letter-spacing:.8px}.radar{position:relative;display:grid;place-items:center;background:linear-gradient(135deg,#123A32,#0B2620);border:5px solid #fff;border-radius:24px;padding:12px;box-shadow:0 8px 0 rgba(180,150,110,.28)}#fsRadar{width:min(100%,300px);aspect-ratio:1;border-radius:50%;touch-action:none}.radar .off{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:18px;background:rgba(11,38,32,.86);border-radius:20px;color:#DFF7C9}.radar .off b{display:block;font-size:15px;margin-bottom:6px}.radar .off p{font-size:11.5px;opacity:.85;margin-bottom:11px;line-height:1.45}.fsDist{display:flex;align-items:baseline;gap:8px;justify-content:center;margin-top:9px;color:#DFF7C9}.fsDist b{font-size:30px;font-weight:900;color:#8BE83C}.fsDist span{font-size:11px;font-weight:800;opacity:.8}.fsHeat{text-align:center;font-size:13px;font-weight:900;color:#FFD84D;margin-top:3px}.fsHeat.hot{color:#8BE83C}.fsStat{background:#FFF3E0;border-radius:18px;padding:11px;font-size:12px;font-weight:800;line-height:1.5;box-shadow:0 4px 0 rgba(180,150,110,.2)}.fsStat.ok{background:#E9F9D8}.fsStat.no{background:#FFE0E0}.fsStat.wait{background:#FFF0C9}.fsStat b{color:var(--pk2)}.fsSub{background:var(--pp);border:4px solid #fff;border-radius:22px;padding:12px;box-shadow:0 6px 0 rgba(180,150,110,.25);margin-bottom:12px}.fsSub.ok{border-color:var(--lm)}.fsSub.no{border-color:#FF6B6B;opacity:.75}.fsWho{display:flex;align-items:center;gap:9px;margin-bottom:9px}.fsWho .nm{font-size:13px;font-weight:900}.fsWho .s{font-size:10px;color:var(--mu);font-weight:800}.fsBadge{margin-left:auto;font-size:10px;font-weight:900;color:#fff;background:var(--sun);border-radius:10px;padding:4px 9px}.fsBadge.ok{background:var(--lm)}.fsBadge.no{background:#FF6B6B}.fsEmpty{text-align:center;padding:34px 16px;color:var(--mu)}.fsEmpty div{font-size:46px;margin-bottom:8px}.fsHelpCard{width:min(96vw,780px);max-height:92dvh;overflow-y:auto;background:var(--pp);border:5px solid #fff;border-radius:26px;padding:16px;box-shadow:0 12px 0 rgba(180,150,110,.35);scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}.fsHelpCard::-webkit-scrollbar{width:12px}.fsHelpCard::-webkit-scrollbar-track{background:#FFE9C4;border-radius:10px}.fsHelpCard::-webkit-scrollbar-thumb{background:linear-gradient(var(--pk),var(--pu));border-radius:10px;border:3px solid #FFE9C4}.fsHelpCard h3{font-size:17px;font-weight:900;color:var(--pk2);display:flex;align-items:center;gap:9px;margin-bottom:6px}.fsHelpCard h4{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:var(--mu);margin:14px 0 8px}.fsHelpCard p{font-size:12.5px;line-height:1.5;color:var(--mu)}.hhSteps{display:grid;gap:7px}.hhStep{display:flex;gap:10px;align-items:flex-start;background:#FFF3E0;border-radius:16px;padding:9px 11px}.hhStep b{width:26px;height:26px;border-radius:50%;background:var(--pk);color:#fff;font-size:12px;display:grid;place-items:center;flex:none}.hhStep span{font-size:12px;font-weight:800;line-height:1.4}.hhGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.hhM{background:#fff;border-radius:16px;padding:9px 11px;box-shadow:0 3px 0 var(--sh)}.hhM b{display:block;font-size:12px;font-weight:900;color:var(--pk2)}.hhM em{font-style:normal;font-size:10.5px;color:var(--mu);font-weight:800;display:block;margin-top:3px;line-height:1.35}.nb{position:relative}.navdot{position:absolute;top:5px;right:7px;width:9px;height:9px;border-radius:50%;background:var(--pk);box-shadow:0 0 0 3px #FFE9F3;animation:npulse 1.6s ease-in-out infinite}#otaCard .ov{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}#otaCard .ov span{font-size:10px;font-weight:900;color:#fff;background:var(--pu);border-radius:9px;padding:3px 8px}#otaCard .ov span.cur{background:var(--lm)}#otaCard .ov span.new{background:var(--pk)}#otaCard .ov span.off{background:#C9BBA6}#otaSt{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:900;color:var(--mu)}#otaDot{width:11px;height:11px;border-radius:50%;background:#C9BBA6;box-shadow:0 0 0 3px #F0E6D4;flex:none}#otaDot.check{background:var(--sun);box-shadow:0 0 0 3px #FFF0C9;animation:npulse 1.6s ease-in-out infinite}#otaDot.dl{background:var(--s2);box-shadow:0 0 0 3px #DCF2FF;animation:npulse 1.2s ease-in-out infinite}#otaDot.ok{background:var(--lm);box-shadow:0 0 0 3px #E9F9D8}#otaDot.bad{background:#FF6B6B;box-shadow:0 0 0 3px #FFE0E0}#otaTrack{height:14px;border-radius:9px;background:#FFE9C4;border:3px solid #fff;overflow:hidden;margin:9px 0 7px;box-shadow:0 3px 0 var(--sh)}#otaBar{height:100%;width:0;border-radius:7px;background:linear-gradient(90deg,var(--lm),var(--sun),var(--pk));transition:width .18s}#otaNote{font-size:11px;color:var(--mu);font-weight:800;line-height:1.45}#otaCard .orow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}#otaCard .of{margin-top:8px}#otaCard .of label{display:block;font-size:10px;font-weight:900;color:var(--mu);margin-bottom:3px}#otaLog{max-height:106px;overflow-y:auto;background:#FFF3E0;border-radius:14px;padding:8px 10px;font-size:10.5px;line-height:1.6;color:var(--mu);font-weight:800;margin-top:10px;scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#otaLog::-webkit-scrollbar{width:10px}#otaLog::-webkit-scrollbar-track{background:#FFE9C4;border-radius:8px}#otaLog::-webkit-scrollbar-thumb{background:var(--pk);border-radius:8px;border:2px solid #FFE9C4}#otaLog::-webkit-scrollbar-thumb:hover{background:var(--pk2)}#otaLog b{color:var(--ink)}@media(max-width:860px){.fsCols{grid-template-columns:1fr}#v-squad.on{grid-template-columns:1fr}#netRoster{max-height:none}}';
document.head.appendChild(css);

/* ---------- защищённый цикл отрисовки ---------- */
var MO=null,moEls=[],decorBusy=false,decorRaf=0,pending=false;
function typing(){var a=document.activeElement;if(!a)return false;var t=(a.tagName||"").toLowerCase();return t==="input"||t==="textarea"||a.isContentEditable===true}
function paint(){schedule()}
function schedule(){if(decorRaf)return;decorRaf=requestAnimationFrame(function(){decorRaf=0;applyDecor()})}
function applyDecor(){
if(decorBusy)return;
if(typing()){pending=true;return}
decorBusy=true;
if(MO)MO.disconnect();
try{locks();decorateBoard();decorateLab();lobbyCount();otaMount();otaRender()}catch(e){}
if(MO)moEls.forEach(function(el){if(el)try{MO.observe(el,{childList:true,subtree:true})}catch(e){}});
decorBusy=false}

/* ---------- сеть ---------- */
var TE=new TextEncoder(),TD=new TextDecoder();
var BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
var N={ws:null,state:"off",room:"",host:false,me:"",buf:new Uint8Array(0),broker:0,t1:0,t2:0,t3:0,last:0,msg:""};
var DEL={},sentSub={},lastPos=null;
function mstr(s){var b=TE.encode(s),a=[b.length>>8,b.length&255],i;for(i=0;i<b.length;i++)a.push(b[i]);return a}
function mlen(n){var a=[],d;do{d=n%128;n=Math.floor(n/128);if(n>0)d|=128;a.push(d)}while(n>0);return a}
function mpk(t,b){var h=[t].concat(mlen(b.length)),u=new Uint8Array(h.length+b.length),i;u.set(h,0);for(i=0;i<b.length;i++)u[h.length+i]=b[i];return u}
function topic(s){return"fs18/r/"+N.room+"/"+s}
function pub(s,o,ret){if(!N.ws||N.state!=="on")return false;try{var p=TE.encode(JSON.stringify(o)),b=mstr(topic(s)),i;for(i=0;i<p.length;i++)b.push(p[i]);N.ws.send(mpk(ret?0x31:0x30,b));return true}catch(e){return false}}
function prof(){var p=F.BY(N.me)||F.ME();return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}
function stop(){clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.t1=N.t2=N.t3=0;if(N.ws){try{N.ws.onclose=null;N.ws.close()}catch(e){}}N.ws=null;N.buf=new Uint8Array(0)}
function solo(){var m=F.ME();if(!m)return;DB.players=[m];DB.inGame=[m.id];if(DB.leaderId&&DB.leaderId!==m.id)DB.leaderId=null;F.SAVE()}
function start(code,asHost){code=String(code||"").replace(/\D/g,"");if(code.length!==4){F.TS("🔑","Код — 4 цифры");return}
stop();N.room=code;N.host=!!asHost;N.me=DB.activeId;
if(asHost){solo();DB.missions=DB.missions.filter(function(m){return!!m.scene});DB.subs=[]}
DB.net={room:code,me:N.me,host:N.host};F.SAVE();open()}
function open(){N.state="conn";N.msg="Подключаюсь…";lobby();schedule();
var ws;try{ws=new WebSocket(BROKERS[N.broker%BROKERS.length],"mqtt")}catch(e){N.state="off";N.msg="Нет сети";lobby();schedule();return}
N.ws=ws;ws.binaryType="arraybuffer";
ws.onopen=function(){ws.send(mpk(0x10,mstr("MQTT").concat([4,2,0,60],mstr("fs"+N.me+F.U()))))};
ws.onmessage=function(ev){feed(new Uint8Array(ev.data))};ws.onerror=function(){};
ws.onclose=function(){if(!N.room)return;N.state="recon";N.msg="Переподключаюсь…";lobby();schedule();clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.broker++;setTimeout(function(){if(N.room)open()},1800)}}
function ready(){N.state="on";N.msg="В сети";N.last=Date.now();
N.ws.send(mpk(0x82,[0,1].concat(mstr(topic("#")),[0])));
clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);
N.t1=setInterval(function(){if(N.ws&&N.state==="on"){try{N.ws.send(new Uint8Array([192,0]))}catch(e){}}},25000);
N.t2=setInterval(function(){if(N.host){prune();broadcast()}else pub("a",{t:"hb",from:N.me,p:prof()});push()},5000);
N.t3=setInterval(function(){if(N.host||!N.last)return;if(Date.now()-N.last>26000){var o=DB.players.filter(function(p){return p.id!==N.me&&Date.now()-(p.seen||0)<45000});if(!o.length){N.host=true;DB.net.host=true;F.TS("👑","Хост пропал — ты теперь хост");broadcast()}}},9000);
if(N.host)broadcast();else pub("a",{t:"join",from:N.me,p:prof()});
push(true);lobby();F.TOP();if(!typing())F.DRAW();schedule();F.S.p("ok");F.TS("🌐","Игра "+N.room+" — на связи")}
function feed(ch){var m=new Uint8Array(N.buf.length+ch.length);m.set(N.buf);m.set(ch,N.buf.length);N.buf=m;
for(;;){if(N.buf.length<2)return;var i=1,mu=1,len=0,b;
for(;;){if(i>=N.buf.length)return;b=N.buf[i++];len+=(b&127)*mu;mu*=128;if(!(b&128))break}
if(N.buf.length<i+len)return;
var t=N.buf[0]>>4,body=N.buf.subarray(i,i+len);N.buf=N.buf.slice(i+len);
if(t===2)ready();else if(t===3){var tl=(body[0]<<8)|body[1],tp=TD.decode(body.subarray(2,2+tl)),tx=TD.decode(body.subarray(2+tl));if(tx)handle(tp,tx)}}}
function handle(tp,tx){var p=tp.split("/"),k=p[3],o;try{o=JSON.parse(tx)}catch(e){return}
if(k==="s"){if(N.host&&o.host!==N.me&&o.ts>(DB.nts||0)){N.host=false;DB.net.host=false}if(!N.host)apply(o)}
else if(k==="m")addMission(o);
else if(k==="p")gotSub(o);
else if(k==="a"&&N.host&&o.from!==N.me)action(o)}
function apply(o){N.last=Date.now();DB.nts=o.ts;
var mine=F.BY(N.me),prev=DB.leaderId,ids={};
(o.ms||[]).forEach(function(x){ids[x]=1;if(DEL[x]&&DEL[x].st!=="sent")DEL[x].st="sent"});
DB.players=(o.pl||[]).map(function(p){return{id:p.id,name:p.name,look:Object.assign(F.DL(),p.look),xp:p.xp||0,solved:p.solved||0,created:p.created||0,led:p.led||0,best:p.best||0,clean:0,field:0,badges:[],seen:Date.now()}});
var at=-1,i;for(i=0;i<DB.players.length;i++)if(DB.players[i].id===N.me)at=i;
if(mine){mine.seen=Date.now();if(at>=0)DB.players[at]=mine;else DB.players.push(mine)}
DB.activeId=N.me;DB.inGame=DB.players.map(function(p){return p.id});
DB.leaderId=o.leader;DB.leaderMode=o.mode;
DB.missions=DB.missions.filter(function(m){return m.scene||ids[m.id]||m.authorId===N.me});
mergeSubs(o.sb);F.SAVE();F.TOP();if(!typing())F.DRAW();lobby();schedule();seekSync();
if(prev!==DB.leaderId&&DB.leaderId){var L=F.BY(DB.leaderId);if(L){F.S.p("crown");F.BU(innerWidth/2,innerHeight/2,110);F.TS("👑","Ведущий: "+F.E(L.name))}}}
function broadcast(){if(!N.host||N.state!=="on")return;
pub("s",{t:"s",host:N.me,ts:Date.now(),pl:DB.players.map(function(p){return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}),leader:DB.leaderId,mode:DB.leaderMode,ms:DB.missions.filter(function(m){return!m.scene}).map(function(m){return m.id}),sb:DB.subs.map(function(s){return{id:s.id,mid:s.mid,from:s.from,at:s.at,st:s.st,by:s.by||"",vt:s.vt||0}})},true)}
function action(o){
if(o.t==="join"||o.t==="hb"){var p=F.BY(o.p.id);
if(!p){p={id:o.p.id,name:o.p.name,look:F.DL(),xp:0,solved:0,created:0,led:0,best:0,clean:0,field:0,badges:[],seen:0};DB.players.push(p);F.S.p("ok");F.BU(innerWidth*.3,innerHeight*.4,60);F.TS("🎉",F.E(o.p.name)+" присоединился!")}
p.name=o.p.name;p.look=Object.assign(F.DL(),o.p.look);p.xp=o.p.xp;p.solved=o.p.solved;p.created=o.p.created;p.led=o.p.led;p.best=o.p.best;p.seen=Date.now();
DB.inGame=DB.players.map(function(x){return x.id});F.SAVE();broadcast();F.TOP();if(!typing())F.DRAW();lobby();schedule()}
else if(o.t==="leave"){DB.players=DB.players.filter(function(x){return x.id!==o.from});DB.inGame=DB.players.map(function(x){return x.id});if(DB.leaderId===o.from)DB.leaderId=null;F.SAVE();broadcast();if(!typing())F.DRAW();lobby();schedule()}
else if(o.t==="mis"){if(addMission(o.m))broadcast()}
else if(o.t==="sub"){if(indexSub(o.s))broadcast()}
else if(o.t==="ver"){var s=DB.subs.filter(function(x){return x.id===o.id})[0];
if(s&&s.st==="wait"){s.st=o.ok?"ok":"no";s.by=o.from;s.vt=Date.now();F.SAVE();broadcast();schedule();leadSync();F.TS(o.ok?"✅":"↩️","Вердикт отправлен игроку")}}}
function prune(){var now=Date.now();DB.players=DB.players.filter(function(p){return p.id===N.me||now-(p.seen||0)<120000});DB.inGame=DB.players.map(function(p){return p.id});if(DB.leaderId&&!F.BY(DB.leaderId))DB.leaderId=null}
function addMission(m){if(!m||!m.id)return false;if(DB.missions.some(function(x){return x.id===m.id}))return false;
m.author=m.author||{name:"Друг",look:F.DL()};m.author.look=Object.assign(F.DL(),m.author.look);if(m.author.look.g!=="m")m.author.look.g="f";
m.net=true;DB.missions.unshift(m);F.SAVE();if(!typing())F.DRAW();schedule();
F.S.p("ok");F.BU(innerWidth*.7,innerHeight*.35,70);F.TS("📥","Новое место "+F.CN(m)+" от "+F.E(m.author.name));return true}
function mine(){return DB.missions.filter(function(m){return m.authorId===N.me&&!m.scene})}
function push(force){
mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:N.state==="on"?"wait":"off",n:0}});
if(N.state!=="on"){mine().forEach(function(m){if(DEL[m.id].st!=="sent")DEL[m.id].st="off"});schedule();return}
var ch=false;
mine().forEach(function(m){var d=DEL[m.id];if((d.st==="sent"||d.st==="fail")&&!force)return;d.n++;
if(!pub("m/"+m.id,m,true)){d.st="wait";return}
if(N.host){if(d.st!=="sent")ch=true;d.st="sent";broadcast()}else{pub("a",{t:"mis",from:N.me,m:m});d.st=d.n>5?"fail":"wait"}});
DB.subs.forEach(function(s){if(s.from===N.me&&!sentSub[s.id]&&getImg(s.id)){if(pub("p/"+s.id,{id:s.id,mid:s.mid,from:s.from,at:s.at,img:getImg(s.id)},true)){sentSub[s.id]=1;if(!N.host)pub("a",{t:"sub",from:N.me,s:{id:s.id,mid:s.mid,from:s.from,at:s.at}})}}});
if(ch){F.S.p("ok");F.BU(innerWidth*.5,innerHeight*.5,60)}schedule()}
function leave(){if(N.state==="on"){pub("a",{t:"leave",from:N.me});if(N.host)pub("s","",true)}
stop();N.room="";N.host=false;N.state="off";DB.net=null;DEL={};solo();F.SAVE();lobby();F.TOP();F.DRAW();schedule()}

/* ---------- фото ---------- */
function idx(){try{return JSON.parse(localStorage.getItem("fs_img_idx")||"[]")}catch(e){return[]}}
function getImg(id){try{return localStorage.getItem("fs_img_"+id)||""}catch(e){return""}}
function putImg(id,data){var l=idx();try{localStorage.setItem("fs_img_"+id,data);l.push(id);
while(l.length>14){var old=l.shift();localStorage.removeItem("fs_img_"+old)}
localStorage.setItem("fs_img_idx",JSON.stringify(l))}catch(e){
while(l.length>2){var o=l.shift();try{localStorage.removeItem("fs_img_"+o)}catch(x){}}
try{localStorage.setItem("fs_img_"+id,data);l.push(id);localStorage.setItem("fs_img_idx",JSON.stringify(l))}catch(x){F.TS("💾","Мало памяти — фото не сохранено")}}}
function indexSub(s){if(!s||!s.id)return false;if(DB.subs.some(function(x){return x.id===s.id}))return false;
DB.subs.push({id:s.id,mid:s.mid,from:s.from,at:s.at,st:"wait",by:"",vt:0});F.SAVE();
var m=DB.missions.filter(function(x){return x.id===s.mid})[0];
if(m&&m.authorId===N.me){F.S.p("ok");F.BU(innerWidth*.6,innerHeight*.4,60);var w=F.BY(s.from);F.TS("📸",(w?F.E(w.name):"Игрок")+" прислал фото на проверку!")}
schedule();leadSync();return true}
function gotSub(o){if(!o||!o.id)return;if(o.img)putImg(o.id,o.img);sentSub[o.id]=1;
if(indexSub(o)&&N.host)broadcast();else{schedule();leadSync()}}
function mergeSubs(list){if(!list)return;var changed=false;
list.forEach(function(s){var e=DB.subs.filter(function(x){return x.id===s.id})[0];
if(!e){DB.subs.push({id:s.id,mid:s.mid,from:s.from,at:s.at,st:s.st,by:s.by||"",vt:s.vt||0});changed=true;return}
if(e.st!==s.st){e.st=s.st;e.by=s.by;e.vt=s.vt;changed=true;if(e.from===N.me&&s.st!=="wait")verdict(e)}});
if(changed){F.SAVE();schedule();leadSync();seekSync()}}
function verdict(s){if(s.aw)return;s.aw=true;
var m=DB.missions.filter(function(x){return x.id===s.mid})[0],p=F.BY(N.me);if(!m||!p)return;
if(s.st==="ok"){var before=F.SN(p),xp=F.BX2(m);p.xp+=xp;p.solved++;p.best=Math.max(p.best,xp);
F.BG(p,"first");F.BG(p,"field");F.CH(p,before);
DB.prog[m.id+":"+p.id]={state:"solved",res:{fin:xp}};
F.S.p("win");F.BU(innerWidth/2,innerHeight/2,150);F.TS("🏆","Ведущий подтвердил! +"+xp+" XP");
if(SK&&SK.m.id===m.id){SK.phase="ok";renderSeek()}}
else{F.S.p("no");F.TS("↩️","Ведущий: не то место или ракурс. Попробуй ещё");
if(SK&&SK.m.id===m.id){SK.phase="no";renderSeek()}}
F.SAVE();F.TOP();if(!typing())F.DRAW();
if(N.host)broadcast();else pub("a",{t:"hb",from:N.me,p:prof()})}

/* ---------- гео ---------- */
function dist(a,b,c,d){var r=function(v){return v*Math.PI/180},x=r(c-a),y=r(d-b);
var h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(r(a))*Math.cos(r(c))*Math.sin(y/2)*Math.sin(y/2);return 12742000*Math.asin(Math.sqrt(h))}
function bear(a,b,c,d){var r=function(v){return v*Math.PI/180},y=Math.sin(r(d-b))*Math.cos(r(c));
var x=Math.cos(r(a))*Math.sin(r(c))-Math.sin(r(a))*Math.cos(r(c))*Math.cos(r(d-b));return(Math.atan2(y,x)*180/Math.PI+360)%360}
function grab(cb){if(!navigator.geolocation){F.TS("📍","GPS недоступен");return}
navigator.geolocation.getCurrentPosition(function(p){lastPos={lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy)};if(cb)cb(lastPos)},function(){F.TS("📍","GPS не ответил")},{enableHighAccuracy:true,timeout:9000})}

/* ---------- искатель ---------- */
var SK=null;
function srcOf(m){if(m.img)return m.img;var el=document.querySelector('[data-th="'+m.id+'"] img');return el?el.src:""}
function openSeek(m){
if(SK)closeSeek();
var s=DB.subs.filter(function(x){return x.mid===m.id&&x.from===N.me}).sort(function(a,b){return b.at-a.at})[0];
SK={m:m,sub:s||null,phase:s?(s.st==="ok"?"ok":s.st==="no"?"no":"wait"):"look",radar:false,watch:0,raf:0,pos:null,d:null,brg:0,range:100,shot:"",near:false};
Q("#fsSeek").classList.add("on");renderSeek();F.S.p("tap")}
function closeSeek(){if(!SK)return;stopRadar();SK=null;Q("#fsSeek").classList.remove("on");Q("#fsSeek").innerHTML="";F.TOP();if(!typing())F.DRAW();schedule()}
function stopRadar(){if(!SK)return;if(SK.watch){try{navigator.geolocation.clearWatch(SK.watch)}catch(e){}SK.watch=0}
if(SK.raf){cancelAnimationFrame(SK.raf);SK.raf=0}}
function renderSeek(){
if(!SK)return;var m=SK.m,src=srcOf(m),ph=SK.phase,r=F.BX2(m);
var head='<div class="fsHead"><button class="bk" data-fs="close">←</button><div class="fsT">МЕСТО '+F.CN(m)+'<small>загадал '+F.E(m.author.name)+' · награда '+r+' XP</small></div><button class="ib" data-fs="help" style="margin-left:auto">❓</button></div>';
var left='<div class="fsPhoto">'+(src?'<img src="'+src+'" alt="место">':'<div style="padding:40px;text-align:center">🖼</div>')+'<div class="cap">Сними с этого же ракурса</div></div>';
var right="";
if(ph==="look"){right='<div class="fsStat"><b>Как играть.</b> Узнай место по фото. Дойди до него, встань примерно там же и сними так, чтобы кадр совпал. Отправь фото ведущему — он подтвердит.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bg big w" data-fs="shot">📸 Я на месте — снять фото</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bs w" data-fs="radar">'+(m.gps?"🛰 Не узнаю место — включить радар":"🛰 Радар недоступен: ведущий не отметил точку")+'</button></div>'+
(m.gps?'<p class="note">Радар покажет мигающую точку снимка и расстояние до неё в реальном времени.</p>':"")}
else if(ph==="shot"){right='<div class="fsStat wait"><b>Проверь кадр.</b> Слева загаданное место, справа твой снимок. Совпадают ракурс и детали?</div>'+
'<div class="row" style="margin-top:10px"><button class="btn big w" data-fs="send">📤 Отправить ведущему</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bw sm g2" data-fs="shot">↺ Переснять</button><button class="btn bw sm g2" data-fs="look">← К фото места</button></div>'}
else if(ph==="wait"){right='<div class="fsStat wait"><b>⏳ У ведущего на проверке.</b> Фото отправлено '+new Date(SK.sub.at).toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+'. Как только он посмотрит — придёт ответ.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bw w" data-fs="close">Пока искать другие места</button></div>'}
else if(ph==="ok"){right='<div class="fsStat ok"><b>🏆 Подтверждено!</b> Ведущий принял твой кадр. Место «'+F.E(m.ans)+'» засчитано, +'+r+' XP.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bg big w" data-fs="close">К другим местам →</button></div>'}
else{right='<div class="fsStat no"><b>↩️ Ведущий не принял кадр.</b> Скорее всего другой ракурс или не то место. Подойди ближе и сними ещё раз.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn big w" data-fs="shot">📸 Снять заново</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bs sm g2" data-fs="radar">🛰 Радар</button><button class="btn bw sm g2" data-fs="close">Выйти</button></div>'}
var shotBlock=(ph==="shot"&&SK.shot)?'<div class="fsPair" style="margin-top:11px"><div><div class="fsPhoto"><img src="'+src+'"></div><div class="fsLab">загадано</div></div><div><div class="fsPhoto"><img src="'+SK.shot+'"></div><div class="fsLab">твой кадр</div></div></div>':"";
var sentBlock=(ph==="wait"||ph==="ok"||ph==="no")&&SK.sub&&getImg(SK.sub.id)?'<div class="fsPair" style="margin-top:11px"><div><div class="fsPhoto"><img src="'+src+'"></div><div class="fsLab">загадано</div></div><div><div class="fsPhoto"><img src="'+getImg(SK.sub.id)+'"></div><div class="fsLab">отправлено</div></div></div>':"";
var radarBlock=SK.radar?'<div class="radar" style="margin-top:11px"><canvas id="fsRadar" width="320" height="320"></canvas>'+
(SK.pos?"":'<div class="off"><div><b>🛰 Ловлю спутники…</b><p>Выйди на улицу и разреши геолокацию. Точка появится, как только телефон поймёт, где ты.</p><button class="btn bs sm" data-fs="radar">↻ Повторить</button></div></div>')+
'</div><div class="fsDist"><b id="fsD">—</b><span>метров до точки</span></div><div class="fsHeat" id="fsH">ищем сигнал…</div>':"";
Q("#fsSeek").innerHTML='<div class="fsIn"><div class="fsWrap">'+head+'<div class="fsCols"><div>'+left+shotBlock+sentBlock+'</div><div>'+right+radarBlock+'</div></div></div></div>';
if(SK.radar)startLoop()}
function startLoop(){if(!SK||SK.raf)return;var t0=performance.now();
function step(t){if(!SK||!SK.radar){if(SK)SK.raf=0;return}drawRadar(t-t0);SK.raf=requestAnimationFrame(step)}
SK.raf=requestAnimationFrame(step)}
function enableRadar(){
if(!SK)return;var m=SK.m;
if(!m.gps){F.TS("📍","Ведущий не отметил точку для этого места");return}
SK.radar=true;renderSeek();
if(!navigator.geolocation){F.TS("📍","GPS недоступен на этом устройстве");return}
if(SK.watch)navigator.geolocation.clearWatch(SK.watch);
SK.watch=navigator.geolocation.watchPosition(function(p){
if(!SK)return;SK.pos={lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy)};
SK.d=dist(SK.pos.lat,SK.pos.lng,m.gps.lat,m.gps.lng);SK.brg=bear(SK.pos.lat,SK.pos.lng,m.gps.lat,m.gps.lng);
var near=Math.max(m.gps.r||25,15);
if(SK.d<=near&&!SK.near){SK.near=true;F.S.p("ok");F.BU(innerWidth*.7,innerHeight*.5,70);F.TS("🔥","Ты на месте! Снимай с того же ракурса")}
if(SK.d>near*1.6)SK.near=false},function(e){if(!SK)return;
var o=Q("#fsSeek .radar .off");if(o)o.innerHTML='<div><b>🛰 Нет сигнала</b><p>'+(e&&e.code===1?"Доступ к геолокации запрещён":"Спутники не отвечают")+'. Проверь разрешения и выйди на открытое место.</p><button class="btn bs sm" data-fs="radar">↻ Повторить</button></div>'},
{enableHighAccuracy:true,maximumAge:1500,timeout:20000})}
function drawRadar(t){
var c=Q("#fsRadar");if(!c||!SK)return;var x=c.getContext("2d"),W=320,cx=160,cy=160,R=148;
x.clearRect(0,0,W,W);
var g=x.createRadialGradient(cx,cy,8,cx,cy,R);g.addColorStop(0,"#1B5C4A");g.addColorStop(1,"#08201B");
x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
var d=SK.d,range=d?Math.max(30,Math.ceil(d*1.35/10)*10):100;SK.range+=(range-SK.range)*.12;
x.strokeStyle="rgba(139,232,60,.22)";x.lineWidth=1.5;
for(var i=1;i<=4;i++){x.beginPath();x.arc(cx,cy,R*i/4,0,7);x.stroke()}
x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
x.save();x.translate(cx,cy);x.rotate(t/1400);
var sg=x.createLinearGradient(0,0,R,0);sg.addColorStop(0,"rgba(139,232,60,.30)");sg.addColorStop(1,"rgba(139,232,60,0)");
x.fillStyle=sg;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,-.55,0);x.closePath();x.fill();x.restore();
x.fillStyle="rgba(223,247,201,.75)";x.font="900 11px system-ui";x.textAlign="center";x.fillText("С",cx,cy-R+14);
x.font="800 9px system-ui";x.fillStyle="rgba(223,247,201,.5)";x.fillText(Math.round(SK.range)+" м",cx+R-24,cy-6);
if(SK.pos&&d!=null){
var rad=SK.brg*Math.PI/180,px=cx+Math.sin(rad)*(d/SK.range)*R,py=cy-Math.cos(rad)*(d/SK.range)*R;
var dd=Math.hypot(px-cx,py-cy);if(dd>R-12){px=cx+(px-cx)/dd*(R-12);py=cy+(py-cy)/dd*(R-12)}
var pulse=.55+.45*Math.sin(t/220);
x.globalAlpha=.30*pulse;x.fillStyle="#FFD84D";x.beginPath();x.arc(px,py,22+8*pulse,0,7);x.fill();
x.globalAlpha=1;x.fillStyle="#FFD84D";x.beginPath();x.arc(px,py,8,0,7);x.fill();
x.strokeStyle="#fff";x.lineWidth=2.5;x.beginPath();x.arc(px,py,13,0,7);x.stroke();
x.strokeStyle="rgba(255,216,77,.55)";x.lineWidth=2;x.setLineDash([5,6]);
x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.stroke();x.setLineDash([]);
x.fillStyle="rgba(53,182,245,.18)";x.beginPath();x.arc(cx,cy,Math.max(10,Math.min(R*.4,(SK.pos.acc/SK.range)*R)),0,7);x.fill()}
x.fillStyle="#35B6F5";x.beginPath();x.arc(cx,cy,8,0,7);x.fill();
x.strokeStyle="#fff";x.lineWidth=3;x.beginPath();x.arc(cx,cy,8,0,7);x.stroke();
var de=Q("#fsD"),he=Q("#fsH");
if(de)de.textContent=SK.d!=null?(SK.d<1000?Math.round(SK.d):(SK.d/1000).toFixed(2)+"к"):"—";
if(he){var near=Math.max((SK.m.gps&&SK.m.gps.r)||25,15),txt="ищем сигнал…",hot=false;
if(SK.d!=null){if(SK.d<=near){txt="🔥 ТЫ НА МЕСТЕ — снимай!";hot=true}
else if(SK.d<=near*2.5)txt="🔥 очень горячо";
else if(SK.d<=near*6)txt="🌡 тепло · точность ±"+SK.pos.acc+" м";
else if(SK.d<=near*15)txt="🧊 прохладно · точность ±"+SK.pos.acc+" м";
else txt="❄️ далеко · точность ±"+SK.pos.acc+" м"}
he.textContent=txt;he.className="fsHeat"+(hot?" hot":"")}}
function takeShot(){var i=document.createElement("input");i.type="file";i.accept="image/*";i.capture="environment";
i.onchange=function(){var f=i.files[0];if(!f)return;var rd=new FileReader();
rd.onload=function(){var im=new Image();im.onload=function(){
var c=document.createElement("canvas"),s=Math.min(1,620/Math.max(im.width,im.height));
c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
c.getContext("2d").drawImage(im,0,0,c.width,c.height);
SK.shot=c.toDataURL("image/jpeg",.6);SK.phase="shot";F.S.p("shot");renderSeek()};im.src=String(rd.result)};
rd.readAsDataURL(f)};i.click()}
function sendShot(){
if(!SK||!SK.shot)return;var m=SK.m,me=N.me;
var s={id:F.U()+F.U(),mid:m.id,from:me,at:Date.now(),st:"wait",by:"",vt:0};
putImg(s.id,SK.shot);DB.subs.push(s);SK.sub=s;F.SAVE();
if(!m.authorId){s.st="ok";s.by=me;s.vt=Date.now();s.aw=false;verdict(s);SK.phase="ok";renderSeek();schedule();return}
if(N.state==="on"){if(pub("p/"+s.id,{id:s.id,mid:s.mid,from:s.from,at:s.at,img:SK.shot},true)){sentSub[s.id]=1;
if(N.host)broadcast();else pub("a",{t:"sub",from:me,s:{id:s.id,mid:s.mid,from:s.from,at:s.at}})}
SK.phase="wait";F.S.p("ok");F.TS("📤","Фото у ведущего на проверке")}
else{SK.phase="wait";F.TS("📴","Нет сети — фото отправится, когда связь вернётся")}
renderSeek();schedule()}
function seekSync(){if(!SK)return;var s=DB.subs.filter(function(x){return x.mid===SK.m.id&&x.from===N.me}).sort(function(a,b){return b.at-a.at})[0];
if(!s)return;SK.sub=s;var ph=s.st==="ok"?"ok":s.st==="no"?"no":"wait";
if(SK.phase!==ph&&SK.phase!=="shot"){SK.phase=ph;renderSeek()}}

/* ---------- проверка у ведущего ---------- */
var LD_OPEN=false;
function mySubs(){var ids={};DB.missions.forEach(function(m){if(m.authorId===N.me)ids[m.id]=1});
return DB.subs.filter(function(s){return ids[s.mid]}).sort(function(a,b){return (a.st==="wait"?0:1)-(b.st==="wait"?0:1)||b.at-a.at})}
function waitN(){return mySubs().filter(function(s){return s.st==="wait"}).length}
function openLead(){LD_OPEN=true;Q("#fsLead").classList.add("on");renderLead();F.S.p("tap")}
function closeLead(){LD_OPEN=false;Q("#fsLead").classList.remove("on");Q("#fsLead").innerHTML="";F.TOP();if(!typing())F.DRAW();schedule()}
function leadSync(){if(LD_OPEN)renderLead();schedule()}
function renderLead(){
if(!LD_OPEN)return;var list=mySubs(),n=waitN();
var body=list.length?list.map(function(s){
var m=DB.missions.filter(function(x){return x.id===s.mid})[0],p=F.BY(s.from),img=getImg(s.id),src=m?srcOf(m):"";
var badge=s.st==="wait"?'<span class="fsBadge">ждёт решения</span>':s.st==="ok"?'<span class="fsBadge ok">принято</span>':'<span class="fsBadge no">отклонено</span>';
var acts=s.st==="wait"?'<div class="row" style="margin-top:10px"><button class="btn bg g2" data-fs="ok" data-id="'+s.id+'">✅ Это то место</button><button class="btn bw g2" data-fs="no" data-id="'+s.id+'">↩️ Не то</button></div>':'<div class="row" style="margin-top:10px"><button class="btn bw sm" data-fs="undo" data-id="'+s.id+'">↺ Пересмотреть</button></div>';
return '<div class="fsSub '+s.st+'"><div class="fsWho">'+(p?F.AV(p.look,36):'<span class="av">🕵️</span>')+'<div><div class="nm">'+F.E(p?p.name:"Игрок")+'</div><div class="s">место '+F.CN(m||{id:s.mid})+' · '+new Date(s.at).toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+'</div></div>'+badge+'</div>'+
'<div class="fsPair"><div><div class="fsPhoto">'+(src?'<img src="'+src+'">':"")+'</div><div class="fsLab">загадано</div></div>'+
'<div><div class="fsPhoto">'+(img?'<img src="'+img+'">':'<div style="padding:30px;text-align:center;font-size:11px;color:#8A7256">фото грузится…</div>')+'</div><div class="fsLab">кадр игрока</div></div></div>'+acts+'</div>'}).join("")
:'<div class="fsEmpty"><div>📭</div><b>Пока никто не прислал фото</b><p class="note">Загадай место в «Создать», отправь его отряду — и сюда начнут приходить кадры на проверку.</p></div>';
Q("#fsLead").innerHTML='<div class="fsIn"><div class="fsWrap"><div class="fsHead"><button class="bk" data-fs="lclose">←</button>'+
'<div class="fsT">ПРОВЕРКА ФОТО<small>'+(n?"ждут решения: "+n:"всё разобрано")+' · ты ведущий</small></div>'+
'<button class="ib" data-fs="help" style="margin-left:auto">❓</button></div>'+
'<div class="fsStat" style="margin-bottom:12px"><b>Сравни два кадра.</b> Слева твоё загаданное место, справа снимок игрока. Совпадают место и ракурс — жми «Это то место», игрок сразу получит XP.</div>'+body+'</div></div>'}
function judge(id,ok){
var s=DB.subs.filter(function(x){return x.id===id})[0];if(!s)return;
s.st=ok?"ok":"no";s.by=N.me;s.vt=Date.now();F.SAVE();
if(N.state==="on"){if(N.host)broadcast();else pub("a",{t:"ver",from:N.me,id:id,ok:ok})}
if(s.from===N.me){s.aw=false;verdict(s)}
F.S.p(ok?"win":"no");if(ok)F.BU(innerWidth/2,innerHeight*.4,90);
F.TS(ok?"✅":"↩️",ok?"Кадр принят — игрок получил XP":"Отправлено на пересъёмку");
renderLead();schedule();if(!typing())F.DRAW()}

/* ---------- обновления по воздуху ---------- */
var OCK="fs_ota_cache",OGK="fs_ota_cfg",DEF_OWN="restart30688-ctrl";
var OTA={cfg:{own:DEF_OWN,repo:"Fotosled",br:"main",auto:true},cache:null,remote:null,ready:null,busy:false,st:"idle",msg:"Ещё не проверялось",pct:0,note:"",sig:""};
try{var oc=JSON.parse(localStorage.getItem(OGK));if(oc)Object.assign(OTA.cfg,oc)}catch(e){}
try{var ok2=JSON.parse(localStorage.getItem(OCK));if(ok2&&ok2.game)OTA.cache=ok2}catch(e){}
function otaCfgSave(){try{localStorage.setItem(OGK,JSON.stringify(OTA.cfg))}catch(e){}}
function otaBase(){return"https://raw.githubusercontent.com/"+String(OTA.cfg.own).trim()+"/"+String(OTA.cfg.repo).trim()+"/"+String(OTA.cfg.br).trim()+"/"}
function otaLog(ic,m){var b=Q("#otaLog");if(!b)return;var d=document.createElement("div");
d.innerHTML=ic+" <b>"+new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+"</b> "+m;
b.appendChild(d);while(b.children.length>30)b.firstChild.remove();b.scrollTop=b.scrollHeight}
function otaKb(n){return Math.round(n/1024)+" КБ"}
function otaGet(u,ms){var ac=new AbortController(),t=setTimeout(function(){ac.abort()},ms||9000);
return fetch(u,{signal:ac.signal,cache:"no-store"}).then(function(r){clearTimeout(t);return r},function(e){clearTimeout(t);throw e})}
function otaPull(u,expect,onp){
return otaGet(u,30000).then(function(r){
if(!r.ok)throw new Error("HTTP "+r.status);
var total=expect||+r.headers.get("content-length")||0;
if(!r.body||!r.body.getReader)return r.arrayBuffer().then(function(ab){var b=new Uint8Array(ab);onp(b.length,b.length);return{buf:b,text:TD.decode(b)}});
var rd=r.body.getReader(),ch=[],got=0;
function step(){return rd.read().then(function(s){
if(s.done){var b=new Uint8Array(got),o=0;ch.forEach(function(x){b.set(x,o);o+=x.length});onp(got,total||got);return{buf:b,text:TD.decode(b)}}
ch.push(s.value);got+=s.value.length;onp(got,total);return step()})}
return step()})}
function otaSha(buf){try{return crypto.subtle.digest("SHA-256",buf).then(function(h){
return[].map.call(new Uint8Array(h),function(x){return("0"+x.toString(16)).slice(-2)}).join("")},function(){return""})}catch(e){return Promise.resolve("")}}
function otaSane(h){return typeof h==="string"&&h.indexOf("FSOK")>=0&&h.indexOf("FSOTA")<0&&/<\/html>\s*$/.test(h)}
function otaFile(name,meta,onp,tries){
return otaPull(otaBase()+"www/"+name+"?t="+Date.now(),meta.bytes||0,onp).then(function(res){
if(!otaSane(res.text)&&name==="game.html")throw new Error("файл игры повреждён");
return otaSha(res.buf).then(function(h){
var shaOk=meta.sha256&&h&&h===meta.sha256;
if(!shaOk&&meta.bytes&&res.buf.length!==meta.bytes)
throw new Error("размер не совпал: "+res.buf.length+" из "+meta.bytes+" байт");
return res})})
.catch(function(e){
if(tries>1){otaLog("↻",name+": повтор ("+(4-tries)+"/3)");
return new Promise(function(r){setTimeout(r,900)}).then(function(){return otaFile(name,meta,onp,tries-1)})}
throw e})}
function otaRender(){
if(!Q("#otaCard"))return;
var sig=[OTA.st,OTA.msg,Math.round(OTA.pct*100),OTA.cache?OTA.cache.v:0,OTA.remote?OTA.remote.v:0,!!OTA.ready,OTA.note].join("|");
if(OTA.sig===sig)return;OTA.sig=sig;
var cur=Q("#otaCur"),rem=Q("#otaRem"),src=Q("#otaSrc"),dot=Q("#otaDot"),msg=Q("#otaMsg"),bar=Q("#otaBar"),note=Q("#otaNote"),ap=Q("#otaApply");
if(cur){cur.textContent="стоит "+(OTA.cache?"v"+OTA.cache.v:"встроенная");cur.className=OTA.cache?"cur":"off"}
if(rem){rem.textContent=OTA.remote?("в сети v"+OTA.remote.v):(OTA.st==="bad"?"нет связи":"не проверено");
rem.className=(OTA.remote&&(!OTA.cache||OTA.remote.v>OTA.cache.v))?"new":(OTA.remote?"":"off")}
if(src)src.textContent=OTA.ready?"готово к установке":(OTA.cache?"из кэша":"из APK");
if(dot)dot.className=OTA.st==="idle"?"":OTA.st;
if(msg)msg.textContent=OTA.msg;
if(bar)bar.style.width=Math.round(OTA.pct*100)+"%";
if(note)note.textContent=OTA.note||"Обновления приходят из репозитория. Прогресс, отряд и XP не сбрасываются.";
if(ap)ap.disabled=!OTA.ready;
var nav=document.querySelector('.nb[data-v="set"]');
if(nav){var d2=nav.querySelector(".navdot");
if(OTA.ready&&!d2){var s2=document.createElement("span");s2.className="navdot";nav.appendChild(s2)}
if(!OTA.ready&&d2)d2.remove()}}
function otaCheck(force,silent){
if(OTA.busy)return Promise.resolve();
OTA.busy=true;OTA.st="check";OTA.msg="Проверяю обновления…";OTA.pct=0;OTA.ready=null;OTA.sig="";otaRender();
if(!silent)otaLog("🔎",otaBase()+"version.json");
return otaGet(otaBase()+"version.json?t="+Date.now(),8000).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
.then(function(m){
OTA.remote=m;
if(OTA.cache&&m.v<=OTA.cache.v&&!force){OTA.st="ok";OTA.msg="Установлена свежая версия v"+OTA.cache.v;OTA.pct=1;OTA.note=m.note||"";OTA.sig="";otaRender();if(!silent){F.S.p("ok");otaLog("✅","Обновлений нет")}return}
OTA.st="dl";OTA.msg="Скачиваю v"+m.v+"…";OTA.sig="";otaRender();
if(!silent)otaLog("⬇️","Обновление до v"+m.v+(m.note?" · "+m.note:""));
var fg=(m.files&&m.files["game.html"])||{},fn=(m.files&&m.files["net.js"])||{},G=null,Nn="";
return otaFile("game.html",fg,function(a,b){OTA.pct=b?a/b:0;OTA.msg="Скачиваю v"+m.v+" · "+otaKb(a);OTA.sig="";otaRender()},3)
.then(function(res){G=res;
return otaFile("net.js",fn,function(){},3).catch(function(){return{text:"",buf:new Uint8Array(0)}})})
.then(function(res){Nn=res;
var bytes=G.buf.length+Nn.buf.length;
OTA.ready={v:m.v,game:G.text,net:Nn.text,bytes:bytes};OTA.note=m.note||"";OTA.st="ok";OTA.pct=1;
OTA.msg="Готово к установке · v"+m.v+" · "+otaKb(bytes);OTA.sig="";
otaRender();F.S.p("ok");F.BU(innerWidth*.5,innerHeight*.5,80);
otaLog("✅","Скачано v"+m.v+" — нажми «Применить»");
F.TS("🔄","Обновление v"+m.v+" готово",{l:"ПРИМЕНИТЬ",fn:otaApply})})})
.catch(function(e){
var t=e.name==="AbortError"?"сеть не ответила":e.message;
OTA.st="bad";OTA.msg="Не удалось: "+t;OTA.pct=0;OTA.sig="";otaRender();
if(/размер не совпал/.test(t))OTA.note="Манифест устарел. Запусти в GitHub: Actions → OTA manifest → Run workflow.";
if(!silent){F.S.p("no");otaLog("⚠️",t)}})
.then(function(){OTA.busy=false;OTA.sig="";otaRender()})}
function otaApply(){
if(!OTA.ready)return;F.SAVE();
try{localStorage.setItem(OCK,JSON.stringify({v:OTA.ready.v,game:OTA.ready.game,net:OTA.ready.net,bytes:OTA.ready.bytes,at:Date.now()}))}
catch(e){F.TS("💾","Не хватило памяти для обновления");otaLog("⚠️","Кэш переполнен");return}
otaLog("🚀","Запуск v"+OTA.ready.v);F.S.p("ok");
var html=OTA.ready.game,net=OTA.ready.net;
if(net){var re=/<script[^>]*src=["']net\.js["'][^>]*>\s*<\/script>/i;
html=re.test(html)?html.replace(re,"<scr"+"ipt>"+net+"<\/scr"+"ipt>"):html.replace("</body>","<scr"+"ipt>"+net+"<\/scr"+"ipt></body>")}
setTimeout(function(){document.open();document.write(html);document.close()},260)}
function otaReset(){
try{localStorage.removeItem(OCK)}catch(e){}
OTA.cache=null;OTA.ready=null;OTA.remote=null;OTA.st="idle";OTA.pct=0;OTA.msg="Кэш очищен — вернётся встроенная версия";OTA.sig="";
otaRender();otaLog("🗑","Кэш обновления удалён");F.S.p("no");F.TS("↩️","Обновление сброшено");
setTimeout(function(){location.reload()},700)}
function otaMount(){
var grid=document.querySelector("#v-set .setg");if(!grid||Q("#otaCard"))return;
var card=document.createElement("div");card.className="pan sc2";card.id="otaCard";
card.innerHTML='<h3>🔄 ОБНОВЛЕНИЯ ИГРЫ</h3>'+
'<div class="ov"><span id="otaCur" class="off">стоит —</span><span id="otaRem" class="off">не проверено</span><span id="otaSrc" class="off">из APK</span></div>'+
'<div id="otaSt"><span id="otaDot"></span><span id="otaMsg">Ещё не проверялось</span></div>'+
'<div id="otaTrack"><div id="otaBar"></div></div><div id="otaNote"></div>'+
'<div class="orow"><button class="btn bs sm g2" data-ota="check">↻ Проверить</button><button class="btn sm g2" data-ota="force">⬇️ Скачать заново</button></div>'+
'<div class="orow"><button class="btn bg sm g2" id="otaApply" data-ota="apply" disabled>🚀 Применить и перезапустить</button><button class="btn bw sm" data-ota="reset">↩︎ Сброс</button></div>'+
'<div class="of"><label>Репозиторий · можно «владелец/имя»</label><input type="text" id="otaRepo" spellcheck="false" autocomplete="off"></div>'+
'<div class="of"><label>Ветка (канал)</label><input type="text" id="otaBr" spellcheck="false" autocomplete="off"></div>'+
'<label class="sw" style="margin-top:8px"><input type="checkbox" id="otaAuto"><span class="t"></span><span class="l">Проверять при запуске</span></label>'+
'<div id="otaLog"></div>';
grid.insertBefore(card,grid.firstChild);
var rp=Q("#otaRepo");
rp.value=OTA.cfg.own===DEF_OWN?OTA.cfg.repo:OTA.cfg.own+"/"+OTA.cfg.repo;
Q("#otaBr").value=OTA.cfg.br;Q("#otaAuto").checked=OTA.cfg.auto;
rp.addEventListener("change",function(){
var v=rp.value.trim().replace(/^\/+|\/+$/g,"");
if(v.indexOf("/")>0){var a=v.split("/");OTA.cfg.own=a[0].trim()||DEF_OWN;OTA.cfg.repo=a.slice(1).join("/").trim()||OTA.cfg.repo}
else if(v)OTA.cfg.repo=v;
rp.value=OTA.cfg.own===DEF_OWN?OTA.cfg.repo:OTA.cfg.own+"/"+OTA.cfg.repo;
otaCfgSave();OTA.remote=null;OTA.sig="";otaRender();otaLog("⚙️","Источник: "+otaBase())});
Q("#otaBr").addEventListener("change",function(e){OTA.cfg.br=e.target.value.trim()||"main";e.target.value=OTA.cfg.br;otaCfgSave();OTA.remote=null;OTA.sig="";otaRender();otaLog("⚙️","Ветка: "+OTA.cfg.br)});
[rp,Q("#otaBr")].forEach(function(el){el.addEventListener("focus",function(){pending=true});el.addEventListener("blur",function(){setTimeout(refresh,80)})});
Q("#otaAuto").addEventListener("change",function(e){OTA.cfg.auto=e.target.checked;otaCfgSave();otaLog("⚙️","Автопроверка: "+(e.target.checked?"вкл":"выкл"));F.S.p("tap")});
card.addEventListener("pointerdown",function(e){e.stopPropagation()},true);
card.addEventListener("click",function(e){
var t=e.target.closest?e.target.closest("[data-ota]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.ota;F.S.p("tap");
if(a==="check")otaCheck(false,false);
else if(a==="force")otaCheck(true,false);
else if(a==="apply")otaApply();
else if(a==="reset")otaReset()});
otaLog("🔗",otaBase());
if(OTA.cache)otaLog("💾","В кэше v"+OTA.cache.v+" · "+otaKb(OTA.cache.bytes||OTA.cache.game.length));
OTA.sig="";otaRender()}

/* ---------- лобби и украшения ---------- */
function locks(){var on=N.state==="on",host=N.host||!on;
["sqR","leadB"].forEach(function(id){var box=document.getElementById(id);if(!box)return;
[].forEach.call(box.querySelectorAll("[data-act]"),function(b){var a=b.dataset.act;
if(on&&!host&&(a==="lmode"||a==="roll"||a==="unlead")){if(!b.disabled){b.disabled=true;b.style.opacity=".45"}return}
if(a==="hunt"){var txt="📥 Проверка фото"+(waitN()?" ("+waitN()+")":"");
if(b.textContent!==txt)b.textContent=txt;
if(b.disabled){b.disabled=false;b.style.opacity="1"}}})})}
function decorateBoard(){var b=document.getElementById("board");if(!b)return;
[].forEach.call(b.querySelectorAll(".case[data-id]"),function(card){
var m=DB.missions.filter(function(x){return x.id===card.dataset.id})[0];if(!m)return;
var meta=card.querySelector(".meta");if(!meta)return;var info,k;
if(m.authorId===N.me){var w=DB.subs.filter(function(s){return s.mid===m.id&&s.st==="wait"}).length;
info=w?{t:"📥 "+w+" на проверку",bg:"#FF5FA2",c:"#fff"}:{t:"📡 у отряда",bg:"#8BD450",c:"#fff"};k="own"+w}
else{var s=DB.subs.filter(function(x){return x.mid===m.id&&x.from===N.me}).sort(function(a,b2){return b2.at-a.at})[0];
if(!s){info={t:"🕵️ найти место",bg:"#35B6F5",c:"#fff"};k="find"}
else if(s.st==="wait"){info={t:"⏳ на проверке",bg:"#FFD84D",c:"#7A5C00"};k="wait"}
else if(s.st==="ok"){info={t:"✅ принято",bg:"#8BD450",c:"#fff"};k="ok"}
else{info={t:"↩️ переснять",bg:"#FF6B6B",c:"#fff"};k="no"}}
var old=meta.querySelector("[data-net-tag]");if(old&&old.dataset.k===k)return;if(old)old.remove();
var sp=document.createElement("span");sp.className="tag";sp.setAttribute("data-net-tag","1");sp.dataset.k=k;
sp.style.background=info.bg;sp.style.color=info.c;sp.textContent=info.t;meta.appendChild(sp)})}
function decorateLab(){var lab=document.getElementById("v-lab");if(!lab)return;
var box=document.getElementById("labGps");
if(!box){box=document.createElement("div");box.id="labGps";var p2=lab.querySelector(".pub");
if(p2&&p2.parentNode)p2.parentNode.insertBefore(box,p2);else lab.appendChild(box);
box.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-fs]"):null;if(!t)return;
if(t.dataset.fs==="grab"){F.S.p("tap");grab(function(){decorateLab();F.TS("📍","Точка снимка запомнена")})}})}
var txt=lastPos?"📍 Точка снимка запомнена · ±"+lastPos.acc+" м":"📍 Точка не захвачена — радар у игроков не заработает";
if(box.dataset.sig===txt)return;box.dataset.sig=txt;
box.innerHTML='<span style="flex:1">'+txt+'</span><button class="btn bs sm" data-fs="grab">'+(lastPos?"↻ Обновить":"Захватить")+'</button>'}
function lobbyCount(){var e=document.getElementById("netShared");if(!e)return;
var t="📡 Моих мест у отряда: "+mine().filter(function(m){return DEL[m.id]&&DEL[m.id].st==="sent"}).length+" из "+mine().length;
if(e.textContent!==t)e.textContent=t}
function lobby(){
if(typing()){pending=true;return}
var top=document.getElementById("netTop"),list=document.getElementById("netList"),join=document.getElementById("netJoin");
if(!top||!list||!join)return;
var on=N.state==="on",busy=N.state==="conn"||N.state==="recon",host=N.host||!on;
var jd=(on||busy)?"none":"block";if(join.style.display!==jd)join.style.display=jd;
var head;
if(on||busy){var dc=on?"":(N.state==="conn"?" wait":" off");
head='<div class="nstat"><span class="ndot'+dc+'"></span>'+N.msg+" · "+(N.host?"ты хост":"подключён")+'<span class="ncnt">'+DB.players.length+'</span></div>'+
'<div class="ncode">'+N.room+'</div><div class="nrow"><button class="btn bs sm g2" data-net="copy">📋 Код</button><button class="btn sm g2" data-net="invite">💬 Пригласить</button><button class="btn bw sm" data-net="leave">Выйти</button></div>'}
else{head='<h2 class="sub" style="margin-top:0">🌐 СЕТЕВАЯ ИГРА</h2><p class="tn mu">Один телефон — один игрок. Создай игру и дай друзьям код: места и фото будут приходить всем сами.</p>'+
'<button class="btn big w" data-net="create" style="margin-top:9px">🌐 Создать игру</button>'}
if(top.dataset.sig!==head){top.dataset.sig=head;top.innerHTML=head}
var roster=DB.players.map(function(p){
var online=!on||p.id===N.me||Date.now()-(p.seen||0)<45000;
var isL=DB.leaderId===p.id,cls=(p.id===N.me?" me":"")+(isL?" ld":"")+(online?"":" off");
var act=isL?'<span class="chip on">👑</span>':(host?'<button class="btn bo sm" data-net="lead" data-id="'+p.id+'">👑</button>':"");
return '<div class="np'+cls+'">'+F.AW(p,36)+'<div class="g2"><div class="nm">'+F.E(p.name)+(p.id===N.me?' <span class="tn mu">(ты)</span>':"")+'</div><div class="s">'+F.E(p.xp+" XP")+'</div></div><span class="ndot'+(online?"":" off")+'"></span>'+act+'</div>'}).join("");
var tail=(on||busy)?'<div class="nrow" style="margin-top:8px"><button class="btn bg sm w" data-net="push">📡 Разослать мои места</button></div><p class="note" id="netShared"></p>'+
(DB.players.length<2?'<p class="note">Ждём друзей: «Отряд» → код <b>'+N.room+'</b> → «Войти».</p>':'<p class="note">Места и кадры игроков летают между телефонами сами.</p>')
:'<p class="note">Без сети можно тренироваться: открой «Тренировку» и сверь свой кадр сам.</p>';
var html='<h2 class="sub">'+((on||busy)?"ПРИСОЕДИНИЛИСЬ":"В ОТРЯДЕ")+' · '+DB.players.length+'</h2><div id="netRoster">'+roster+'</div>'+tail;
if(list.dataset.sig!==html){list.dataset.sig=html;list.innerHTML=html}
lobbyCount()}
function codeEl(){return document.getElementById("netCode")}
function setCode(v){var el=codeEl();if(!el)return;el.value=String(v||"").replace(/\D/g,"").slice(0,4);
var e=document.getElementById("netErr");if(e)e.textContent=""}
function doJoin(){var el=codeEl();if(!el)return;var c=(el.value||"").replace(/\D/g,"");
if(c.length!==4){var e=document.getElementById("netErr");if(e)e.textContent="Нужно 4 цифры";el.focus();return}
el.blur();start(c,false)}
function mount(){
var sq=document.getElementById("v-squad");if(!sq)return;
if(!document.getElementById("netLobby")){
var d=document.createElement("div");d.id="netLobby";sq.insertBefore(d,sq.firstChild);
d.innerHTML='<div class="pan"><div id="netTop"></div><div id="netJoin"><div class="njoin"><input id="netCode" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Код из 4 цифр" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button class="btn bw sm" data-net="paste">📋</button><button class="btn bg" data-net="join">🔑 Войти</button></div><div class="err2" id="netErr"></div></div><div id="netList"></div></div>';
var inp=d.querySelector("#netCode");
inp.addEventListener("input",function(){var v=inp.value.replace(/\D/g,"").slice(0,4);if(inp.value!==v)inp.value=v;var e=document.getElementById("netErr");if(e)e.textContent=""});
inp.addEventListener("keydown",function(e){if(e.key==="Enter"||e.keyCode===13){e.preventDefault();doJoin()}});
inp.addEventListener("focus",function(){pending=true});
inp.addEventListener("blur",function(){setTimeout(refresh,80)});
d.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("#netJoin"))e.stopPropagation()},true);
d.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-net]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.net;F.S.p("tap");
if(a==="create")start(String(Math.floor(1000+Math.random()*9000)),true);
else if(a==="join")doJoin();
else if(a==="paste"){if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(x){setCode(x);F.TS("📋","Код вставлен")},function(){F.TS("⚠️","Вставь код вручную")});else F.TS("⚠️","Вставь код вручную")}
else if(a==="leave")leave();
else if(a==="push"){mine().forEach(function(m){DEL[m.id]={st:"wait",n:0}});push(true);F.TS("📡","Отправляю места отряду")}
else if(a==="lead"){F.SETL(t.dataset.id);DB.leaderMode="manual";F.SAVE();if(N.host)broadcast();else pub("a",{t:"hb",from:N.me,p:prof()});lobby();schedule()}
else if(a==="copy"){if(navigator.clipboard)navigator.clipboard.writeText(N.room).then(function(){F.TS("📋","Код скопирован")}).catch(function(){F.TS("🔑","Код: "+N.room)});else F.TS("🔑","Код: "+N.room)}
else if(a==="invite"){F.TS("🔑","Код игры: "+N.room);F.CHAT()}})}
["fsSeek","fsLead","fsHelp"].forEach(function(id){if(!document.getElementById(id)){var e2=document.createElement("div");e2.id=id;document.body.appendChild(e2)}});
Q("#fsSeek").addEventListener("click",onSeekClick);
Q("#fsLead").addEventListener("click",onLeadClick);
otaMount();lobby();applyDecor();
MO=new MutationObserver(function(){schedule()});
moEls=["sqR","leadB","board","v-lab"].map(function(id){return document.getElementById(id)}).filter(Boolean);
moEls.forEach(function(el){MO.observe(el,{childList:true,subtree:true})})}
function onSeekClick(e){var t=e.target.closest?e.target.closest("[data-fs]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.fs;
if(a==="close"){F.S.p("tap");closeSeek()}
else if(a==="help")openHelp();
else if(a==="shot"){F.S.p("tap");takeShot()}
else if(a==="look"){SK.phase="look";renderSeek()}
else if(a==="radar"){F.S.p("tap");enableRadar()}
else if(a==="send")sendShot()}
function onLeadClick(e){var t=e.target.closest?e.target.closest("[data-fs]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.fs,id=t.dataset.id;
if(a==="lclose"){F.S.p("tap");closeLead()}
else if(a==="help")openHelp();
else if(a==="ok")judge(id,true);
else if(a==="no")judge(id,false);
else if(a==="undo"){var s=DB.subs.filter(function(x){return x.id===id})[0];if(s){s.st="wait";s.by="";F.SAVE();if(N.host)broadcast();else pub("a",{t:"ver",from:N.me,id:id,ok:false});renderLead();schedule()}}}
function refresh(){
if(typing()){pending=true;return}
if(N.state==="on")push();else mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:"off",n:0}});
lobby();schedule();pending=false}
function openHelp(){
var o=Q("#fsHelp");
o.innerHTML='<div class="fsHelpCard"><h3>🎒 Как играть<button class="btn bw sm" data-hh style="margin-left:auto">✕</button></h3>'+
'<p>Никаких вариантов ответа и подсказок. Только фото, ноги и глаз.</p>'+
'<h4>Ведущий</h4><div class="hhSteps">'+
'<div class="hhStep"><b>1</b><span>В «Создать» снимает место, пишет его название и жмёт «Захватить» — телефон запоминает GPS-точку кадра.</span></div>'+
'<div class="hhStep"><b>2</b><span>Публикует. Место мгновенно появляется у всего отряда на доске.</span></div>'+
'<div class="hhStep"><b>3</b><span>Открывает «Проверка фото», сравнивает свой кадр с присланным и жмёт «Это то место» или «Не то».</span></div></div>'+
'<h4>Искатель</h4><div class="hhSteps">'+
'<div class="hhStep"><b>1</b><span>Открывает место на доске и смотрит фото. Узнал — идёт туда.</span></div>'+
'<div class="hhStep"><b>2</b><span>Не узнал — жмёт «Включить радар». На мини-карте мигает жёлтая точка снимка, синяя точка — ты, и видно расстояние в метрах.</span></div>'+
'<div class="hhStep"><b>3</b><span>Доходит, встаёт в ту же точку и снимает <b>с того же ракурса</b>. Отправляет кадр ведущему.</span></div>'+
'<div class="hhStep"><b>4</b><span>Ведущий подтвердил — приходит 🏆 и XP. Отклонил — можно переснять и отправить снова.</span></div></div>'+
'<h4>Что показывает радар</h4><div class="hhGrid">'+
'<div class="hhM"><b>Жёлтая точка</b><em>Место, где стоял ведущий. Пульсирует, чтобы её было видно.</em></div>'+
'<div class="hhM"><b>Синяя точка</b><em>Ты. Голубой круг вокруг — погрешность GPS в метрах.</em></div>'+
'<div class="hhM"><b>Метры</b><em>Реальное расстояние до точки. Пересчитывается каждое обновление GPS.</em></div>'+
'<div class="hhM"><b>Кольца</b><em>Масштаб подстраивается сам: чем ближе, тем мельче деления.</em></div>'+
'<div class="hhM"><b>Температура</b><em>Далеко → прохладно → тепло → очень горячо → «ты на месте».</em></div>'+
'<div class="hhM"><b>Буква С</b><em>Север сверху. Пунктир ведёт от тебя к цели.</em></div></div>'+
'<h4>Обновления</h4><p>Настройки → «Обновления игры» → «Проверить», затем «Применить». Игра перезапустится на новой версии без переустановки APK.</p>'+
'<div class="row" style="margin-top:12px"><button class="btn bg big w" data-hh>Понятно, играем 🎒</button></div></div>';
o.classList.add("on");
o.onclick=function(e){if(e.target===o||(e.target.closest&&e.target.closest("[data-hh]"))){F.S.p("tap");o.classList.remove("on")}}}

document.addEventListener("click",function(e){
if(e.target.closest&&(e.target.closest("#netLobby")||e.target.closest("#otaCard")))return;
var c=e.target.closest?e.target.closest("[data-act]"):null;
if(c){var a=c.dataset.act;
if(a==="case"){e.stopPropagation();e.preventDefault();
var m=DB.missions.filter(function(x){return x.id===c.dataset.id})[0];if(!m)return;
if(m.authorId===N.me)openLead();else openSeek(m);return}
if(a==="hunt"||a==="shhunt"||a==="hstart"){e.stopPropagation();e.preventDefault();F.CM();openLead();return}
if(a==="capture"){setTimeout(function(){grab(function(){decorateLab()})},1200)}
if(a==="publish"){setTimeout(function(){
var m=window.MM;if(m&&!m.gps&&lastPos){m.gps={lat:lastPos.lat,lng:lastPos.lng,r:25};DEL[m.id]={st:"wait",n:0};F.SAVE();push(true);F.TS("📍","Точка снимка прикреплена к месту")}
decorateLab()},220)}}
setTimeout(refresh,140)},true);
document.addEventListener("focusout",function(){setTimeout(refresh,90)});
window.addEventListener("beforeunload",function(){try{if(N.state==="on")pub("a",{t:"leave",from:N.me})}catch(e){}});
if(!(DB.net&&DB.net.room))solo();
mount();F.TOP();F.DRAW();
try{if(!localStorage.getItem("fs_help2")){localStorage.setItem("fs_help2","1");setTimeout(openHelp,700)}}catch(e){}
if(DB.net&&DB.net.room){N.me=DB.net.me||DB.activeId;start(DB.net.room,!!DB.net.host)}
if(OTA.cfg.auto)setTimeout(function(){otaCheck(false,true)},3200);
})();
