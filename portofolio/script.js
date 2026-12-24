(function () {
  var buttons = Array.from(document.querySelectorAll('.fw-button'));
  var locator = document.getElementById('locator');

  function panelOf(btn) {
    return document.getElementById(btn.getAttribute('aria-controls'));
  }

  function open(selected) {
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-expanded', String(btn === selected));
      panelOf(btn).classList.toggle('is-open', btn === selected);
    });
    document.getElementById('panel-unknown').classList.toggle('is-open', !selected);
    locator.hidden = !selected;
    if (selected) locator.textContent = selected.dataset.locator;
  }

  buttons.forEach(function (btn) {
    var count = panelOf(btn).querySelectorAll('.repo').length;
    if (count) {
      var label = document.createElement('span');
      label.className = 'fw-count';
      label.textContent = count + (count === 1 ? ' repo' : ' repos');
      btn.append(' ', label);
    }

    btn.addEventListener('click', function () {
      open(btn);
      var url = new URL(location.href);
      url.searchParams.set('framework', btn.dataset.framework);
      history.replaceState(null, '', url);
    });
  });

  var requested = new URLSearchParams(location.search).get('framework');
  open(requested
    ? buttons.find(function (btn) { return btn.dataset.framework === requested.toLowerCase(); })
    : buttons.find(function (btn) { return btn.querySelector('.fw-count'); }) || buttons[0]);
})();
