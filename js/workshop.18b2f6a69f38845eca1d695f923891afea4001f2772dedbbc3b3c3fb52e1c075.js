(() => {
  const root = document.querySelector('#workshop');
  const controls = root.querySelector('.ws-tools');
  const [input, category, status] = controls.querySelectorAll('input, select');
  const normalize = value => value.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const cards = Array.from(root.querySelectorAll('article'), el => ({
    el, text: normalize([el.textContent, ...Object.values(el.dataset)].join(' '))
  }));
  function update() {
    const words = normalize(input.value).split(' ');
    let count = 0;
    for (const {el,text} of cards) {
      el.hidden = Boolean((category.value && category.value !== el.dataset.category) ||
        (status.value && !el.dataset.materials.split("|").includes(status.value)) ||
        !words.every(word => text.includes(word)));
      if (!el.hidden) count++;
    }
    root.querySelectorAll('.ws-group').forEach(group => {
      group.hidden = !group.querySelector('article:not([hidden])');
    });
    root.querySelector('[role=status]').textContent = count ?
      count + (count === 1 ? ' project' : ' projects') : 'No matches. Reset to see the full catalog.';
  }
  controls.addEventListener('input', update);
  controls.addEventListener('change', update);
  controls.querySelector('button').onclick = () => {
    input.value = category.value = status.value = '';
    update();
    input.focus();
  };
  controls.hidden = false;
  update();
})();
