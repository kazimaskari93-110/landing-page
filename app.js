  // Testimonial Slider
  let currentSlide = 0;
  const slides = document.querySelectorAll('.testimonial-item');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function showSlide(n) {
      slides.forEach(slide => {
          slide.classList.remove('active');
      });
      dots.forEach(dot => {
          dot.classList.remove('active');
      });

      if (n >= slides.length) currentSlide = 0;
      if (n < 0) currentSlide = slides.length - 1;

      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
      currentSlide++;
      showSlide(currentSlide);
  }

  function prevSlide() {
      currentSlide--;
      showSlide(currentSlide);
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
          currentSlide = index;
          showSlide(currentSlide);
      });
  });

  // Auto-play slider
  setInterval(nextSlide, 5000);

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });

  // Form submission
  document.querySelector('.btn-submit').addEventListener('click', (e) => {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
  });

  // Newsletter subscription
  document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to our newsletter!');
  });

  // Scroll animations
  const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('animate-on-scroll');
          }
      });
  }, observerOptions);

  document.querySelectorAll('.service-card, .team-card, .cta-box').forEach(el => {
      observer.observe(el);
  });