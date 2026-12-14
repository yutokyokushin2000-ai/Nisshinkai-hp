(()=>{const tabBar = document.querySelector('.studio-nav');
  const tabs = [...tabBar.querySelectorAll('button')];
  const panels = tabs.map((_, i) => document.getElementById('room-panel-' + i));
  function choose(i, focus) {
    tabs.forEach((tab, j) => {
      const on = i === j;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click', () => choose(i, false));
    tab.addEventListener('keydown', e => {
      const n = tabs.length;
      const dest = {ArrowLeft:(i+n-1)%n, ArrowRight:(i+1)%n, Home:0, End:n-1}[e.key];
      if (dest === undefined) return;
      e.preventDefault(); choose(dest, true);
    });
  });
  choose(0, false);
  tabBar.setAttribute('role','tablist'); tabBar.hidden = false;
})();
