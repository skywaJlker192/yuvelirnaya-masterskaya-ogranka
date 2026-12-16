(() => {
  'use strict';
  const roundHalf = n => Math.round(n*2)/2;
  const show = (target, value, method) => {
    target.textContent = `Ориентировочный размер: ${value.toLocaleString('ru-RU',{maximumFractionDigits:1})}`;
    sessionStorage.setItem('ogranka_ring_size',String(value));
    if(window.ogrankaTrack) window.ogrankaTrack('ring_size_calc',{method,ring_size:value});
  };
  document.getElementById('calc-thread')?.addEventListener('click',()=>{
    const n=Number(document.getElementById('thread-length').value), out=document.getElementById('thread-result');
    if(!Number.isFinite(n)||n<40||n>100){out.textContent='Введите длину от 40 до 100 мм.';return;}
    show(out,roundHalf(n/3.14),'thread');
  });
  document.getElementById('calc-diameter')?.addEventListener('click',()=>{
    const n=Number(document.getElementById('inner-diameter').value), out=document.getElementById('diameter-result');
    if(!Number.isFinite(n)||n<14||n>23){out.textContent='Введите диаметр от 14 до 23 мм.';return;}
    show(out,roundHalf(n),'diameter');
  });
  document.getElementById('copy-promo')?.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText('SIZE5');document.getElementById('copy-promo').textContent='Код скопирован';}
    catch{document.getElementById('copy-promo').textContent='Код: SIZE5';}
    if(window.ogrankaTrack)window.ogrankaTrack('promo_copy',{promo_code:'SIZE5'});
  });
})();
