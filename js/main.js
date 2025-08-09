// Main JavaScript for the Podologia Clinic Website

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');

if (mobileMenuBtn && navList) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navList.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-list a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mobileMenuBtn.classList.contains('active')) {
      mobileMenuBtn.classList.remove('active');
      navList.classList.remove('active');
    }
  });
});

// Header Scroll Effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Testimonials Slider
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (testimonialCards.length > 0 && dots.length > 0) {
  let currentSlide = 0;

  // Function to show a specific slide
  const showSlide = (index) => {
    // Hide all slides
    testimonialCards.forEach(card => {
      card.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
      dot.classList.remove('active');
    });
    
    // Show the current slide and activate current dot
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
  };

  // Event listeners for dots
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });

  // Event listeners for prev/next buttons
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
      showSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % testimonialCards.length;
      showSlide(currentSlide);
    });
  }

  // Auto slide change every 5 seconds
  setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
  }, 5000);
}

// Scroll to top button
const scrollTopBtn = document.querySelector('.scroll-top');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Animation on scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.service-card, .about-text, .gallery-item');
  
  elements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementPosition < windowHeight - 100) {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }
  });
};

// Initialize animation on scroll
window.addEventListener('load', () => {
  // Apply initial styles for animation
  const elementsToAnimate = document.querySelectorAll('.service-card, .about-text, .gallery-item');
  elementsToAnimate.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease-out';
  });
  
  // Run animation on scroll
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on page load
});

// Form validation
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Basic validation
    let isValid = true;
    const formElements = contactForm.elements;
    
    for (let i = 0; i < formElements.length; i++) {
      if (formElements[i].type !== 'submit' && formElements[i].required && !formElements[i].value) {
        isValid = false;
        formElements[i].style.borderColor = 'var(--error)';
      } else if (formElements[i].type !== 'submit') {
        formElements[i].style.borderColor = '#ddd';
      }
    }
    
    if (isValid) {
      // Simulating form submission success
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      contactForm.reset();
    } else {
      alert('Por favor, preencha todos os campos obrigatórios.');
    }
  });
}