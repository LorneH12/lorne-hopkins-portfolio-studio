(()=>{
 const feedback={
 ship:['A reminder leaves one question open.','Would the next shift catch the same error? I would watch an operator verify the summary without coaching before recommending wider use.'],
 check:['Repeat the decision on another shift.','I would ask the operator to identify the unresolved region, correct the draft and explain who can confirm restoration. That tells us whether the check works without the original expert.']
 };
 const buttons=document.querySelectorAll('[data-decision]');
 buttons.forEach(b=>b.onclick=()=>{
  buttons.forEach(s=>s.setAttribute('aria-pressed',s===b?'true':'false'));
  const [h,p]=feedback[b.dataset.decision];
  document.querySelector('#verdict h3').textContent=h;
  document.querySelector('#verdict p').textContent=p;
 });
 const choose=i=>document.querySelectorAll('.course-tabs button')[i].click();
 document.querySelectorAll('[data-course]').forEach(a=>a.addEventListener('click',()=>choose(+a.dataset.course)));
 choose(1);
})();
