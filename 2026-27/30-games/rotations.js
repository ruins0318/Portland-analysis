(() => {
  function openRotationAtHash() {
    const id = window.location.hash.slice(1);
    if (!/^(?:rotation-\d+|stint-\d+-\d+-\d+)$/.test(id)) return;
    const target = document.getElementById(id);
    const game = target?.closest('details.rotation-game');
    if (!game || game.open) return;
    game.open = true;
    requestAnimationFrame(() => target.scrollIntoView());
  }

  openRotationAtHash();
  window.addEventListener('hashchange', openRotationAtHash);
})();
