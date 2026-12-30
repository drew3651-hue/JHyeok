"use strict";
const $=id=>document.getElementById(id);
const grid=$("grid"),search=$("search"),filters=$("filters"),student=document.body.dataset.view==="learning";
let projects=EDULAB.cached()?.projects||EDULAB.base, active="all";
const sectionNames={learning:"수업 프로그램",personal:"개인 프로젝트",research:"연구 프로젝트"};
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;}
function anchor(text,url,cls,name){
 const a=make("a",cls,text);a.href=url;
 if(/^https:\/\//i.test(url)){a.target="_blank";a.rel="noopener noreferrer";}
 if(name)a.setAttribute("aria-label",name);return a;
}
function setFilter(name){active=name;for(const button of filters.querySelectorAll("button"))button.setAttribute("aria-pressed",String(button.dataset.filter===active));render();}
function studentFilters(){
 if(!student)return;
 const cats=["all",...new Set(projects.filter(p=>p.section==="learning").map(p=>p.cat))];
 if(!cats.includes(active))active="all";
 filters.replaceChildren();
 for(const cat of cats){const btn=make("button","",cat==="all"?"전체":cat);btn.type="button";btn.dataset.filter=cat;btn.setAttribute("aria-pressed",String(active===cat));filters.append(btn);}
}
function render(){
 const usable=student?projects.filter(p=>p.section==="learning"):projects.filter(p=>p.section!=="personal");
 const q=search.value.trim().toLocaleLowerCase(),visible=usable.filter(p=>(active==="all"||(student?p.cat:p.section)===active)&&[p.title,p.cat,p.mode,p.desc,sectionNames[p.section]].join(" ").toLocaleLowerCase().includes(q));
 $("results").textContent=visible.length+"개 프로젝트";$("empty").hidden=visible.length!==0;
 if($("stat-total"))$("stat-total").textContent=projects.length;
 if($("stat-learning"))$("stat-learning").textContent=projects.filter(p=>p.section==="learning").length;
 if($("stat-personal"))$("stat-personal").textContent=projects.filter(p=>p.section==="personal").length;
 grid.replaceChildren();
 for(const p of visible)grid.append(renderCard(p));
 if($("personal-grid")){const personal=projects.filter(p=>p.section==="personal");$("personal-grid").replaceChildren(...personal.map(renderCard));$("personal-empty").hidden=personal.length!==0;}
}
function renderCard(p){
  const card=make("article","card"),top=make("div","card-top"),symbol=make("div","symbol "+(p.tone||"blue"),p.symbol||"＋");symbol.setAttribute("aria-hidden","true");
  const meta=make("div","card-meta");meta.append(make("div","cat",p.cat),make("span","mode",p.mode));top.append(symbol,meta);
  const foot=make("div","card-footer");foot.append(make("span","hosting",p.hosting||"웹 프로그램"));
  if(!student&&p.date)foot.append(make("span","date",(p.dateKind==="code"?"코드 ":"")+p.date.replaceAll("-",".")));
  if(!student&&p.source)foot.append(anchor("소스 ↗",p.source,"source",p.title+" 소스코드"));
  if(p.url)foot.append(anchor(p.id==="kahoot-guide"?"가이드 보기 ↗":"실행하기 ↗",p.url,"launch",p.title+(p.id==="kahoot-guide"?" 가이드 보기":" 실행하기")));else foot.append(make("span","unavailable launch","공개 주소 미확인"));
  card.append(top,make("h3","",p.title),make("p","",p.desc),foot);return card;
}
filters.addEventListener("click",event=>{const b=event.target.closest("button[data-filter]");if(b)setFilter(b.dataset.filter);});
search.addEventListener("input",render);
document.querySelectorAll("[data-jump]").forEach(el=>el.addEventListener("click",()=>setFilter(el.dataset.jump)));
async function update(force=false){
 const button=$("sync-now");if(button)button.disabled=true;
 if($("sync-status"))$("sync-status").textContent="GitHub 정보 확인 중";
 let data=await EDULAB.sync(force);
 projects=data.projects;studentFilters();render();
 if($("sync-status")){
  const stamp=data.time?new Date(data.time).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"}):"";
  $("sync-status").textContent=data.status==="live"?"GitHub 동기화 · "+stamp:data.status==="cached"?"GitHub 최근 확인 · "+stamp:"기본/저장된 목록 표시 · 연결 미확인";
 }
 if(button)button.disabled=false;
}
if($("sync-now"))$("sync-now").addEventListener("click",()=>update(true));
studentFilters();render();update();

