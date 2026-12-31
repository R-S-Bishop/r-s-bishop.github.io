// Homepage flashcards: flip on click, and refresh the text from the live AI flashcards deck.
// The cards written into index.html stay in place if the deck can't be read.
(function () {
  var wrap = document.querySelector('.flips');
  if (!wrap) return;
  var cards = Array.prototype.slice.call(wrap.querySelectorAll('.deck-card'));

  function setFlipped(el, flipped) {
    el.classList.toggle('flipped', flipped);
    el.querySelector('.deck-card__front').inert = flipped;
    el.querySelector('.deck-card__back').inert = !flipped;
  }

  cards.forEach(function (el) {
    setFlipped(el, false);
    el.addEventListener('click', function (e) {
      var flipped = !el.classList.contains('flipped');
      setFlipped(el, flipped);
      // Keep keyboard focus on the face now showing
      if (e.target.closest('button')) {
        el.querySelector(flipped ? '.deck-card__back button' : '.deck-card__front button').focus({ preventScroll: true });
      }
    });
  });

  function fillList(el, items, marker) {
    el.textContent = '';
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = marker + ' ' + text;
      el.appendChild(li);
    });
  }

  function fill(el, card) {
    el.querySelectorAll('.deck-card__badge').forEach(function (badge) {
      badge.textContent = card.themeName;
      badge.style.background = card.themeColor;
    });
    el.querySelector('.deck-card__icon').textContent = card.icon;
    el.querySelector('.deck-card__title').textContent = card.title;
    el.querySelector('.deck-card__subtitle').textContent = card.subtitle;
    el.querySelector('.deck-card__definition span').textContent = card.definition;
    fillList(el.querySelector('.deck-card__characteristics'), card.characteristics, '•');
    fillList(el.querySelector('.deck-card__examples'), card.examples, '👉');
  }

  function isComplete(card) {
    return card && card.themeName && card.themeColor && card.icon && card.subtitle && card.definition &&
      Array.isArray(card.characteristics) && Array.isArray(card.examples);
  }

  function refresh() {
    fetch(wrap.dataset.deck)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (page) {
        // The deck keeps its cards in the page as: const CARDS = [ ... ];
        var list = page.match(/const CARDS = (\[[\s\S]*?\n\s*\]);/);
        if (!list) throw new Error('card list not found');
        var deck = JSON.parse(list[1]);
        cards.forEach(function (el) {
          // Cards are matched by title, so a renamed card keeps its built-in text
          var card = deck.find(function (c) { return c.title === el.dataset.card; });
          if (isComplete(card)) fill(el, card);
        });
      })
      .catch(function (err) {
        console.warn('Flashcards: showing the built-in cards.', err);
      });
  }

  // Only download the deck when the cards are close to being seen
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        io.disconnect();
        refresh();
      }
    }, { rootMargin: '600px' });
    io.observe(wrap);
  } else {
    refresh();
  }
})();
