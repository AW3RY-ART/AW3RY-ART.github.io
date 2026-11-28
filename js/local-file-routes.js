(() => {
  if (window.location.protocol !== 'file:') return;

  const siteRoot = new URL('../', document.currentScript.src);
  const localPages = new Map([
    [new URL('./', siteRoot).pathname, 'index.html'],
    [new URL('gallery/', siteRoot).pathname, 'gallery/index.html'],
    [new URL('moj-plan/', siteRoot).pathname, 'moj-plan/index.html']
  ]);

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    const target = href.startsWith('/')
      ? new URL(href.slice(1), siteRoot)
      : new URL(href, window.location.href);
    if (target.protocol !== 'file:' || target.host !== siteRoot.host) return;

    const localPage = localPages.get(target.pathname);
    if (!localPage) return;

    const localUrl = new URL(localPage, siteRoot);
    localUrl.hash = target.hash;
    link.href = localUrl.href;
  });
})();
