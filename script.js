document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  initializeForm();
  initializeScrollAnimations();
  initializeScrollEffects();
});

// Initialize Navigation
function initializeNavigation() {
  const navbar = document.querySelector(".custom-navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  // Navbar scroll effect
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Smooth scroll for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Check if it's a same-page anchor link
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetSection = document.querySelector(href);

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Active navigation highlighting for same-page sections
  function updateActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (navLink) {
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach((link) => link.classList.remove("active"));
          navLink.classList.add("active");
        }
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
}

// Initialize Form
function initializeForm() {
  const form = document.getElementById("registrationForm");

  if (!form) return; // Exit if form doesn't exist on this page

  const submitBtn = form.querySelector(".btn-register");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      submitForm();
    }
  });

  function validateForm() {
    const requiredFields = form.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("is-invalid");
        isValid = false;
      } else {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");
      }
    });

    // Email validation
    const emailField = form.querySelector("#email");
    if (emailField) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailField.value && !emailRegex.test(emailField.value)) {
        emailField.classList.add("is-invalid");
        isValid = false;
      }
    }

    // Phone validation
    const phoneField = form.querySelector("#phone");
    if (phoneField) {
      const phoneRegex = /^[0-9]{10}$/;
      if (
        phoneField.value &&
        !phoneRegex.test(phoneField.value.replace(/\D/g, ""))
      ) {
        phoneField.classList.add("is-invalid");
        isValid = false;
      }
    }

    // Checkbox validation
    const checkboxes = form.querySelectorAll(
      'input[type="checkbox"][required]'
    );
    checkboxes.forEach((checkbox) => {
      if (!checkbox.checked) {
        checkbox.classList.add("is-invalid");
        isValid = false;
      } else {
        checkbox.classList.remove("is-invalid");
      }
    });

    return isValid;
  }

  function submitForm() {
    // Show loading state
    submitBtn.disabled = true;
    btnText.classList.add("d-none");
    btnLoading.classList.remove("d-none");

    // Collect form data
    const formData = new FormData(form);
    const formObject = {};
    formData.forEach((value, key) => {
      if (formObject[key]) {
        if (Array.isArray(formObject[key])) {
          formObject[key].push(value);
        } else {
          formObject[key] = [formObject[key], value];
        }
      } else {
        formObject[key] = value;
      }
    });

    console.log("Form Data Submitted:", formObject);

    // Simulate form submission
    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.classList.remove("d-none");
      btnLoading.classList.add("d-none");

      // Show success modal
      const successModal = new bootstrap.Modal(
        document.getElementById("successModal")
      );
      successModal.show();

      // Reset form
      form.reset();
      form.querySelectorAll(".is-valid").forEach((field) => {
        field.classList.remove("is-valid");
      });
    }, 2000);
  }

  // Real-time validation
  const inputs = form.querySelectorAll("input, select, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      if (this.hasAttribute("required") && !this.value.trim()) {
        this.classList.add("is-invalid");
      } else {
        this.classList.remove("is-invalid");
        if (this.value.trim()) {
          this.classList.add("is-valid");
        }
      }
    });

    input.addEventListener("input", function () {
      if (this.classList.contains("is-invalid") && this.value.trim()) {
        this.classList.remove("is-invalid");
        this.classList.add("is-valid");
      }
    });
  });
}

// Initialize Scroll Animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Observe all elements with animate-on-scroll class
  const animatedElements = document.querySelectorAll(".animate-on-scroll");
  animatedElements.forEach((element) => {
    observer.observe(element);
  });
}

// Initialize Scroll Effects
function initializeScrollEffects() {
  const cardGroups = [
    ".highlight-card",
    ".structure-card",
    ".methodology-card",
    ".benefit-card",
    ".framework-card",
    ".instructor-card-detailed",
    ".component-card",
    ".timeline-item",
    ".outcome-item",
    ".organization-card",
  ];

  cardGroups.forEach((selector) => {
    const cards = document.querySelectorAll(selector);
    cards.forEach((card, index) => {
      if (card.classList.contains("animate-on-scroll")) {
        card.style.transitionDelay = `${index * 0.1}s`;
      }
    });
  });

  // Parallax effect for hero background
  const heroBackground = document.querySelector(".hero-background");
  if (heroBackground) {
    window.addEventListener("scroll", function () {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      heroBackground.style.transform = `translateY(${rate}px)`;
    });
  }

  // Floating animation for hero visual elements
  const floatingElements = document.querySelectorAll(
    ".floating-card, .floating-stats"
  );
  floatingElements.forEach((element) => {
    element.style.animation = "float 6s ease-in-out infinite";
  });
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Performance optimizations
window.addEventListener(
  "resize",
  debounce(function () {
    initializeScrollAnimations();
  }, 250)
);

// Preloader
window.addEventListener("load", function () {
  document.body.classList.add("loaded");
});

function trackEvent(eventName, eventData) {
  console.log("Event tracked:", eventName, eventData);
}

// Track form submissions
document.addEventListener("submit", function (e) {
  if (e.target.id === "registrationForm") {
    trackEvent("form_submission", {
      form_name: "registration",
      timestamp: new Date().toISOString(),
    });
  }
});

// Track button clicks
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-hero")) {
    trackEvent("cta_click", {
      button_text: e.target.textContent.trim(),
      location: window.location.pathname,
    });
  }
});

// Smooth scrolling polyfill for older browsers
if (!("scrollBehavior" in document.documentElement.style)) {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}
