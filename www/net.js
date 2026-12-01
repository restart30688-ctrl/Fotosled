/* Следопыты · сеть, фото-охота, лица, обновления */
window.__FSNET=1;
(function(){
"use strict";
try{if(typeof window.__fsNetStop==="function")window.__fsNetStop()}catch(e){}
["netLobby","otaCard","fsSeek","fsLead","fsHelp","labGps","fsNetStyle"].forEach(function(id){
var el=document.getElementById(id);if(el&&el.parentNode)el.parentNode.removeChild(el)});
function fatal(t){var e=document.getElementById("err");if(e){e.style.display="block";var m=document.getElementById("errMsg");if(m)m.textContent="net.js: "+t}}
var F=window.FS;
if(!F){fatal("в index.html нет строки-моста window.FS");return}
var DB=F.D,Q=function(s){return document.querySelector(s)};
if(!DB.subs)DB.subs=[];
var NAME="Следопыты";

var css=document.createElement("style");css.id="fsNetStyle";
css.textContent='#v-squad.on{display:grid;grid-template-columns:minmax(272px,1fr) minmax(272px,1fr);gap:13px;align-items:start}#v-squad .two{grid-template-columns:1fr}#sqL{display:none!important}.dr,[data-act="decdice"],[data-act="addp"],[data-act="allin"],[data-act="nonein"],[data-act="switch"],[data-act="delp"],#play .quiz,#play .fa,#play .opt{display:none!important}#netLobby .ncode{font-size:34px;font-weight:900;letter-spacing:10px;color:var(--pk2);text-align:center;background:#fff;border-radius:16px;padding:9px 6px;box-shadow:0 4px 0 var(--sh);margin:9px 0}#netLobby .nstat{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:900;color:var(--mu)}#netLobby .ndot{width:11px;height:11px;border-radius:50%;background:var(--lm);box-shadow:0 0 0 3px #E9F9D8;flex:none;animation:npulse 1.8s ease-in-out infinite}#netLobby .ndot.wait{background:var(--sun);box-shadow:0 0 0 3px #FFF0C9}#netLobby .ndot.off{background:#C9BBA6;box-shadow:0 0 0 3px #F0E6D4;animation:none}@keyframes npulse{50%{box-shadow:0 0 0 6px rgba(139,212,80,.28)}}#netLobby .ncnt{margin-left:auto;font-size:11px;font-weight:900;color:#fff;background:var(--lm);border-radius:10px;padding:3px 9px}#netRoster{max-height:34vh;overflow-y:auto;padding-right:4px;scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#netRoster::-webkit-scrollbar{width:11px}#netRoster::-webkit-scrollbar-track{background:#FFE9C4;border-radius:9px}#netRoster::-webkit-scrollbar-thumb{background:var(--pk);border-radius:9px;border:2px solid #FFE9C4}#netRoster::-webkit-scrollbar-thumb:hover{background:var(--pk2)}#netLobby .nrow{display:flex;gap:8px;flex-wrap:wrap}#netLobby .njoin{display:flex;gap:8px;margin-top:10px;align-items:stretch}#netCode{flex:1;min-width:0;text-align:center;font-size:26px!important;font-weight:900!important;letter-spacing:9px;padding:12px 8px!important;color:var(--pk2)}#netCode::placeholder{font-size:13px;letter-spacing:0;font-weight:800}#netLobby .np{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:16px;background:#fff;box-shadow:0 3px 0 var(--sh);margin-bottom:6px}#netLobby .np.me{background:#FFE9F3;box-shadow:0 3px 0 var(--pk)}#netLobby .np.ld{background:#FFF0C9;box-shadow:0 3px 0 var(--sun)}#netLobby .np.off{opacity:.5}#netLobby .np .nm{font-weight:900;font-size:12.5px}#netLobby .np .s{font-size:9.5px;color:var(--mu)}#labGps{display:flex;align-items:center;gap:8px;background:#FFF0C9;border-radius:16px;padding:9px 11px;margin-top:10px;font-size:11.5px;font-weight:900;color:var(--mu)}#fsSeek,#fsLead,#fsHelp{position:fixed;inset:0;z-index:78;display:none;background:linear-gradient(#9FE4FF,#DFF7C9)}#fsSeek.on,#fsLead.on{display:block}#fsHelp.on{display:flex;align-items:center;justify-content:center;background:rgba(74,53,32,.55);padding:14px;z-index:84}.fsIn{height:100%;overflow-y:auto;padding:12px 15px calc(26px + env(safe-area-inset-bottom));scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}.fsIn::-webkit-scrollbar{width:13px}.fsIn::-webkit-scrollbar-track{background:#FFE9C4;border-radius:10px}.fsIn::-webkit-scrollbar-thumb{background:linear-gradient(var(--pk),var(--pu));border-radius:10px;border:3px solid #FFE9C4}.fsIn::-webkit-scrollbar-thumb:hover{background:var(--pk2)}.fsWrap{max-width:1240px;margin:0 auto}.fsHead{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:11px}.fsT{font-size:16px;font-weight:900;color:var(--pk2)}.fsT small{display:block;font-size:10.5px;color:var(--mu);font-weight:800}.fsCols{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(292px,.92fr);gap:13px;align-items:start}.fsPhoto{border:6px solid #fff;border-radius:24px;overflow:hidden;background:#BFE9FF;box-shadow:0 8px 0 rgba(180,150,110,.28);position:relative}.fsPhoto img{width:100%;display:block}.fsPhoto .cap{position:absolute;left:10px;bottom:10px;background:rgba(74,53,32,.72);color:#fff;font-size:10.5px;font-weight:900;padding:5px 10px;border-radius:12px}.fsPair{display:grid;grid-template-columns:1fr 1fr;gap:9px}.fsPair .fsPhoto{border-width:4px;border-radius:18px}.fsLab{text-align:center;font-size:10px;font-weight:900;color:var(--mu);margin-top:5px;text-transform:uppercase;letter-spacing:.8px}.radar{position:relative;display:grid;place-items:center;background:linear-gradient(135deg,#123A32,#0B2620);border:5px solid #fff;border-radius:24px;padding:12px;box-shadow:0 8px 0 rgba(180,150,110,.28)}#fsRadar{width:min(100%,300px);aspect-ratio:1;border-radius:50%;touch-action:none}.radar .off{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:18px;background:rgba(11,38,32,.86);border-radius:20px;color:#DFF7C9}.radar .off b{display:block;font-size:15px;margin-bottom:6px}.radar .off p{font-size:11.5px;opacity:.85;margin-bottom:11px;line-height:1.45}.fsDist{display:flex;align-items:baseline;gap:8px;justify-content:center;margin-top:9px;color:#DFF7C9}.fsDist b{font-size:30px;font-weight:900;color:#8BE83C}.fsDist span{font-size:11px;font-weight:800;opacity:.8}.fsHeat{text-align:center;font-size:13px;font-weight:900;color:#FFD84D;margin-top:3px}.fsHeat.hot{color:#8BE83C}.fsStat{background:#FFF3E0;border-radius:18px;padding:11px;font-size:12px;font-weight:800;line-height:1.5;box-shadow:0 4px 0 rgba(180,150,110,.2)}.fsStat.ok{background:#E9F9D8}.fsStat.no{background:#FFE0E0}.fsStat.wait{background:#FFF0C9}.fsStat b{color:var(--pk2)}.fsSub{background:var(--pp);border:4px solid #fff;border-radius:22px;padding:12px;box-shadow:0 6px 0 rgba(180,150,110,.25);margin-bottom:12px}.fsSub.ok{border-color:var(--lm)}.fsSub.no{border-color:#FF6B6B;opacity:.75}.fsWho{display:flex;align-items:center;gap:9px;margin-bottom:9px}.fsWho .nm{font-size:13px;font-weight:900}.fsWho .s{font-size:10px;color:var(--mu);font-weight:800}.fsBadge{margin-left:auto;font-size:10px;font-weight:900;color:#fff;background:var(--sun);border-radius:10px;padding:4px 9px}.fsBadge.ok{background:var(--lm)}.fsBadge.no{background:#FF6B6B}.fsEmpty{text-align:center;padding:34px 16px;color:var(--mu)}.fsEmpty div{font-size:46px;margin-bottom:8px}.fsHelpCard{width:min(96vw,780px);max-height:92dvh;overflow-y:auto;background:var(--pp);border:5px solid #fff;border-radius:26px;padding:16px;box-shadow:0 12px 0 rgba(180,150,110,.35);scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}.fsHelpCard::-webkit-scrollbar{width:12px}.fsHelpCard::-webkit-scrollbar-track{background:#FFE9C4;border-radius:10px}.fsHelpCard::-webkit-scrollbar-thumb{background:linear-gradient(var(--pk),var(--pu));border-radius:10px;border:3px solid #FFE9C4}.fsHelpCard h3{font-size:17px;font-weight:900;color:var(--pk2);display:flex;align-items:center;gap:9px;margin-bottom:6px}.fsHelpCard h4{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:var(--mu);margin:14px 0 8px}.fsHelpCard p{font-size:12.5px;line-height:1.5;color:var(--mu)}.hhSteps{display:grid;gap:7px}.hhStep{display:flex;gap:10px;align-items:flex-start;background:#FFF3E0;border-radius:16px;padding:9px 11px}.hhStep b{width:26px;height:26px;border-radius:50%;background:var(--pk);color:#fff;font-size:12px;display:grid;place-items:center;flex:none}.hhStep span{font-size:12px;font-weight:800;line-height:1.4}.hhGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.hhM{background:#fff;border-radius:16px;padding:9px 11px;box-shadow:0 3px 0 var(--sh)}.hhM b{display:block;font-size:12px;font-weight:900;color:var(--pk2)}.hhM em{font-style:normal;font-size:10.5px;color:var(--mu);font-weight:800;display:block;margin-top:3px;line-height:1.35}.nb{position:relative}.navdot{position:absolute;top:5px;right:7px;width:9px;height:9px;border-radius:50%;background:var(--pk);box-shadow:0 0 0 3px #FFE9F3;animation:npulse 1.6s ease-in-out infinite}#otaCard .ov{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}#otaCard .ov span{font-size:10px;font-weight:900;color:#fff;background:var(--pu);border-radius:9px;padding:3px 8px}#otaCard .ov span.cur{background:var(--lm)}#otaCard .ov span.new{background:var(--pk)}#otaCard .ov span.off{background:#C9BBA6}#otaSt{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:900;color:var(--mu)}#otaDot{width:11px;height:11px;border-radius:50%;background:#C9BBA6;box-shadow:0 0 0 3px #F0E6D4;flex:none}#otaDot.check{background:var(--sun);box-shadow:0 0 0 3px #FFF0C9;animation:npulse 1.6s ease-in-out infinite}#otaDot.dl{background:var(--s2);box-shadow:0 0 0 3px #DCF2FF;animation:npulse 1.2s ease-in-out infinite}#otaDot.ok{background:var(--lm);box-shadow:0 0 0 3px #E9F9D8}#otaDot.bad{background:#FF6B6B;box-shadow:0 0 0 3px #FFE0E0}#otaTrack{height:14px;border-radius:9px;background:#FFE9C4;border:3px solid #fff;overflow:hidden;margin:9px 0 7px;box-shadow:0 3px 0 var(--sh)}#otaBar{height:100%;width:0;border-radius:7px;background:linear-gradient(90deg,var(--lm),var(--sun),var(--pk));transition:width .18s}#otaNote{font-size:11px;color:var(--mu);font-weight:800;line-height:1.45}#otaCard .orow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}#otaCard .of{margin-top:8px}#otaCard .of label{display:block;font-size:10px;font-weight:900;color:var(--mu);margin-bottom:3px}#otaLog{max-height:106px;overflow-y:auto;background:#FFF3E0;border-radius:14px;padding:8px 10px;font-size:10.5px;line-height:1.6;color:var(--mu);font-weight:800;margin-top:10px;scrollbar-color:var(--pk) #FFE9C4;scrollbar-width:thin}#otaLog::-webkit-scrollbar{width:10px}#otaLog::-webkit-scrollbar-track{background:#FFE9C4;border-radius:8px}#otaLog::-webkit-scrollbar-thumb{background:var(--pk);border-radius:8px;border:2px solid #FFE9C4}#otaLog::-webkit-scrollbar-thumb:hover{background:var(--pk2)}#otaLog b{color:var(--ink)}@media(max-width:860px){.fsCols{grid-template-columns:1fr}#v-squad.on{grid-template-columns:1fr}#netRoster{max-height:none}}';
document.head.appendChild(css);

/* ---------- лица ---------- */
var SK=["#FFE0BD","#F8C99B","#E0A878","#C08552","#96603A","#6E4429"];
var HC=["#3A2418","#7A4A22","#C98A3C","#FFD84D","#FF5FA2","#35B6F5"];
var EC=["#6B4423","#3E9B4F","#35B6F5","#8A93B8","#A97BFF","#FF9A3D"];
var AC=["#FF5FA2","#FFD84D","#8BD450","#35B6F5","#A97BFF","#FF9A3D"];
var BOY=[["short","Короткая"],["crew","Полубокс"],["spike","Ёжик"],["fade","Андеркат"],["wavy","Волны"],["curl","Кудри"],["mohawk","Ирокез"],["buzz","Под машинку"]];
var GIRL=[["bob","Каре"],["pony","Хвост"],["long","Длинные"],["wavy","Волны"],["curl","Кудри"],["bun","Пучок"],["braids","Косички"],["twin","Два хвоста"]];


/* ---------- каркас отрисовки ---------- */
var MO=null,moEls=[],decorBusy=false,decorRaf=0,pending=false,dead=false,guard=0;
function typing(){var a=document.activeElement;if(!a)return false;var t=(a.tagName||"").toLowerCase();return t==="input"||t==="textarea"||a.isContentEditable===true}
function paint(){schedule()}
function schedule(){if(decorRaf||dead)return;decorRaf=requestAnimationFrame(function(){decorRaf=0;applyDecor()})}
function applyDecor(){
if(decorBusy||dead)return;
if(typing()){pending=true;return}
decorBusy=true;
if(MO)MO.disconnect();
try{brandFix();hideDecoys();faces();locks();decorateBoard();decorateLab();lobbyCount();otaMount();otaRender();
if(typeof window.__brandPass==="function")window.__brandPass()}catch(e){}
if(MO)moEls.forEach(function(el){if(el)try{MO.observe(el,{childList:true,subtree:true})}catch(e){}});
decorBusy=false}
function brandFix(){
if(/фото/i.test(document.title||""))document.title=NAME;
var lg=document.querySelector(".logo");
if(lg&&/ФОТОСЛЕД/i.test(lg.textContent))lg.innerHTML='<span>🧭</span>'+NAME;
var h1=document.querySelector("#ob h1");
if(h1&&/ФОТОСЛЕД/i.test(h1.textContent))h1.textContent=NAME}
function hideDecoys(){
var lab=document.getElementById("v-lab");
if(lab)[].forEach.call(lab.querySelectorAll("input.dec"),function(i){
if(i.parentNode&&i.parentNode.style.display!=="none")i.parentNode.style.display="none"});
var sq=document.getElementById("sqL");if(sq&&sq.style.display!=="none")sq.style.display="none"}
function shade(h,k){var n=parseInt(h.slice(1),16),c=function(v){return Math.max(0,Math.min(255,Math.round(v*k)))};
return"#"+((1<<24)+(c((n>>16)&255)<<16)+(c((n>>8)&255)<<8)+c(n&255)).toString(16).slice(1)}
function hairSet(g){return g==="m"?BOY:GIRL}
function normHair(l){var set=hairSet(l.g);
if(set.some(function(h){return h[0]===l.hair}))return l.hair;
var map={short:"short",spike:"spike",curl:"curl",bob:"bob",pony:"pony",long:"long"},m=map[l.hair];
if(l.g==="m")return m&&BOY.some(function(h){return h[0]===m})?m:"short";
return m&&GIRL.some(function(h){return h[0]===m})?m:"bob"}
function wgMatches(wg,set){
var cards=wg.querySelectorAll('.wc[data-k="hair"]');
if(cards.length!==set.length)return false;
for(var i=0;i<set.length;i++)if(cards[i].getAttribute("data-v")!==set[i][0])return false;
return true}
function lookSig(me,cur){return me.g+me.skin+me.hc+me.eye+me.acc+me.hat+me.gls+me.frm+cur}
function mirrored(d,fill,op){
return '<path d="'+d+'" fill="'+fill+'" opacity="'+op+'"/><path d="'+d+'" fill="'+fill+'" opacity="'+op+'" transform="translate(100,0) scale(-1,1)"/>'}
function backHair(st,c,d,boy){
if(boy){
if(st==="mohawk")return "";
if(st==="curl")return '<g fill="'+c+'"><circle cx="28" cy="32" r="10"/><circle cx="72" cy="32" r="10"/><circle cx="50" cy="21" r="15"/></g>';
if(st==="wavy")return '<path d="M23 44Q23 16 50 16Q77 16 77 44L77 48Q70 42 64 44Q57 39 50 43Q43 39 36 44Q30 42 23 48Z" fill="'+c+'"/>';
if(st==="buzz")return '<path d="M27 40Q27 19 50 19Q73 19 73 40L73 45Q66 40 50 39Q34 40 27 45Z" fill="'+c+'" opacity=".55"/>';
return '<path d="M25 42Q25 17 50 17Q75 17 75 42L75 47Q68 41 50 40Q32 41 25 47Z" fill="'+c+'"/>'}
if(st==="bob")return '<path d="M21 48Q21 13 50 13Q79 13 79 48L79 70Q72 62 69 47L31 47Q28 62 21 70Z" fill="'+c+'"/><path d="M21 48Q21 13 50 13Q79 13 79 48L79 56Q60 44 21 56Z" fill="'+d+'" opacity=".35"/>';
if(st==="long")return '<path d="M19 48Q19 11 50 11Q81 11 81 48L85 96Q66 86 63 50L37 50Q34 86 15 96Z" fill="'+c+'"/><path d="M63 52Q68 78 78 92" stroke="'+d+'" stroke-width="2.4" fill="none" opacity=".5"/><path d="M37 52Q32 78 22 92" stroke="'+d+'" stroke-width="2.4" fill="none" opacity=".5"/>';
if(st==="pony")return '<path d="M78 40Q94 48 92 66Q90 84 78 88Q86 70 82 54Z" fill="'+c+'"/><path d="M80 48Q88 58 86 72" stroke="'+d+'" stroke-width="2.2" fill="none" opacity=".55"/><circle cx="77" cy="42" r="4.6" fill="#FF5FA2"/>';
if(st==="twin")return '<path d="M20 42Q7 52 9 70Q11 86 22 88Q14 70 18 54Z" fill="'+c+'"/><path d="M80 42Q93 52 91 70Q89 86 78 88Q86 70 82 54Z" fill="'+c+'"/><circle cx="21" cy="43" r="4.2" fill="#FFD84D"/><circle cx="79" cy="43" r="4.2" fill="#FFD84D"/>';
if(st==="braids")return '<g fill="'+c+'"><ellipse cx="20" cy="56" rx="6" ry="8"/><ellipse cx="19" cy="70" rx="5.4" ry="7"/><ellipse cx="18" cy="83" rx="4.6" ry="6"/><ellipse cx="80" cy="56" rx="6" ry="8"/><ellipse cx="81" cy="70" rx="5.4" ry="7"/><ellipse cx="82" cy="83" rx="4.6" ry="6"/></g><circle cx="18" cy="90" r="3" fill="#FF5FA2"/><circle cx="82" cy="90" r="3" fill="#FF5FA2"/>';
if(st==="bun")return '<circle cx="50" cy="12" r="11" fill="'+c+'"/><circle cx="50" cy="12" r="7" fill="'+d+'" opacity=".4"/><path d="M24 44Q24 16 50 16Q76 16 76 44L76 52Q50 42 24 52Z" fill="'+c+'"/>';
if(st==="curl")return '<g fill="'+c+'"><circle cx="22" cy="44" r="12"/><circle cx="78" cy="44" r="12"/><circle cx="26" cy="60" r="9"/><circle cx="74" cy="60" r="9"/></g>';
if(st==="wavy")return '<path d="M20 48Q20 12 50 12Q80 12 80 48L82 84Q74 74 72 60Q68 74 62 82Q60 66 58 52L42 52Q40 66 38 82Q32 74 28 60Q26 74 18 84Z" fill="'+c+'"/>';
return ""}
function frontHair(st,c,d,boy){
if(boy){switch(st){
case"crew":return '<path d="M28 38L28 28Q28 24 32 23L68 23Q72 24 72 28L72 38Q66 31 50 30Q34 31 28 38Z" fill="'+c+'"/><path d="M32 26Q50 22 68 26" stroke="'+d+'" stroke-width="2.2" fill="none" opacity=".45"/>';
case"spike":return '<path d="M25 43L28 20L35 33L42 15L49 31L56 15L63 33L70 20L75 43Q68 29 50 27Q32 29 25 43Z" fill="'+c+'"/><path d="M42 20L45 30M56 20L54 30" stroke="'+d+'" stroke-width="1.8" opacity=".5"/>';
case"fade":return mirrored("M26 44Q26 34 30 30L32 41Q29 42 26 46Z",c,.3)+
'<path d="M28 34Q31 18 52 17Q72 17 74 31Q66 23 50 25Q36 26 28 34Z" fill="'+c+'"/><path d="M38 24Q56 18 70 27" stroke="'+d+'" stroke-width="2" fill="none" opacity=".45"/>';
case"wavy":return '<path d="M26 42Q26 17 50 17Q74 17 74 42Q69 33 63 35Q57 27 50 32Q43 27 37 35Q31 33 26 42Z" fill="'+c+'"/><path d="M34 30Q42 25 49 31Q57 25 65 31" stroke="'+d+'" stroke-width="1.9" fill="none" opacity=".5"/>';
case"curl":return '<g fill="'+c+'"><circle cx="34" cy="27" r="8"/><circle cx="44" cy="21" r="8.5"/><circle cx="56" cy="21" r="8.5"/><circle cx="66" cy="27" r="8"/><circle cx="28" cy="35" r="5.5"/><circle cx="72" cy="35" r="5.5"/></g><g fill="'+d+'" opacity=".28"><circle cx="41" cy="24" r="3"/><circle cx="59" cy="24" r="3"/></g>';
case"mohawk":return mirrored("M27 43Q28 26 39 22L40 31Q33 34 27 43Z",c,.22)+
'<path d="M43 30Q45 4 50 1Q55 4 57 30Q53 24 50 24Q47 24 43 30Z" fill="'+c+'"/><path d="M48 7L48 26M52 7L52 26" stroke="'+d+'" stroke-width="1.5" opacity=".4"/>';
case"buzz":return mirrored("M27 44Q27 36 30 33L31 41Z",c,.25)+
'<path d="M28 40Q29 22 50 22Q71 22 72 40Q66 33 50 32Q34 33 28 40Z" fill="'+c+'" opacity=".9"/><path d="M32 34Q50 29 68 34" stroke="'+d+'" stroke-width="1.3" fill="none" opacity=".4"/>';
default:return '<path d="M26 43Q27 19 50 19Q73 19 74 43Q68 30 50 28Q32 30 26 43Z" fill="'+c+'"/><path d="M32 29Q44 23 58 27" stroke="'+d+'" stroke-width="2" fill="none" opacity=".45"/>'}}
switch(st){
case"bob":return '<path d="M24 44Q24 14 50 14Q76 14 76 44Q70 28 50 26Q30 28 24 44Z" fill="'+c+'"/><path d="M30 28Q44 22 60 27" stroke="'+d+'" stroke-width="2" fill="none" opacity=".45"/>';
case"pony":return '<path d="M25 43Q26 14 50 14Q74 14 76 42Q70 27 50 25Q32 27 25 43Z" fill="'+c+'"/><path d="M32 26Q46 21 62 26" stroke="'+d+'" stroke-width="2" fill="none" opacity=".45"/>';
case"long":return '<path d="M24 44Q24 12 50 12Q76 12 76 44Q68 25 50 25Q38 25 32 34Q28 38 24 44Z" fill="'+c+'"/><path d="M32 26Q42 21 52 24" stroke="'+d+'" stroke-width="2" fill="none" opacity=".45"/>';
case"bun":return '<path d="M26 42Q27 18 50 18Q73 18 74 42Q68 30 50 29Q32 30 26 42Z" fill="'+c+'"/><path d="M32 30Q50 25 68 30" stroke="'+d+'" stroke-width="1.8" fill="none" opacity=".45"/>';
case"braids":return '<path d="M25 44Q25 14 50 14Q75 14 75 44Q69 28 50 26Q31 28 25 44Z" fill="'+c+'"/><path d="M50 15L50 27" stroke="'+d+'" stroke-width="2.2" opacity=".55"/>';
case"twin":return '<path d="M25 43Q26 14 50 14Q74 14 75 43Q69 28 50 26Q31 28 25 43Z" fill="'+c+'"/><path d="M50 15L50 26" stroke="'+d+'" stroke-width="2" opacity=".5"/>';
case"wavy":return '<path d="M25 44Q26 17 50 17Q74 17 75 44Q70 32 62 34Q56 26 48 32Q40 26 34 34Q29 33 25 44Z" fill="'+c+'"/><path d="M34 30Q42 26 48 31Q56 25 64 30" stroke="'+d+'" stroke-width="1.9" fill="none" opacity=".5"/>';
case"curl":return '<g fill="'+c+'"><circle cx="32" cy="28" r="10"/><circle cx="44" cy="21" r="10.5"/><circle cx="57" cy="21" r="10.5"/><circle cx="68" cy="28" r="10"/><circle cx="26" cy="38" r="7"/><circle cx="74" cy="38" r="7"/></g><g fill="'+d+'" opacity=".3"><circle cx="40" cy="24" r="3.4"/><circle cx="60" cy="24" r="3.4"/></g>';
case"spike":return '<path d="M25 43L28 20L35 33L42 15L49 31L56 15L63 33L70 20L75 43Q68 29 50 27Q32 29 25 43Z" fill="'+c+'"/>';
default:return '<path d="M25 44Q26 18 50 18Q74 18 75 44Q69 29 50 27Q31 29 25 44Z" fill="'+c+'"/>'}}
var HAT={
cap:function(c){return '<path d="M24 31Q50 3 76 31Z" fill="'+c+'"/><path d="M24 31Q50 22 76 31" fill="'+shade(c,.78)+'"/><rect x="46" y="27" width="32" height="8" rx="4" fill="'+shade(c,.7)+'"/><circle cx="50" cy="9" r="3" fill="'+shade(c,1.25)+'"/>'},
panama:function(c){return '<ellipse cx="50" cy="31" rx="31" ry="8" fill="#FFE9A8"/><ellipse cx="50" cy="29" rx="31" ry="7" fill="#FFF3C4"/><path d="M31 29Q50 3 69 29Z" fill="#FFF3C4"/><rect x="32" y="22" width="36" height="7" fill="'+c+'"/>'},
crown:function(){return '<path d="M27 30L30 8L40 20L50 3L60 20L70 8L73 30Z" fill="#FFD84D" stroke="#E0B92F" stroke-width="2"/><rect x="27" y="28" width="46" height="6" rx="3" fill="#E0B92F"/><circle cx="50" cy="24" r="3.2" fill="#FF5FA2"/><circle cx="36" cy="26" r="2.2" fill="#35B6F5"/><circle cx="64" cy="26" r="2.2" fill="#8BD450"/>'},
lcrown:function(c){return '<path d="M27 29L30 11L40 21L50 6L60 21L70 11L73 29Z" fill="'+c+'" stroke="#fff" stroke-width="2"/><circle cx="50" cy="21" r="3.4" fill="#FFD84D"/>'}};
var GLS={
round:'<circle cx="40.5" cy="51" r="9.4" fill="rgba(255,255,255,.28)" stroke="#3A2A18" stroke-width="2.6"/><circle cx="59.5" cy="51" r="9.4" fill="rgba(255,255,255,.28)" stroke="#3A2A18" stroke-width="2.6"/><path d="M49.9 51h0.2M31.1 49l-5-2M68.9 49l5-2" stroke="#3A2A18" stroke-width="2.6" stroke-linecap="round"/><path d="M36 47Q40 44 44 46" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>',
sun:'<path d="M30 44h20v10a10 10 0 0 1-20 0Z" fill="#241C14"/><path d="M50 44h20v10a10 10 0 0 1-20 0Z" fill="#241C14"/><rect x="29" y="42" width="42" height="4" rx="2" fill="#3A2A18"/><path d="M49 48h2" stroke="#3A2A18" stroke-width="3"/><path d="M33 47l5-2M53 47l5-2" stroke="#fff" stroke-width="1.8" opacity=".45"/>',
star:'<path d="M40.5 41l3.2 6.4 7 1-5 4.9 1.2 7-6.4-3.4-6.4 3.4 1.2-7-5-4.9 7-1z" fill="#FFD84D" stroke="#E0B92F" stroke-width="1.2"/><path d="M59.5 41l3.2 6.4 7 1-5 4.9 1.2 7-6.4-3.4-6.4 3.4 1.2-7-5-4.9 7-1z" fill="#FFD84D" stroke="#E0B92F" stroke-width="1.2"/>'};
var FRM={pink:'<circle cx="50" cy="50" r="46" fill="none" stroke="#FF5FA2" stroke-width="5"/>',
gold:'<circle cx="50" cy="50" r="46" fill="none" stroke="#FFD84D" stroke-width="6"/><circle cx="50" cy="50" r="42.5" fill="none" stroke="#E0B92F" stroke-width="1.6"/>',
rain:'<circle cx="50" cy="50" r="46" fill="none" stroke="#8BD450" stroke-width="5" stroke-dasharray="10 6"/>'};
var FN=0;
function AV2(look,size){
var L=Object.assign(F.DL(),look||{});
var boy=L.g==="m",gi=Math.max(0,Math.min(5,L.skin|0)),hi=Math.max(0,Math.min(5,L.hc|0)),ei=Math.max(0,Math.min(5,L.eye|0));
var sk=SK[gi],skD=shade(sk,.84),skDD=shade(sk,.7),skL=shade(sk,1.07);
var hc=HC[hi],hcD=shade(hc,.72),ec=EC[ei],ac=L.acc||AC[0],acD=shade(ac,.78);
var st=normHair(L),w=boy?25:22.5,jaw=boy?16:11.5,g="f"+(++FN);
var head="M"+(50-w)+" 46 Q"+(50-w)+" 20 50 20 Q"+(50+w)+" 20 "+(50+w)+" 46 Q"+(50+w)+" 64 "+(50+jaw)+" 76 Q50 84.5 "+(50-jaw)+" 76 Q"+(50-w)+" 64 "+(50-w)+" 46Z";
var ey=51,ry=boy?6.3:7.3;
function eye(cx,side){
var ox=cx+side*7.0;
var lash=boy?"":'<path d="M'+ox+' '+(ey-4.4)+'l'+(side*3.2)+' -2.4M'+(ox-side*1.4)+' '+(ey-6.4)+'l'+(side*2.4)+' -2.8M'+(ox-side*3.0)+' '+(ey-7.4)+'l'+(side*1.2)+' -3.0" stroke="#2A1A10" stroke-width="1.5" stroke-linecap="round"/>';
return '<ellipse cx="'+cx+'" cy="'+ey+'" rx="7.2" ry="'+ry+'" fill="#FDFCFA"/>'+
'<ellipse cx="'+cx+'" cy="'+(ey+ry*.42)+'" rx="6.6" ry="'+(ry*.5)+'" fill="#E7DED4" opacity=".45"/>'+
'<circle cx="'+(cx+.5)+'" cy="'+(ey+.5)+'" r="4.5" fill="url(#'+g+'i)"/>'+
'<circle cx="'+(cx+.5)+'" cy="'+(ey+.5)+'" r="4.5" fill="none" stroke="'+shade(ec,.55)+'" stroke-width="1"/>'+
'<circle cx="'+(cx+.5)+'" cy="'+(ey+.5)+'" r="2.1" fill="#150E08"/>'+
'<circle cx="'+(cx-1.1)+'" cy="'+(ey-1.4)+'" r="1.7" fill="#fff" opacity=".95"/>'+
'<circle cx="'+(cx+2.3)+'" cy="'+(ey+2.4)+'" r=".85" fill="#fff" opacity=".6"/>'+
'<path d="M'+(cx-7.2)+' '+(ey-.6)+'Q'+cx+' '+(ey-ry-1.6)+' '+(cx+7.2)+' '+(ey-.6)+'" fill="none" stroke="'+(boy?"#4A3320":"#2A1A10")+'" stroke-width="'+(boy?1.9:2.3)+'" stroke-linecap="round"/>'+
'<path d="M'+(cx-6.4)+' '+(ey+ry*.75)+'Q'+cx+' '+(ey+ry+1)+' '+(cx+6.4)+' '+(ey+ry*.75)+'" fill="none" stroke="'+skDD+'" stroke-width="1" opacity=".55"/>'+lash}
var brow=boy
?'<path d="M31.6 40.4Q40 36.2 47.8 39.6" stroke="'+hcD+'" stroke-width="3.7" fill="none" stroke-linecap="round"/><path d="M52.2 39.6Q60 36.2 68.4 40.4" stroke="'+hcD+'" stroke-width="3.7" fill="none" stroke-linecap="round"/>'
:'<path d="M32.4 39.6Q40 34.4 47.6 38.6" stroke="'+hcD+'" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M52.4 38.6Q60 34.4 67.6 39.6" stroke="'+hcD+'" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
var mouth=boy
?'<path d="M43.4 66.2Q50 71.8 56.6 66.2Q50 68.4 43.4 66.2Z" fill="#B4574C"/><path d="M43.4 66.2Q50 72.6 56.6 66.2" fill="none" stroke="#8E4038" stroke-width="2" stroke-linecap="round"/><path d="M45.6 67.4Q50 69.4 54.4 67.4" fill="#fff" opacity=".75"/>'
:'<path d="M43 65.8Q46.5 63.6 50 65.4Q53.5 63.6 57 65.8Q53.6 72.4 50 72.6Q46.4 72.4 43 65.8Z" fill="#D2685F"/><path d="M43 65.8Q50 68 57 65.8" fill="none" stroke="#A9483F" stroke-width="1.3"/><path d="M45.4 67.6Q50 69.6 54.6 67.6" fill="#fff" opacity=".8"/><path d="M46.6 70.6Q50 71.8 53.4 70.6" fill="#E88C82" opacity=".7"/>';
return '<svg viewBox="0 0 100 100" width="'+size+'" height="'+size+'"><defs>'+
'<radialGradient id="'+g+'b" cx="50%" cy="32%" r="80%"><stop offset="0" stop-color="'+ac+'" stop-opacity=".9"/><stop offset="1" stop-color="'+acD+'"/></radialGradient>'+
'<linearGradient id="'+g+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+skL+'"/><stop offset="1" stop-color="'+skD+'"/></linearGradient>'+
'<radialGradient id="'+g+'i" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="'+shade(ec,1.45)+'"/><stop offset=".62" stop-color="'+ec+'"/><stop offset="1" stop-color="'+shade(ec,.5)+'"/></radialGradient>'+
'<clipPath id="'+g+'c"><circle cx="50" cy="50" r="47"/></clipPath></defs>'+
'<circle cx="50" cy="50" r="47" fill="url(#'+g+'b)"/><g clip-path="url(#'+g+'c)">'+
'<path d="M12 100Q18 84 37 78L63 78Q82 84 88 100Z" fill="'+ac+'"/>'+
'<path d="M37 78L50 92L63 78L58 77L50 86L42 77Z" fill="'+acD+'"/>'+
'<path d="M44 68h12v13h-12Z" fill="'+skD+'"/>'+
'<path d="M44 74Q50 79 56 74L56 68L44 68Z" fill="'+skDD+'" opacity=".45"/>'+
backHair(st,hc,hcD,boy)+
'<ellipse cx="'+(50-w)+'" cy="55" rx="4.8" ry="6.4" fill="'+skD+'"/><ellipse cx="'+(50+w)+'" cy="55" rx="4.8" ry="6.4" fill="'+skD+'"/>'+
'<path d="M'+(50-w+1.4)+' 53q2.6 2 1.4 5.4" stroke="'+skDD+'" stroke-width="1.2" fill="none" opacity=".7"/>'+
'<path d="M'+(50+w-1.4)+' 53q-2.6 2-1.4 5.4" stroke="'+skDD+'" stroke-width="1.2" fill="none" opacity=".7"/>'+
'<path d="'+head+'" fill="url(#'+g+'s)"/>'+
'<path d="M'+(50-w)+' 46Q'+(50-w)+' 62 '+(50-jaw)+' 76Q50 84.5 50 84.5Q50 78 '+(50-jaw+3)+' 70Q'+(50-w+4)+' 58 '+(50-w)+' 46Z" fill="'+skDD+'" opacity=".16"/>'+
'<ellipse cx="50" cy="34" rx="15" ry="8" fill="#fff" opacity=".13"/>'+
'<circle cx="31.5" cy="62" r="5.4" fill="#FF8FA3" opacity="'+(boy?.3:.46)+'"/><circle cx="68.5" cy="62" r="5.4" fill="#FF8FA3" opacity="'+(boy?.3:.46)+'"/>'+
brow+eye(40.5,-1)+eye(59.5,1)+
'<path d="M50 54.5Q48.2 60.4 50.2 61.9Q51.6 62.4 52.6 61.2" fill="none" stroke="'+skDD+'" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>'+
'<circle cx="48.4" cy="61.6" r=".8" fill="'+skDD+'" opacity=".6"/><circle cx="52.2" cy="61.4" r=".8" fill="'+skDD+'" opacity=".6"/>'+
mouth+'<path d="M46 75.4Q50 77 54 75.4" stroke="'+skDD+'" stroke-width="1" fill="none" opacity=".4"/>'+
frontHair(st,hc,hcD,boy)+(HAT[L.hat]?HAT[L.hat](ac):"")+(GLS[L.gls]||"")+
'</g>'+(FRM[L.frm]||"")+'</svg>'}
function sigOf(l,s){return s+"|"+l.g+l.skin+l.hair+l.hc+l.eye+l.acc+l.hat+l.gls+l.frm}
function put(el,look,size,crown){
if(!el)return;var sg=sigOf(look,size)+(crown?"|c":"");
if(el.dataset.face===sg)return;el.dataset.face=sg;
el.innerHTML=AV2(look,size)+(crown?'<span class="crown">👑</span>':"")}
function putSvg(box,look,size){
if(!box)return;var sg=sigOf(look,size);
if(box.dataset.face===sg)return;box.dataset.face=sg;
var t=document.createElement("div");t.innerHTML=AV2(look,size);
var nw=t.firstChild,old=box.querySelector("svg");
if(old)box.replaceChild(nw,old);else box.insertBefore(nw,box.firstChild)}
function sz(box,def){var s=box&&box.querySelector("svg");return s?(+s.getAttribute("width")||def):def}
function faces(){
var me=F.ME(),ld=F.LD();if(!me)return;
put(Q("#rAv"),me.look,32,DB.leaderId===me.id);
put(Q("#tAv"),me.look,30,false);
var st=Q("#strip .av");if(st)put(st,me.look,sz(st,46),DB.leaderId===me.id);
var lb=Q("#leadB .av");if(lb&&ld)put(lb,ld.look,sz(lb,40),true);
var lc=Q("#sqR .ldc .av");if(lc&&ld)put(lc,ld.look,sz(lc,44),true);
var cur=Q("#sqR .reel .cur");
if(cur){var shown=ld||F.IN()[0]||DB.players[0];if(shown)putSvg(cur,shown.look,sz(cur,84))}
[].forEach.call(document.querySelectorAll("#sqL .pin2"),function(row,i){
var p=DB.players[i];if(p)put(row.querySelector(".av"),p.look,36,DB.leaderId===p.id)});
var sorted=DB.players.slice().sort(function(a,b){return b.xp-a.xp});
var podOrder=[sorted[1],sorted[0],sorted[2]].filter(Boolean);
[].forEach.call(document.querySelectorAll("#pod .pod"),function(el,i){
var p=podOrder[i];if(p)put(el.querySelector(".av"),p.look,sz(el,56),DB.leaderId===p.id)});
[].forEach.call(document.querySelectorAll("#rb tr"),function(tr,i){
var p=sorted[i];if(p)put(tr.querySelector(".av"),p.look,34,DB.leaderId===p.id)});
[].forEach.call(document.querySelectorAll("#roster .rr"),function(row,i){
var p=DB.players[i];if(p)put(row.querySelector(".av"),p.look,34,DB.leaderId===p.id)});
var ped=Q("#agL .ped");if(ped)putSvg(ped,me.look,sz(ped,160));
var wg=Q("#wg"),wt=Q("#wt .chip.on");
if(wg&&wt&&wt.dataset.t==="hair"){
var set=hairSet(me.look.g),cur2=normHair(me.look),sig=lookSig(me.look,cur2);
if(!wgMatches(wg,set)||wg.dataset.sig!==sig){wg.dataset.sig=sig;
wg.innerHTML=set.map(function(h){var o=Object.assign({},me.look,{hair:h[0],hat:"none"});
return '<button class="wc'+(cur2===h[0]?" on":"")+'" data-act="look" data-k="hair" data-v="'+h[0]+'">'+AV2(o,52)+'<span class="wn">'+h[1]+'</span></button>'}).join("")}
else[].forEach.call(wg.querySelectorAll('.wc[data-k="hair"]'),function(b){b.classList.toggle("on",b.getAttribute("data-v")===cur2)});
}else if(wg){wg.dataset.sig="";
[].forEach.call(wg.querySelectorAll(".wc"),function(c){
var k=c.dataset.k,v=c.dataset.v;if(!k)return;
var o=Object.assign({},me.look);o[k]=(k==="skin"||k==="eye"||k==="hc")?+v:v;
putSvg(c,o,52)});
var pv=wg.querySelector("div > svg");
if(pv&&pv.parentNode)putSvg(pv.parentNode,me.look,sz(pv.parentNode,108))}
var ob=Q("#obAv");
if(ob){var o2=Object.assign({},me.look);
var gb=Q("#obG button.on");if(gb)o2.g=gb.dataset.g;
var sb=Q("#obS .co.on");if(sb)o2.skin=+sb.dataset.s;
putSvg(ob,o2,sz(ob,144))}
var pa=Q("#pAv");
if(pa){var o3=Object.assign({},me.look);
var g2=Q("#mc .seg button.on");if(g2&&g2.dataset.g)o3.g=g2.dataset.g;
var s2=Q("#mc .co.on");if(s2&&s2.dataset.s!=null)o3.skin=+s2.dataset.s;
putSvg(pa,o3,sz(pa,96))}
[].forEach.call(document.querySelectorAll("#mc .pk"),function(pk){
var pid=pk.dataset.p||pk.dataset.id,p=pid?F.BY(pid):null;
if(p)put(pk.querySelector(".av"),p.look,sz(pk,38),DB.leaderId===p.id)})}
/* ---------- сеть ---------- */
var TE=new TextEncoder(),TD=new TextDecoder();
var BROKERS=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
var N={ws:null,state:"off",room:"",host:false,me:"",buf:new Uint8Array(0),broker:0,t1:0,t2:0,t3:0,last:0,msg:"",dead:false};
var DEL={},sentSub={},lastPos=null;
function mstr(s){var b=TE.encode(s),a=[b.length>>8,b.length&255],i;for(i=0;i<b.length;i++)a.push(b[i]);return a}
function mlen(n){var a=[],d;do{d=n%128;n=Math.floor(n/128);if(n>0)d|=128;a.push(d)}while(n>0);return a}
function mpk(t,b){var h=[t].concat(mlen(b.length)),u=new Uint8Array(h.length+b.length),i;u.set(h,0);for(i=0;i<b.length;i++)u[h.length+i]=b[i];return u}
function topic(s){return"fs21/r/"+N.room+"/"+s}
function pub(s,o,ret){if(N.dead||!N.ws||N.state!=="on")return false;
try{var p=TE.encode(JSON.stringify(o)),b=mstr(topic(s)),i;for(i=0;i<p.length;i++)b.push(p[i]);N.ws.send(mpk(ret?0x31:0x30,b));return true}catch(e){return false}}
function prof(){var p=F.BY(N.me)||F.ME();return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}
function stop(){clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.t1=N.t2=N.t3=0;
if(N.ws){try{N.ws.onclose=null;N.ws.close()}catch(e){}}N.ws=null;N.buf=new Uint8Array(0)}
function solo(){var m=F.ME();if(!m)return;DB.players=[m];DB.inGame=[m.id];
if(DB.leaderId&&DB.leaderId!==m.id)DB.leaderId=null;F.SAVE()}
function start(code,asHost){code=String(code||"").replace(/\D/g,"");
if(code.length!==4){F.TS("🔑","Код — 4 цифры");return}
stop();N.room=code;N.host=!!asHost;N.me=DB.activeId;
if(asHost){solo();DB.missions=DB.missions.filter(function(m){return!!m.scene});DB.subs=[]}
DB.net={room:code,me:N.me,host:N.host};F.SAVE();open()}
function open(){if(N.dead)return;N.state="conn";N.msg="Подключаюсь…";lobby();schedule();
var ws;try{ws=new WebSocket(BROKERS[N.broker%BROKERS.length],"mqtt")}catch(e){N.state="off";N.msg="Нет сети";lobby();schedule();return}
N.ws=ws;ws.binaryType="arraybuffer";
ws.onopen=function(){ws.send(mpk(0x10,mstr("MQTT").concat([4,2,0,60],mstr("fs"+N.me+F.U()))))};
ws.onmessage=function(ev){feed(new Uint8Array(ev.data))};ws.onerror=function(){};
ws.onclose=function(){if(N.dead||!N.room)return;N.state="recon";N.msg="Переподключаюсь…";lobby();schedule();
clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);N.broker++;
setTimeout(function(){if(!N.dead&&N.room)open()},1800)}}
function ready(){N.state="on";N.msg="В сети";N.last=Date.now();
N.ws.send(mpk(0x82,[0,1].concat(mstr(topic("#")),[0])));
clearInterval(N.t1);clearInterval(N.t2);clearInterval(N.t3);
N.t1=setInterval(function(){if(N.ws&&N.state==="on"){try{N.ws.send(new Uint8Array([192,0]))}catch(e){}}},25000);
N.t2=setInterval(function(){if(N.host){prune();broadcast()}else pub("a",{t:"hb",from:N.me,p:prof()});push()},5000);
N.t3=setInterval(function(){if(N.host||!N.last)return;
if(Date.now()-N.last>26000){var o=DB.players.filter(function(p){return p.id!==N.me&&Date.now()-(p.seen||0)<45000});
if(!o.length){N.host=true;DB.net.host=true;F.TS("👑","Хост пропал — ты теперь хост");broadcast()}}},9000);
if(N.host)broadcast();else pub("a",{t:"join",from:N.me,p:prof()});
push(true);lobby();F.TOP();if(!typing())F.DRAW();schedule();F.S.p("ok");F.TS("🌐","Игра "+N.room+" — на связи")}
function feed(ch){var m=new Uint8Array(N.buf.length+ch.length);m.set(N.buf);m.set(ch,N.buf.length);N.buf=m;
for(;;){if(N.buf.length<2)return;var i=1,mu=1,len=0,b;
for(;;){if(i>=N.buf.length)return;b=N.buf[i++];len+=(b&127)*mu;mu*=128;if(!(b&128))break}
if(N.buf.length<i+len)return;
var t=N.buf[0]>>4,body=N.buf.subarray(i,i+len);N.buf=N.buf.slice(i+len);
if(t===2)ready();
else if(t===3){var tl=(body[0]<<8)|body[1],tp=TD.decode(body.subarray(2,2+tl)),tx=TD.decode(body.subarray(2+tl));if(tx)handle(tp,tx)}}}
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
if(prev!==DB.leaderId&&DB.leaderId){var L=F.BY(DB.leaderId);
if(L){F.S.p("crown");F.BU(innerWidth/2,innerHeight/2,110);F.TS("👑","Ведущий: "+F.E(L.name))}}}
function broadcast(){if(!N.host||N.state!=="on")return;
pub("s",{t:"s",host:N.me,ts:Date.now(),pl:DB.players.map(function(p){return{id:p.id,name:p.name,look:p.look,xp:p.xp,solved:p.solved,created:p.created,led:p.led,best:p.best}}),
leader:DB.leaderId,mode:DB.leaderMode,ms:DB.missions.filter(function(m){return!m.scene}).map(function(m){return m.id}),
sb:DB.subs.map(function(s){return{id:s.id,mid:s.mid,from:s.from,at:s.at,st:s.st,by:s.by||"",vt:s.vt||0}})},true)}
function action(o){
if(o.t==="join"||o.t==="hb"){var p=F.BY(o.p.id);
if(!p){p={id:o.p.id,name:o.p.name,look:F.DL(),xp:0,solved:0,created:0,led:0,best:0,clean:0,field:0,badges:[],seen:0};
DB.players.push(p);F.S.p("ok");F.BU(innerWidth*.3,innerHeight*.4,60);F.TS("🎉",F.E(o.p.name)+" присоединился!")}
p.name=o.p.name;p.look=Object.assign(F.DL(),o.p.look);p.xp=o.p.xp;p.solved=o.p.solved;p.created=o.p.created;p.led=o.p.led;p.best=o.p.best;p.seen=Date.now();
DB.inGame=DB.players.map(function(x){return x.id});F.SAVE();broadcast();F.TOP();if(!typing())F.DRAW();lobby();schedule()}
else if(o.t==="leave"){DB.players=DB.players.filter(function(x){return x.id!==o.from});
DB.inGame=DB.players.map(function(x){return x.id});if(DB.leaderId===o.from)DB.leaderId=null;
F.SAVE();broadcast();if(!typing())F.DRAW();lobby();schedule()}
else if(o.t==="mis"){if(addMission(o.m))broadcast()}
else if(o.t==="sub"){if(indexSub(o.s))broadcast()}
else if(o.t==="ver"){var s=DB.subs.filter(function(x){return x.id===o.id})[0];
if(s&&s.st==="wait"){s.st=o.ok?"ok":"no";s.by=o.from;s.vt=Date.now();F.SAVE();broadcast();schedule();leadSync();
F.TS(o.ok?"✅":"↩️","Вердикт отправлен игроку")}}}
function prune(){var now=Date.now();
DB.players=DB.players.filter(function(p){return p.id===N.me||now-(p.seen||0)<120000});
DB.inGame=DB.players.map(function(p){return p.id});if(DB.leaderId&&!F.BY(DB.leaderId))DB.leaderId=null}
function addMission(m){if(!m||!m.id)return false;if(DB.missions.some(function(x){return x.id===m.id}))return false;
m.decoys=[];m.author=m.author||{name:"Друг",look:F.DL()};
m.author.look=Object.assign(F.DL(),m.author.look);if(m.author.look.g!=="m")m.author.look.g="f";
m.net=true;DB.missions.unshift(m);F.SAVE();if(!typing())F.DRAW();schedule();
F.S.p("ok");F.BU(innerWidth*.7,innerHeight*.35,70);
F.TS("📥","Новое место "+F.CN(m)+" от "+F.E(m.author.name));return true}
function mine(){return DB.missions.filter(function(m){return m.authorId===N.me&&!m.scene})}
function push(force){
mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:N.state==="on"?"wait":"off",n:0}});
if(N.state!=="on"){mine().forEach(function(m){if(DEL[m.id].st!=="sent")DEL[m.id].st="off"});schedule();return}
var ch=false;
mine().forEach(function(m){var d=DEL[m.id];if((d.st==="sent"||d.st==="fail")&&!force)return;
d.n++;m.decoys=[];
if(!pub("m/"+m.id,m,true)){d.st="wait";return}
if(N.host){if(d.st!=="sent")ch=true;d.st="sent";broadcast()}
else{pub("a",{t:"mis",from:N.me,m:m});d.st=d.n>5?"fail":"wait"}});
DB.subs.forEach(function(s){if(s.from===N.me&&!sentSub[s.id]&&getImg(s.id)){
if(pub("p/"+s.id,{id:s.id,mid:s.mid,from:s.from,at:s.at,img:getImg(s.id)},true)){sentSub[s.id]=1;
if(!N.host)pub("a",{t:"sub",from:N.me,s:{id:s.id,mid:s.mid,from:s.from,at:s.at}})}}});
if(ch){F.S.p("ok");F.BU(innerWidth*.5,innerHeight*.5,60)}schedule()}
function leave(){if(N.state==="on"){pub("a",{t:"leave",from:N.me});if(N.host)pub("s","",true)}
stop();N.room="";N.host=false;N.state="off";DB.net=null;DEL={};solo();F.SAVE();lobby();F.TOP();F.DRAW();schedule()}
/* ---------- хранилище кадров ---------- */
function idx(){try{return JSON.parse(localStorage.getItem("fs_img_idx")||"[]")}catch(e){return[]}}
function getImg(id){try{return localStorage.getItem("fs_img_"+id)||""}catch(e){return""}}
function putImg(id,data){var l=idx();
try{localStorage.setItem("fs_img_"+id,data);l.push(id);
while(l.length>14){var old=l.shift();localStorage.removeItem("fs_img_"+old)}
localStorage.setItem("fs_img_idx",JSON.stringify(l))}catch(e){
while(l.length>2){var o=l.shift();try{localStorage.removeItem("fs_img_"+o)}catch(x){}}
try{localStorage.setItem("fs_img_"+id,data);l.push(id);localStorage.setItem("fs_img_idx",JSON.stringify(l))}
catch(x){F.TS("💾","Мало памяти — фото не сохранено")}}}
function indexSub(s){if(!s||!s.id)return false;if(DB.subs.some(function(x){return x.id===s.id}))return false;
DB.subs.push({id:s.id,mid:s.mid,from:s.from,at:s.at,st:"wait",by:"",vt:0});F.SAVE();
var m=DB.missions.filter(function(x){return x.id===s.mid})[0];
if(m&&m.authorId===N.me){F.S.p("ok");F.BU(innerWidth*.6,innerHeight*.4,60);
var w=F.BY(s.from);F.TS("📸",(w?F.E(w.name):"Игрок")+" прислал фото на проверку!")}
schedule();leadSync();return true}
function gotSub(o){if(!o||!o.id)return;if(o.img)putImg(o.id,o.img);sentSub[o.id]=1;
if(indexSub(o)&&N.host)broadcast();else{schedule();leadSync()}}
function mergeSubs(list){if(!list)return;var ch=false;
list.forEach(function(s){var e=DB.subs.filter(function(x){return x.id===s.id})[0];
if(!e){DB.subs.push({id:s.id,mid:s.mid,from:s.from,at:s.at,st:s.st,by:s.by||"",vt:s.vt||0});ch=true;return}
if(e.st!==s.st){e.st=s.st;e.by=s.by;e.vt=s.vt;ch=true;if(e.from===N.me&&s.st!=="wait")verdict(e)}});
if(ch){F.SAVE();schedule();leadSync();seekSync()}}
function verdict(s){if(s.aw)return;s.aw=true;
var m=DB.missions.filter(function(x){return x.id===s.mid})[0],p=F.BY(N.me);if(!m||!p)return;
if(s.st==="ok"){var b=F.SN(p),xp=F.BX2(m);p.xp+=xp;p.solved++;p.best=Math.max(p.best,xp);
F.BG(p,"first");F.BG(p,"field");F.CH(p,b);DB.prog[m.id+":"+p.id]={state:"solved",res:{fin:xp}};
F.S.p("win");F.BU(innerWidth/2,innerHeight/2,150);F.TS("🏆","Ведущий подтвердил! +"+xp+" XP");
if(SEEK&&SEEK.m.id===m.id){SEEK.phase="ok";renderSeek()}}
else{F.S.p("no");F.TS("↩️","Ведущий: не то место или ракурс");
if(SEEK&&SEEK.m.id===m.id){SEEK.phase="no";renderSeek()}}
F.SAVE();F.TOP();if(!typing())F.DRAW();
if(N.host)broadcast();else pub("a",{t:"hb",from:N.me,p:prof()})}

/* ---------- гео ---------- */
function dist(a,b,c,d){var r=function(v){return v*Math.PI/180},x=r(c-a),y=r(d-b);
var h=Math.sin(x/2)*Math.sin(x/2)+Math.cos(r(a))*Math.cos(r(c))*Math.sin(y/2)*Math.sin(y/2);
return 12742000*Math.asin(Math.sqrt(h))}
function bear(a,b,c,d){var r=function(v){return v*Math.PI/180},y=Math.sin(r(d-b))*Math.cos(r(c));
var x=Math.cos(r(a))*Math.sin(r(c))-Math.sin(r(a))*Math.cos(r(c))*Math.cos(r(d-b));
return(Math.atan2(y,x)*180/Math.PI+360)%360}
function grab(cb){if(!navigator.geolocation){F.TS("📍","GPS недоступен");return}
navigator.geolocation.getCurrentPosition(function(p){
lastPos={lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy)};
if(cb)cb(lastPos)},function(){F.TS("📍","GPS не ответил")},{enableHighAccuracy:true,timeout:9000})}

/* ---------- искатель ---------- */
var SEEK=null;
function srcOf(m){if(m.img)return m.img;var el=document.querySelector('[data-th="'+m.id+'"] img');return el?el.src:""}
function openSeek(m){
if(SEEK)closeSeek();
var s=DB.subs.filter(function(x){return x.mid===m.id&&x.from===N.me}).sort(function(a,b){return b.at-a.at})[0];
SEEK={m:m,sub:s||null,phase:s?(s.st==="ok"?"ok":s.st==="no"?"no":"wait"):"look",
radar:false,watch:0,raf:0,pos:null,d:null,brg:0,range:100,shot:"",near:false};
Q("#fsSeek").classList.add("on");renderSeek();F.S.p("tap")}
function closeSeek(){if(!SEEK)return;stopRadar();SEEK=null;
Q("#fsSeek").classList.remove("on");Q("#fsSeek").innerHTML="";F.TOP();if(!typing())F.DRAW();schedule()}
function stopRadar(){if(!SEEK)return;
if(SEEK.watch){try{navigator.geolocation.clearWatch(SEEK.watch)}catch(e){}SEEK.watch=0}
if(SEEK.raf){cancelAnimationFrame(SEEK.raf);SEEK.raf=0}}
function renderSeek(){
if(!SEEK)return;var m=SEEK.m,src=srcOf(m),ph=SEEK.phase,r=F.BX2(m);
var head='<div class="fsHead"><button class="bk" data-fs="close">←</button><div class="fsT">МЕСТО '+F.CN(m)+
'<small>загадал '+F.E(m.author.name)+' · награда '+r+' XP</small></div><button class="ib" data-fs="help" style="margin-left:auto">❓</button></div>';
var left='<div class="fsPhoto">'+(src?'<img src="'+src+'">':'<div style="padding:40px;text-align:center">🖼</div>')+
'<div class="cap">Сними с этого же ракурса</div></div>';
var right="";
if(ph==="look")right='<div class="fsStat"><b>Как играть.</b> Узнай место по фото. Дойди до него, встань там же и сними так, чтобы кадр совпал. Отправь фото ведущему — он подтвердит.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bg big w" data-fs="shot">📸 Я на месте — снять фото</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bs w" data-fs="radar">'+(m.gps?"🛰 Не узнаю место — включить радар":"🛰 Радар недоступен: нет точки")+'</button></div>'+
(m.gps?'<p class="note">Радар покажет мигающую точку снимка и расстояние до неё в реальном времени.</p>':"");
else if(ph==="shot")right='<div class="fsStat wait"><b>Проверь кадр.</b> Слева загаданное место, справа твой снимок. Совпадают ракурс и детали?</div>'+
'<div class="row" style="margin-top:10px"><button class="btn big w" data-fs="send">📤 Отправить ведущему</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bw sm g2" data-fs="shot">↺ Переснять</button><button class="btn bw sm g2" data-fs="look">← Назад</button></div>';
else if(ph==="wait")right='<div class="fsStat wait"><b>⏳ У ведущего на проверке.</b> Отправлено '+
new Date(SEEK.sub.at).toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+'. Как только он посмотрит — придёт ответ.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bw w" data-fs="close">Искать другие места</button></div>';
else if(ph==="ok")right='<div class="fsStat ok"><b>🏆 Подтверждено!</b> «'+F.E(m.ans)+'» засчитано, +'+r+' XP.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn bg big w" data-fs="close">К другим местам →</button></div>';
else right='<div class="fsStat no"><b>↩️ Ведущий не принял кадр.</b> Скорее всего другой ракурс или не то место. Подойди ближе и сними ещё раз.</div>'+
'<div class="row" style="margin-top:10px"><button class="btn big w" data-fs="shot">📸 Снять заново</button></div>'+
'<div class="row" style="margin-top:8px"><button class="btn bs sm g2" data-fs="radar">🛰 Радар</button><button class="btn bw sm g2" data-fs="close">Выйти</button></div>';
var pair=(ph==="shot"&&SEEK.shot)?'<div class="fsPair" style="margin-top:11px"><div><div class="fsPhoto"><img src="'+src+'"></div><div class="fsLab">загадано</div></div><div><div class="fsPhoto"><img src="'+SEEK.shot+'"></div><div class="fsLab">твой кадр</div></div></div>':"";
var sent=(ph!=="look"&&ph!=="shot"&&SEEK.sub&&getImg(SEEK.sub.id))?'<div class="fsPair" style="margin-top:11px"><div><div class="fsPhoto"><img src="'+src+'"></div><div class="fsLab">загадано</div></div><div><div class="fsPhoto"><img src="'+getImg(SEEK.sub.id)+'"></div><div class="fsLab">отправлено</div></div></div>':"";
var rad=SEEK.radar?'<div class="radar" style="margin-top:11px"><canvas id="fsRadar" width="320" height="320"></canvas>'+
(SEEK.pos?"":'<div class="off"><div><b>🛰 Ловлю спутники…</b><p>Выйди на улицу и разреши геолокацию. Точка появится, как только телефон поймёт, где ты.</p><button class="btn bs sm" data-fs="radar">↻ Повторить</button></div></div>')+
'</div><div class="fsDist"><b id="fsD">—</b><span>метров до точки</span></div><div class="fsHeat" id="fsH">ищем сигнал…</div>':"";
Q("#fsSeek").innerHTML='<div class="fsIn"><div class="fsWrap">'+head+'<div class="fsCols"><div>'+left+pair+sent+'</div><div>'+right+rad+'</div></div></div></div>';
if(SEEK.radar)startLoop()}
function startLoop(){if(!SEEK||SEEK.raf)return;var t0=performance.now();
function step(t){if(!SEEK||!SEEK.radar){if(SEEK)SEEK.raf=0;return}drawRadar(t-t0);SEEK.raf=requestAnimationFrame(step)}
SEEK.raf=requestAnimationFrame(step)}
function enableRadar(){
if(!SEEK)return;var m=SEEK.m;
if(!m.gps){F.TS("📍","Ведущий не отметил точку");return}
SEEK.radar=true;renderSeek();
if(!navigator.geolocation){F.TS("📍","GPS недоступен на этом устройстве");return}
if(SEEK.watch)navigator.geolocation.clearWatch(SEEK.watch);
SEEK.watch=navigator.geolocation.watchPosition(function(p){
if(!SEEK)return;SEEK.pos={lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy)};
SEEK.d=dist(SEEK.pos.lat,SEEK.pos.lng,m.gps.lat,m.gps.lng);
SEEK.brg=bear(SEEK.pos.lat,SEEK.pos.lng,m.gps.lat,m.gps.lng);
var near=Math.max(m.gps.r||25,15);
if(SEEK.d<=near&&!SEEK.near){SEEK.near=true;F.S.p("ok");F.BU(innerWidth*.7,innerHeight*.5,70);F.TS("🔥","Ты на месте! Снимай с того же ракурса")}
if(SEEK.d>near*1.6)SEEK.near=false},function(e){if(!SEEK)return;
var o=Q("#fsSeek .radar .off");
if(o)o.innerHTML='<div><b>🛰 Нет сигнала</b><p>'+(e&&e.code===1?"Доступ к геолокации запрещён":"Спутники не отвечают")+'. Проверь разрешения и выйди на открытое место.</p><button class="btn bs sm" data-fs="radar">↻ Повторить</button></div>'},
{enableHighAccuracy:true,maximumAge:1500,timeout:20000})}
function drawRadar(t){
var c=Q("#fsRadar");if(!c||!SEEK)return;var x=c.getContext("2d"),cx=160,cy=160,R=148;
x.clearRect(0,0,320,320);
var g=x.createRadialGradient(cx,cy,8,cx,cy,R);g.addColorStop(0,"#1B5C4A");g.addColorStop(1,"#08201B");
x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();
var d=SEEK.d,range=d?Math.max(30,Math.ceil(d*1.35/10)*10):100;SEEK.range+=(range-SEEK.range)*.12;
x.strokeStyle="rgba(139,232,60,.22)";x.lineWidth=1.5;
for(var i=1;i<=4;i++){x.beginPath();x.arc(cx,cy,R*i/4,0,7);x.stroke()}
x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
x.save();x.translate(cx,cy);x.rotate(t/1400);
var sg=x.createLinearGradient(0,0,R,0);sg.addColorStop(0,"rgba(139,232,60,.3)");sg.addColorStop(1,"rgba(139,232,60,0)");
x.fillStyle=sg;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,-.55,0);x.closePath();x.fill();x.restore();
x.fillStyle="rgba(223,247,201,.75)";x.font="900 11px system-ui";x.textAlign="center";x.fillText("С",cx,cy-R+14);
x.font="800 9px system-ui";x.fillStyle="rgba(223,247,201,.5)";x.fillText(Math.round(SEEK.range)+" м",cx+R-24,cy-6);
if(SEEK.pos&&d!=null){
var ra=SEEK.brg*Math.PI/180,px=cx+Math.sin(ra)*(d/SEEK.range)*R,py=cy-Math.cos(ra)*(d/SEEK.range)*R;
var dd=Math.hypot(px-cx,py-cy);if(dd>R-12){px=cx+(px-cx)/dd*(R-12);py=cy+(py-cy)/dd*(R-12)}
var pl=.55+.45*Math.sin(t/220);
x.globalAlpha=.3*pl;x.fillStyle="#FFD84D";x.beginPath();x.arc(px,py,22+8*pl,0,7);x.fill();
x.globalAlpha=1;x.fillStyle="#FFD84D";x.beginPath();x.arc(px,py,8,0,7);x.fill();
x.strokeStyle="#fff";x.lineWidth=2.5;x.beginPath();x.arc(px,py,13,0,7);x.stroke();
x.strokeStyle="rgba(255,216,77,.55)";x.lineWidth=2;x.setLineDash([5,6]);
x.beginPath();x.moveTo(cx,cy);x.lineTo(px,py);x.stroke();x.setLineDash([]);
x.fillStyle="rgba(53,182,245,.18)";x.beginPath();
x.arc(cx,cy,Math.max(10,Math.min(R*.4,(SEEK.pos.acc/SEEK.range)*R)),0,7);x.fill()}
x.fillStyle="#35B6F5";x.beginPath();x.arc(cx,cy,8,0,7);x.fill();
x.strokeStyle="#fff";x.lineWidth=3;x.beginPath();x.arc(cx,cy,8,0,7);x.stroke();
var de=Q("#fsD"),he=Q("#fsH");
if(de)de.textContent=SEEK.d!=null?(SEEK.d<1000?Math.round(SEEK.d):(SEEK.d/1000).toFixed(2)+"к"):"—";
if(he){var nr=Math.max((SEEK.m.gps&&SEEK.m.gps.r)||25,15),tx="ищем сигнал…",hot=false;
if(SEEK.d!=null){if(SEEK.d<=nr){tx="🔥 ТЫ НА МЕСТЕ — снимай!";hot=true}
else if(SEEK.d<=nr*2.5)tx="🔥 очень горячо";
else if(SEEK.d<=nr*6)tx="🌡 тепло · точность ±"+SEEK.pos.acc+" м";
else if(SEEK.d<=nr*15)tx="🧊 прохладно · точность ±"+SEEK.pos.acc+" м";
else tx="❄️ далеко · точность ±"+SEEK.pos.acc+" м"}
he.textContent=tx;he.className="fsHeat"+(hot?" hot":"")}}
function takeShot(){var i=document.createElement("input");i.type="file";i.accept="image/*";i.capture="environment";
i.onchange=function(){var f=i.files[0];if(!f)return;var rd=new FileReader();
rd.onload=function(){var im=new Image();im.onload=function(){
var c=document.createElement("canvas"),s=Math.min(1,620/Math.max(im.width,im.height));
c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
c.getContext("2d").drawImage(im,0,0,c.width,c.height);
SEEK.shot=c.toDataURL("image/jpeg",.6);SEEK.phase="shot";F.S.p("shot");renderSeek()};im.src=String(rd.result)};
rd.readAsDataURL(f)};i.click()}
function sendShot(){
if(!SEEK||!SEEK.shot)return;var m=SEEK.m,me=N.me;
var s={id:F.U()+F.U(),mid:m.id,from:me,at:Date.now(),st:"wait",by:"",vt:0};
putImg(s.id,SEEK.shot);DB.subs.push(s);SEEK.sub=s;F.SAVE();
if(!m.authorId){s.st="ok";s.by=me;s.vt=Date.now();s.aw=false;verdict(s);SEEK.phase="ok";renderSeek();schedule();return}
if(N.state==="on"){
if(pub("p/"+s.id,{id:s.id,mid:s.mid,from:s.from,at:s.at,img:SEEK.shot},true)){sentSub[s.id]=1;
if(N.host)broadcast();else pub("a",{t:"sub",from:me,s:{id:s.id,mid:s.mid,from:s.from,at:s.at}})}
SEEK.phase="wait";F.S.p("ok");F.TS("📤","Фото у ведущего на проверке")}
else{SEEK.phase="wait";F.TS("📴","Нет сети — фото отправится, когда связь вернётся")}
renderSeek();schedule()}
function seekSync(){if(!SEEK)return;
var s=DB.subs.filter(function(x){return x.mid===SEEK.m.id&&x.from===N.me}).sort(function(a,b){return b.at-a.at})[0];
if(!s)return;SEEK.sub=s;var ph=s.st==="ok"?"ok":s.st==="no"?"no":"wait";
if(SEEK.phase!==ph&&SEEK.phase!=="shot"){SEEK.phase=ph;renderSeek()}}

/* ---------- проверка у ведущего ---------- */
var LEAD=false;
function mySubs(){var ids={};DB.missions.forEach(function(m){if(m.authorId===N.me)ids[m.id]=1});
return DB.subs.filter(function(s){return ids[s.mid]}).sort(function(a,b){return (a.st==="wait"?0:1)-(b.st==="wait"?0:1)||b.at-a.at})}
function waitN(){return mySubs().filter(function(s){return s.st==="wait"}).length}
function openLead(){LEAD=true;Q("#fsLead").classList.add("on");renderLead();F.S.p("tap")}
function closeLead(){LEAD=false;Q("#fsLead").classList.remove("on");Q("#fsLead").innerHTML="";F.TOP();if(!typing())F.DRAW();schedule()}
function leadSync(){if(LEAD)renderLead();schedule()}
function renderLead(){
if(!LEAD)return;var list=mySubs(),n=waitN();
var body=list.length?list.map(function(s){
var m=DB.missions.filter(function(x){return x.id===s.mid})[0],p=F.BY(s.from),img=getImg(s.id),src=m?srcOf(m):"";
var badge=s.st==="wait"?'<span class="fsBadge">ждёт решения</span>':s.st==="ok"?'<span class="fsBadge ok">принято</span>':'<span class="fsBadge no">отклонено</span>';
var acts=s.st==="wait"?'<div class="row" style="margin-top:10px"><button class="btn bg g2" data-fs="ok" data-id="'+s.id+'">✅ Это то место</button><button class="btn bw g2" data-fs="no" data-id="'+s.id+'">↩️ Не то</button></div>':'<div class="row" style="margin-top:10px"><button class="btn bw sm" data-fs="undo" data-id="'+s.id+'">↺ Пересмотреть</button></div>';
return '<div class="fsSub '+s.st+'"><div class="fsWho"><span class="av">'+(p?AV2(p.look,36):"🕵️")+'</span><div><div class="nm">'+F.E(p?p.name:"Игрок")+'</div><div class="s">место '+F.CN(m||{id:s.mid})+' · '+new Date(s.at).toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+'</div></div>'+badge+'</div>'+
'<div class="fsPair"><div><div class="fsPhoto">'+(src?'<img src="'+src+'">':"")+'</div><div class="fsLab">загадано</div></div>'+
'<div><div class="fsPhoto">'+(img?'<img src="'+img+'">':'<div style="padding:30px;text-align:center;font-size:11px;color:#8A7256">фото грузится…</div>')+'</div><div class="fsLab">кадр игрока</div></div></div>'+acts+'</div>'}).join("")
:'<div class="fsEmpty"><div>📭</div><b>Пока никто не прислал фото</b><p class="note">Загадай место в «Создать» — и сюда начнут приходить кадры на проверку.</p></div>';
Q("#fsLead").innerHTML='<div class="fsIn"><div class="fsWrap"><div class="fsHead"><button class="bk" data-fs="lclose">←</button>'+
'<div class="fsT">ПРОВЕРКА ФОТО<small>'+(n?"ждут решения: "+n:"всё разобрано")+' · ты ведущий</small></div>'+
'<button class="ib" data-fs="help" style="margin-left:auto">❓</button></div>'+
'<div class="fsStat" style="margin-bottom:12px"><b>Сравни два кадра.</b> Слева твоё загаданное место, справа снимок игрока. Совпадают место и ракурс — жми «Это то место», игрок сразу получит XP.</div>'+body+'</div></div>';
schedule()}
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
var OTA={cfg:{own:DEF_OWN,repo:"Fotosled",br:"main",auto:true},cache:null,remote:null,ready:null,
busy:false,st:"idle",msg:"Ещё не проверялось",pct:0,note:"",sig:""};
try{var oc=JSON.parse(localStorage.getItem(OGK));if(oc)Object.assign(OTA.cfg,oc)}catch(e){}
try{var k2=JSON.parse(localStorage.getItem(OCK));
if(k2&&k2.game&&k2.net&&k2.net.indexOf("netLobby")>=0&&k2.net.indexOf("AV2")>=0)OTA.cache=k2;
else if(k2)localStorage.removeItem(OCK)}catch(e){}
function otaCfgSave(){try{localStorage.setItem(OGK,JSON.stringify(OTA.cfg))}catch(e){}}
function otaBase(){return"https://raw.githubusercontent.com/"+String(OTA.cfg.own).trim()+"/"+String(OTA.cfg.repo).trim()+"/"+String(OTA.cfg.br).trim()+"/"}
function otaLog(ic,m){var b=Q("#otaLog");if(!b)return;var d=document.createElement("div");
d.innerHTML=ic+" <b>"+new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})+"</b> "+m;
b.appendChild(d);while(b.children.length>30)b.firstChild.remove();b.scrollTop=b.scrollHeight}
function otaKb(n){return Math.round(n/1024)+" КБ"}
function otaGet(u,ms){var ac=new AbortController(),t=setTimeout(function(){ac.abort()},ms||9000);
return fetch(u,{signal:ac.signal,cache:"no-store"}).then(function(r){clearTimeout(t);return r},function(e){clearTimeout(t);throw e})}
function otaPull(u,exp,onp){return otaGet(u,30000).then(function(r){
if(!r.ok)throw new Error("HTTP "+r.status);
var total=exp||+r.headers.get("content-length")||0;
if(!r.body||!r.body.getReader)return r.arrayBuffer().then(function(ab){var b=new Uint8Array(ab);onp(b.length,b.length);return{buf:b,text:TD.decode(b)}});
var rd=r.body.getReader(),ch=[],got=0;
function step(){return rd.read().then(function(s){
if(s.done){var b=new Uint8Array(got),o=0;ch.forEach(function(x){b.set(x,o);o+=x.length});onp(got,total||got);return{buf:b,text:TD.decode(b)}}
ch.push(s.value);got+=s.value.length;onp(got,total);return step()})}
return step()})}
function otaSha(b){try{return crypto.subtle.digest("SHA-256",b).then(function(h){
return[].map.call(new Uint8Array(h),function(x){return("0"+x.toString(16)).slice(-2)}).join("")},function(){return""})}catch(e){return Promise.resolve("")}}
function otaFile(name,meta,onp,tries){
return otaPull(otaBase()+"www/"+name+"?t="+Date.now(),meta.bytes||0,onp).then(function(res){
if(name==="game.html"&&(res.text.indexOf("FSOK")<0||!/<\/html>\s*$/.test(res.text)))throw new Error("файл игры повреждён");
if(name==="net.js"&&(res.text.indexOf("netLobby")<0||res.text.indexOf("AV2")<0))throw new Error("файл сети повреждён");
return otaSha(res.buf).then(function(h){
if(!(meta.sha256&&h===meta.sha256)&&meta.bytes&&res.buf.length!==meta.bytes)
throw new Error("размер не совпал: "+res.buf.length+" из "+meta.bytes);
return res})})
.catch(function(e){if(tries>1){otaLog("↻",name+": повтор ("+(4-tries)+"/3)");
return new Promise(function(r){setTimeout(r,900)}).then(function(){return otaFile(name,meta,onp,tries-1)})}throw e})}
function otaRender(){
if(!Q("#otaCard"))return;
var sg=[OTA.st,OTA.msg,Math.round(OTA.pct*100),OTA.cache?OTA.cache.v:0,OTA.remote?OTA.remote.v:0,!!OTA.ready,OTA.note].join("|");
if(OTA.sig===sg)return;OTA.sig=sg;
var c=Q("#otaCur"),r=Q("#otaRem"),s=Q("#otaSrc"),d=Q("#otaDot"),m=Q("#otaMsg"),b=Q("#otaBar"),n=Q("#otaNote"),a=Q("#otaApply");
if(c){c.textContent="стоит "+(OTA.cache?"v"+OTA.cache.v:"встроенная");c.className=OTA.cache?"cur":"off"}
if(r){r.textContent=OTA.remote?("в сети v"+OTA.remote.v):(OTA.st==="bad"?"нет связи":"не проверено");
r.className=(OTA.remote&&(!OTA.cache||OTA.remote.v>OTA.cache.v))?"new":(OTA.remote?"":"off")}
if(s)s.textContent=OTA.ready?"готово к установке":(OTA.cache?"из кэша":"из APK");
if(d)d.className=OTA.st==="idle"?"":OTA.st;
if(m)m.textContent=OTA.msg;
if(b)b.style.width=Math.round(OTA.pct*100)+"%";
if(n)n.textContent=OTA.note||"Прогресс, отряд и XP при обновлении не сбрасываются.";
if(a)a.disabled=!OTA.ready;
var nav=document.querySelector('.nb[data-v="set"]');
if(nav){var dd=nav.querySelector(".navdot");
if(OTA.ready&&!dd){var sp=document.createElement("span");sp.className="navdot";nav.appendChild(sp)}
if(!OTA.ready&&dd)dd.remove()}}
function otaCheck(force,silent){
if(OTA.busy)return Promise.resolve();
OTA.busy=true;OTA.st="check";OTA.msg="Проверяю обновления…";OTA.pct=0;OTA.ready=null;OTA.sig="";otaRender();
if(!silent)otaLog("🔎",otaBase()+"version.json");
return otaGet(otaBase()+"version.json?t="+Date.now(),8000).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
.then(function(m){OTA.remote=m;
if(OTA.cache&&m.v<=OTA.cache.v&&!force){OTA.st="ok";OTA.msg="Установлена свежая версия v"+OTA.cache.v;
OTA.pct=1;OTA.note=m.note||"";OTA.sig="";otaRender();if(!silent){F.S.p("ok");otaLog("✅","Обновлений нет")}return}
OTA.st="dl";OTA.msg="Скачиваю v"+m.v+"…";OTA.sig="";otaRender();
if(!silent)otaLog("⬇️","Обновление до v"+m.v+(m.note?" · "+m.note:""));
var fg=(m.files&&m.files["game.html"])||{},fn=(m.files&&m.files["net.js"])||{},G=null,Nn=null;
return otaFile("game.html",fg,function(a2,b2){OTA.pct=b2?a2/b2*.7:0;OTA.msg="Игра v"+m.v+" · "+otaKb(a2);OTA.sig="";otaRender()},3)
.then(function(res){G=res;OTA.msg="Сеть v"+m.v+"…";OTA.sig="";otaRender();
return otaFile("net.js",fn,function(a2,b2){OTA.pct=.7+(b2?a2/b2*.3:0);OTA.sig="";otaRender()},3)})
.then(function(res){Nn=res;var by=G.buf.length+Nn.buf.length;
OTA.ready={v:m.v,game:G.text,net:Nn.text,bytes:by};OTA.note=m.note||"";OTA.st="ok";OTA.pct=1;
OTA.msg="Готово к установке · v"+m.v+" · "+otaKb(by);OTA.sig="";otaRender();
F.S.p("ok");F.BU(innerWidth*.5,innerHeight*.5,80);otaLog("✅","Скачано v"+m.v+" — нажми «Применить»");
F.TS("🔄","Обновление v"+m.v+" готово",{l:"ПРИМЕНИТЬ",fn:otaApply})})})
.catch(function(e){var t=e.name==="AbortError"?"сеть не ответила":e.message;
OTA.st="bad";OTA.msg="Не удалось: "+t;OTA.pct=0;OTA.sig="";
OTA.note=/размер не совпал/.test(t)?"Манифест устарел. Запусти в GitHub: Actions → OTA manifest → Run workflow.":"Текущая версия осталась рабочей.";
otaRender();if(!silent){F.S.p("no");otaLog("⚠️",t)}})
.then(function(){OTA.busy=false;OTA.sig="";otaRender()})}
function otaApply(){
if(!OTA.ready)return;
if(!OTA.ready.net||OTA.ready.net.indexOf("AV2")<0){F.TS("⚠️","Обновление без сетевого модуля — отменено");otaLog("⛔","net.js не прошёл проверку");return}
F.SAVE();
try{localStorage.setItem(OCK,JSON.stringify({v:OTA.ready.v,game:OTA.ready.game,net:OTA.ready.net,bytes:OTA.ready.bytes,at:Date.now()}))}
catch(e){F.TS("💾","Не хватило памяти для обновления");otaLog("⚠️","Кэш переполнен");return}
otaLog("🚀","Запуск v"+OTA.ready.v);F.S.p("ok");
try{if(typeof window.__fsNetStop==="function")window.__fsNetStop()}catch(e){}
var html=OTA.ready.game,net=OTA.ready.net;
var re=/<script[^>]*src=["']net\.js["'][^>]*>\s*<\/script>/i;
html=re.test(html)?html.replace(re,"<scr"+"ipt>"+net+"<\/scr"+"ipt>"):html.replace("</body>","<scr"+"ipt>"+net+"<\/scr"+"ipt></body>");
setTimeout(function(){document.open();document.write(html);document.close()},260)}
function otaReset(){try{localStorage.removeItem(OCK)}catch(e){}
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
Q("#otaBr").addEventListener("change",function(e){OTA.cfg.br=e.target.value.trim()||"main";e.target.value=OTA.cfg.br;
otaCfgSave();OTA.remote=null;OTA.sig="";otaRender();otaLog("⚙️","Ветка: "+OTA.cfg.br)});
[rp,Q("#otaBr")].forEach(function(el){el.addEventListener("focus",function(){pending=true});el.addEventListener("blur",function(){setTimeout(refresh,80)})});
Q("#otaAuto").addEventListener("change",function(e){OTA.cfg.auto=e.target.checked;otaCfgSave();
otaLog("⚙️","Автопроверка: "+(e.target.checked?"вкл":"выкл"));F.S.p("tap")});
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
if(a==="hunt"){var t="📥 Проверка фото"+(waitN()?" ("+waitN()+")":"");
if(b.textContent!==t)b.textContent=t;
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
return '<div class="np'+cls+'"><span class="av">'+AV2(p.look,36)+(isL?'<span class="crown">👑</span>':"")+'</span><div class="g2"><div class="nm">'+F.E(p.name)+(p.id===N.me?' <span class="tn mu">(ты)</span>':"")+'</div><div class="s">'+F.E(p.xp+" XP")+'</div></div><span class="ndot'+(online?"":" off")+'"></span>'+act+'</div>'}).join("");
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
var e2=document.getElementById("netErr");if(e2)e2.textContent="";
el.blur();start(c,false)}
function mountLobby(){
var sq=document.getElementById("v-squad");if(!sq)return false;
if(document.getElementById("netLobby"))return true;
var d=document.createElement("div");d.id="netLobby";sq.insertBefore(d,sq.firstChild);
d.innerHTML='<div class="pan"><div id="netTop"></div><div id="netJoin"><div class="njoin">'+
'<input id="netCode" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Код из 4 цифр" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">'+
'<button class="btn bw sm" data-net="paste">📋</button><button class="btn bg" data-net="join">🔑 Войти</button></div>'+
'<div class="err2" id="netErr"></div></div><div id="netList"></div></div>';
var inp=d.querySelector("#netCode");
inp.addEventListener("input",function(){var v=inp.value.replace(/\D/g,"").slice(0,4);if(inp.value!==v)inp.value=v;
var e=document.getElementById("netErr");if(e)e.textContent=""});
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
else if(a==="lead"){F.SETL(t.dataset.id);DB.leaderMode="manual";F.SAVE();
if(N.host)broadcast();else pub("a",{t:"hb",from:N.me,p:prof()});lobby();schedule()}
else if(a==="copy"){if(navigator.clipboard)navigator.clipboard.writeText(N.room).then(function(){F.TS("📋","Код скопирован")}).catch(function(){F.TS("🔑","Код: "+N.room)});else F.TS("🔑","Код: "+N.room)}
else if(a==="invite"){F.TS("🔑","Код игры: "+N.room);F.CHAT()}});
lobby();return true}
function mount(){
mountLobby();
["fsSeek","fsLead","fsHelp"].forEach(function(id){if(!document.getElementById(id)){var e=document.createElement("div");e.id=id;document.body.appendChild(e)}});
Q("#fsSeek").addEventListener("click",onSeekClick);
Q("#fsLead").addEventListener("click",onLeadClick);
otaMount();applyDecor();
MO=new MutationObserver(function(){schedule()});
moEls=["cont","mc","ob","sqR","leadB","board","v-lab"].map(function(id){return document.getElementById(id)}).filter(Boolean);
moEls.forEach(function(el){MO.observe(el,{childList:true,subtree:true})});
guard=setInterval(function(){
if(dead)return;
if(!document.getElementById("netLobby"))mountLobby();
if(!document.getElementById("otaCard"))otaMount();
if(!document.getElementById("labGps"))decorateLab();
hideDecoys();schedule()},1200)}
function onSeekClick(e){var t=e.target.closest?e.target.closest("[data-fs]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.fs;
if(a==="close"){F.S.p("tap");closeSeek()}
else if(a==="help")openHelp();
else if(a==="shot"){F.S.p("tap");takeShot()}
else if(a==="look"){SEEK.phase="look";renderSeek()}
else if(a==="radar"){F.S.p("tap");enableRadar()}
else if(a==="send")sendShot()}
function onLeadClick(e){var t=e.target.closest?e.target.closest("[data-fs]"):null;if(!t)return;e.stopPropagation();
var a=t.dataset.fs,id=t.dataset.id;
if(a==="lclose"){F.S.p("tap");closeLead()}
else if(a==="help")openHelp();
else if(a==="ok")judge(id,true);
else if(a==="no")judge(id,false);
else if(a==="undo"){var s=DB.subs.filter(function(x){return x.id===id})[0];
if(s){s.st="wait";s.by="";F.SAVE();if(N.host)broadcast();else pub("a",{t:"ver",from:N.me,id:id,ok:false});renderLead();schedule()}}}
function refresh(){
if(typing()){pending=true;return}
if(N.state==="on")push();else mine().forEach(function(m){if(!DEL[m.id])DEL[m.id]={st:"off",n:0}});
lobby();schedule();pending=false}
function openHelp(){
var o=Q("#fsHelp");
o.innerHTML='<div class="fsHelpCard"><h3>🧭 '+NAME+' · как играть<button class="btn bw sm" data-hh style="margin-left:auto">✕</button></h3>'+
'<p>Никаких вариантов ответа и подсказок. Только фото, ноги и глаз.</p>'+
'<h4>Ведущий</h4><div class="hhSteps">'+
'<div class="hhStep"><b>1</b><span>«Создать» → снимает место, пишет название и жмёт «Захватить» — телефон запоминает GPS-точку кадра.</span></div>'+
'<div class="hhStep"><b>2</b><span>Публикует. Место мгновенно появляется у всего отряда на доске.</span></div>'+
'<div class="hhStep"><b>3</b><span>«Проверка фото» → сравнивает свой кадр с присланным и жмёт «Это то место» или «Не то».</span></div></div>'+
'<h4>Искатель</h4><div class="hhSteps">'+
'<div class="hhStep"><b>1</b><span>Открывает место на доске и смотрит фото. Узнал — идёт туда.</span></div>'+
'<div class="hhStep"><b>2</b><span>Не узнал — «Включить радар»: мигает жёлтая точка снимка, синяя точка — ты, расстояние в метрах.</span></div>'+
'<div class="hhStep"><b>3</b><span>Доходит, встаёт в ту же точку и снимает <b>с того же ракурса</b>. Отправляет кадр ведущему.</span></div>'+
'<div class="hhStep"><b>4</b><span>Ведущий подтвердил — 🏆 и XP. Отклонил — можно переснять и отправить снова.</span></div></div>'+
'<h4>Что показывает радар</h4><div class="hhGrid">'+
'<div class="hhM"><b>Жёлтая точка</b><em>Место, где стоял ведущий. Пульсирует, чтобы её было видно.</em></div>'+
'<div class="hhM"><b>Синяя точка</b><em>Ты. Голубой круг вокруг — погрешность GPS в метрах.</em></div>'+
'<div class="hhM"><b>Метры</b><em>Реальное расстояние до точки, пересчитывается каждый тик GPS.</em></div>'+
'<div class="hhM"><b>Кольца</b><em>Масштаб подстраивается сам: чем ближе, тем мельче деления.</em></div>'+
'<div class="hhM"><b>Температура</b><em>Далеко → прохладно → тепло → очень горячо → «ты на месте».</em></div>'+
'<div class="hhM"><b>Буква С</b><em>Север сверху. Пунктир ведёт от тебя к цели.</em></div></div>'+
'<h4>Агент</h4><p>Причёски отдельные для мальчиков и девочек, цвет волос, глаз, кожи и костюма, шляпы, очки и рамки — всё применяется сразу.</p>'+
'<h4>Обновления</h4><p>Настройки → «Обновления игры» → «Проверить», затем «Применить». Игра перезапустится на новой версии без переустановки APK.</p>'+
'<div class="row" style="margin-top:12px"><button class="btn bg big w" data-hh>Понятно, играем 🧭</button></div></div>';
o.classList.add("on");
o.onclick=function(e){if(e.target===o||(e.target.closest&&e.target.closest("[data-hh]"))){F.S.p("tap");o.classList.remove("on")}}}

/* ---------- события и запуск ---------- */
function onDocClick(e){
if(e.target.closest&&(e.target.closest("#netLobby")||e.target.closest("#otaCard")))return;
var c=e.target.closest?e.target.closest("[data-act]"):null;
if(c){var a=c.dataset.act;
if(a==="case"){e.stopPropagation();e.preventDefault();
var m=DB.missions.filter(function(x){return x.id===c.dataset.id})[0];if(!m)return;
if(m.authorId===N.me)openLead();else openSeek(m);return}
if(a==="hunt"||a==="shhunt"||a==="hstart"){e.stopPropagation();e.preventDefault();F.CM();openLead();return}
if(a==="help"){e.stopPropagation();e.preventDefault();F.CM();openHelp();return}
if(a==="capture"){setTimeout(function(){grab(function(){decorateLab()})},1200)}
if(a==="publish"){setTimeout(function(){
var m=window.MM;
if(m){m.decoys=[];
if(!m.gps&&lastPos){m.gps={lat:lastPos.lat,lng:lastPos.lng,r:25};F.TS("📍","Точка снимка прикреплена к месту")}
DEL[m.id]={st:"wait",n:0};F.SAVE();push(true)}
decorateLab()},220)}}
setTimeout(refresh,140)}
function onFocusOut(){setTimeout(refresh,90)}
function onUnload(){try{if(N.state==="on")pub("a",{t:"leave",from:N.me})}catch(e){}}
document.addEventListener("click",onDocClick,true);
document.addEventListener("focusout",onFocusOut);
window.addEventListener("beforeunload",onUnload);
window.addEventListener("pagehide",onUnload);

window.__fsNetStop=function(){
dead=true;N.dead=true;stop();clearInterval(guard);
if(MO){try{MO.disconnect()}catch(e){}MO=null}
if(decorRaf){cancelAnimationFrame(decorRaf);decorRaf=0}
stopRadar();
document.removeEventListener("click",onDocClick,true);
document.removeEventListener("focusout",onFocusOut);
window.removeEventListener("beforeunload",onUnload);
window.removeEventListener("pagehide",onUnload);
["netLobby","otaCard","fsSeek","fsLead","fsHelp","labGps","fsNetStyle"].forEach(function(id){
var el=document.getElementById(id);if(el&&el.parentNode)el.parentNode.removeChild(el)})};

try{
if(!(DB.net&&DB.net.room))solo();
mount();F.TOP();F.DRAW();
try{if(!localStorage.getItem("fs_help_sl")){localStorage.setItem("fs_help_sl","1");setTimeout(openHelp,700)}}catch(e){}
if(DB.net&&DB.net.room){N.me=DB.net.me||DB.activeId;start(DB.net.room,!!DB.net.host)}
if(OTA.cfg.auto)setTimeout(function(){if(!dead)otaCheck(false,true)},3200);
}catch(e){fatal(e.message)}
})();
