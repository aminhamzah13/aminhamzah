(function () {
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.framework');
  var empty = document.getElementById('empty-state');
  var status = document.getElementById('filter-status');

  function apply(value, updateUrl) {
    var shown = 0;

    cards.forEach(function (card) {
      var match = value === 'all' || card.dataset.framework === value;
      card.hidden = !match;
      card.classList.toggle('is-shown', match);
      if (match) shown++;
    });

    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === value));
    });

    empty.hidden = shown > 0;
    if (!updateUrl && shown > 0) return;
    status.textContent = shown === 0
      ? 'No repos for this framework.'
      : value === 'all'
        ? 'Showing all frameworks.'
        : 'Showing ' + document.querySelector('.filter[data-filter="' + value + '"]').textContent + ' repos.';

    if (updateUrl) {
      var url = new URL(location.href);
      if (value === 'all') url.searchParams.delete('framework');
      else url.searchParams.set('framework', value);
      history.replaceState(null, '', url);
    }
  }

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-filter]');
    if (!btn) return;
    apply(btn.dataset.filter, true);
    if (btn.closest('#empty-state')) filters[0].focus();
  });

  var initial = new URLSearchParams(location.search).get('framework');
  apply(initial ? initial.toLowerCase() : 'all', false);
})();
