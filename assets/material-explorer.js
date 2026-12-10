(function () {
  'use strict';
  var section = document.getElementById('explorar-materiales');
  if (!section) return;
  var buttons = Array.from(section.querySelectorAll('.explorer-option'));
  var panels = Array.from(section.querySelectorAll('.material-panel'));
  function activate(button) {
    buttons.forEach(function (item) { item.setAttribute('aria-pressed', String(item === button)); });
    panels.forEach(function (panel) { panel.hidden = panel.dataset.panel !== button.dataset.material; });
  }
  buttons.forEach(function (button) { button.addEventListener('click', function () { activate(button); }); });
  function setLinks() {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
    section.querySelectorAll('.explorer-contact').forEach(function (link) {
      var material = lang === 'en' ? link.dataset.contactMaterialEn : link.dataset.contactMaterialEs;
      var message = lang === 'en' ? 'Hello, I would like to discuss a pathway for ' + material + '.' : 'Hola, quisiera evaluar una ruta para ' + material + '.';
      link.href = 'https://wa.me/50252003635?text=' + encodeURIComponent(message);
    });
    var group = section.querySelector('.explorer-menu');
    group.setAttribute('aria-label', lang === 'en' ? 'Select material' : 'Seleccionar material');
  }
  document.getElementById('langToggle').addEventListener('click', setLinks);
  setLinks();
}());
