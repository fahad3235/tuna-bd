"use strict";
const SPECIES=[
{id:"frigate",kind:"neritic",en:"Frigate tuna",bn:"ফ্রিগেট টুনা",sci:"Auxis thazard",clues:["small","coastal","stripes"],enD:"Small neritic tuna, listed among Bangladesh's regularly fished tunas; taken in coastal waters by artisanal gill nets and hook-and-line as bycatch (IOTC 2020).",bnD:"ছোট উপকূলীয় টুনা; বাংলাদেশের নিয়মিত ধরা টুনার তালিকায় আছে, উপকূলে জাল ও বড়শিতে উপজাত হিসেবে ধরা পড়ে (IOTC 2020)।"},
{id:"bullet",kind:"neritic",en:"Bullet tuna",bn:"বুলেট টুনা",sci:"Auxis rochei",clues:["small","trawl"],enD:"Small neritic tuna usually shown in industrial trawler catch logs (IOTC 2020/2025).",bnD:"ছোট উপকূলীয় টুনা, সাধারণত শিল্প ট্রলারের ক্যাচ লগে দেখা যায় (IOTC 2020/2025)।"},
{id:"kawakawa",kind:"neritic",en:"Kawakawa (eastern little tuna)",bn:"কাওয়াকাওয়া",sci:"Euthynnus affinis",clues:["coastal","spots","stripes"],enD:"Neritic tuna caught in coastal waters by artisanal gill nets and hooks & lines as bycatch (IOTC 2020).",bnD:"উপকূলীয় টুনা, কারিগরি জাল ও বড়শিতে উপজাত হিসেবে ধরা পড়ে (IOTC 2020)।"},
{id:"longtail",kind:"neritic",en:"Longtail tuna",bn:"লংটেইল টুনা",sci:"Thunnus tonggol",clues:["longPec","trawl"],enD:"Neritic tuna recorded in industrial trawl logbooks; one of the main species named in the IOTC 2025 Bangladesh report.",bnD:"উপকূলীয় টুনা, শিল্প ট্রলারের লগবুকে নথিভুক্ত; IOTC 2025 প্রতিবেদনের প্রধান প্রজাতিগুলোর একটি।"},
{id:"skipjack",kind:"oceanic",en:"Skipjack tuna",bn:"স্কিপজ্যাক টুনা",sci:"Katsuwonus pelamis",clues:["stripes","trawl","school"],enD:"Oceanic tuna recorded in industrial trawl logbooks in Bangladesh waters (IOTC 2025).",bnD:"মহাসাগরীয় টুনা, বাংলাদেশের জলসীমায় ট্রলার লগবুকে নথিভুক্ত (IOTC 2025)।"},
{id:"bigeye",kind:"oceanic",en:"Bigeye tuna",bn:"বিগআই টুনা",sci:"Thunnus obesus",clues:["bigEye","coastal"],enD:"Oceanic tuna; in Bangladesh reported from coastal artisanal gill-net and hook-and-line bycatch (IOTC 2020).",bnD:"মহাসাগরীয় টুনা; বাংলাদেশে উপকূলীয় জাল ও বড়শির উপজাত হিসেবে রিপোর্ট হয়েছে (IOTC 2020)।"},
{id:"yellowfin",kind:"incidental",en:"Yellowfin tuna",bn:"ইয়েলোফিন টুনা",sci:"Thunnus albacares",clues:["yellowFin","large"],enD:"Occurs only incidentally in Bangladesh's catch — not a regular target species (IOTC 2020/2024/2025). Shown here clearly tagged as incidental.",bnD:"বাংলাদেশের ধরা মাছে কেবল মাঝে মাঝে পাওয়া যায় — নিয়মিত লক্ষ্য প্রজাতি নয় (IOTC 2020/2024/2025)।"}];
const FACTS=[
{big:"118,813 km²",en:"Bay of Bengal area under Bangladesh sovereign rights after maritime boundary settlement (IOTC reports, citing DoF).",bn:"সমুদ্রসীমা নিষ্পত্তির পর বাংলাদেশের সার্বভৌম অধিকারের বঙ্গোপসাগর এলাকা (IOTC, DoF সূত্রে)।"},
{big:"710 km",en:"Coastline from Teknaf in the south-east to Satkhira in the south-west (IOTC 2024).",bn:"দক্ষিণ-পূর্বে টেকনাফ থেকে দক্ষিণ-পশ্চিমে সাতক্ষীরা পর্যন্ত উপকূলরেখা (IOTC 2024)।"},
{big:"6 + 1",en:"Six regularly fished tuna species (mostly neritic) plus yellowfin occurring incidentally (IOTC 2020/2025).",bn:"নিয়মিত ধরা ছয়টি টুনা প্রজাতি (বেশিরভাগ উপকূলীয়) আর মাঝে মাঝে পাওয়া ইয়েলোফিন (IOTC 2020/2025)।"},
{big:"2018",en:"Bangladesh joined the Indian Ocean Tuna Commission (IOTC) as a full member (New Age).",bn:"বাংলাদেশ পূর্ণ সদস্য হিসেবে IOTC-তে যোগ দেয় (নিউ এজ)।"},
{big:"14,493 t",en:"Tuna and related species production in FY 2023–24, down 3.71% from 15,051 t the year before (New Age, fisheries statistics).",bn:"২০২৩–২৪ অর্থবছরে টুনা ও সংশ্লিষ্ট প্রজাতির উৎপাদন, আগের বছরের ১৫,০৫১ টন থেকে ৩.৭১% কম (নিউ এজ)।"},
{big:"130,000–143,000 t",en:"Estimated pelagic biomass from the 2023 marine fisheries survey — mostly sardine-type species, with a notable tuna presence (New Age).",bn:"২০২৩ সালের সামুদ্রিক জরিপে আনুমানিক পেলাজিক বায়োমাস — বেশিরভাগ সার্ডিন-জাতীয়, টুনার উল্লেখযোগ্য উপস্থিতিসহ (নিউ এজ)।"}];
const CLUES={small:{en:"Very small tuna (frigate/bullet size)",bn:"খুব ছোট টুনা (ফ্রিগেট/বুলেট আকার)"},coastal:{en:"Caught in coastal gill net / hook-and-line",bn:"উপকূলীয় জাল / বড়শিতে ধরা"},trawl:{en:"In industrial trawler catch log",bn:"শিল্প ট্রলারের ক্যাচ লগে"},stripes:{en:"Dark stripes / markings on back or belly",bn:"পিঠে বা পেটে গাঢ় ডোরা"},spots:{en:"Spots between pelvic and pectoral fins",bn:"পাখনার মাঝে দাগ"},longPec:{en:"Long pectoral fins, elongated body",bn:"লম্বা বুকের পাখনা, লম্বাটে দেহ"},school:{en:"In a surface school",bn:"পানির উপরিভাগের ঝাঁকে"},bigEye:{en:"Noticeably large eyes",bn:"চোখে পড়ার মতো বড় চোখ"},yellowFin:{en:"Bright yellow finlets / fins",bn:"উজ্জ্বল হলুদ পাখনা"},large:{en:"Large oceanic fish",bn:"বড় মহাসাগরীয় মাছ"}};
const QUIZ=[
{q:{en:"How many tuna species are regularly fished in Bangladesh (IOTC)?",bn:"বাংলাদেশে নিয়মিত কয়টি টুনা প্রজাতি ধরা হয় (IOTC)?"},o:[["4","৪"],["6","৬"],["9","৯"],["12","১২"]],a:1},
{q:{en:"Which tuna occurs only incidentally in Bangladesh's catch?",bn:"কোন টুনা বাংলাদেশের ধরা মাছে কেবল মাঝে মাঝে পাওয়া যায়?"},o:[["Skipjack","স্কিপজ্যাক"],["Longtail","লংটেইল"],["Yellowfin","ইয়েলোফিন"],["Frigate","ফ্রিগেট"]],a:2},
{q:{en:"Bangladesh's Bay of Bengal sovereign area is about…",bn:"বঙ্গোপসাগরে বাংলাদেশের সার্বভৌম এলাকা প্রায়…"},o:[["48,000 km²","৪৮,০০০ বর্গকিমি"],["118,813 km²","১১৮,৮১৩ বর্গকিমি"],["250,000 km²","২৫০,০০০ বর্গকিমি"],["12,000 km²","১২,০০০ বর্গকিমি"]],a:1},
{q:{en:"Bangladesh joined IOTC as a full member in…",bn:"বাংলাদেশ পূর্ণ সদস্য হিসেবে IOTC-তে যোগ দেয়…"},o:[["2008","২০০৮"],["2018","২০১৮"],["2024","২০২৪"],["1995","১৯৯৫"]],a:1},
{q:{en:"Is there a dedicated tuna fishery in Bangladesh (IOTC 2024)?",bn:"বাংলাদেশে কি আলাদা টুনা-শিকার ব্যবস্থা আছে (IOTC 2024)?"},o:[["Yes, longliners","হ্যাঁ, লংলাইনার"],["No — tuna is mainly bycatch","না — টুনা মূলত উপজাত"],["Only in rivers","শুধু নদীতে"],["Only farmed","শুধু চাষে"]],a:1},
{q:{en:"Scientific name of longtail tuna?",bn:"লংটেইল টুনার বৈজ্ঞানিক নাম?"},o:[["Thunnus tonggol","Thunnus tonggol"],["Auxis rochei","Auxis rochei"],["Katsuwonus pelamis","Katsuwonus pelamis"],["Euthynnus affinis","Euthynnus affinis"]],a:0},
{q:{en:"FY 2023–24 tuna & related production was…",bn:"২০২৩–২৪ অর্থবছরে টুনা ও সংশ্লিষ্ট উৎপাদন ছিল…"},o:[["5,000 t","৫,০০০ টন"],["14,493 t","১৪,৪৯৩ টন"],["50,000 t","৫০,০০০ টন"],["143,000 t","১৪৩,০০০ টন"]],a:1},
{q:{en:"Most of Bangladesh's fished tunas are…",bn:"বাংলাদেশে ধরা বেশিরভাগ টুনা…"},o:[["Freshwater","মিঠাপানির"],["Neritic (coastal)","উপকূলীয় (নেরিটিক)"],["Deep-sea only","শুধু গভীর সমুদ্রের"],["Farmed","চাষের"]],a:1}];
const I={
kicker:{en:"Muse Project Factory Ω · Run #660",bn:"মিউজ প্রজেক্ট ফ্যাক্টরি Ω · রান #৬৬০"},
title:{en:"Tuna BD — টুনা",bn:"টুনা BD — Tuna"},
sub:{en:"An offline bilingual guide to the tunas of Bangladesh's Bay of Bengal — species, honest facts, identification, catch trend and your own landing log. No network, no prices, no invented numbers.",bn:"বাংলাদেশের বঙ্গোপসাগরের টুনা নিয়ে অফলাইন দ্বিভাষিক গাইড — প্রজাতি, সৎ তথ্য, শনাক্তকরণ, ধরা মাছের ধারা ও নিজের ল্যান্ডিং লগ। নেটওয়ার্ক নেই, দাম নেই, বানানো সংখ্যা নেই।"},
guideH:{en:"Overview — source-labelled facts",bn:"সারসংক্ষেপ — সূত্রসহ তথ্য"},guideNote:{en:"Every number below carries its source. Where sources differ, the app says so instead of picking one silently.",bn:"নিচের প্রতিটি সংখ্যার সূত্র দেওয়া আছে। সূত্রে মতভেদ থাকলে অ্যাপ তা জানিয়ে দেয়।"},
honestH:{en:"The honest picture",bn:"সৎ চিত্র"},honestP:{en:"Bangladesh has no dedicated tuna fishery and no operational tuna fleet of its own (IOTC 2024; New Age): tuna arrives mainly as bycatch of industrial trawlers and artisanal gill-netters, while a government pilot aims at a commercially viable tuna industry by 2027. This guide teaches the species and the statistics — it does not sell fish or promise catches.",bn:"বাংলাদেশের আলাদা টুনা-শিকার ব্যবস্থা বা নিজস্ব টুনা বহর নেই (IOTC 2024; নিউ এজ): টুনা মূলত ট্রলার ও কারিগরি জালের উপজাত হিসেবে আসে, আর সরকারি পাইলট প্রকল্পের লক্ষ্য ২০২৭ সালের মধ্যে বাণিজ্যিক টুনা শিল্প। এই গাইড প্রজাতি ও পরিসংখ্যান শেখায় — মাছ বিক্রি বা ধরা মাছের প্রতিশ্রুতি দেয় না।"},
spH:{en:"Species guide (6 regular + 1 incidental)",bn:"প্রজাতি গাইড (৬ নিয়মিত + ১ মাঝে মাঝে)"},
idH:{en:"Identify — clue checker",bn:"শনাক্ত করুন — সূত্র যাচাই"},idNote:{en:"Tick what you observed. This ranks likely matches; it is a learning aid, not a scientific identification.",bn:"যা দেখেছেন টিক দিন। এটি সম্ভাব্য মিল সাজায়; এটি শেখার সহায়ক, বৈজ্ঞানিক শনাক্তকরণ নয়।"},
catchH:{en:"Catch trend calculator",bn:"ধরা মাছের ধারা হিসাব"},catchNote:{en:"Prefilled with the reported FY 2022–23 → 2023–24 figures (15,051 t → 14,493 t). Change them to test any two years.",bn:"রিপোর্ট করা ২০২২–২৩ → ২০২৩–২৪ সংখ্যা (১৫,০৫১ → ১৪,৪৯৩ টন) আগে থেকে বসানো। যেকোনো দুই বছর পরীক্ষা করতে বদলান।"},
prevL:{en:"Previous year (tonnes)",bn:"আগের বছর (টন)"},currL:{en:"Current year (tonnes)",bn:"চলতি বছর (টন)"},
convH:{en:"Kilograms → tonnes",bn:"কিলোগ্রাম → টন"},kgL:{en:"Weight (kg)",bn:"ওজন (কেজি)"},
logH:{en:"Landing log (this device only)",bn:"ল্যান্ডিং লগ (শুধু এই ডিভাইসে)"},logNote:{en:"Stored in localStorage on this device. Nothing is uploaded.",bn:"এই ডিভাইসের localStorage-এ থাকে। কিছুই আপলোড হয় না।"},
dateL:{en:"Date",bn:"তারিখ"},placeL:{en:"Place (e.g. Cox's Bazar landing)",bn:"স্থান (যেমন কক্সবাজার ল্যান্ডিং)"},speciesL:{en:"Species",bn:"প্রজাতি"},countL:{en:"Count",bn:"সংখ্যা"},
quizH:{en:"Quiz — 8 questions",bn:"কুইজ — ৮টি প্রশ্ন"},
foot:{en:"Tuna BD · Run #660 · Offline, bilingual, source-labelled. Facts checked 2026-12-17.",bn:"টুনা BD · রান #৬৬০ · অফলাইন, দ্বিভাষিক, সূত্রসহ। তথ্য যাচাই ২০২৬-১২-১৭।"}};
const TABS=[["guide",{en:"Overview",bn:"সারসংক্ষেপ"}],["species",{en:"Species",bn:"প্রজাতি"}],["identify",{en:"Identify",bn:"শনাক্ত"}],["catch",{en:"Catch trend",bn:"ধারা"}],["log",{en:"Landing log",bn:"লগ"}],["quiz",{en:"Quiz",bn:"কুইজ"}]];
let lang=(typeof localStorage!=="undefined"&&localStorage.getItem("tunabd-lang"))||"en";
const bnDigits=s=>String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const fmt=n=>lang==="bn"?bnDigits(n):String(n);
function changePct(prev,curr){if(!(prev>0)||!(curr>=0)||!isFinite(prev)||!isFinite(curr))return null;return (curr-prev)/prev*100;}
function kgToT(kg){if(!(kg>=0)||!isFinite(kg))return null;return kg/1000;}
function identify(clues){return SPECIES.map(s=>({id:s.id,score:s.clues.filter(c=>clues.includes(c)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);}
function filterSpecies(q,kind){q=(q||"").toLowerCase();return SPECIES.filter(s=>(kind==="all"||s.kind===kind)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function validateLog(e,today){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"bad-date";const d=new Date(e.date+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==e.date)return"bad-date";if(e.date>today)return"future";if(!e.place||!String(e.place).trim())return"place";if(!SPECIES.some(s=>s.id===e.species))return"species";if(!Number.isInteger(e.count)||e.count<1||e.count>100000)return"count";return null;}
function quizScore(ans){return QUIZ.reduce((n,q,i)=>n+(ans[i]===q.a?1:0),0);}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,CLUES,QUIZ,changePct,kgToT,identify,filterSpecies,validateLog,quizScore,bnDigits};
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
function render(){
 document.documentElement.lang=lang==="bn"?"bn":"en";
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("title").textContent=I.title[lang];$("sub").textContent=I.sub[lang];
 document.querySelectorAll("[data-i]").forEach(el=>{const k=el.dataset.i;if(I[k])el.textContent=I[k][lang];});
 $("tabs").innerHTML=TABS.map((t,i)=>`<button data-tab="${t[0]}" class="${i===0?"active":""}">${t[1][lang]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#tabs button").forEach(x=>x.classList.toggle("active",x===b));TABS.forEach(t=>$("tab-"+t[0]).classList.toggle("hidden",t[0]!==b.dataset.tab));});
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><div class="big">${fmt(f.big)}</div><p>${f[lang]}</p></article>`).join("");
 $("q").placeholder=lang==="bn"?"নাম বা বৈজ্ঞানিক নাম খুঁজুন":"Search name or scientific name";
 const kindOpts={all:lang==="bn"?"সব ধরন":"All kinds",neritic:lang==="bn"?"উপকূলীয়":"Neritic",oceanic:lang==="bn"?"মহাসাগরীয়":"Oceanic",incidental:lang==="bn"?"মাঝে মাঝে":"Incidental"};
 [...$("kind").options].forEach(o=>o.textContent=kindOpts[o.value]);
 renderSpecies();
 $("clues").innerHTML=Object.entries(CLUES).map(([k,v])=>`<label class="card clue"><input type="checkbox" class="clueBox" value="${k}"><span>${v[lang]}</span></label>`).join("");
 $("idBtn").textContent=lang==="bn"?"মিল দেখুন":"Check match";
 $("catchBtn").textContent=lang==="bn"?"হিসাব করুন":"Calculate";$("convBtn").textContent=lang==="bn"?"রূপান্তর":"Convert";
 $("lSpecies").innerHTML=SPECIES.map(s=>`<option value="${s.id}">${s[lang]}</option>`).join("");
 $("lAdd").textContent=lang==="bn"?"লগে যোগ করুন":"Add to log";
 $("lExport").textContent=lang==="bn"?"JSON রপ্তানি":"Export JSON";$("lImport").textContent=lang==="bn"?"JSON আমদানি":"Import JSON";$("lErase").textContent=lang==="bn"?"সব মুছুন":"Erase all";
 renderLog();
 $("quizBox").innerHTML=QUIZ.map((q,i)=>`<div class="quizQ"><p><b>${fmt(i+1)}.</b> ${q.q[lang]}</p>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${lang==="bn"?o[1]:o[0]}</label>`).join("")}</div>`).join("");
 $("qBtn").textContent=lang==="bn"?"উত্তর যাচাই":"Check answers";
}
function renderSpecies(){const list=filterSpecies($("q").value,$("kind").value);
 $("spList").innerHTML=list.map(s=>`<article class="card"><span class="tag">${s.kind==="incidental"?(lang==="bn"?"মাঝে মাঝে":"Incidental"):s.kind}</span><h3>${s[lang]}</h3><p class="sci">${s.sci}</p><p>${lang==="bn"?s.bnD:s.enD}</p></article>`).join("");
 $("spEmpty").classList.toggle("hidden",list.length>0);$("spEmpty").textContent=lang==="bn"?"কোনো প্রজাতি মিলল না।":"No species match.";}
function getLog(){try{return JSON.parse(localStorage.getItem("tunabd-log")||"[]");}catch{return[];}}
function renderLog(){const log=getLog();const total=log.reduce((n,e)=>n+e.count,0);
 $("lStats").textContent=lang==="bn"?`${fmt(log.length)}টি এন্ট্রি · মোট ${fmt(total)}টি মাছ`:`${log.length} entries · ${total} fish total`;
 $("lList").innerHTML=log.map((e,i)=>{const s=SPECIES.find(x=>x.id===e.species);return`<div class="logItem"><span>${fmt(e.date)} · ${e.place} · ${s?s[lang]:e.species} × ${fmt(e.count)}</span><button data-del="${i}">✕</button></div>`;}).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.del,1);localStorage.setItem("tunabd-log",JSON.stringify(l));renderLog();});}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("tunabd-lang",lang);render();};
$("q").addEventListener("input",renderSpecies);$("kind").addEventListener("change",renderSpecies);
$("idBtn").onclick=()=>{const clues=[...document.querySelectorAll(".clueBox:checked")].map(x=>x.value);
 if(!clues.length){$("idOut").textContent=lang==="bn"?"অন্তত একটি সূত্র বেছে নিন।":"Pick at least one clue.";return;}
 const r=identify(clues);$("idOut").textContent=r.length?r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return`${s[lang]} (${fmt(x.score)})`;}).join(" · "):(lang==="bn"?"কোনো মিল নেই।":"No match.");};
$("catchBtn").onclick=()=>{const p=parseFloat($("prevT").value),c=parseFloat($("currT").value),v=changePct(p,c);
 $("catchOut").textContent=v===null?(lang==="bn"?"সঠিক সংখ্যা দিন (আগের বছর > ০)।":"Enter valid numbers (previous year > 0)."):(lang==="bn"?`পরিবর্তন: ${fmt(v.toFixed(2))}% (${fmt((c-p).toFixed(0))} টন)`:`Change: ${v.toFixed(2)}% (${(c-p).toFixed(0)} t)`);};
$("convBtn").onclick=()=>{const v=kgToT(parseFloat($("kg").value));$("convOut").textContent=v===null?(lang==="bn"?"সঠিক ওজন দিন।":"Enter a valid weight."):(lang==="bn"?`${fmt(v)} টন`:`${v} tonnes`);};
$("lAdd").onclick=()=>{const e={date:$("lDate").value,place:$("lPlace").value.trim(),species:$("lSpecies").value,count:parseInt($("lCount").value,10)};
 const err=validateLog(e,new Date().toISOString().slice(0,10));
 if(err){$("lMsg").textContent=(lang==="bn"?"ত্রুটি: ":"Error: ")+err;return;}
 const l=getLog();l.push(e);localStorage.setItem("tunabd-log",JSON.stringify(l));$("lMsg").textContent=lang==="bn"?"যোগ হয়েছে।":"Added.";renderLog();};
$("lExport").onclick=()=>{$("lJson").value=JSON.stringify(getLog());};
$("lImport").onclick=()=>{try{const arr=JSON.parse($("lJson").value);if(!Array.isArray(arr)||arr.some(e=>validateLog(e,new Date().toISOString().slice(0,10))))throw 0;localStorage.setItem("tunabd-log",JSON.stringify(arr));$("lMsg").textContent=lang==="bn"?"আমদানি হয়েছে।":"Imported.";renderLog();}catch{$("lMsg").textContent=lang==="bn"?"ভুল JSON — কিছু বদলায়নি।":"Invalid JSON — nothing changed.";}};
$("lErase").onclick=()=>{if(prompt(lang==="bn"?"নিশ্চিত করতে DELETE লিখুন":"Type DELETE to confirm")==="DELETE"){localStorage.removeItem("tunabd-log");renderLog();}};
$("qBtn").onclick=()=>{const ans=QUIZ.map((q,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
 const s=quizScore(ans);const best=Math.max(s,+(localStorage.getItem("tunabd-best")||0));localStorage.setItem("tunabd-best",best);
 $("qOut").textContent=lang==="bn"?`স্কোর: ${fmt(s)}/${fmt(8)} · সেরা: ${fmt(best)}/${fmt(8)}`:`Score: ${s}/8 · Best: ${best}/8`;};
render();
}
