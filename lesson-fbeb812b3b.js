'use strict';
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const icons=["<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10 12 3l9 7v11h-6v-7H9v7H3Z\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5C8 2 4 3 2 4v16c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-6-2-10 1Zm0 0v16\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3Zm6 4 6 3-6 3Z\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 10v-3a6 6 0 0 1 12 0v3M17 4a4 4 0 0 1 0 8m0 3a5 5 0 0 1 5 5v1\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m2 8 10-5 10 5-10 5Zm4 3v6l6 4 6-4v-6\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16v14H4Zm4 0V5a4 4 0 0 1 8 0v2\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3v1M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20\"></path></svg>","<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" width=\"19\" height=\"19\" aria-hidden=\"true\"><path d=\"M11 4 5 9H2v6h3l6 5Z\"></path><path class=\"waves\" d=\"M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14\"></path><path class=\"silence\" d=\"m16 9 6 6m0-6-6 6\"></path></svg>","<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M3 6h18M3 12h18M3 18h18\"></path></svg>","<svg class=\"arrow\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 12h16m-6-6 6 6-6 6\"></path></svg>","<svg class=\"smile-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8 9v1m8-1v1m-9 4c2 5 8 5 10 0\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3Zm7-3v17m6-14v17\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 14v-2a8 8 0 0 1 16 0v2M4 13H2v7h4v-7Zm16 0h2v7h-4v-7Z\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11a9 9 0 0 1-13 8l-5 2 2-5A9 9 0 1 1 21 11ZM8 11h8\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 3h14v18H5ZM8 7h8m-8 4h8m-8 4h5\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-2 6-6 2 2-6Z\"></path></svg>","<svg class=\"practice-mark\" viewBox=\"0 0 80 80\" aria-hidden=\"true\"><path d=\"m40 3 8 23 24-8-14 22 19 16-25 1-3 25-14-22-22 12 8-25L1 34l26-3Z\" fill=\"currentColor\"></path><path d=\"m26 42 10 10 21-25\" fill=\"none\" stroke=\"#071c37\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>","<svg class=\"icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 3h18v13H3Zm9 13v6m-5 0 5-6 5 6M7 8h5m-5 4h9\"></path></svg>","<svg aria-hidden=\"true\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>"];
for(const el of all('svg[data-i]')){const icon=icons[Number(el.dataset.i)];if(icon)el.outerHTML=icon;}
const dlg=$('#lesson'),inside=$('#inside'),menu=$('.public-mobile-menu');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const audioRoot=document.currentScript.src;
const chime=new Audio(new URL('tap.wav',audioRoot).href); chime.preload='auto'; chime.volume=0.46;
let sounds=true,previous=null,listen=null,quiz=null;
try{sounds=localStorage.getItem('le:clicks')!=='off'}catch{}
function paintSound(){
 for(const button of all('.sound')){
  button.setAttribute('aria-pressed',String(sounds));
  button.title=sounds?'Выключить звуки нажатий':'Включить звуки нажатий';
  button.querySelector('span').textContent=sounds?'Звук включён':'Звук выключен';
 }
}
paintSound();
function tick(){
 if(!sounds)return;
 try{chime.currentTime=0;void chime.play().catch(()=>{})}catch{}
}
const cards=[
 ['Словарный запас','Как сказать «напротив музея»?','opposite the museum','Слово opposite указывает на место через дорогу или прямо напротив.'],
 ['Аудирование','Услышьте маршрут','Turn left at the bridge.','Попробуйте записать фразу на слух, а затем откройте текст и сверьтесь с ним.'],
 ['Говорение','Спросите дорогу','Excuse me, how do I get to the station?','Произнесите вопрос вслух. Попробуйте поменять station на museum или park.'],
 ['Чтение','Куда идти дальше?','Walk past the café. The bookshop is on your right.','Пройдите мимо кафе. Книжный магазин будет справа.'],
 ['Проекты','Составьте маршрут','Start at the park. Cross the bridge. Turn right.','Нарисуйте три знакомых места и напишите для друга маршрут на английском.']
];
const prompts=[
 ['Выберите приветствие','___, could you help me?',['Goodbye','Excuse me','Thank you'],1,'Excuse me — так вежливо обращаются к незнакомому человеку.'],
 ['Спросите дорогу','How do I ___ to the museum?',['get','take','walks'],0,'How do I get to…? — Как добраться до…?'],
 ['Найдите поворот','Turn left after the bridge.',['Перед мостом направо','После моста направо','После моста налево'],2,'Left — налево. After the bridge — после моста.'],
 ['Найдите музей','The museum is opposite the café.',['За кафе','Напротив кафе','Внутри кафе'],1,'Opposite означает «напротив». Вы у цели!']
];
const play='<button class="action" data-open="practice">Начать урок <span aria-hidden="true">→</span></button>';
const text={
 world:['Lingua Academy · В разработке','Мир Академии','<p>Представьте прогулку по кампусу. В кафе вы делаете заказ по-английски, в библиотеке ищете книгу, а на улице спрашиваете дорогу.</p><p>Пока мы готовим виртуальный мир, потренируйтесь находить дорогу по Лондону.</p>'+play],
 map:['Lingua Academy · В разработке','Карта курса','<p>Каждый маршрут будет состоять из коротких занятий. Сначала вы познакомитесь с новыми словами, затем услышите их в диалоге и попробуете ответить сами.</p><p>Начните с шести фраз для прогулки по Лондону.</p><button class="action" data-open="materials">Открыть памятку →</button>'],
 teacher:['Для учителей','Маршрут по Лондону','<p>Парная работа на 10 минут для уровня A1–A2.</p><ol><li><b>2 минуты.</b> Отметьте на доске мост, музей, кафе и парк. Повторите слова <i lang="en">left, right, opposite</i>.</li><li><b>5 минут.</b> Один ученик выбирает место и объясняет дорогу. Второй рисует маршрут и угадывает конечную точку. Затем ученики меняются ролями.</li><li><b>3 минуты.</b> Пройдите вместе короткий тест и обсудите сложные фразы.</li></ol><div class="tools">'+play+'<button class="quiet" data-print>Распечатать</button></div>'],
 materials:['Материалы к уроку','Прогулка по Лондону','<p>Шесть фраз, которые помогут спросить дорогу и понять ответ.</p><dl>'+[['Excuse me','Извините'],['Where is the museum?','Где музей?'],['Go straight ahead','Идите прямо'],['Turn left','Поверните налево'],['Cross the bridge','Перейдите через мост'],['Opposite the café','Напротив кафе']].map(([a,b])=>'<div><dt lang="en">'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl><div class="tools">'+play+'<button class="quiet" data-print>Распечатать</button></div>'],
 purchases:['Покупки','Материалы к учебнику','<p>Публичная активация покупок пока закрыта. Сохраните код от продавца. Не публикуйте его в отзывах и не отправляйте в открытом чате.</p><p>Если вам нужна помощь с заказом, напишите продавцу в чате заказа. Бесплатный урок доступен без кода.</p>'+play],
 help:['Помощь','Как начать занятия','<details open><summary>Нужна ли регистрация?</summary><p>Нет. Пройдите четыре задания и получите объяснение каждого ответа прямо на этой странице.</p></details><details><summary>Как сохранить материалы?</summary><p>Откройте раздел «Материалы» и нажмите «Распечатать». В окне печати можно сохранить памятку в PDF.</p></details><details><summary>Где активировать покупку?</summary><p>Публичная активация пока закрыта. По вопросам доступа обратитесь к продавцу в чате заказа.</p></details><details><summary>Как выключить звук?</summary><p>Нажмите на значок динамика в меню. Настройка сохранится в этом браузере.</p></details>'+play]
};
function silence(){if(listen){listen.pause();listen=null}}
function panel(tag,title,body){
 silence();
 inside.innerHTML='<div class="eyebrow">'+tag+'</div><h2 id="dialog-title" tabindex="-1">'+title+'</h2>'+body;
 if(!dlg.open){previous=document.activeElement;dlg.showModal()}
 dlg.scrollTop=0;$('#dialog-title').focus({preventScroll:true});
 if(!reduced.matches)inside.animate([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'});
}
function question(){
 const [title,line,opts]=prompts[quiz.i];
 panel('Лондон · '+(quiz.i+1)+' из 4',title,'<div class="meter" aria-hidden="true">'+prompts.map((_,i)=>'<i class="'+(i<=quiz.i?'lit':'')+'"></i>').join('')+'</div><p class="phrase" lang="en">'+line+'</p><div class="choices">'+opts.map((a,i)=>'<button data-answer="'+i+'"><span>'+(i+1)+'</span>'+a+'</button>').join('')+'</div><p id="feedback" aria-live="polite"></p><button class="action" data-next hidden>'+(quiz.i===3?'Мой результат':'Дальше')+' →</button>');
}
function answer(btn){
 if(!quiz||quiz.done)return;
 quiz.done=true;
 const win=prompts[quiz.i][3],ok=Number(btn.dataset.answer)===win;
 if(ok)quiz.points++;
 for(const el of all('[data-answer]')){
  el.disabled=true;if(+el.dataset.answer===win)el.classList.add('correct');else if(el===btn)el.classList.add('wrong');
 }
 $('#feedback').textContent=(ok?'Верно! ':'Правильный ответ — «'+prompts[quiz.i][2][win]+'». ')+prompts[quiz.i][4];
 const next=$('[data-next]');next.hidden=false;next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});
}
function open(id){
 if(id==='practice'){quiz={i:0,points:0,done:false};question();return}
 if(text[id])panel(...text[id]);
}
function skill(i){
 const [category,title,line,desc]=cards[i];
 const phrase='<p class="phrase" lang="en">'+line+'</p>';
 const audio=i===1?'<button class="quiet" data-hear>Прослушать фразу</button>':'';
 panel(category,title,(i===1?audio+'<p>'+desc+'</p><details><summary>Показать текст</summary>'+phrase+'</details>':phrase+'<p>'+desc+'</p>')+play);
}
function hear(btn){
 silence();listen=new Audio(new URL('directions.mp3',audioRoot).href);
 const reset=()=>{btn.textContent='Прослушать ещё раз';btn.disabled=false};
 btn.disabled=true;btn.textContent='Слушайте…';listen.onended=reset;
 listen.play().catch(()=>{reset();inside.querySelector('details').open=true});
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('button,a,summary');
 if(menu.open&&(!menu.contains(e.target)||e.target.closest('a,button'))){menu.open=false;if(hit&&menu.contains(hit))menu.querySelector('summary').focus()}
 if(!hit||hit.disabled)return;
 if(hit.matches('.sound')){
  sounds=!sounds;paintSound();try{localStorage.setItem('le:clicks',sounds?'on':'off')}catch{}
 }
 if(!hit.hasAttribute('data-hear'))tick();
 if(hit.matches('.close-x'))dlg.close();
 else if(hit.hasAttribute('data-hear'))hear(hit);
 else if(hit.hasAttribute('data-print'))window.print();
 else if(hit.hasAttribute('data-skill'))skill(+hit.dataset.skill);
 else if(hit.hasAttribute('data-answer'))answer(hit);
 else if(hit.hasAttribute('data-next')){
  if(!quiz?.done)return;
  quiz.i++;quiz.done=false;
  if(quiz.i<prompts.length)question();
  else panel('Урок завершён',quiz.points+' из 4','<p>'+(quiz.points===4?'Отлично! Вы нашли дорогу к музею.':'Ещё немного практики! Повторите фразы и пройдите маршрут снова.')+'</p><div class="tools"><button class="action" data-open="practice">Ещё раз</button><button class="quiet" data-open="materials">Повторить фразы</button></div>');
 } else if(hit.dataset.open)open(hit.dataset.open);
 else if(hit.matches('a')&&openable(hit.hash.slice(1))){e.preventDefault();open(hit.hash.slice(1))}
});
function openable(k){return k==='practice'||Object.hasOwn(text,k)}
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
dlg.addEventListener('close',()=>{silence();quiz=null;previous?.focus({preventScroll:true});if(openable(location.hash.slice(1)))history.replaceState(null,'',location.pathname)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
const hashOpen=()=>{const k=location.hash.slice(1);if(openable(k))open(k)};
window.addEventListener('hashchange',hashOpen);hashOpen();
let pending=false;
function nav(){
 const ids=['home','academy-preview','course-inside','how-it-works'];
 let current=ids.filter(id=>document.getElementById(id).getBoundingClientRect().top<=Math.max(112,innerHeight*.32)).at(-1)||'home';
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)current='how-it-works';
 for(const a of all('.public-header nav a')){
  const yes=a.hash==='#'+current||(current==='how-it-works'&&a.hash==='#practice');
  a.classList.toggle('current',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
 pending=false;
}
nav();addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(nav)}},{passive:true});
if(!reduced.matches&&'IntersectionObserver' in window){
 const watch=new IntersectionObserver(list=>{for(const entry of list)if(entry.isIntersecting){
   watch.unobserve(entry.target);
   if(!reduced.matches&&entry.target.getBoundingClientRect().top>innerHeight*.56)entry.target.animate([{opacity:.3,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'});
 }},{threshold:.1});
 all('.skill-list li,.service-card,.unit-one').forEach(el=>watch.observe(el))
}
})();
