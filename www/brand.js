/* Следопыты · единое имя во всех экранах */
(function(){
"use strict";
if(window.__BRAND)return;window.__BRAND="Следопыты";
var NEW="Следопыты",RE=/фото[\s-]?след/gi,LAT=/foto[\s-]?sled/gi;
function fix(s){return s.replace(RE,NEW).replace(LAT,NEW)}
function title(){
var t=document.title||"";
var n=fix(t);
if(!n||n===t)n=NEW;
if(document.title!==n)document.title=n;
var m=document.querySelector('meta[name="application-name"]');
if(m&&m.getAttribute("content")!==NEW)m.setAttribute("content",NEW);
var a=document.querySelector('meta[name="apple-mobile-web-app-title"]');
if(a&&a.getAttribute("content")!==NEW)a.setAttribute("content",NEW)}
function skip(n){
var p=n.parentNode;if(!p)return true;
var t=(p.nodeName||"").toUpperCase();
return t==="SCRIPT"||t==="STYLE"||t==="TEXTAREA"||t==="NOSCRIPT"}
function walk(root){
if(!root)return;
if(root.nodeType===3){
if(skip(root))return;
var v=root.nodeValue;if(!v)return;
var n=fix(v);if(n!==v)root.nodeValue=n;
return}
if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
return skip(n)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}},false),list=[],c;
while((c=w.nextNode()))list.push(c);
list.forEach(function(n){var v=n.nodeValue;if(!v)return;var x=fix(v);if(x!==v)n.nodeValue=x});
if(root.nodeType===1){
["title","placeholder","aria-label","alt"].forEach(function(at){
var els=root.querySelectorAll("["+at+"]");
[].forEach.call(els,function(el){
var v=el.getAttribute(at);if(!v)return;var x=fix(v);if(x!==v)el.setAttribute(at,x)});
if(root.hasAttribute&&root.hasAttribute(at)){
var v2=root.getAttribute(at),x2=fix(v2);if(x2!==v2)root.setAttribute(at,x2)}})}}
function pass(){try{title();walk(document.body)}catch(e){}}
pass();
var busy=false,raf=0;
function schedule(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;run()})}
function run(){
if(busy)return;busy=true;
if(mo)mo.disconnect();
pass();
if(mo){try{mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}}
busy=false}
var mo=null;
if(document.body){
mo=new MutationObserver(schedule);
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
}
document.addEventListener("DOMContentLoaded",pass);
window.addEventListener("load",pass);
setInterval(function(){if(document.title!==fix(document.title||"")||/фото/i.test(document.title))title()},1500);
window.__brandPass=pass;
})();
