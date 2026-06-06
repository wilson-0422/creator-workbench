document.addEventListener('DOMContentLoaded', function () {
  var deleteForms = document.querySelectorAll('form[onsubmit]');
  deleteForms.forEach(function (form) {
    var originalOnsubmit = form.getAttribute('onsubmit');
    if (originalOnsubmit && originalOnsubmit.indexOf('confirm') !== -1) {
      form.removeAttribute('onsubmit');
      form.addEventListener('submit', function (e) {
        if (!confirm('确定执行此操作？此操作不可撤销。')) {
          e.preventDefault();
        }
      });
    }
  });

  var flashMessages = document.querySelectorAll('.alert');
  flashMessages.forEach(function (msg) {
    setTimeout(function () {
      msg.style.transition = 'opacity 0.5s';
      msg.style.opacity = '0';
      setTimeout(function () {
        msg.remove();
      }, 500);
    }, 5000);
  });

  var currentPath = window.location.pathname;
  var navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && currentPath.startsWith(href) && href !== '/') {
      link.style.background = 'rgba(255,255,255,0.15)';
      link.style.color = '#fff';
    }
  });
});
