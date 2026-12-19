(() => {
  document.querySelectorAll('[data-observations]').forEach(panel => {
    const quotes = [...panel.querySelectorAll('blockquote')];
    const button = panel.querySelector('button');
    if (quotes.length < 2 || panel.dataset.ready) return;
    panel.dataset.ready = 'true';
    let previous, bag = [];
    function next() {
      if (!bag.length) {
        bag = quotes.slice();
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [bag[i], bag[j]] = [bag[j], bag[i]];
        }
        if (bag[bag.length - 1] === previous) bag.reverse();
      }
      previous = bag.pop();
      quotes.forEach(q => { q.hidden = q !== previous; });
    }
    next();
    button.addEventListener('click', next);
    button.hidden = false;
  });
})();
