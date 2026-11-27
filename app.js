const detail = [
  {word:'看',name:'被看見',title:'先讓對的人，看見你。',unit:'次數',description:'內容出現在潛在客戶面前的次數，例如社群貼文曝光、廣告曝光或影片觀看。先選定一種統計口徑，再比較成效。',example:'家長在 IG 動態看見你的暑期體驗課貼文。',action:'選擇家長常看的管道，讓課程主題與受眾需求相符。'},
  {word:'點',name:'有興趣',title:'有了興趣，就有了互動。',unit:'次數',description:'看見內容後產生的按讚、留言、分享、私訊與連結點擊，都算互動。同一人可能互動多次，所以互動次數不等於人數。',example:'家長留言詢問適合的年級，又點進體驗課介紹，共產生 2 次互動。',action:'把下一步說清楚，例如「留言孩子的年級，了解適合的體驗課」。'},
  {word:'留',name:'可聯繫',title:'把興趣，變成可聯繫的名單。',unit:'人數',description:'對方願意留下可聯繫的基本資料，才計為有效名單。只有按讚或追蹤不算留資；同一人重複填寫應去除重複。',example:'家長填寫體驗課表單，留下稱呼、孩子年級與有效聯絡方式。',action:'清楚說明填表後會得到什麼，並只詢問必要資料。'},
  {word:'到',name:'親自了解',title:'從答應參加，到真的出現。',unit:'人數',description:'客戶實際到現場了解服務、參與體驗或諮詢，才算到場。已預約但未出席，仍不計入到場人數。',example:'家長依約帶孩子到班體驗，現場了解課程內容與學習方式。',action:'確認時間與地點、發送到場提醒，並了解未到場的原因。'},
  {word:'買',name:'成為客戶',title:'完成付費，才算完成這一步。',unit:'人數',description:'客戶決定購買服務，且我們已確認收到費用，才計為付費成交。口頭答應、填寫報名表或待付款，都還不算。',example:'體驗結束後，家長報名正式課程；行政確認學費入帳，計為 1 人付費。',action:'釐清家長的疑慮，說明課程安排、費用與付款方式。'}
];

const questions = [
  {text:'名單收了 200 人，實際只來 20 人。你會先檢查哪件事？',answers:['廣告曝光是不是不夠多','邀約、到場提醒與未出席的原因','報名後的付款方式'],correct:1,explanation:'先追問「留 → 到」發生了什麼。這批名單的到場率是 10%，可以檢查邀約時間、提醒方式與名單意願；再用實際原因決定怎麼改善。',retry:'增加曝光或調整付款方式，還無法直接解釋這 180 人為什麼沒有到場。再想想應先檢查哪個環節。'},
  {text:'一位家長按讚、留言，又點開課程連結。這次應如何記錄？',answers:['3 次互動，但不能直接當成 3 位客戶','只計算連結點擊，其他不算','3 位有效名單'],correct:0,explanation:'在這套定義中，按讚、留言與連結點擊都算，所以是 3 次互動。還沒取得可聯繫的有效資料，就不能計為名單。',retry:'「點」包含所有指定互動，而且次數不等於人數。請再選一次。'},
  {text:'家長填好報名表，說明天轉帳，但學費還沒入帳。現在算「買」嗎？',answers:['算，因為已經承諾報名','算，因為已經填寫報名表','還不算，確認收到費用後才計入'],correct:2,explanation:'「買」的完成條件是購買且確認收款。把已報名與已付費分開，才能看清楚最後一步是否真的完成。',retry:'報名意願與完成付費是兩件事。回想「買」的完成條件，再選一次。'}
];

const $=id=>document.getElementById(id);
const format=n=>n===null?'—':new Intl.NumberFormat('zh-TW',{maximumFractionDigits:2}).format(n);
const words=['看','點','留','到','買'],units=['次曝光','次互動','人留資','人到場','人付費'];
const colors=['#337beb','#2569b5','#127d92','#098877','#b5e763'];
const names=['曝光互動率','互動留資產出比','名單到場率','到場付費成交率'];
const defaults=[3,10,50,30];
const choices=[[1,3,5],[5,10,15],[30,50,70],[20,30,40]];
const definitions=['互動次數 ÷ 曝光次數','不重複有效名單 ÷ 互動次數','實際到場人數 ÷ 有效名單人數','確認收款人數 ÷ 實際到場人數'];
const hints=[
 {tag:'外部資料・不同口徑',text:'Facebook 教育類流量廣告 CTR 約 1.45%（2025）。CTR 只計點擊；本工具的「點」還含讚、留言、分享與私訊，因此不能直接視為相同基準。',url:'https://www.wordstream.com/blog/facebook-ads-benchmarks-2025',source:'WordStream / LocaliQ 2025'},
 {tag:'外部資料・不同口徑',text:'初等教育與家教類落地頁轉換率中位數為 4.9%（2024）。這是頁面訪客到轉換，轉換不一定是留資；本工具分母為所有互動，不能直接套用。',url:'https://unbounce.com/conversion-benchmark-report/education-conversion-rate/',source:'Unbounce 2024'},
 {tag:'試算假設・非業界平均',text:'未找到可直接套用的台灣補教公開基準。可先用 30%、50%、70% 比較；分母是全部有效名單，不是只有已預約的人。'},
 {tag:'試算假設・非業界平均',text:'未找到可直接套用的台灣補教公開基準。可先用 20%、30%、40% 比較，再以自己的到場與收款紀錄修正。'}
];
$('funnel').innerHTML=words.map((word,i)=>`<button class="stage${i===4?' selected':''}" data-stage="${i}" aria-pressed="${i===4}" aria-controls="stage-detail" style="--width:${100-i*12}%;--tone:${colors[i]}"><span class="stage-word">${word}</span><span class="stage-desc">${['需要曝光','需要互動','需要名單','需要到場','付費報名目標'][i]}<small>${i<2?'次數，不是人數':'不重複人數'}</small></span><span class="stage-number" id="count-${i}">—<small>${units[i]}</small></span></button>${i<4?`<div class="connector" data-connector="${i}"><span class="flow-arrow">↑</span><span id="bridge-${i}"></span></div>`:''}`).join('');
$('rate-controls').innerHTML=[3,2,1,0].map((i,order)=>`<article class="rate-card" id="rate-card-${i}"><div class="rate-heading"><span class="rate-order">${order+1}</span><label for="rate-${i}">${words[i]} → ${words[i+1]}<small>${names[i]}</small></label></div><div class="rate-layout"><div class="rate-setting"><div class="rate-value"><input id="rate-${i}" type="number" min="0" max="${i===0?200:100}" step="0.01" value="${defaults[i]}" inputmode="decimal" aria-describedby="rate-formula-${i} rate-hint-${i}"><span>%</span></div><p class="rate-formula" id="rate-formula-${i}">${definitions[i]}</p><p class="rate-example" id="rate-example-${i}"></p></div><aside class="rate-hint" id="rate-hint-${i}"><span class="hint-tag">${hints[i].tag}</span><p>${hints[i].text}</p>${hints[i].url?`<a href="${hints[i].url}" target="_blank" rel="noopener noreferrer">${hints[i].source} ↗</a>`:''}</aside></div><div class="rate-choices"><span>先試一個值<span class="hypothesis-label">（情境假設）</span></span>${choices[i].map(n=>`<button data-rate="${i}" data-value="${n}" aria-label="將${names[i]}設為 ${n}%">${n}%</button>`).join('')}</div></article>`).join('');
function selectStage(i){const d=detail[i];document.querySelectorAll('.stage').forEach((el,j)=>{el.classList.toggle('selected',i===j);el.setAttribute('aria-pressed',String(i===j));});$('detail-word').textContent=d.word;$('detail-title').textContent=d.title;$('detail-unit').textContent=d.unit;$('detail-step').textContent=`第 ${i+1} 階段 / ${d.name}`;['description','example','action'].forEach(k=>$('detail-'+k).textContent=d[k]);}
function calculatePlan({goal,rates}){
 const result={goal,rates,needs:[null,null,null,null,null],error:'',fields:[]};
 const fail=(error,fields)=>Object.assign(result,{error,fields});
 if(!Number.isInteger(goal)||goal<0||goal>100000)return fail('付費報名目標請填 0–100,000 的整數。',['goal']);
 result.needs[4]=goal;
 if(!Array.isArray(rates)||rates.length!==4)return fail('請輸入四段轉換率。',[]);
 for(let i=0;i<4;i++){const r=rates[i],max=i===0?200:100;if(typeof r!=='number'||!Number.isFinite(r)||r<0||r>max||Math.abs(r*100-Math.round(r*100))>0.0000001)return fail(`${names[i]}請填 0–${max}% 的數字，最多 2 位小數。`,['rate-'+i]);}
 if(goal===0){result.needs.fill(0);return result;}
 for(let i=3;i>=0;i--){if(rates[i]===0)return fail(`「${words[i]} → ${words[i+1]}」是 0%，無法回推出達成目標所需的有限數量。請調整這段假設。`,['rate-'+i]);const numerator=BigInt(result.needs[i+1])*10000n,denominator=BigInt(Math.round(rates[i]*100));const n=(numerator+denominator-1n)/denominator;if(n>1000000000n)return fail(`「${words[i]}」需求超過工具顯示上限 10 億，請檢查目標或轉換率。`,['rate-'+i]);result.needs[i]=Number(n);}
 return result;
}
const numericInput=id=>$(id).value.trim()===''?NaN:Number($(id).value);
const readForm=()=>({goal:numericInput('goal'),rates:defaults.map((_,i)=>numericInput('rate-'+i))});
let plan,timer=null,frame=null,cursor=-1,playMode='idle';
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function cancelTimers(){clearTimeout(timer);cancelAnimationFrame(frame);timer=null;frame=null;}
function resetPlayback(){cancelTimers();cursor=-1;playMode='idle';}
function renderNumbers(){plan.needs.forEach((n,i)=>{const masked=cursor>=0&&i<4-cursor,el=$('count-'+i),stage=document.querySelector(`[data-stage="${i}"]`);el.innerHTML=`${masked?'？':format(n)}<small>${units[i]}</small>`;el.classList.toggle('long-number',n!==null&&n>=1000000);stage.classList.toggle('masked',masked);stage.classList.toggle('is-active',cursor>=0&&i===4-cursor);stage.setAttribute('aria-label',`${words[i]}：${masked?'等待回推':format(n)+' '+units[i]}，查看階段說明`);});document.querySelectorAll('[data-connector]').forEach(el=>el.classList.toggle('is-active',playMode==='playing'&&Number(el.dataset.connector)===4-cursor));}
function updatePlaybackButtons(){['play','step','replay'].forEach(id=>$(id).disabled=!!plan.error);$('play').textContent=playMode==='playing'?'Ⅱ 暫停動畫':playMode==='paused'?'▶ 繼續播放':playMode==='complete'?'▶ 再播放一次':'▶ 播放回推動畫';$('step').textContent=cursor===4?'從頭逐步看 ↺':'逐步看 →';$('play-progress').textContent=cursor<0?'買 → 看':`${cursor+1} / 5${playMode==='complete'?' · 完成':''}`;}
function narrate(i){
 if(plan.error){$('narration-label').textContent='先確認輸入的轉換率';$('narration-text').textContent=plan.error;$('narration-formula').textContent='修正後即可繼續回推。';return;}
 if(i===4||plan.goal===0){$('narration-label').textContent='第 1 步 / 先確定「買」';$('narration-text').textContent=plan.goal===0?'目標為 0，前面各層的需求也是 0。':'這場活動要透過行銷取得的付費報名人數，就是整條漏斗的起點。';$('narration-formula').textContent=`買 = ${format(plan.goal)} 位付費報名`;return;}
 const next=plan.needs[i+1],n=plan.needs[i],rate=plan.rates[i];$('narration-label').textContent=`第 ${5-i} 步 / 從「${words[i+1]}」回推「${words[i]}」`;$('narration-text').textContent=`假設${names[i]}為 ${format(rate)}%，要有 ${format(next)} ${units[i+1]}，需規劃至少 ${format(n)} ${units[i]}。`;
 const exact=next*100/rate;const remainder=BigInt(next)*10000n%BigInt(Math.round(rate*100));$('narration-formula').textContent=`${format(next)} ÷ ${format(rate)}% = ${format(exact)}${remainder?' → 向上取整 '+format(n):''} ${units[i]}`;
}
function refresh(){resetPlayback();plan=calculatePlan(readForm());document.querySelectorAll('input').forEach(el=>{if(plan.fields.includes(el.id))el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');});defaults.forEach((_,i)=>{const r=plan.rates[i],valid=Number.isFinite(r)&&!plan.fields.includes('rate-'+i);$('rate-card-'+i).classList.toggle('has-error',plan.fields.includes('rate-'+i));$('bridge-'+i).textContent=valid?`${format(r)}% ${names[i]}`:'等待有效轉換率';$('rate-example-'+i).textContent=valid?`每 100 ${units[i]}，約帶來 ${format(r)} ${units[i+1]}`:'請輸入有效百分比。';});$('planner-error').hidden=!plan.error;$('planner-error').textContent=plan.error;$('new-target').textContent=Number.isInteger(plan.goal)&&plan.goal>=0?format(plan.goal):'—';$('plan-route').textContent=plan.error?'修正上方數值後，會顯示完整的招生路線。':plan.needs.map((n,i)=>`${format(n)} ${units[i]}`).join(' → ');document.querySelectorAll('[data-rate]').forEach(el=>el.classList.toggle('active',plan.rates[Number(el.dataset.rate)]===Number(el.dataset.value)));renderNumbers();narrate(4);updatePlaybackButtons();}
function animateNumber(i){const n=plan.needs[i],el=$('count-'+i),started=performance.now();if(reducedMotion.matches||n===null)return;const tick=now=>{const p=Math.min(1,(now-started)/450);el.firstChild.textContent=format(Math.round(n*(1-Math.pow(1-p,3))));if(p<1)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);}
function revealNext(){cancelTimers();cursor=cursor<0||cursor===4?0:cursor+1;if(cursor===4)playMode='complete';renderNumbers();selectStage(4-cursor);narrate(4-cursor);animateNumber(4-cursor);updatePlaybackButtons();}
function schedule(){if(playMode==='playing')timer=setTimeout(()=>{revealNext();schedule();},2100);}
function startPlayback(forceRestart=false){if(plan.error)return;if(playMode==='playing'&&!forceRestart){cancelTimers();playMode='paused';renderNumbers();updatePlaybackButtons();return;}if(forceRestart||cursor===4||cursor<0){resetPlayback();playMode='playing';revealNext();}else{playMode='playing';renderNumbers();updatePlaybackButtons();}schedule();}
$('play').addEventListener('click',()=>startPlayback());$('replay').addEventListener('click',()=>startPlayback(true));$('step').addEventListener('click',()=>{if(plan.error)return;playMode='paused';revealNext();});
function clearExperiment(){$('improvement-note').hidden=true;}
document.querySelectorAll('input').forEach(el=>el.addEventListener('input',()=>{clearExperiment();refresh();$('input-note').textContent=plan.error?'修正標示的數值後即可繼續。':'轉換率已更新。可播放動畫，或逐層查看回推過程。';}));
document.querySelectorAll('[data-adjust]').forEach(el=>el.addEventListener('click',()=>{const delta=Number(el.dataset.adjust),n=numericInput('goal');$('goal').value=Math.max(0,Math.min(100000,(Number.isFinite(n)?n:0)+delta));clearExperiment();refresh();}));
document.querySelectorAll('[data-rate]').forEach(el=>el.addEventListener('click',()=>{$('rate-'+el.dataset.rate).value=el.dataset.value;clearExperiment();refresh();$('input-note').textContent='已套用單段試算假設；其餘轉換率保持不變。';}));
$('reset').addEventListener('click',()=>{$('goal').value=50;defaults.forEach((r,i)=>$('rate-'+i).value=r);clearExperiment();refresh();selectStage(4);$('input-note').textContent='已回到 50 人目標與示範轉換率。示範值不是產業平均。';});
document.querySelectorAll('[data-stage]').forEach(el=>el.addEventListener('click',()=>{resetPlayback();renderNumbers();updatePlaybackButtons();const i=Number(el.dataset.stage);selectStage(i);narrate(i);if(matchMedia('(max-width:850px)').matches)$('stage-detail').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth',block:'start'});}));
$('improve').addEventListener('click',()=>{const values=readForm(),before=calculatePlan(values);$('rate-3').value=40;refresh();$('improvement-note').hidden=false;$('improvement-note').textContent=before.error||plan.error?'已將到場付費成交率設為 40%，其他設定保持不變。':`目標維持 ${format(plan.goal)} 人，成交率從 ${format(before.rates[3])}% 改為 40%：到場需求 ${format(before.needs[3])} → ${format(plan.needs[3])} 人，曝光需求 ${format(before.needs[0])} → ${format(plan.needs[0])} 次。`;$('input-note').textContent='改善表現是情境假設；仍需用實際行動與數據驗證。';});
questions.unshift({text:'行銷目標是 50 位付費報名，到場付費成交率假設為 30%。至少需要多少人到場？',answers:['15 人，50 × 30%','167 人，50 ÷ 30% 後向上取整','50 人，不需要回推'],correct:1,explanation:'回推時用下一步目標除以轉換率：50 ÷ 30% = 166.67，向上取整為 167 人。這是規劃需求，不是保證成果。',retry:'從付費人數往回推到場人數，應該除以轉換率，並把人數向上取整。'});

let questionIndex=0;
function showQuestion(){
 const q=questions[questionIndex];$('question-text').textContent=q.text;$('question-progress').textContent=`練習 ${questionIndex+1} / ${questions.length}`;
 $('answers').innerHTML=q.answers.map((a,i)=>`<button class="answer" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${a}</button>`).join('');
 $('quiz-feedback').hidden=true;$('next-question').hidden=true;
 document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{
  const ok=Number(b.dataset.answer)===q.correct;
  document.querySelectorAll('[data-answer]').forEach(other=>{other.classList.toggle('chosen',other===b);other.classList.toggle('correct',other===b&&ok);other.setAttribute('aria-pressed',String(other===b));});
  $('quiz-feedback').hidden=false;$('quiz-feedback').classList.toggle('retry',!ok);$('quiz-feedback').textContent=(ok?'答對了。':'再想一步。')+(ok?q.explanation:q.retry);
  $('next-question').hidden=!ok;$('next-question').textContent=questionIndex===questions.length-1?'完成練習，再練一次 ↺':'下一題 →';
 }));
}
$('next-question').addEventListener('click',()=>{questionIndex=(questionIndex+1)%questions.length;showQuestion();$('answers').querySelector('button').focus({preventScroll:true});});
selectStage(4);refresh();showQuestion();
window.addEventListener('pagehide',cancelTimers);


if(document.modelContext?.registerTool){
 const lifecycle=new AbortController();
 try{Promise.resolve(document.modelContext.registerTool({name:'configure_admissions_plan',title:'設定付費報名目標與轉換率',description:'Update the visible reverse funnel. Rates are percentages in 看點、點留、留到、到買 order. No customer data is submitted or saved.',inputSchema:{type:'object',properties:{goal:{type:'integer',minimum:0,maximum:100000},rates:{type:'array',minItems:4,maxItems:4,items:{type:'number',minimum:0,maximum:200}}},required:['goal','rates'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!['goal','rates'].includes(k)))throw new Error('Provide goal and four rates.');const candidate=calculatePlan(input);if(candidate.error)throw new Error(candidate.error);$('goal').value=input.goal;input.rates.forEach((r,i)=>$('rate-'+i).value=r);clearExperiment();refresh();return{goal:plan.goal,rates:plan.rates,requiredCounts:plan.needs};}},{signal:lifecycle.signal})).catch(()=>{});}catch(_){}window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
}
