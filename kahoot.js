"use strict";
const $=id=>document.getElementById(id);
const demo=[
 {source:"원기둥과 전개도",question:"원기둥의 두 밑면은 어떤 관계인가요?",choices:["모양이 서로 다르다","서로 평행하고 합동이다","서로 평행하고 크기가 다르다","서로 만나고 합동이다"],correct:1,explain:"원기둥의 두 밑면은 크기와 모양이 같은 원이며 서로 평행합니다."},
 {source:"원기둥·원뿔·구 종합 복습",question:"가로 4 cm, 세로 9 cm인 직사각형을 세로 변을 축으로 돌렸습니다. 원기둥의 높이는?",choices:["13 cm","9 cm","8 cm","4 cm"],correct:1,explain:"회전축으로 사용한 세로 변의 길이가 원기둥의 높이가 됩니다."},
 {source:"원기둥·원뿔·구 종합 복습",question:"닫힌 원기둥의 전개도를 이루는 평면도형은?",choices:["원 1개와 직사각형 2개","크기가 같은 원 2개와 직사각형 1개","크기가 다른 원 2개와 직사각형 1개","원 2개와 삼각형 1개"],correct:1,explain:"양쪽 밑면은 합동인 두 원이고, 굽은 옆면을 펼치면 직사각형이 됩니다."},
 {source:"구 알아보기",question:"구의 중심을 지나 양쪽 겉면을 이은 선분의 길이가 15 cm입니다. 반지름은?",choices:["5 cm","30 cm","7.5 cm","15 cm"],correct:2,explain:"중심을 지나 양쪽 겉면을 이은 선분은 지름입니다. 반지름은 지름의 절반이므로 7.5 cm입니다."},
 {source:"구 알아보기",question:"반원의 지름을 회전축으로 한 바퀴 돌리면 만들어지는 입체도형은?",choices:["구","각뿔","원뿔","원기둥"],correct:0,explain:"반원을 지름을 중심으로 한 바퀴 돌리면 구가 만들어집니다."}
];
let index=0,score=0,answered=false,done=false;
function renderQuiz(){
 answered=false;done=false;
 const item=demo[index];$("quiz-progress").textContent=(index+1)+" / "+demo.length;$("quiz-score").textContent="정답 "+score;$("quiz-fill").style.width=((index+1)/demo.length*100)+"%";document.querySelector(".quiz-bar").setAttribute("aria-valuenow",index+1);
 $("quiz-source").textContent="제작 사례 · "+item.source;$("quiz-question").textContent=item.question;$("quiz-feedback").hidden=true;$("quiz-options").replaceChildren();
 item.choices.forEach((c,i)=>{let b=document.createElement("button");b.type="button";b.className="option";let letter=document.createElement("b");letter.textContent="ABCD"[i];let label=document.createElement("span");label.textContent=c;b.append(letter,label);b.addEventListener("click",()=>answer(i));$("quiz-options").append(b)});
 $("quiz-next").textContent=index===demo.length-1?"결과 보기 →":"다음 문항 →";$("quiz-next").disabled=true;
}
function answer(i){
 if(answered||done)return;answered=true;let item=demo[index];let correct=i===item.correct;if(correct)score++;
 [...$("quiz-options").children].forEach((b,j)=>{b.disabled=true;if(j===item.correct)b.classList.add("correct");if(j===i&&!correct)b.classList.add("wrong");});
 $("quiz-score").textContent="정답 "+score;$("quiz-feedback").textContent=(correct?"정답입니다! ":"정답은 "+item.choices[item.correct]+"입니다. ")+item.explain;$("quiz-feedback").hidden=false;$("quiz-next").disabled=false;$("quiz-next").focus();
}
function reset(){index=0;score=0;renderQuiz()}
$("quiz-next").addEventListener("click",()=>{if(done){reset();return;}if(!answered)return;if(index<demo.length-1){index++;renderQuiz();$("quiz-options").querySelector("button")?.focus()}else{done=true;$("quiz-source").textContent="체험 완료";$("quiz-question").textContent=demo.length+"문항 중 "+score+"문항 정답";$("quiz-options").replaceChildren();$("quiz-feedback").textContent="문항과 선택지, 정답 근거를 함께 검토하는 과정이 중요합니다.";$("quiz-feedback").hidden=false;$("quiz-next").textContent="다시 풀기";}});
$("quiz-reset").addEventListener("click",reset);
renderQuiz();
const fields=["grade","subject","unit","amount","difficulty","type"];
function updatePrompt(){const val=id=>$(id).value.trim();const count=Number(val("amount"));$("prompt-text").value=`Kahoot! 앱을 이용하여 ${val("grade")||"[학년]"} ${val("subject")||"[교과]"}의 ‘${val("unit")||"[학습 주제]"}’ 복습 퀴즈를 만들어 줘.
- 문항 수: 총 ${count}문항${count>20?" (10~20문항씩 나누어 생성하고 기존 퀴즈에 추가)":"."}
- 난이도: ${val("difficulty")}, 개념 이해부터 적용·추론까지 단계적으로 구성
- 문제 유형: ${val("type")}. 객관식은 선지 4개, 정답은 하나로 명확하게
- 첨부한 자료가 있다면 그 범위와 교육적 맥락을 우선하고, 확인되지 않은 사실은 추측하지 말 것
- 도형·그래프처럼 이미지가 필요한 문항은 표시하고, 그림과 정답의 일치 여부를 검토할 것. 자료의 사용 권한을 확인할 것
- 각 문항의 정답, 간단한 해설, 중복 여부를 검토하고 오류를 수정할 것
- Kahoot!에 저장 가능한 형식으로 만들고, 최종 저장 전에 내가 검토할 수 있도록 알려 줘.`;}
fields.forEach(id=>$(id).addEventListener("input",updatePrompt));updatePrompt();
$("copy-prompt").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("prompt-text").value);$("copy-status").textContent="복사했습니다."}catch{$("prompt-text").focus();$("prompt-text").select();$("copy-status").textContent="선택한 내용을 직접 복사해 주세요."}});
$("print-guide").addEventListener("click",()=>window.print());
