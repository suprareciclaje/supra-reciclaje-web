const evaluationForm = document.getElementById('evaluation-form');
const evaluationResult = document.getElementById('evaluation-result');
const evaluationSummary = document.getElementById('evaluation-summary');
const evaluationContact = document.getElementById('evaluation-contact');

evaluationForm.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(evaluationForm);
  const english = document.documentElement.lang === 'en';
  const material = evaluationForm.elements.material.selectedOptions[0].textContent;
  const place = values.get('place').trim() || (english ? 'Not specified' : 'Sin especificar');
  const quantity = values.get('quantity').trim() || (english ? 'Not specified' : 'Sin especificar');
  const timing = evaluationForm.elements.timing.selectedOptions[0].textContent;
  evaluationSummary.value = english
    ? `Hello, I would like to assess a material.\nMaterial: ${material}\nLocation: ${place}\nApproximate quantity and unit: ${quantity}\nTiming: ${timing}`
    : `Hola, quisiera evaluar un material.\nMaterial: ${material}\nUbicación: ${place}\nCantidad aproximada y unidad: ${quantity}\nPlazo: ${timing}`;
  updateContact();
  evaluationResult.hidden = false;
  evaluationSummary.focus();
});

function updateContact() {
  evaluationContact.href = 'https://wa.me/50252003635?text=' + encodeURIComponent(evaluationSummary.value);
}
evaluationSummary.addEventListener('input', updateContact);

// A prepared inquiry must not outlive changes to the form fields.
function invalidatePreparedInquiry(event) {
  if (event.target !== evaluationSummary && event.target !== evaluationContact) {
    evaluationResult.hidden = true;
  }
}
evaluationForm.addEventListener('input', invalidatePreparedInquiry);
evaluationForm.addEventListener('change', invalidatePreparedInquiry);

// A language change can otherwise leave a prepared inquiry in the previous language.
let inquiryLanguage = document.documentElement.lang;
new MutationObserver(() => {
  const language = document.documentElement.lang;
  if (language !== inquiryLanguage) {
    inquiryLanguage = language;
    evaluationResult.hidden = true;
  }
}).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
