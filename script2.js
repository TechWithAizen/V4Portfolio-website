//Loader
let loaderInterval = null;
let progress = 0;
let finished = false;

function startLoader(reset = true) {
  const loader = document.getElementById("loader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderText = document.getElementById("loader-text");
  const mainUI = document.getElementById("main-ui");

  if (!loader || !loaderBar || !loaderText || !mainUI) return;

  // ✅ Reset kung kailangan (first load o after finished)
  if (reset) {
    progress = 0;
    finished = false;
    loader.classList.remove("hidden");
    loaderText.classList.remove("fade-out");
    loaderBar.classList.remove("fade-out");
    mainUI.classList.remove("visible");
    mainUI.classList.add("hidden");
    loaderBar.style.width = "0%";
    loaderText.textContent = "Loading... 0%";
  }

  function tick() {
    progress += 2;
    if (progress > 100) progress = 100;

    loaderBar.style.width = progress + "%";
    loaderText.textContent = `Loading... ${progress}%`;

    if (progress >= 100) {
      clearInterval(loaderInterval);
      loaderInterval = null;
      finished = true;

      setTimeout(() => {
        loaderText.classList.add("fade-out");
        loaderBar.classList.add("fade-out");

        setTimeout(() => {
          loader.classList.add("hidden");

          setTimeout(() => {
            mainUI.classList.remove("hidden");
            requestAnimationFrame(() => mainUI.classList.add("visible"));
          }, 800);
        }, 1000);
      }, 3000);
    }
  }

  // Clear old interval before starting
  if (loaderInterval) clearInterval(loaderInterval);
  if (!finished) loaderInterval = setInterval(tick, 100);
}

// Run on first load
document.addEventListener("DOMContentLoaded", () => {
  startLoader(true);
});

// Alt-tab handling
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // ⏸ pause
    if (loaderInterval) {
      clearInterval(loaderInterval);
      loaderInterval = null;
    }
  } else {
    // ▶️ resume kung hindi pa tapos
    if (!finished && progress < 100) {
      startLoader(false); // resume from progress
    } else {
      // 🔁 kung tapos na → start again from 0
      startLoader(true);
    }
  }
});





// ==============================
// Modal logic (supports multiple images)
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("project-modal") || document.getElementById("modal");
  const modalContent = document.getElementById("modal-content");
  const modalImage = document.getElementById("modal-image");
  const closeModal = document.getElementById("close-modal");
  const prevBtn = document.getElementById("prev-img");
  const nextBtn = document.getElementById("next-img");

  if (!modal || !modalContent || !modalImage || !closeModal) return; // not this page

  let images = [];
  let currentIndex = 0;

  // Show selected image
  function showImage(index) {
    if (images.length > 0) {
      modalImage.src = images[index].trim();
    }
  }

  // Open modal
  document.querySelectorAll(".view-project").forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();
      images = button.getAttribute("data-img").split(",").map(img => img.trim());
      currentIndex = 0;
      showImage(currentIndex);

      modal.classList.remove("hidden");
      requestAnimationFrame(() => {
        modalContent.classList.remove("scale-90", "opacity-0");
        modalContent.classList.add("scale-100", "opacity-100");
      });
    });
  });

  // Close modal
  function closeModalFn() {
    modalContent.classList.remove("scale-100", "opacity-100");
    modalContent.classList.add("scale-90", "opacity-0");
    setTimeout(() => modal.classList.add("hidden"), 300);
  }
  closeModal.addEventListener("click", closeModalFn);
  modal.addEventListener("click", e => { if (e.target === modal) closeModalFn(); });

  // Prev / Next navigation
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });

  // Keyboard navigation
  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
      } else if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
      } else if (e.key === "Escape") {
        closeModalFn();
      }
    }
  });

  // Mobile swipe
  let touchStartX = 0, touchEndX = 0;
  modalImage.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
  });
  modalImage.addEventListener("touchend", e => {
    touchEndX = e.changedTouches[0].screenX;
    const swipe = touchEndX - touchStartX;
    if (swipe > 50) {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    } else if (swipe < -50) {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    }
  });
});



// ==============================
// Stars Background (unchanged)
// ==============================
const canvas = document.getElementById("bg");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const stars = [];
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5
    });
  }

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
      star.x += star.dx;
      star.y += star.dy;
      if (star.x < 0 || star.x > canvas.width) star.dx *= -1;
      if (star.y < 0 || star.y > canvas.height) star.dy *= -1;
    });
    requestAnimationFrame(animateStars);
  }
  animateStars();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

