(() => {
  'use strict';
  const menu = document.querySelector('.mobile-menu');
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  const copy = document.getElementById('copy-cite');
  const status = document.getElementById('copy-status');
  const citation = document.getElementById('bibtext');
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.textContent = 'Copied';
      status.textContent = 'Citation copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Citation selected';
      status.textContent = 'Citation selected for manual copying.';
    }
    reset = setTimeout(() => { copy.textContent = 'Copy citation'; status.textContent = ''; }, 3500);
  });
})();
