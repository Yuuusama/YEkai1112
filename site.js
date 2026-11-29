(() => {
  const header = document.querySelector('.yk-header');
  const menu = header.querySelector('.yk-menu');
  const nav = header.querySelector('.yk-nav');
  header.dataset.menuReady = '';

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenu(false);
  });

  function openLinkedSection() {
    const id = location.hash.slice(1);
    if (id === 'catalog') document.getElementById('catalog-browser')?.setAttribute('open', '');
    const section = document.getElementById(id);
    if (section instanceof HTMLDetailsElement) section.open = true;
  }
  window.addEventListener('hashchange', openLinkedSection);
  openLinkedSection();

  const quoteBar = document.querySelector('.yk-product-page .quote-bar');
  const firstQuote = document.querySelector('.product-direct-quote');
  const quotePanel = document.querySelector('.quote-panel');
  if (quoteBar && firstQuote && quotePanel) {
    function updateQuoteBar() {
      const pastIntro = firstQuote.getBoundingClientRect().bottom <= header.offsetHeight;
      const panel = quotePanel.getBoundingClientRect();
      const panelInView = panel.bottom > header.offsetHeight && panel.top < window.innerHeight;
      quoteBar.hidden = !pastIntro || panelInView;
    }
    window.addEventListener('scroll', updateQuoteBar, {passive: true});
    window.addEventListener('resize', updateQuoteBar);
    window.addEventListener('load', updateQuoteBar);
    updateQuoteBar();
  }
})();
