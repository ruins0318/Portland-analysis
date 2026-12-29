(() => {
  const report = document.querySelector('.report');
  const header = document.querySelector('.top');
  const progress = document.querySelector('.report-progress');
  const sections = Array.from(document.querySelectorAll('.report-nav a'), link => ({
    link,
    target: document.getElementById(link.hash.slice(1)),
  }));
  let currentLink;
  let pendingFrame;

  function updateNavigation() {
    pendingFrame = undefined;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    progress.style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;

    const readingLine = header.getBoundingClientRect().bottom + 32;
    let activeLink = sections[0].link;
    for (const { link, target } of sections) {
      if (target.getBoundingClientRect().top > readingLine) break;
      activeLink = link;
    }
    if (fraction >= 0.999) activeLink = sections[sections.length - 1].link;
    if (currentLink === activeLink) return;
    currentLink?.removeAttribute('aria-current');
    activeLink.setAttribute('aria-current', 'location');
    currentLink = activeLink;
  }

  function scheduleUpdate() {
    if (pendingFrame === undefined) pendingFrame = requestAnimationFrame(updateNavigation);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(report);
  updateNavigation();
})();
