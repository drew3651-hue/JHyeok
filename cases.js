"use strict";
(function(){
const data=window.EDULAB_CASES, root=document.getElementById("case-list");
if(!data||!root)return;
const $=id=>document.getElementById(id), create=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
const categoryMap=Object.fromEntries(data.categories.map(x=>[x.id,x]));
const cases=[...data.cases].sort((a,b)=>b.date.localeCompare(a.date));
let active="all";
const tabBox=$("case-filters"),search=$("case-search"),count=$("case-count"),empty=$("case-empty");
if($("stat-cases"))$("stat-cases").textContent=cases.length;
function tab(id,name){const b=create("button","",name);b.type="button";b.dataset.area=id;b.setAttribute("aria-pressed",String(active===id));return b;}
tabBox.append(tab("all","전체 "+cases.length));
for(const cat of data.categories)tabBox.append(tab(cat.id,cat.name+" "+cases.filter(c=>c.area===cat.id).length));
function block(title,txt){const d=create("div","case-detail-row");d.append(create("h4","",title),create("p","",txt));return d;}
function render(){
 const q=search.value.trim().toLocaleLowerCase();
 const visible=cases.filter(c=>(active==="all"||c.area===active)&&[c.title,c.subject,c.summary,c.date,c.status,c.goal,c.design,c.tools.join(" "),categoryMap[c.area].name].join(" ").toLocaleLowerCase().includes(q));
 count.textContent=visible.length+"개 교육 사례";
 empty.hidden=visible.length!==0;
 root.replaceChildren();
 for(const c of visible){
  const a=create("article","case-card");a.id="case-"+c.id;
  const head=create("div","case-top");head.append(create("span","case-category",categoryMap[c.area].name),create("span","case-status"+(c.provenance==="pending"?" pending":""),c.status));
  const meta=create("p","case-meta",c.date+" · "+c.subject);
  const tags=create("div","tool-tags");for(const t of c.tools)tags.append(create("span","",t));
  const info=create("details","case-details"),sum=create("summary","","활동 과정과 기록");info.append(sum);
  const content=create("div","case-content");content.append(block("학습 목표",c.goal));
  const flow=create("div","case-detail-row"),list=create("ol","case-steps");for(const s of c.steps)list.append(create("li","",s));flow.append(create("h4","","활동 흐름"),list);content.append(flow,block("교사의 설계",c.design),block("성찰 / 다음 단계",c.reflection),block("확인 근거",c.evidence),block("출처 및 공개 범위",c.source));info.append(content);
  a.append(head,create("h3","",c.title),meta,create("p","case-summary",c.summary),tags,info);
  if(c.url){const link=create("a","case-guide",c.link+" ↗");link.href=c.url;a.append(link);}
  root.append(a);
 }
}
tabBox.addEventListener("click",e=>{const b=e.target.closest("button[data-area]");if(!b)return;active=b.dataset.area;for(const t of tabBox.querySelectorAll("button"))t.setAttribute("aria-pressed",String(t===b));render();});
search.addEventListener("input",render);
function openHash(){const id=location.hash.slice(1);if(!id.startsWith("case-"))return;const obj=cases.find(c=>"case-"+c.id===id);if(!obj)return;active="all";search.value="";for(const t of tabBox.querySelectorAll("button"))t.setAttribute("aria-pressed",String(t.dataset.area==="all"));render();const el=document.getElementById(id);if(el){el.querySelector("details").open=true;el.scrollIntoView({block:"start"});}}
render();openHash();window.addEventListener("hashchange",openHash);
})();
