// Toggle menu function
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }
  
  // Preloader
  window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 1000);
  });
  
  // Dark/Light mode toggle
  function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const themeIcon = document.querySelectorAll('.theme-icon');
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    themeIcon.forEach(icon => {
      icon.textContent = isDarkMode ? '☀️' : '🌙';
    });
    
    // Save preference to localStorage
    localStorage.setItem('darkMode', isDarkMode);
  }
  
  // Initialize dark mode based on user preference
  function initializeDarkMode() {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      document.body.classList.add('dark-mode');
      const themeIcon = document.querySelectorAll('.theme-icon');
      themeIcon.forEach(icon => {
        icon.textContent = '☀️';
      });
    }
  }
  
  // Sticky navbar
  function handleStickyNav() {
    const nav = document.querySelectorAll('nav');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
      nav.forEach(n => n.classList.add('sticky'));
    } else {
      nav.forEach(n => n.classList.remove('sticky'));
    }
  }
  
  // Scroll animations
  function handleScrollAnimations() {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const sectionVisible = 150;
      
      if (sectionTop < windowHeight - sectionVisible) {
        section.classList.add('visible');
      }
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        const menu = document.querySelector(".menu-links");
        const icon = document.querySelector(".hamburger-icon");
        if (menu.classList.contains('open')) {
          menu.classList.remove('open');
          icon.classList.remove('open');
        }
      }
    });
  });
  
  // Initialize everything when DOM is loaded
  document.addEventListener('DOMContentLoaded', function() {
    initializeDarkMode();
    
    // Add event listeners
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach(toggle => {
      toggle.addEventListener('click', toggleDarkMode);
    });
    
    window.addEventListener('scroll', function() {
      handleStickyNav();
      handleScrollAnimations();
    });
    
    // Trigger scroll animations on load for visible sections
    handleScrollAnimations();
  });
  
  // Performance optimization - lazy loading for images
  document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src;
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  });