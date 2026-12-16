
document.querySelectorAll('nav a').forEach(a=>{if(a.href===location.href)a.classList.add('active')});
function checkQuiz(){
 const answers={q1:'b',q2:'a',q3:'c',q4:'b',q5:'a'};
 let score=0, total=Object.keys(answers).length;
 for(const [q,a] of Object.entries(answers)){
   const chosen=document.querySelector('input[name="'+q+'"]:checked');
   if(chosen && chosen.value===a) score++;
 }
 const out=document.getElementById('quiz-result');
 if(out) out.textContent='Твой результат: '+score+' из '+total+'. '+(score===total?'Отлично! Все ответы верны!': 'Повтори правила и попробуй ещё раз.');
}
function sendFeedback(e){
 e.preventDefault();
 const name=document.getElementById('student-name').value.trim();
 const idea=document.getElementById('idea').value.trim();
 const rating=document.getElementById('rating').value;
 const msg='Отзыв о сайте English Tenses\\nИмя: '+(name||'Не указано')+'\\nОценка: '+rating+'\\nПредложение: '+idea;
 const box=document.getElementById('feedback-result');
 box.textContent='Спасибо! Твой отзыв подготовлен. Нажми «Скопировать отзыв», чтобы отправить его учителю.';
 const btn=document.getElementById('copy-feedback');
 btn.style.display='inline-block'; btn.onclick=()=>{navigator.clipboard?.writeText(msg);box.textContent='Отзыв скопирован. Его можно отправить учителю.'};
}
