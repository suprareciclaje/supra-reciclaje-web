const laboratory = document.getElementById('validacion');
const ageControls = laboratory.querySelector('.lab-ages');
const ageButtons = [...ageControls.querySelectorAll('button')];
const plot = laboratory.querySelector('.lab-plot');
const plotRows = [...plot.querySelectorAll('[data-series]')];
const currentAge = laboratory.querySelector('.lab-current');
const studyTarget = laboratory.querySelector('.lab-target');
const scale = 4000;

function showAge(button) {
  const age = button.dataset.age;
  const spanish = document.documentElement.lang !== 'en';
  const number = new Intl.NumberFormat(spanish ? 'es-GT' : 'en-US');
  for (const item of ageButtons) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  plot.dataset.age = age;
  studyTarget.hidden = age !== '28';

  const measurements = plotRows.map(row => {
    const result = laboratory.querySelector(`tr[data-series="${row.dataset.series}"] td[data-age="${age}"]`);
    const value = Number(result.dataset.psi);
    const readable = number.format(value);
    row.querySelector('.lab-bar').style.setProperty('--lab-value', `${value / scale * 100}%`);
    row.querySelector('.lab-value').textContent = readable;
    return `${row.querySelector('.lab-sample').textContent} ${readable} psi`;
  });

  const unitLabel = spanish ? `Resultados a ${age} días` : `${age}-day results`;
  currentAge.textContent = `${unitLabel} · psi`;
  const target = age !== '28' ? '' : spanish ? '. Objetivo: 2,000 psi.' : '. Target: 2,000 psi.';
  plot.setAttribute('aria-label', `${unitLabel}: ${measurements.join(', ')}${target}`);
}

for (const button of ageButtons) {
  button.addEventListener('click', () => showAge(button));
}

const languageObserver = new MutationObserver(() => {
  showAge(ageButtons.find(button => button.getAttribute('aria-pressed') === 'true'));
});
languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
showAge(ageButtons.find(button => button.getAttribute('aria-pressed') === 'true'));
ageControls.hidden = false;
