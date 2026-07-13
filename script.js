const GOOGLE_SHEETS_WEB_APP_URL='https://script.google.com/macros/s/AKfycbx7MhyqF4XE4O5fjRk-lg4tI_BrIGJd19u9FWy3FW0xhcNgywn2_268dXU_cH2DCug/exec';
const m=document.querySelector('.menu'),n=document.querySelector('nav');
m.onclick=()=>n.classList.toggle('open');
document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>n.classList.remove('open'));
document.querySelector('#year').textContent=new Date().getFullYear();

const form=document.querySelector('#quote-form'),status=document.querySelector('#form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const consent = form.querySelector('[name="legal-consent"]');
  if (!form.reportValidity()) {
    if (!consent.checked) {
      status.textContent = 'Please check the Terms & Conditions box above before submitting.';
      status.classList.add('error');
    }
    return;
  }
  const btn = form.querySelector('button');
  btn.disabled = true;
  status.textContent = 'Sending your request…';
  status.classList.remove('error');
  const data = Object.fromEntries(new FormData(form));
  data.legalConsent = consent.checked;
  data.marketingConsent = form.querySelector('[name="marketing-consent"]').checked;
  try {
    const res = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' }
    });
    let json;
    try { json = await res.json(); } catch { json = null; }
    if (!res.ok || !json || json.ok !== true) throw new Error((json && json.error) || 'Request failed with status ' + res.status);
    form.reset();
    status.textContent = 'Thank you — your request has been received. Our team will contact you shortly.';
    status.classList.remove('error');
  } catch (err) {
    console.error('Quote form submission failed:', err);
    status.textContent = 'We could not send your request (' + err.message + '). Please call +91 98151 01531 or try again.';
    status.classList.add('error');
  } finally {
    btn.disabled = false;
  }
});
