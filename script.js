// ====== Navbar Active State ======
document.addEventListener('DOMContentLoaded', function () {
  const navbarLinks = document.querySelectorAll('#navbar li a');
  const currentUrl = window.location.pathname.split('/').pop();
  navbarLinks.forEach(link => {
    if (
      currentUrl === '' && link.getAttribute('href') === 'index.html' ||
      link.getAttribute('href') === currentUrl
    ) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ====== Product Page: Switch Main Image by Thumbnail ======
const mainProductImg = document.querySelector('.main-product-img');
const thumbnailImgs = document.querySelectorAll('.thumb-gallery img');
if (mainProductImg && thumbnailImgs.length) {
  thumbnailImgs.forEach(thumb => {
    thumb.addEventListener('click', function() {
      mainProductImg.src = this.src;
      // Optionally, highlight the selected thumbnail
      thumbnailImgs.forEach(img => img.style.borderColor = '#cce7d0');
      this.style.borderColor = '#088178';
    });
  });
}

// ====== Simple Contact Form Validation (Contact Page) ======
if (document.querySelector('.contact-form form')) {
  document.querySelector('.contact-form form').addEventListener('submit', function (e) {
    var name = this.querySelector('input[type="text"]').value.trim();
    var email = this.querySelector('input[type="email"]').value.trim();
    var message = this.querySelector('textarea').value.trim();
    if (!name || !email || !message) {
      alert('Please fill in all fields before sending your message.');
      e.preventDefault();
    }
    // You can add more advanced validation if needed
  });
}