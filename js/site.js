(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $('#site-toast'); if (!node) return;
    node.textContent = message; node.classList.add('is-visible');
    window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => node.classList.remove('is-visible'), 2600);
  };

  // Header: compact glass state on scroll + accessible mobile menu.
  const header = $('#site-header');
  const menu = $('.menu-toggle'); const nav = $('#main-nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', window.scrollY > 24), {passive:true});
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); menu?.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open'); }));

  // Subtle reveal motion; all content remains visible when reduced motion is requested.
  const revealNodes = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
    }), {threshold:0.13});
    revealNodes.forEach(el => { if (el.dataset.delay) el.style.transitionDelay = `${el.dataset.delay}ms`; observer.observe(el); });
  } else revealNodes.forEach(el => el.classList.add('is-revealed'));

  // Persist UTM attribution across internal navigation. Only technical attribution is stored.
  const params = new URLSearchParams(location.search);
  const keys = ['utm_source','utm_medium','utm_campaign','utm_content'];
  const defaults = {utm_source:'direct',utm_medium:'none',utm_campaign:'not_set',utm_content:'not_set'};
  for (const key of keys) { const value = params.get(key); if (value) sessionStorage.setItem(`ogranka_${key}`, value.trim().slice(0,100)); }
  for (const [key,value] of Object.entries(defaults)) if (!sessionStorage.getItem(`ogranka_${key}`)) sessionStorage.setItem(`ogranka_${key}`,value);

  const products = [
    ['R-01','Классика 2','classic','gold585',2,'Гладкий профиль с мягким скруглением.','img/products/ring-01.webp'],
    ['R-02','Классика 3','classic','gold585',3,'Сдержанная форма на каждый день.','img/products/ring-02.webp'],
    ['R-03','Классика 4','classic','silver925',4,'Чистая линия и спокойный блеск.','img/products/ring-03.webp'],
    ['R-04','Классика 5','classic','gold585',5,'Широкая лаконичная форма.','img/products/ring-04.webp'],
    ['R-05','Классика 6','classic','silver925',6,'Выразительный широкий профиль.','img/products/ring-05.webp'],
    ['R-06','Комфорт 2','comfort','gold585',2,'Внутреннее скругление для удобной посадки.','img/products/ring-06.webp'],
    ['R-07','Комфорт 3','comfort','silver925',3,'Комфортный профиль средней ширины.','img/products/ring-07.webp'],
    ['R-08','Комфорт 4','comfort','gold585',4,'Плавная внутренняя поверхность.','img/products/ring-08.webp'],
    ['R-09','Комфорт 5','comfort','gold585',5,'Широкая модель с мягким контуром.','img/products/ring-09.webp'],
    ['R-10','Фактура «Линия»','texture','silver925',3,'Тонкая фактурная дорожка по ободу.','img/products/ring-10.webp'],
    ['R-11','Фактура «Шёлк»','texture','gold585',4,'Матовая поверхность с мягким рельефом.','img/products/ring-11.webp'],
    ['R-12','Фактура «Волна»','texture','gold585',5,'Ритм фактуры меняет отражение света.','img/products/ring-12.webp'],
    ['R-13','Камень «Точка»','stone','gold585',2,'Небольшой акцент с фианитом.','img/products/ring-13.webp'],
    ['R-14','Камень «Свет»','stone','gold585',3,'Камень 0,05 карата в классической оправе.','img/products/ring-14.webp'],
    ['R-15','Камень «Круг»','stone','silver925',4,'Серебряная модель с камнем.','img/products/ring-15.webp'],
    ['R-16','Комбинация 3','comfort','gold585',3,'Комбинация полированной и матовой поверхности.','img/products/ring-16.webp'],
    ['R-17','Фактура 6','texture','silver925',6,'Широкая модель с выразительной поверхностью.','img/products/ring-17.webp'],
    ['R-18','Камень 5','stone','gold585',5,'Модель с камнем и широкой площадкой.','img/products/ring-18.webp']
  ];
  const styleLabels = {classic:'Классика',comfort:'Комфорт',texture:'Фактура',stone:'С камнем'};
  const metalLabels = {gold585:'Золото 585',silver925:'Серебро 925'};
  const safeImg = path => path.replace(/"/g,'');
  const card = p => `<article class="product-card" data-metal="${p[3]}" data-style="${p[2]}" data-width="${p[4]}">
    <div class="product-photo-wrap"><a class="product-photo" href="constructor.html" data-event="view_item" data-item-id="${p[0]}"><img loading="lazy" src="${safeImg(p[6])}" alt="Кольцо ${p[1]}, ${metalLabels[p[3]]}, артикул ${p[0]}"><span class="product-tag">${styleLabels[p[2]]}</span></a>
    <button class="favorite-toggle" type="button" aria-label="Добавить ${p[1]} в избранное" data-favorite="${p[0]}">♡</button>
    <button class="quick-view" type="button" data-quick-view="${p[0]}">Быстрый просмотр <span>↗</span></button></div>
    <div class="product-info"><div><h3>${p[1]}</h3><p>${metalLabels[p[3]]} <i>·</i> ${p[4]} мм</p></div><span class="product-code">${p[0]}</span></div>
    <p class="product-description">${p[5]}</p></article>`;
  const renderProducts = (node,list) => {
    if (!node) return;
    node.innerHTML = list.map(card).join('');
    [...node.querySelectorAll('.product-card')].forEach((el,index)=>{
      el.style.setProperty('--card-order',index);
      el.classList.add('card-enter');
    });
  };

  const catalog = $('#catalog-products');
  if (catalog) {
    const render = (track = false) => {
      const metal = $('#filter-metal')?.value || 'all';
      const style = $('#filter-style')?.value || 'all';
      const width = $('#filter-width')?.value || 'all';
      const filtered = products.filter(p => (metal==='all'||p[3]===metal)&&(style==='all'||p[2]===style)&&(width==='all'||String(p[4])===width));
      renderProducts(catalog,filtered);
      $('#catalog-count').textContent = `${filtered.length} ${filtered.length===1?'модель':filtered.length<5?'модели':'моделей'}`;
      if (track && window.ogrankaTrack) window.ogrankaTrack('ring_filter',{metal,style,width_mm:width==='all'?'all':width});
    };
    ['#filter-metal','#filter-style','#filter-width'].forEach(s=>$(s)?.addEventListener('change',()=>render(true)));
    $('#reset-filters')?.addEventListener('click',()=>{['#filter-metal','#filter-style','#filter-width'].forEach(s=>{if($(s))$(s).value='all';});render(true);toast('Фильтры сброшены');});
    render(false);
  }
  renderProducts($('#popular-rings'),products.slice(0,Number($('#popular-rings')?.dataset.limit||3)));

  // Lightweight product quick-view, favorites are kept locally in this browser only.
  const favKey='ogranka_favorites';
  const getFav=()=>{try{return JSON.parse(localStorage.getItem(favKey)||'[]')}catch{return[]}};
  const syncFav=()=>$$('[data-favorite]').forEach(btn=>{const on=getFav().includes(btn.dataset.favorite);btn.classList.toggle('is-favorite',on);btn.textContent=on?'♥':'♡';btn.setAttribute('aria-pressed',String(on));});
  document.addEventListener('click',e=>{
    const fav=e.target.closest('[data-favorite]');
    if(fav){let arr=getFav();arr=arr.includes(fav.dataset.favorite)?arr.filter(x=>x!==fav.dataset.favorite):[...arr,fav.dataset.favorite];localStorage.setItem(favKey,JSON.stringify(arr));syncFav();toast(arr.includes(fav.dataset.favorite)?'Добавлено в избранное':'Удалено из избранного');return;}
    const quick=e.target.closest('[data-quick-view]');
    if(quick){const p=products.find(x=>x[0]===quick.dataset.quickView);if(!p)return;
      let modal=$('#product-modal');if(!modal){modal=document.createElement('div');modal.id='product-modal';modal.className='product-modal';modal.innerHTML='<div class="modal-backdrop" data-modal-close></div><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" type="button" data-modal-close aria-label="Закрыть">×</button><div class="modal-image"><img id="modal-image" alt=""></div><div class="modal-copy"><p class="eyebrow eyebrow-gold" id="modal-code"></p><h2 id="modal-title"></h2><p id="modal-desc"></p><p class="modal-meta" id="modal-meta"></p><a class="button button-gold" href="constructor.html">Собрать похожее кольцо <span>↗</span></a></div></section>' ;document.body.append(modal);}
      $('#modal-image').src=p[6];$('#modal-image').alt=`Кольцо ${p[1]}`;$('#modal-code').textContent=`АРТИКУЛ ${p[0]} · ${styleLabels[p[2]].toUpperCase()}`;$('#modal-title').textContent=p[1];$('#modal-desc').textContent=p[5];$('#modal-meta').textContent=`${metalLabels[p[3]]} · ширина ${p[4]} мм`;
      modal.classList.add('is-open');document.body.classList.add('modal-open');if(window.ogrankaTrack)window.ogrankaTrack('gallery_view',{item_id:p[0]});
    }
    if(e.target.closest('[data-modal-close]')){$('#product-modal')?.classList.remove('is-open');document.body.classList.remove('modal-open');}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      $('#product-modal')?.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      if(nav?.classList.contains('is-open')){nav.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');}
    }
  });
  syncFav();

  // Official price matrix from the client brief.
  const weights={2:2,3:3,4:4,5:5.5,6:7};
  const prices={gold585:7600,silver925:180};
  const stones={none:0,cubic_zirconia:900,diamond:18000};
  const money=n=>`${Math.round(n).toLocaleString('ru-RU')} ₽`;
  const calc=(metal,width,stone,engraving)=>Math.round(weights[width]*prices[metal]+3500+stones[stone]+(engraving?1200:0));
  const storeBuild=(x)=>sessionStorage.setItem('ogranka_build',JSON.stringify(x));

  const builder=$('#ring-builder');
  if(builder){
    const calculate=(track = true)=>{
      const metal=$('input[name="metal"]:checked',builder)?.value||'gold585';
      const width=Number($('input[name="width_mm"]:checked',builder)?.value||3);
      const stone=$('#builder-stone')?.value||'none';
      const engraving=$('#builder-engraving')?.checked||false;
      const total=calc(metal,width,stone,engraving);
      $('#single-price').textContent=money(total);$('#pair-price').textContent=money(total*2);
      const ring=$('.preview-ring');if(ring){
        ring.classList.toggle('silver-ring',metal==='silver925');
        ring.classList.toggle('has-stone',stone!=='none');
        ring.style.setProperty('--ring-width',`${width*5+5}px`);
        const visual=stone==='none'?'img/catalog-plain-band.webp':'img/ring-detail-editorial.webp';
        if(ring.getAttribute('src')!==visual)ring.setAttribute('src',visual);
        ring.setAttribute('alt', `${metal==='gold585'?'Золото 585':'Серебро 925'}, ширина ${width} мм, ${stone==='none'?'без камня':'с камнем'}`);
        ring.style.transform=`scale(${1+(width-3)*0.012})`;
      }
      const details={metal,width_mm:width,stone,engraving,total_price:total};storeBuild(details);
      if(track && window.ogrankaTrack)window.ogrankaTrack('ring_build',{metal,width_mm:width,stone,total_price:total});
    };
    builder.addEventListener('change',()=>calculate(true));
    builder.addEventListener('submit',e=>{e.preventDefault();calculate();location.href='contacts.html?from=constructor';});
    calculate(false);
  }

  // Compact live builder inside the hero is a real interactive calculator too.
  const mini=$('#mini-price');
  const calcMini=(track = false)=>{
    if(!mini)return;
    const metal=$('#mini-metal').value,width=Number($('#mini-width').value),stone=$('#mini-stone').value,engraving=$('#mini-engraving').checked;
    const total=calc(metal,width,stone,engraving);mini.textContent=money(total);$('#mini-width-value').textContent=`${width} мм`;
    const miniPreview=$('#mini-ring-preview');
    miniPreview?.classList.toggle('silver-ring',metal==='silver925');
    miniPreview?.classList.toggle('has-stone',stone!=='none');
    if(miniPreview){
      const scale=1+(width-3)*0.018;
      miniPreview.style.transform=`scale(${scale})`;
      miniPreview.style.setProperty('--ring-width',`${width*4+8}px`);
      const visual=stone==='none'?'img/catalog-plain-band.webp':'img/ring-detail-editorial.webp';
      if(miniPreview.getAttribute('src')!==visual)miniPreview.setAttribute('src',visual);
      miniPreview.setAttribute('alt',`${metal==='gold585'?'Золото 585':'Серебро 925'}, ширина ${width} мм, ${stone==='none'?'без камня':'с камнем'}`);
    }
    storeBuild({metal,width_mm:width,stone,engraving,total_price:total});
    if(track && window.ogrankaTrack)window.ogrankaTrack('ring_build',{metal,width_mm:width,stone,total_price:total});
  };
  ['#mini-metal','#mini-width','#mini-stone','#mini-engraving'].forEach(s=>$(s)?.addEventListener('input',()=>calcMini(true)));calcMini(false);

  // Engraving preview reacts immediately and respects the 20-character limit.
  const engravingForm=$('#engraving-form');
  if(engravingForm){
    const input=$('#engraving-input'),font=$('#engraving-font'),output=$('#engraving-text');
    const update=()=>{if(!input||!font||!output)return;output.textContent=input.value||'Ваша надпись';output.style.fontFamily=font.value;$('#engraving-counter').textContent=`${input.value.length} / 20`;if(window.ogrankaTrack)window.ogrankaTrack('engraving_preview',{font_name:font.value,text_length:input.value.length});};
    engravingForm.addEventListener('input',update);engravingForm.addEventListener('change',update);update();
  }

  if(location.pathname.endsWith('workshop.html')&&window.ogrankaTrack)window.ogrankaTrack('workshop_view',{page_section:'workshop_intro'});
  if(location.pathname.endsWith('contacts.html')){
    const leadType=params.get('lead_type');if(leadType==='workshop'&&$('select[name="lead_type"]'))$('select[name="lead_type"]').value='workshop';
    const savedSize=sessionStorage.getItem('ogranka_ring_size');if(savedSize&&$('input[name="ring_size"]'))$('input[name="ring_size"]').value=savedSize;
    const build=sessionStorage.getItem('ogranka_build');if(build){try{const x=JSON.parse(build);if(x.metal&&$('select[name="metal"]'))$('select[name="metal"]').value=x.metal==='gold585'?'gold585':'silver';if(x.width_mm&&$('input[name="width_mm"]'))$('input[name="width_mm"]').value=x.width_mm;}catch{}}
  }
  if(location.pathname.endsWith('thanks.html')){const id=sessionStorage.getItem('ogranka_request_id');if(id&&$('#thanks-request-id'))$('#thanks-request-id').textContent=id;}
})();
