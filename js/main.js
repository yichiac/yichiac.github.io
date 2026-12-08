// Sticky header: add shadow when scrolled
window.addEventListener('scroll', function () {
  var header = document.getElementById('site-header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
});

// Dark / light mode toggle
(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
})();
