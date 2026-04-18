// Sticky header: add shadow when scrolled
window.addEventListener('scroll', function () {
  var header = document.getElementById('site-header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
});
