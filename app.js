(() => {
  const $ = selector => document.querySelector(selector);
  const es = document.documentElement.lang.startsWith('es');
  const language = es ? 'es' : 'en';
  const tr = (en, spanish) => es ? spanish : en;
  const whatsapp = text => `https://wa.me/8619883954016?text=${encodeURIComponent(text)}`;
  const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const grid = $('#productGrid');
  const productTemplate = grid.firstElementChild.cloneNode(true);
  const filters = Array.from(document.querySelectorAll('#filters button'));
  const categoryNames = new Map(filters.map(button => [button.dataset.filter, button.textContent]));
  const search = $('#search');
  const count = $('#resultCount');
  const reset = $('#reset');
  const showMore = $('#showMore');
  const empty = $('#product-empty');
  const initialLimit = 8;
  let category = 'all';
  let limit = initialLimit;

  function filterProducts(focusAdded = false) {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let found = 0;
    let firstAdded;
    for (const card of grid.children) {
      const matches = (category === 'all' || category === card.dataset.series) &&
        words.every(word => normalize(card.dataset.search).includes(word));
      if (matches) found++;
      const visible = matches && found <= limit;
      if (focusAdded && visible && card.hidden) firstAdded ??= card.querySelector('a');
      card.hidden = !visible;
    }
    count.textContent = found === 1 ? tr('1 product series', '1 serie de productos') : tr(`${found} product series`, `${found} series de productos`);
    empty.hidden = found > 0;
    reset.hidden = category === 'all' && !words.length;
    showMore.hidden = found <= limit;
    showMore.textContent = tr(`Show all ${found} series`, `Mostrar las ${found} series`);
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    firstAdded?.focus();
  }

  for (const button of filters) button.addEventListener('click', () => {
    category = button.dataset.filter;
    limit = initialLimit;
    filterProducts();
  });
  search.addEventListener('input', () => {
    limit = initialLimit;
    filterProducts();
  });
  reset.addEventListener('click', () => {
    category = 'all';
    limit = initialLimit;
    search.value = '';
    filterProducts();
    search.focus();
  });
  showMore.addEventListener('click', () => {
    limit = grid.children.length;
    filterProducts(true);
  });
  filterProducts();
  $('.product-tools').hidden = false;
  $('.results-line').hidden = false;

  // Keep the JSON catalog editable and retain the full HTML grid as the fallback.
  function refreshProductData(data) {
    if (!Array.isArray(data) || !data.length) return;
    const {extra, slugs, featured} = JSON.parse($('#home-product-settings').textContent);
    const priorities = new Map(featured.map((id, index) => [id, index]));
    const priority = item => priorities.get(Number(item.id)) ?? priorities.size;
    const products = [...data, ...extra].sort((a, b) => priority(a) - priority(b));
    const cards = products.map(product => {
      const card = productTemplate.cloneNode(true);
      const label = categoryNames.get(product.category) ?? '';
      const title = product[language];
      const slug = product.slug ?? slugs[product.id];
      if (!title || !slug || !product.image) throw new Error('Incomplete product data');
      card.dataset.series = product.category;
      card.dataset.search = [product.en, product.es, label, es ? product.descEs : product.desc].join(' ');
      card.querySelector('a').href = `${es ? '/es' : ''}/products/${slug}/`;
      card.querySelector('small').textContent = label;
      card.querySelector('h3').textContent = title;
      const image = card.querySelector('img');
      image.src = `/${product.image}`;
      image.removeAttribute('width');
      image.removeAttribute('height');
      if (product.crop) {
        const crop = document.createElement('div');
        crop.className = 'catalog-crop';
        const values = [1260, 1920, ...product.crop];
        ['--w', '--h', '--x', '--y', '--cw', '--ch'].forEach((name, index) => {
          crop.style.setProperty(name, values[index]);
        });
        image.replaceWith(crop);
        crop.append(image);
      }
      return card;
    });
    const unchanged = cards.length === grid.children.length && cards.every((card, index) => {
      const existing = grid.children[index];
      return card.dataset.series === existing.dataset.series && card.dataset.search === existing.dataset.search &&
        card.querySelector('a').href === existing.querySelector('a').href &&
        card.querySelector('h3').textContent === existing.querySelector('h3').textContent &&
        card.querySelector('img').src === existing.querySelector('img').src &&
        card.querySelector('.catalog-crop')?.style.cssText === existing.querySelector('.catalog-crop')?.style.cssText;
    });
    if (unchanged) return;
    grid.replaceChildren(...cards);
    filterProducts();
  }
  if (location.protocol !== 'file:') {
    fetch('/products.json').then(response => {
      if (!response.ok) throw new Error('Catalog data unavailable');
      return response.json();
    }).then(refreshProductData).catch(() => {});
  }

  const dialog = $('#catalogDialog');
  const viewport = $('#catalogViewport');
  const catalogImage = $('#catalogImage');
  const pageGrid = $('#catalogGrid');
  const pages = Array.from(pageGrid.querySelectorAll('[data-page]'));
  const previous = $('#prevPage');
  const next = $('#nextPage');
  const zoom = $('#zoomPage');
  const pageQuote = $('#pageQuote');
  let pageIndex = 0;

  function updatePage(index) {
    pageIndex = Math.max(0, Math.min(index, pages.length - 1));
    const page = pages[pageIndex];
    const name = page.querySelector('span').textContent;
    catalogImage.src = page.href;
    catalogImage.alt = name;
    $('#pageTitle').textContent = `${tr('Catalog', 'Catálogo')} ${pageIndex + 1} / ${pages.length}`;
    previous.disabled = pageIndex === 0;
    next.disabled = pageIndex === pages.length - 1;
    viewport.scrollTo(0, 0);
    pageQuote.textContent = tr('Ask about this page on WhatsApp ↗', 'Consultar esta página por WhatsApp ↗');
    pageQuote.href = whatsapp(tr(
      `Hello Frank, I am looking at catalog page ${pageIndex + 1}: ${name}. Please share more details.`,
      `Hola Frank, estoy viendo la página ${pageIndex + 1} del catálogo: ${name}. ¿Me compartes más detalles?`
    ));
  }

  function setZoom(enabled) {
    viewport.classList.toggle('zoomed', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    zoom.textContent = enabled ? '−' : '＋';
  }
  pageGrid.addEventListener('click', event => {
    const page = event.target.closest('[data-page]');
    if (!page || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setZoom(false);
    updatePage(Number(page.dataset.page) - 1);
    dialog.showModal();
  });
  previous.addEventListener('click', () => updatePage(pageIndex - 1));
  next.addEventListener('click', () => updatePage(pageIndex + 1));
  zoom.addEventListener('click', () => setZoom(!viewport.classList.contains('zoomed')));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') updatePage(pageIndex - 1);
    if (event.key === 'ArrowRight') updatePage(pageIndex + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  $('#inquiry').addEventListener('submit', event => {
    event.preventDefault();
    const lines = [
      tr('Hello Frank, I would like a quotation.', 'Hola Frank, quisiera una cotización.'),
      tr('Product: ', 'Producto: ') + $('#need').value.trim(),
      tr('Quantity: ', 'Cantidad: ') + ($('#quantity').value.trim() || tr('To be confirmed', 'Por confirmar')),
      tr('Destination: ', 'Destino: ') + $('#destination').value.trim(),
    ];
    window.open(whatsapp(lines.join('\n')), '_blank', 'noopener');
  });
})();
