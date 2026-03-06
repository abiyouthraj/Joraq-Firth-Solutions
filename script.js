// Handle smooth scroll for in-page navigation links
document.querySelectorAll('.nav__link[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      event.preventDefault();
      const headerOffset = document.querySelector(".header")?.offsetHeight || 0;
      const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset + 1;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    const navMenu = document.querySelector(".nav__menu");
    navMenu?.classList.remove("open");
  });
});

// Mobile navigation toggle
const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector(".nav__menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// Simple testimonial slider logic (auto + controls)
const sliderTrack = document.querySelector(".testimonial-slider__track");
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".testimonial-slider__control--prev");
const nextBtn = document.querySelector(".testimonial-slider__control--next");
const dots = document.querySelectorAll(".testimonial-slider__dots button");

let currentSlide = 0;
const totalSlides = testimonials.length;
let sliderIntervalId;

function goToSlide(index) {
  if (!sliderTrack || totalSlides === 0) return;

  currentSlide = (index + totalSlides) % totalSlides;

  const offset = -currentSlide * 100;
  sliderTrack.style.transform = `translateX(${offset}%)`;

  testimonials.forEach((item, i) => {
    item.classList.toggle("active", i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function startAutoSlide() {
  if (sliderIntervalId) clearInterval(sliderIntervalId);
  sliderIntervalId = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 7000);
}

if (totalSlides > 0) {
  goToSlide(0);
  startAutoSlide();

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      goToSlide(index);
      startAutoSlide();
    });
  });
}

// Reveal on scroll for elements with the "reveal" class
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("reveal--visible"));
}

// Basic contact form handling with client-side feedback only
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Simple front-end validation and acknowledgment
    const formData = new FormData(contactForm);
    const name = formData.get("name");

    alert(
      name
        ? `Thank you, ${name}. Your message has been received. Our team will contact you shortly.`
        : "Thank you. Your message has been received. Our team will contact you shortly."
    );

    contactForm.reset();
  });
}

// Set dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Intro preloader animation
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    // Small delay so the animation is visible even on very fast connections
    setTimeout(() => {
      preloader.classList.add("preloader--hide");
    }, 2000);
  }
});

