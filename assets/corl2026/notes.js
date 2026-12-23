(() => {
  const toc = document.querySelector('.corl-toc');
  if (toc) {
    const links = [...toc.querySelectorAll('li a')];
    const sections = links.map(a => document.getElementById(a.hash.slice(1)));
    if (window.matchMedia('(max-width: 800px)').matches) {
      toc.querySelector('details').open = false;
    }
    const highlight = () => {
      let current = -1;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= 125) current = i;
      });
      links.forEach((a, i) => {
        if (i === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('load', highlight);
    highlight();
  }

  const filters = document.querySelector('.corl-find');
  if (!filters) return;
  const query = document.getElementById('corl-search');
  const topic = document.getElementById('corl-topic');
  const groups = [...document.querySelectorAll('.corl-group')];
  const normalize = text => text.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  function update() {
    let count = 0;
    const terms = query.value.trim().split(/\s+/).map(normalize);
    groups.forEach(group => {
      const heading = group.querySelector('h2').textContent;
      const showTopic = !topic.value || topic.value === heading;
      let visible = false;
      group.querySelectorAll('li').forEach(row => {
        const text = normalize(row.textContent + heading);
        row.hidden = !showTopic || !terms.every(term => text.includes(term));
        if (!row.hidden) {
          visible = true;
          count += 1;
        }
      });
      group.hidden = !visible;
    });
    document.getElementById('corl-count').textContent = count + (count === 1 ? ' paper' : ' papers');
    document.getElementById('corl-empty').hidden = count > 0;
  }
  query.addEventListener('input', update);
  topic.addEventListener('change', update);
  filters.hidden = false;
  update();
})();
