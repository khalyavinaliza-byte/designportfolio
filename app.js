const ASSET='assets/';
const artwork=(name,title)=>({file:'cases/'+name+'.webp',title});
const legacy=(file,title)=>({file,title});
const v=(n,title,layout='portrait')=>({file:'poster-'+n+'.webp',video:'video-'+n+'.mp4',title,layout});
const cases=[
 {id:'social',name:'Дизайн соцсетей',sub:'Telegram · Instagram',tone:'rose',shape:'portrait',cover:['cases/artist-practice.webp','cases/media-heart.webp','cases/artist-checklist.webp'],headline:'Визуальные истории для соцсетей',intro:'Серии публикаций, оформленные в узнаваемой стилистике каждого проекта: от образовательного контента до студенческих событий.',groups:[
   {name:'Artist Statement',tag:'Образовательный арт-проект',desc:'Графика для школы современного искусства: афиши, карточки, цитаты и чек-листы. Синий цвет, выразительная типографика и фотографии произведений объединяют материалы в одну серию.',items:[artwork('artist-practice','Открытые практики'),artwork('artist-ira','Интервью с галеристом'),artwork('artist-checklist','Чек-лист: документы художника'),artwork('artist-second','Вторичное искусство'),artwork('artist-discussion','Открытая дискуссия')],layout:'social'},
   {name:'Студенческое медиа',tag:'ВШУМ · HSMEDIA · Soft Skills Club',desc:'Афиши, посты и сторис для студенческого сообщества. Разные визуальные языки для информационных публикаций, мероприятий и специальных проектов.',items:[artwork('media-maslovka','Maslovka Open Air Fest'),artwork('media-alone','Одни на Масловке'),artwork('media-heart','14 февраля'),artwork('media-attestation','Весенняя аттестация'),artwork('media-softskills','Набор в Soft Skills Club'),artwork('media-advantages','Преимущества учёбы в ВШУ')],layout:'social',link:{url:'https://t.me/hsm_vshum/1029',label:'Смотреть публикацию в Telegram'}}
 ]},
 {id:'market',name:'Карточки маркетплейсов',sub:'Wildberries · E-commerce',tone:'silver',shape:'product',cover:['cases/market-beauty.webp','cases/market-headphones.webp'],headline:'Дизайн карточек товаров',intro:'Визуальные решения для e-commerce: акцент на продукте, композиция, характеристики и инфографика.',groups:[
  {name:'Наушники',tag:'Инфографика · Электроника',desc:'Серия карточек с акцентом на деталях, функциях и преимуществах продукта.',items:[artwork('market-headphones','Серия из четырёх карточек наушников')],layout:'large'},
  {name:'Косметика',tag:'Предметный дизайн · Beauty',desc:'Перламутровая палитра, чистая сетка и крупные фотографии продукта. Карточки знакомят с составом и особенностями средства.',items:[artwork('market-beauty','Серия карточек косметики')],layout:'large'}
 ]},
 {id:'youtube',name:'Дизайн YouTube',sub:'Обложки · Thumbnails',tone:'red',shape:'landscape',cover:['cases/youtube-trees.webp','cases/youtube-kazan.webp','cases/youtube-vlog.webp'],headline:'Обложки для YouTube',intro:'Три обложки в разных визуальных направлениях: кинематографичная атмосфера, крупная типографика и выразительная композиция.',groups:[{name:'YouTube thumbnails',items:[artwork('youtube-trees','Moments in the trees'),artwork('youtube-vlog','Vlog: новости'),artwork('youtube-kazan','Kazan trip')],layout:'wide'}]},
 {id:'video',name:'Монтаж видео',sub:'Reels · UGC · Video editing',tone:'silver',shape:'video',cover:['poster-3.webp','poster-2.webp','poster-4.webp'],headline:'Видео, которые рассказывают истории',intro:'Работа с ритмом, кадрами, настроением и динамикой. Короткие вертикальные и горизонтальные видео для социальных сетей и брендов.',groups:[
  {name:'Beauty & lifestyle',tag:'Вертикальное видео · Reels',items:[v(2,'Lip combo pit stop'),v(1,'Собираюсь на день'),v(4,'Прогулка со скейтом')],layout:'videos'},
  {name:'Горизонтальные видео',tag:'Lifestyle · Beauty',items:[{...v(3,'День матча','landscape'),file:'cases/video-matcha-poster.webp'},v(5,'Макияж за 7 минут','landscape')],layout:'wide'},
  {name:'Другие видеоработы',desc:'Съёмка и монтаж — дополнительные примеры из контент-портфолио.',items:[
   {...legacy('drive-4-0.webp','Moscow Fashion Week'),url:'https://drive.google.com/file/d/1PyBoY8ykZFBj9XqfEJfLmUrw6qqmv3LT/view'},
   {...legacy('drive-14-0.webp','Fashion stories'),url:'https://drive.google.com/file/d/17ulskC4gfZvc_Kz5lA7DnMCzPYdxu3LQ/view'},
   {...legacy('drive-16-0.webp','Startups × Wise'),url:'https://drive.google.com/file/d/1RyPmwARWmZ9hh2czOp0LIG-w2oP99phP/view'}
  ],layout:'external'}
 ]},
 {id:'ai',name:'AI-визуалы',sub:'AI imagery · Creative experiments',tone:'blush',shape:'ai',cover:['cases/ai-portrait-cafe.webp','cases/ai-illustration.webp','cases/ai-portrait.webp'],headline:'Визуальные эксперименты с AI',intro:'Сгенерированные изображения: кинематографичные портреты, работа со светом и стилизованные иллюстрации. Поиск художественного языка через нейросети.',groups:[{name:'AI-generated project',tag:'Концептуальные изображения',items:[artwork('ai-portrait-cafe','Портрет в кафе'),artwork('ai-light','Свет и архитектура'),artwork('ai-portrait','Портрет у окна'),artwork('ai-illustration','Графическая иллюстрация')],layout:'ai'}]},
 {id:'presentations',name:'Презентации и айдентика',sub:'Editorial · Visual identity',tone:'pale',shape:'product',cover:['design-01.webp','design-03.webp','design-02.webp'],headline:'Презентации и визуальные системы',intro:'Дизайн многостраничных материалов: визуальная структура, типографика, сетки и композиция.',groups:[
  {name:'Презентации',tag:'Editorial design',items:[legacy('design-01.webp','Fashion case study'),legacy('design-02.webp','Презентация для турагентства'),legacy('design-04.webp','Научно-исследовательская презентация')],layout:'presentation',link:{url:'https://sites.google.com/view/presentationslkhalyavina/',label:'Открыть полные работы'}},
  {name:'Руководство',tag:'Гайдлайн · Айдентика',items:[legacy('design-03.webp','Визуальный гайдлайн студенческого проекта')],layout:'large'}
 ]}
];
const $=s=>document.querySelector(s);
const make=(tag,cls,content)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e};
function getImage(file,alt,loading='lazy'){const el=make('img');el.src=ASSET+file;el.alt=alt;el.loading=loading;el.decoding='async';return el}
function href(url,label,cls,external=false){let a=make('a',cls,label);a.href=url;if(external){a.target='_blank';a.rel='noopener'}return a}
let observer;
function reveal(root=document){observer?.disconnect();if(!('IntersectionObserver' in window))return;observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}},{threshold:.08,rootMargin:'40px'});root.querySelectorAll('.reveal').forEach(e=>observer.observe(e))}
function card(p,index){const a=href('#case/'+p.id,'','case-card reveal');a.style.setProperty('--delay',Math.min(index,2)*100+'ms');a.setAttribute('aria-label','Открыть кейс: '+p.name);const scene=make('div','case-scene tone-'+p.tone+' shape-'+p.shape);scene.append(make('div','scene-orbit'));
const stack=make('div','cover-stack');p.cover.forEach((file,i)=>{let sheet=make('div','cover cover-'+i);sheet.append(getImage(file,'',index<3?'eager':'lazy'));stack.append(sheet)});scene.append(stack);
const folder=make('div','folder-front');folder.append(make('span','folder-tab'),make('span','folder-line'),make('span','folder-symbol','✳'));scene.append(folder);
const b=make('span','case-open','Открыть кейс');scene.append(b);
const caption=make('div','case-caption');const title=make('div');title.append(make('h3','',p.name),make('p','',p.sub));caption.append(title,make('span','open-icon','+'));a.append(scene,caption);return a}
const grid=$('#cases');cases.forEach((p,i)=>grid.append(card(p,i)));
const home=$('#home-page'), casePage=$('#case-page');
let currentId=null, previousHomeScroll=0, lastCaseTrigger=null;
let galleryImages=[],lightIndex=0,lightRet=null;
const dialog=$('#lightbox'),lightImg=$('#lightbox-img');
function showLight(i){lightIndex=(i+galleryImages.length)%galleryImages.length;const item=galleryImages[lightIndex];lightImg.src=ASSET+item.file;lightImg.alt=item.title;$('#lightbox-title').textContent=item.title;$('#lightbox-count').textContent=(lightIndex+1)+' / '+galleryImages.length;$('#lightbox-prev').disabled=galleryImages.length<2;$('#lightbox-next').disabled=galleryImages.length<2}
function openLight(items,item,trigger){galleryImages=items.filter(x=>!x.video&&!x.url);lightRet=trigger;showLight(galleryImages.indexOf(item));dialog.showModal();document.body.classList.add('modal-open');$('#lightbox-close').focus()}
$('#lightbox-close').onclick=()=>dialog.close();
$('#lightbox-prev').onclick=()=>showLight(lightIndex-1);$('#lightbox-next').onclick=()=>showLight(lightIndex+1);
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lightImg.removeAttribute('src');lightRet?.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showLight(lightIndex-1);if(e.key==='ArrowRight')showLight(lightIndex+1)});
function itemView(item,group){
const fig=make('figure','gallery-item reveal'+(item.layout?' '+item.layout:''));
if(item.video){const player=make('video','project-video');player.src=ASSET+item.video;player.poster=ASSET+item.file;player.controls=true;player.preload='metadata';player.playsInline=true;player.setAttribute('aria-label',item.title);player.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==player)other.pause()}));fig.append(player)}
else if(item.url){const a=href(item.url,'','external-thumb',true);a.append(getImage(item.file,item.title),make('span','video-label','▶ Смотреть видео'));fig.append(a)}
else{let button=make('button','gallery-zoom');button.type='button';button.setAttribute('aria-label','Увеличить: '+item.title);button.append(getImage(item.file,item.title));button.addEventListener('click',()=>openLight(group.items,item,button));fig.append(button)}
fig.append(make('figcaption','',item.title));return fig
}
function renderCase(p){casePage.replaceChildren();const top=make('div','case-top');const back=href('#work','Все работы','back-link');back.prepend(make('span','back-mark','‹'));top.append(back,make('span','case-tag',p.sub));casePage.append(top);
const head=make('div','case-hero');let title=make('h1','',p.headline);title.append(make('span','period','.'));head.append(title,make('p','',p.intro));casePage.append(head);
p.groups.forEach((group,i)=>{const section=make('section','project-group');const title=make('div','group-intro');const name=make('div');if(group.tag)name.append(make('p','small-label',group.tag));name.append(make('h2','',group.name));title.append(name);if(group.desc)title.append(make('p','group-desc',group.desc));section.append(title);
const gallery=make('div','case-gallery gallery-'+group.layout);group.items.forEach(item=>gallery.append(itemView(item,group)));section.append(gallery);if(group.link)section.append(href(group.link.url,group.link.label,'source-link',true));casePage.append(section)});
const next=cases[(cases.indexOf(p)+1)%cases.length];const end=make('div','case-end');const nextLink=href('#case/'+next.id,'','next-case');nextLink.append(make('span','small-label','Следующий кейс'),make('h2','',next.name),make('span','open-icon','+'));end.append(href('#work','Все работы','nav-cta'),nextLink);casePage.append(end);casePage.hidden=false;reveal(casePage)
}
function route(){const hash=decodeURIComponent(location.hash.slice(1));const project=hash.startsWith('case/')?cases.find(p=>p.id===hash.split('/')[1]):null;
if(project){if(!currentId){previousHomeScroll=window.scrollY;lastCaseTrigger=document.activeElement}home.hidden=true;document.querySelectorAll('video').forEach(v=>v.pause());currentId=project.id;renderCase(project);document.title=project.name+' — Лиза Халявина';window.scrollTo(0,0);requestAnimationFrame(()=>{const h=casePage.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})})}
else{const fromCase=!!currentId;currentId=null;casePage.hidden=true;casePage.replaceChildren();home.hidden=false;document.title='Лиза Халявина — Visual Designer';reveal(home);let target=['work','about','contact','home'].includes(hash)?document.getElementById(hash):null;requestAnimationFrame(()=>{if(fromCase&&hash==='work'&&lastCaseTrigger?.classList.contains('case-card')){window.scrollTo(0,previousHomeScroll);if(lastCaseTrigger.isConnected)lastCaseTrigger.focus({preventScroll:true})}else if(target&&hash!=='home'){target.scrollIntoView({behavior:'instant'})}else window.scrollTo(0,0)})}
document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('active',a.dataset.nav===(project?'work':hash));});
}
window.addEventListener('hashchange',route);route();
$('#copy-email').onclick=async()=>{try{await navigator.clipboard.writeText('khalyavina.liza@gmail.com');$('#copy-status').textContent='Email скопирован'}catch{$('#copy-status').textContent='khalyavina.liza@gmail.com'}};
