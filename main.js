document.addEventListener('DOMContentLoaded', () => {
  // Navigation scrolling effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '0.8rem 2rem';
      header.style.backgroundColor = 'rgba(8, 10, 15, 0.95)';
      header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
    } else {
      header.style.padding = '1.25rem 2rem';
      header.style.backgroundColor = 'rgba(8, 10, 15, 0.85)';
      header.style.boxShadow = 'none';
    }
  });

  // Game Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const gameCards = document.querySelectorAll('.game-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      gameCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Add fade out effect
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(10px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || category === filterValue || (filterValue === 'soon' && card.classList.contains('coming-soon'))) {
            card.style.display = 'flex';
            // Trigger reflow
            card.offsetHeight;
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          } else {
            card.style.display = 'none';
          }
        }, 200);
      });
    });
  });

  // Contact Form Submission Handler
  const contactForm = document.getElementById('contactForm');
  const successMsg = document.getElementById('successMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.textContent;
      
      // Visual feedback for sending
      submitBtn.textContent = 'Sending message...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      // Simulate network request
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        
        // Clear fields
        contactForm.reset();
        
        // Show success message
        successMsg.style.display = 'block';
        successMsg.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 6000);
      }, 1500);
    });
  }

  // Fade-in animation on scroll using Intersection Observer
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply scroll animations to game cards and stat blocks
  const animatedElements = document.querySelectorAll('.game-card, .stat-item, .about-text');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    observer.observe(el);
  });
});
