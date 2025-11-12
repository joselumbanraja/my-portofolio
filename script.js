// Smooth scroll active link highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});

// Fade-in animation when scrolling
const fadeElems = document.querySelectorAll(".about, .projects, .findme");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fadeIn");
      }
    });
  },
  { threshold: 0.2 }
);

fadeElems.forEach((el) => observer.observe(el));

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("galleryModal");
  const modalImg = document.getElementById("galleryImage");
  const closeBtn = document.querySelector(".close");

  const projectImages = {
    fermentation: ["img/IoT-Fermentation.jpg"],
    ecommerce: [
      "img/laravel-web/Laravel-E-ecommerce.png",
      "img/laravel-web/Laravel-E-ecommerce1.png",
      "img/laravel-web/Laravel-E-ecommerce2.png",
      "img/laravel-web/Laravel-E-ecommerce3.png",
      "img/laravel-web/Laravel-E-ecommerce4.png",
      "img/laravel-web/Laravel-E-ecommerce5.png",
      "img/laravel-web/Laravel-E-ecommerce6.png",
      "img/laravel-web/Laravel-E-ecommerce7.png"
    ],
    flutter: [
      "img/app-control&monitoring/Monitoring&Control6.png",
      "img/app-control&monitoring/Monitoring&Control7.png",
      "img/app-control&monitoring/Monitoring&Control1.png",
      "img/app-control&monitoring/Monitoring&Control2.png",
      "img/app-control&monitoring/Monitoring&Control3.png",
      "img/app-control&monitoring/Monitoring&Control4.png",
      "img/app-control&monitoring/Monitoring&Control5.png"
    ]
  };

  let currentGallery = [];
  let currentIndex = 0;
  let isTransitioning = false;

  // Smooth transition between images
  function showImage(index) {
    if (!currentGallery.length || isTransitioning) return;
    isTransitioning = true;

    modalImg.classList.remove("fade-in");
    modalImg.classList.add("fade-out");

    setTimeout(() => {
      currentIndex = index;
      modalImg.src = currentGallery[currentIndex];
      modalImg.classList.remove("fade-out");
      modalImg.classList.add("fade-in");
      isTransitioning = false;
    }, 200);
  }

  // Open modal on image click
  document.querySelectorAll(".project-card img").forEach((img) => {
    img.addEventListener("click", (e) => {
      const project = e.target.closest(".project-card").dataset.gallery;
      currentGallery = projectImages[project];
      currentIndex = 0;
      modalImg.src = currentGallery[currentIndex];
      modal.style.display = "flex";
      document.body.style.overflow = "hidden"; // disable scroll
    });
  });

  // Close modal
  function closeModal() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (modal.style.display !== "flex") return;

    switch (e.key) {
      case "ArrowRight":
        showImage((currentIndex + 1) % currentGallery.length);
        break;
      case "ArrowLeft":
        showImage((currentIndex - 1 + currentGallery.length) % currentGallery.length);
        break;
      case "Escape":
        closeModal();
        break;
    }
  });
});

// ===== CAREER SECTION TAB SWITCH =====
const tabButtons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".career-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.tab;
      contents.forEach(content => {
        content.classList.remove("active");
        if (content.id === target) content.classList.add("active");
      });
    });
  });
