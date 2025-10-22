document.addEventListener("DOMContentLoaded", () => {
  // Navigation
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinksContainer = document.querySelector(".nav-links");

  // Set current time in milliseconds
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    const updateTime = () => {
      timeElement.textContent = Date.now();
      timeElement.classList.add("time-update");
      setTimeout(() => {
        timeElement.classList.remove("time-update");
      }, 500);
    };

    updateTime();
    setInterval(updateTime, 1000);
  }

  // Handle avatar upload
  const avatarInput = document.getElementById("avatar-upload");
  const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');

  if (avatarInput && avatarImg) {
    avatarInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          avatarImg.src = e.target.result; // Set to data URL
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Navigation functionality
  function switchPage(pageId) {
    // Update active page
    pages.forEach((page) => {
      page.classList.remove("active");
      if (page.id === `${pageId}-page`) {
        page.classList.add("active");
      }
    });

    // Update active nav link
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("data-page") === pageId) {
        link.classList.add("active");
      }
    });

    // Close mobile menu if open
    navLinksContainer.classList.remove("active");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const pageId = link.getAttribute("data-page");
      switchPage(pageId);
    });
  });

  // Mobile menu toggle
  mobileMenuBtn.addEventListener("click", () => {
    const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", !isExpanded);
    navLinksContainer.classList.toggle("active");
  });

  // Contact form validation
  const contactForm = document.getElementById("contact-form");
  const successMessage = document.querySelector(
    '[data-testid="test-contact-success"]'
  );
  // ⚠️ IMPORTANT: Replace 'your.email@example.com' with your actual email address
  const TARGET_EMAIL = "your.email@example.com";

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Reset previous errors and success message
      const errorMessages = document.querySelectorAll(".error-message");
      errorMessages.forEach((msg) => {
        msg.style.display = "none";
      });
      successMessage.style.display = "none";

      // Get form elements
      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");

      let isValid = true;

      // Validation functions
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // 1. Validate name (Required)
      if (!nameInput.value.trim()) {
        document.querySelector(
          '[data-testid="test-contact-error-name"]'
        ).style.display = "block";
        nameInput.setAttribute("aria-invalid", "true");
        isValid = false;
      } else {
        nameInput.setAttribute("aria-invalid", "false");
      }

      // 2. Validate email (Required and valid format)
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
        document.querySelector(
          '[data-testid="test-contact-error-email"]'
        ).style.display = "block";
        emailInput.setAttribute("aria-invalid", "true");
        isValid = false;
      } else {
        emailInput.setAttribute("aria-invalid", "false");
      }

      // 3. Validate subject (Required)
      if (!subjectInput.value.trim()) {
        document.querySelector(
          '[data-testid="test-contact-error-subject"]'
        ).style.display = "block";
        subjectInput.setAttribute("aria-invalid", "true");
        isValid = false;
      } else {
        subjectInput.setAttribute("aria-invalid", "false");
      }

      // 4. Validate message (Required and min 10 characters)
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        document.querySelector(
          '[data-testid="test-contact-error-message"]'
        ).style.display = "block";
        messageInput.setAttribute("aria-invalid", "true");
        isValid = false;
      } else {
        messageInput.setAttribute("aria-invalid", "false");
      }

      // If valid, send email via mailto: and show success
      if (isValid) {
        // Construct the mailto link
        const bodyContent = `
Full Name: ${nameInput.value}
Email: ${emailInput.value}

--- Message ---
${messageInput.value}
      `.trim();

        // Encode for URL safety
        const mailtoLink = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
          subjectInput.value
        )}&body=${encodeURIComponent(bodyContent)}`;

        // Open the user's default email client
        window.location.href = mailtoLink;

        // Show success message
        successMessage.style.display = "block";
        contactForm.reset();

        // Hide success message after 10 seconds, giving the user time to see the instruction
        setTimeout(() => {
          successMessage.style.display = "none";
        }, 10000);
      }
    });
  }
});
