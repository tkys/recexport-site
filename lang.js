// Remembers the language the visitor picks in the footer list (no page reads it yet; kept
// for a later language hint). Storage can be unavailable (private mode); then nothing is saved.
(() => {
  document.querySelectorAll('.langs a[hreflang]').forEach((a) => {
    a.addEventListener('click', () => {
      try { localStorage.setItem('recexport-lang', a.getAttribute('hreflang')); } catch (e) { /* storage off */ }
    });
  });
})();
