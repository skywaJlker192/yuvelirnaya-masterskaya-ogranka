(() => {
  'use strict';
  // Вставьте URL опубликованного Apps Script Web App на этапе подключения заявок.
  const APP_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyI-38mx0uyBry5tL7oGlrcgqNkdTx5qVoA1DY45JLm4EwYAY34TTA6qIGQdtE9PE1j/exec';
  const form=document.getElementById('lead-form');
  if(!form)return;
  const status=document.getElementById('form-status');
  const fields=['request_id','utm_source','utm_medium','utm_campaign','utm_content'];
  const setHidden=()=>{
    for(const key of fields){
      const el=form.elements.namedItem(key);
      if(!el)continue;
      if(key==='request_id')el.value=el.value||'';
      else el.value=sessionStorage.getItem(`ogranka_${key}`)||({utm_source:'direct',utm_medium:'none',utm_campaign:'not_set',utm_content:'not_set'}[key]);
    }
    const build=sessionStorage.getItem('ogranka_build');
    if(build){try{const x=JSON.parse(build);if(x.metal&&form.elements.namedItem('metal'))form.elements.namedItem('metal').value=x.metal==='gold585'?'gold585':'silver';if(x.width_mm&&form.elements.namedItem('width_mm'))form.elements.namedItem('width_mm').value=x.width_mm;}catch{}}
  };
  setHidden();
  // form_start и form_submit собираются Enhanced Measurement после включения потока GA4.
  const phone=form.elements.namedItem('phone');
  phone?.addEventListener('input',()=>{const digits=phone.value.replace(/\D/g,'');if(digits.length===11&&digits.startsWith('7'))phone.value='+7'+digits.slice(1);});
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!form.checkValidity()){
      const invalid=form.querySelector(':invalid');
      if(invalid){
        invalid.classList.add('form-error');
        status.textContent=invalid.validationMessage || 'Проверьте обязательные поля формы.';
        if(window.ogrankaTrack)window.ogrankaTrack('form_error',{field_name:invalid.name||'unknown',error_type:invalid.validity.valueMissing?'required':'format'});
      }
      form.reportValidity();
      return;
    }
    const cleanPhone=phone.value.replace(/\D/g,'');
    if(!/^7\d{10}$/.test(cleanPhone)){phone.classList.add('form-error');status.textContent='Проверьте телефон: нужен код +7 и десять цифр.';if(window.ogrankaTrack)window.ogrankaTrack('form_error',{field_name:'phone',error_type:'format'});return;}
    phone.classList.remove('form-error');
    if(!form.elements.namedItem('request_id').value){form.elements.namedItem('request_id').value='REQ-'+crypto.randomUUID().toUpperCase();}
    const data=Object.fromEntries(new FormData(form).entries());
    delete data.consent;
    const savedBuild=sessionStorage.getItem('ogranka_build');
    if(savedBuild){try{data.total_price=JSON.parse(savedBuild).total_price||0;}catch{data.total_price=0;}}
    // Не отправляем ФИО, телефон или email в GA4. generate_lead будет отправлен только после ok:true.
    if(!APP_SCRIPT_URL){
      status.textContent='Форма и проверки готовы. На следующем этапе подключим Apps Script — пока заявка не отправлена.';
      console.info('[Огранка] Проверенная тестовая форма. Приёмник ещё не настроен.',{...data,name:'[скрыто]',phone:'[скрыто]',email:'[скрыто]'});
      return;
    }
    const submit=form.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent='Отправляем…';status.textContent='Передаём заявку в мастерскую.';
    try{
      const response=await fetch(APP_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(data)});
      const result=await response.json();
      if(!result.ok)throw new Error(result.error||'Приёмник отклонил заявку');
      sessionStorage.setItem('ogranka_request_id',data.request_id);
      const leadParams = {
  lead_type: data.lead_type,
  lead_metal: data.metal,
  value: Number(data.total_price) || 0,
  currency: 'RUB'
};

if (window.ogrankaTrackAndWait) {
  await window.ogrankaTrackAndWait(
    'generate_lead',
    leadParams,
    2000
  );
} else if (window.ogrankaTrack) {
  window.ogrankaTrack('generate_lead', leadParams);
  await new Promise(resolve => setTimeout(resolve, 2000));
}

location.href = 'thanks.html';
    }catch(error){
      status.textContent=error.message||'Не удалось отправить заявку. Попробуйте ещё раз.';
      if(window.ogrankaTrack)window.ogrankaTrack('form_error',{field_name:'form',error_type:'server'});
      submit.disabled=false;submit.innerHTML='Отправить заявку <span>↗</span>';
    }
  });
})();
