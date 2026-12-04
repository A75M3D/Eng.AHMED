(() => {
  const script = document.currentScript;
  if (!script) return;

  const iframe = document.createElement('iframe');
  iframe.src = new URL('./profile-card.html', script.src).href;
  iframe.title = 'ENG. AHMED ABDOELKREEM — developer profile';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.style.cssText = 'display:block;width:100%;max-width:560px;height:158px;border:0;border-radius:22px;';
  iframe.setAttribute('scrolling', 'no');
  iframe.setAttribute('allow', 'clipboard-read; clipboard-write');

  const targetSelector = script.dataset.target;
  const target = targetSelector ? document.querySelector(targetSelector) : null;
  if (target) target.replaceChildren(iframe);
  else script.insertAdjacentElement('afterend', iframe);
})();
