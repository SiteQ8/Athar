/* The twelve words on the page about Athar: each shows the command that the tool writes for it, and the command can be copied. */
(function () {
  'use strict';
  var box = document.querySelector('.asks'); if (!box) return;
  var words = Array.prototype.slice.call(box.querySelectorAll('.words button')), copy = box.querySelector('.copy'), wait;
  var all = Array.prototype.slice.call(box.querySelectorAll('.one'));
  words.forEach(function (b, i) {
    b.addEventListener('click', function () {
      words.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); all.forEach(function (x, k) { x.hidden = k !== i; });
      copy.textContent = copy.getAttribute('data-off');
    });
  });
  box.querySelector('.words').hidden = false;
  if (!navigator.clipboard) return;
  copy.hidden = false;
  copy.addEventListener('click', function () {
    navigator.clipboard.writeText(box.querySelector('.one:not([hidden]) pre').textContent).then(function () { copy.textContent = copy.getAttribute('data-on'); clearTimeout(wait); wait = setTimeout(function () { copy.textContent = copy.getAttribute('data-off'); }, 1600); }, function () {});
  });
})();
