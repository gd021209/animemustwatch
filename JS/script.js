// ======================
// Preloader (เฉพาะหน้าที่มี)
// ======================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 1000);
  }
});

// ======================
// Typing Effect (หน้า index เท่านั้น)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const typingEl = document.getElementById("typing");
  if (!typingEl) return;

  const text = "อนิเมะระดับตำนานที่คุณไม่ควรพลาด";
  let i = 0;

  function typing() {
    if (i < text.length) {
      typingEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 80);
    }
  }

  typing();
});

// ======================
// Auto Slider (หน้า index เท่านั้น)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.getElementById("slides");
  const slideElements = document.querySelectorAll(".slide");

  if (!slides || slideElements.length === 0) return;

  const slideCount = slideElements.length;

  const firstClone = slideElements[0].cloneNode(true);
  slides.appendChild(firstClone);

  let index = 0;

  function moveSlide() {
    index++;
    slides.style.transition = "transform 1s ease-in-out";
    slides.style.transform = `translateX(-${index * 100}%)`;

    if (index === slideCount) {
      setTimeout(() => {
        slides.style.transition = "none";
        slides.style.transform = "translateX(0)";
        index = 0;
      }, 1000);
    }
  }

  setInterval(moveSlide, 4000);
});

// ======================
// Back To Top (ทุกหน้า)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.getElementById("backToTop");
  if (!backToTop) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 150) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});


// ======================
// Reveal on Scroll (หน้า about)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length === 0) return;

  function revealOnScroll() {
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight;
      const revealTop = el.getBoundingClientRect().top;

      if (revealTop < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});

// ======================
// Image Modal (หน้า about)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImage");
  const closeBtn = document.querySelector(".img-modal .close");
  const images = document.querySelectorAll(".clickable-img");

  if (!modal || !modalImg || images.length === 0) return;

  images.forEach((img) => {
    img.addEventListener("click", () => {
      modal.classList.add("active");
      modalImg.src = img.src;
    });
  });

  closeBtn?.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });
});
