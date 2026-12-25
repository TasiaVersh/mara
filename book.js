const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const chapters=[
['I','Мавка','Mavka','Палетка теней','Eyeshadow palette','Мох у корней темнее, чем на свету. На веках тень леса распадается на оливковый, угольный и старое золото.','Moss darkens beneath the roots. On the eyelids, forest shade breaks into olive, charcoal and antique gold.',11,1,7,17,22,31,'#babc83'],
['II','Кикимора','Kikimora','Румяна','Blush','В глубине флакона зелень переходит в лиловый. Стоит повернуть голову, и на скуле вспыхивает тонкая полоса света.','Inside the vial, green deepens into violet. A turn of the head catches a thin blade of light on the cheekbone.',12,2,8,18,23,0,'#c7a6bd'],
['III','Лихо','Likho','Чёрная подводка','Black eyeliner','Один глаз скрыт под металлом. У другого чёрная линия выходит за край века и заостряется, как кончик пера.','Metal conceals one eye. At the other, a black line slips past the eyelid and tapers to a nib.',13,3,0,19,24,32,'#a8bebb'],
['IV','Упырь','Upyr','Винно-бордовая помада','Wine-red lipstick','В полумраке цвет вина густеет почти до чёрного. На футляре холодно блестят клыки.','In the half-light, wine red deepens almost to black. Fangs catch a cold glint on the case.',14,4,9,20,27,33,'#da9297'],
['V','Банник','Bannik','Бронзер','Bronzer','По горячему камню бежит трещина. Её медный отсвет ложится на скулу, рядом с холодным серебром волос.','A crack runs through hot stone. Its copper glow settles on a cheekbone beside the cool silver of hair.',16,5,10,21,25,0,'#e1ac79'],
['VI','Водяной','Vodyanoy','Хайлайтер','Highlighter','Граница между кожей и водой исчезает в отражении. По обе стороны скользит один и тот же зелёный блик.','The reflection erases the edge between skin and water. The same green glimmer moves across both.',15,6,0,0,26,34,'#a0c9bb']]
const t=(ru,en)=>`<span data-en="${en}">${ru}</span>`
const plate=(n,ru,en,cl='')=>`<figure class="${cl} reveal"><button class="zoom"><img src="${n}.webp" loading="lazy" decoding="async" alt="${ru}" data-alt="${en}" style="aspect-ratio:${n<12?'3/4':n<17?'2/3':'3/2'}"></button><figcaption>${String(n).padStart(2,'0')} &nbsp; / &nbsp; ${t(ru,en)}</figcaption></figure>`
const film=c=>`<figure class="film reveal"><video muted playsinline loop controls preload="none" poster="${c[12]}.webp" data-src="${c[12]}.mp4" aria-label="${c[1]}" data-label="${c[2]}"></video><figcaption>${c[0]} &nbsp; / &nbsp; ${t(c[1],c[2])} &nbsp; · &nbsp; ${t('Фильм','Film')}</figcaption></figure>`
const sign='<svg class="seal" aria-hidden="true"><use href="#moth"/></svg>'
const pages=[['00','Пролог','Prologue','prologue'],...chapters.map(c=>[...c.slice(0,3),c[2]]),['VII','Мир МАРА','World of MARA','world'],['VIII','Фильмы','Films','motion'],['IX','Послесловие','Afterword','end']]
$('nav').innerHTML=pages.map(([r,a,b,id])=>`<a href="#${id}"><small>${r}</small>${t(a,b)}</a>`).join('')
$('main').insertAdjacentHTML('beforeend',`
<section id="prologue"><div class="intro reveal">
<small>00 &nbsp; / &nbsp; ${t('Пролог','Prologue')}</small>
<h2>${t('По ту сторону зеркала','Beyond the mirror')}</h2>
<p>${t('В полутьме зеркала проступают шесть лиц. Какими красками они написаны?','Six faces emerge in the dim glass. What pigments could have painted them?')}</p>
<p>${t('МАРА — вымышленный дом декоративной косметики. В авторском прочтении Таси Верш образы славянской мифологии обретают форму древних реликвий. В каждой хранится цвет своего существа.','MARA is an imaginary makeup house. In Tasia Versh’s interpretation, figures from Slavic mythology take the form of ancient relics. Each holds the colour of its creature.')}</p>
</div>${plate(29,'Зеркало при свечах','Mirror by candlelight')}</section>
${chapters.map((c,i)=>{
const [r,a,b,d,e,f,g,por,obj,art,face,pig,mov,color]=c
return `<section class="chapter c${i}" id="${b}" style="--local:${color}">
<div class="leaf"><div class="folio reveal"><small>${t('Глава','Chapter')} &nbsp; /</small><em>${r}</em><small>${t(d,e)}</small></div>
<h2 class="reveal">${t(a,b)}</h2><p class="reveal">${t(f,g)}</p>
${plate(por,a,b,'portrait')}${plate(art||obj,d,e,'relic')}</div>
<div class="details">${face?plate(face,'Деталь макияжа','Makeup detail','detail'):''}
${art?plate(obj,'Форма реликвии','Relic study','object'):''}
${plate(pig,'Пигмент','Pigment','pigment')}${mov?film(c):''}</div></section>`
}).join('')}
<section id="world">${[28,29,30].map((n,i)=>`<div class="scene reveal"><img loading="lazy" alt="" src="${n}.webp"><div><small>VII &nbsp; / &nbsp; ${t(['Лес','Зеркало','Водоём'][i],['Forest','Mirror','Pond'][i])}</small><h2>${t(['Мир МАРА','Дрожит огонь.','Вода помнит.'][i],['World of MARA','A flame trembles.','Water remembers.'][i])}</h2></div></div>`).join('')}</section>
<section id="motion"><small>VIII &nbsp; / &nbsp; ${t('Четыре фильма','Four films')}</small><h2 class="reveal">${t('Живые страницы','Living pages')}</h2><div>${chapters.filter(c=>c[12]).map(film).join('')}</div></section>
<section id="end"><div class="reveal">${sign}<small>IX &nbsp; / &nbsp; ${t('Послесловие','Afterword')}</small>
<h2>TASIA VERSH</h2><small>AI CREATOR &nbsp; · &nbsp; 2026</small>
<p>${t('МАРА — независимая концептуальная кампания в сфере красоты.','MARA is an independent conceptual beauty campaign.')}</p>
<p>${t('Тася Верш разработала концепцию и визуальный язык проекта, выступила арт-директором, создала дизайн косметики, цифровых персонажей и текстуры. Она провела генеративную бьюти- и предметную съёмку и срежиссировала короткие ИИ-фильмы.','Tasia Versh developed the concept and art direction, designed the cosmetics, digital characters and textures, created the generative beauty and still-life photographs, and directed the short AI films.')}</p>
<small>Higgsfield · Soul · Seedance</small><br><a class="enter" href="#cover">${t('Закрыть гримуар','Close the grimoire')}</a></div></section>`)
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)')
all('.lang button').forEach(btn=>btn.onclick=()=>{
const en=btn.lang==='en'
root.lang=btn.lang
document.title=(en?'MARA':'МАРА')+' — TASIA VERSH'
$('h1').ariaLabel=en?'MARA':'МАРА'
for(const [attr,key] of [['textContent','en'],['alt','alt'],['ariaLabel','label']])all('[data-'+key+']').forEach(el=>{
el.dataset.ru??=el[attr];el[attr]=en?el.dataset[key]:el.dataset.ru})
update()
})
$('#menu').onclick=()=>$('#toc').showModal()
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d||e.target.closest('button,a'))d.close()})
all('.zoom').forEach(b=>b.onclick=()=>{
const img=$('#viewer img');img.src=b.firstChild.src;img.alt=b.firstChild.alt;$('#viewer').showModal()
})
const show=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');show.unobserve(e.target)}}),{rootMargin:'0px 0px 3%'})
all('.reveal').forEach(el=>show.observe(el))
const videos=all('video')
function playback(v){
if(document.fullscreenElement)return
if(v.inView&&!document.hidden&&!$('dialog[open]')){
if(!v.src)v.src=v.dataset.src
if(!reduce.matches&&!v.stopped&&v.paused)v.play().catch(()=>{})
}else if(!v.paused){v.autoPaused=true;v.pause()}
}
const observeFilm=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.inView=e.intersectionRatio>.25;playback(e.target)}),{threshold:[0,.25,.5]})
videos.forEach(v=>{
v.muted=true;v.onpause=()=>{if(!v.autoPaused)v.stopped=true;v.autoPaused=false}
v.onplay=()=>v.stopped=false;observeFilm.observe(v)
})
const refresh=()=>videos.forEach(playback)
document.addEventListener('visibilitychange',refresh)
document.addEventListener('fullscreenchange',refresh)
all('dialog').forEach(d=>new MutationObserver(refresh).observe(d,{attributes:true,attributeFilter:['open']}))
const chaptersDOM=all('.chapter'),scenes=all('.scene'),wood=$('.wood')
const bar=$('#progress')
const extent=()=>Math.max(1,root.scrollHeight-innerHeight)
const seek=y=>window.scrollTo({top:Math.max(0,Math.min(y,extent())),behavior:'instant'})
function drag(e){
const rect=bar.getBoundingClientRect()
seek((e.clientY-rect.top)*extent()/rect.height)
}
bar.onpointerdown=e=>{
if(e.button!==0||!e.isPrimary)return
bar.setPointerCapture(e.pointerId)
drag(e)
}
bar.onpointermove=e=>{if(bar.hasPointerCapture(e.pointerId))drag(e)}
bar.onkeydown=e=>{
const step=innerHeight*.87
const positions={ArrowUp:scrollY-80,ArrowDown:scrollY+80,PageUp:scrollY-step,PageDown:scrollY+step,Home:0,End:extent()}
if(Object.hasOwn(positions,e.key)){e.preventDefault();seek(positions[e.key])}
}
function update(){
root.classList.toggle('reading',scrollY>70)
const percent=Math.max(0,Math.min(100,100*scrollY/extent()))
bar.setAttribute('aria-valuenow',Math.round(percent))
bar.style.setProperty('--read',percent+'%')
let current=chaptersDOM.find(el=>{let r=el.getBoundingClientRect();return r.top<innerHeight*.45&&r.bottom>innerHeight*.45})
root.style.setProperty('--accent',current?.style.getPropertyValue('--local')||'var(--gold)')
if(reduce.matches)return
wood.style.setProperty('--shift',scrollY*.23+'px')
scenes.forEach(s=>s.style.setProperty('--shift',-s.getBoundingClientRect().top*.1+'px'))
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update()
$('.enter').onclick=e=>{
if(reduce.matches)return
e.preventDefault();all('#prologue .reveal').forEach(el=>el.classList.add('visible'));root.classList.add('opening')
setTimeout(()=>{$('#prologue').focus({preventScroll:true});$('#prologue').scrollIntoView()},340)
setTimeout(()=>root.classList.remove('opening'),1450)
}
all('section').forEach(s=>s.tabIndex=-1)



