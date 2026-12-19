(() => {
  const date = new Date();
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  document.querySelectorAll('.tuj-front .tf-slot').forEach(slot => {
    const stories = slot.querySelectorAll('article');
    stories.forEach((item, i) => { item.hidden = i !== day % stories.length; });
  });
})();
