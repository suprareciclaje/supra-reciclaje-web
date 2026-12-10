const journey = document.querySelector('[data-journey]');
const journeyButtons = journey.querySelectorAll('[data-journey-button]');
const journeyPanels = journey.querySelectorAll('[data-journey-panel]');
journeyButtons.forEach(button => {
  button.addEventListener('click', () => {
    journeyButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    journeyPanels.forEach(panel => { panel.hidden = panel.id !== button.getAttribute('aria-controls'); });
  });
});
