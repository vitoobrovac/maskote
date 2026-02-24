/* ============================================================
   EVERGREEN CELEBRATIONS - Christmas Events Company
   Shared JavaScript (main.js)
   ============================================================ */

// Run all setup once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. NAVBAR - Scroll Effect & Mobile Toggle
     ---------------------------------------------------------- */

  var navbar = document.querySelector('.navbar');
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  // Add a solid background to the navbar when the user scrolls down
  function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  // Also run once on page load (in case user refreshes mid-page)
  handleNavbarScroll();

  // Toggle the mobile menu open/closed
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    var links = navLinks.querySelectorAll('a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }


  /* ----------------------------------------------------------
     2. BACK TO TOP BUTTON
     ---------------------------------------------------------- */

  var backToTopBtn = document.querySelector('.back-to-top');

  // Show the button after scrolling down 400px
  function handleBackToTop() {
    if (!backToTopBtn) return;
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop);

  // Scroll smoothly to the top when clicked
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ----------------------------------------------------------
     3. GALLERY IMAGE MODAL
     ---------------------------------------------------------- */

  var modalOverlay = document.querySelector('.modal-overlay');
  var modalImage = document.querySelector('.modal-content img');
  var modalCaption = document.querySelector('.modal-caption');
  var modalClose = document.querySelector('.modal-close');
  var galleryItems = document.querySelectorAll('.gallery-item');

  // Open the modal when a gallery image is clicked
  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var img = item.querySelector('img');
      var caption = item.querySelector('.gallery-item-overlay span');

      if (modalOverlay && modalImage) {
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        if (modalCaption && caption) {
          modalCaption.textContent = caption.textContent;
        }
        modalOverlay.classList.add('active');
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close the modal
  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside the image
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close modal with the Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });


  /* ----------------------------------------------------------
     4. CONTACT FORM VALIDATION
     ---------------------------------------------------------- */

  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      // Prevent the default form submission
      e.preventDefault();

      // Track if the form is valid
      var isValid = true;

      // Clear all previous error states
      clearErrors();

      // --- Validate Name (required) ---
      var nameInput = document.getElementById('name');
      if (nameInput && nameInput.value.trim() === '') {
        showError(nameInput, 'Please enter your full name.');
        isValid = false;
      }

      // --- Validate Email (required + format) ---
      var emailInput = document.getElementById('email');
      if (emailInput) {
        if (emailInput.value.trim() === '') {
          showError(emailInput, 'Please enter your email address.');
          isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
          showError(emailInput, 'Please enter a valid email address.');
          isValid = false;
        }
      }

      // --- Validate Phone (required) ---
      var phoneInput = document.getElementById('phone');
      if (phoneInput && phoneInput.value.trim() === '') {
        showError(phoneInput, 'Please enter your phone number.');
        isValid = false;
      }

      // --- Validate Event Type (required) ---
      var eventSelect = document.getElementById('eventType');
      if (eventSelect && eventSelect.value === '') {
        showError(eventSelect, 'Please select an event type.');
        isValid = false;
      }

      // --- Validate Message (required) ---
      var messageInput = document.getElementById('message');
      if (messageInput && messageInput.value.trim() === '') {
        showError(messageInput, 'Please tell us about your event.');
        isValid = false;
      }

      // If the form is valid, show the success message
      if (isValid) {
        contactForm.style.display = 'none';
        var successMessage = document.querySelector('.form-success');
        if (successMessage) {
          successMessage.classList.add('visible');
        }
      }
    });
  }

  /**
   * Show an error for a specific form field.
   * Adds the 'error' class to the input and shows the error text.
   */
  function showError(input, message) {
    input.classList.add('error');
    var errorEl = input.parentElement.querySelector('.error-message');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
    // Focus on the first error field
    if (document.querySelector('.form-group input.error, .form-group select.error, .form-group textarea.error') === input) {
      input.focus();
    }
  }

  /**
   * Clear all error states from the form.
   */
  function clearErrors() {
    var errorInputs = document.querySelectorAll('.error');
    errorInputs.forEach(function (el) {
      el.classList.remove('error');
    });
    var errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(function (el) {
      el.classList.remove('visible');
    });
  }

  /**
   * Basic email validation using a regular expression.
   * Checks for a basic "text@text.text" pattern.
   */
  function isValidEmail(email) {
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }


  /* ----------------------------------------------------------
     5. HIGHLIGHT ACTIVE NAV LINK
     ---------------------------------------------------------- */

  // Get the current page filename from the URL
  var currentPage = window.location.pathname.split('/').pop();
  // Default to index.html if on root
  if (currentPage === '' || currentPage === '/') {
    currentPage = 'index.html';
  }

  var allNavLinks = document.querySelectorAll('.nav-links a');
  allNavLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

});
