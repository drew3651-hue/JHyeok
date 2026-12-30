/* EDU LAB — public, opt-in project registry. No tokens or private data. */
(function(root){
"use strict";
const OWNER="drew3651-hue", OWNER_ID=374923499, HUB_ID=1516262648, CACHE="edulab-catalog-v2";
const BASE=[
 {id:"tori-liar",title:"토리의 라이어게임",section:"learning",cat:"학급 활동",mode:"실시간 협동 게임",symbol:"말",tone:"mint",desc:"친구들의 설명을 듣고 다른 제시어를 받은 라이어를 찾아내는 말하기·추론 활동.",url:"https://tori-liar-game.workspace-876039.chatgpt.site",hosting:"외부 사이트",date:"2026-12-29"},
 {id:"social-detectives",title:"사회 수사대: 한 명의 비밀",section:"learning",cat:"사회",mode:"실시간 교과 게임",symbol:"探",tone:"blue",desc:"6학년 2학기 사회 개념을 설명하고 서로 다른 제시어를 추리하며 복습하는 게임.",url:"https://social-detectives-6-2.workspace-876039.chatgpt.site",hosting:"외부 사이트",date:"2026-12-29"},
 {id:"chicken-market",title:"우리 반 치킨시장",section:"learning",cat:"사회",mode:"경제 시뮬레이션",symbol:"₩",tone:"amber",desc:"8만 원 예산과 다양한 소비 항목을 활용하여 합리적인 소비·저축 계획을 세우는 활동.",url:"apps/chicken-market.html",hosting:"GitHub Pages",date:"2026-12-29"},
 {id:"ai-detective",title:"AI 탐정단: 용의자 데이터 탐색",section:"learning",cat:"AI·디지털",mode:"데이터 탐구",symbol:"AI",tone:"violet",desc:"용의자들의 단서, 알리바이, 데이터를 비교하며 논리적으로 추론하는 탐구 활동.",url:"https://ai-detective-suspects.workspace-876039.chatgpt.site",hosting:"외부 사이트",date:"2026-12-29"},
 {id:"sun-altitude",title:"태양 고도와 그림자, 기온",section:"learning",cat:"과학",mode:"과학 시뮬레이션",symbol:"☀",tone:"amber",desc:"하루 동안 태양의 고도와 그림자 길이, 기온의 관계를 시각적으로 탐구하는 수업 자료.",url:"apps/sun-altitude.html",hosting:"GitHub Pages",date:"2026-12-29"},
 {id:"mountain-assign",title:"세계 산지 랜덤 배정기",section:"learning",cat:"사회",mode:"교사 도구",symbol:"山",tone:"mint",desc:"학생마다 세계의 산지를 골고루 배정하여 개별 탐구 과제를 준비하는 도구.",url:"apps/mountain-assign.html",hosting:"GitHub Pages",date:"2026-12-29"},
 {id:"terrain-assign",title:"세계 지형 랜덤 배정기",section:"learning",cat:"사회",mode:"교사 도구",symbol:"地",tone:"stone",desc:"5~50명의 학생에게 세계의 서로 다른 지형 두 곳을 무작위로 배정하는 도구.",url:"apps/terrain-assign.html",hosting:"GitHub Pages",date:"2026-12-29"},
 {id:"zhouyi-study",repoId:1517645228,title:"易 · 변화의 서재",section:"personal",cat:"인문학",mode:"주역 64괘 학습",symbol:"易",tone:"ink",desc:"주역 64괘의 원문과 해석, 상괘·하괘의 구조를 탐색하며 오래 공부할 수 있는 개인 학습 아카이브.",url:"https://drew3651-hue.github.io/zhouyi-study/",source:"https://github.com/drew3651-hue/zhouyi-study",hosting:"GitHub Pages",date:"2026-12-30"}
];
function httpsUrl(value){
 try{const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null;}catch{return null;}
}
function validHomepage(value){
 const u=httpsUrl(value); return u&&!/^https:\/\/(www\.)?github\.com(\/|$)/i.test(u)?u:null;
}
function ownerMatches(repo){return repo&&repo.private===false&&repo.archived!==true&&Number(repo.owner?.id)===OWNER_ID;}
function typicalPages(repo){
 const login=repo.owner?.login, name=repo.name;
 if(!/^[a-z0-9-]+$/i.test(login||"")||!name)return null;
 return "https://"+login.toLowerCase()+".github.io/"+(name.toLowerCase()===login.toLowerCase()+".github.io"?"":encodeURIComponent(name)+"/");
}
function dateOnly(value){return /^\d{4}-\d{2}-\d{2}/.test(value||"")?value.slice(0,10):null;}
function eligible(repo){return ownerMatches(repo)&&Number(repo.id)!==HUB_ID&&((repo.topics||[]).includes("edu-lab")||BASE.some(p=>p.repoId===Number(repo.id)));}
function merge(repos,pages={}){
 const published=repos.filter(eligible);
 const known=new Map(published.map(r=>[Number(r.id),r]));
 function fromRepo(p,r){
  const page=pages[r.id]||{};
  const url=validHomepage(r.homepage)||(r.has_pages&&(httpsUrl(page.html_url)||typicalPages(r)))||null;
  return {...p,url,source:httpsUrl(r.html_url),date:dateOnly(r.pushed_at)||p.date,dateKind:"code",hosting:r.has_pages?"GitHub Pages":"GitHub 연동",sync:"github",available:Boolean(url)};
 }
 const merged=BASE.map(p=>{
  if(!p.repoId)return {...p};
  const r=known.get(p.repoId);
  return r?fromRepo(p,r):{...p,url:null,source:null,available:false,sync:"unavailable"};
 });
 for(const r of published){
  if(BASE.some(p=>p.repoId===Number(r.id)))continue;
  const topics=r.topics||[];
  const section=topics.includes("edu-lab-learning")?"learning":topics.includes("edu-lab-research")?"research":"personal";
  const p=fromRepo({id:"repo-"+r.id,repoId:Number(r.id),title:r.name,section,cat:section==="learning"?"교과 학습":section==="research"?"수업 연구":"개인 프로젝트",mode:section==="learning"?"웹 학습 프로그램":section==="research"?"연구 프로젝트":"웹 프로젝트",symbol:section==="learning"?"学":section==="research"?"研":"＋",tone:"blue",desc:r.description||"GitHub에 등록한 새로운 프로젝트."},r);
  if(p.url)merged.push(p);
 }
 return merged;
}
async function getJSON(url,fetcher){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
 try{
  const res=await fetcher(url,{headers:{Accept:"application/vnd.github+json"},credentials:"omit",signal:controller.signal,cache:"no-cache"});
  if(!res.ok)throw new Error("GitHub API "+res.status);
  return await res.json();
 }finally{clearTimeout(timer);}
}
async function loadRemote(fetcher=root.fetch.bind(root)){
 const repos=[];
 for(let page=1;page<=20;page++){
  const list=await getJSON("https://api.github.com/users/"+OWNER+"/repos?type=owner&per_page=100&page="+page,fetcher);
  if(!Array.isArray(list))throw new Error("GitHub 응답이 목록이 아님");
  repos.push(...list);
  if(list.length<100)break;
  if(page===20)throw new Error("저장소 목록 조회 범위 초과");
 }
 const pages={};
 const targets=repos.filter(r=>eligible(r)&&r.has_pages&&!validHomepage(r.homepage));
 for(let i=0;i<targets.length;i+=4){
  await Promise.all(targets.slice(i,i+4).map(async r=>{
   try{pages[r.id]=await getJSON("https://api.github.com/repos/"+encodeURIComponent(r.owner.login)+"/"+encodeURIComponent(r.name)+"/pages",fetcher);}catch{/* default Pages URL fallback */}
  }));
 }
 return {projects:merge(repos,pages),time:Date.now()};
}
function cached(){
 try{
  const c=JSON.parse(root.localStorage.getItem(CACHE)||"null");
  if(c&&Array.isArray(c.projects)&&typeof c.time==="number"&&Date.now()-c.time<86400000)return c;
 }catch{}
 return null;
}
async function sync(force=false){
 const c=cached();
 if(c&&!force&&Date.now()-c.time<300000)return {...c,status:"cached"};
 try{
  const fresh=await loadRemote();
  try{root.localStorage.setItem(CACHE,JSON.stringify(fresh));}catch{}
  return {...fresh,status:"live"};
 }catch{
  return c?{...c,status:"offline"}:{projects:BASE.map(p=>({...p})),time:null,status:"offline"};
 }
}
const api={base:BASE,merge,loadRemote,sync,cached,typicalPages,validHomepage};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
else root.EDULAB=api;
})(typeof window!=="undefined"?window:globalThis);
