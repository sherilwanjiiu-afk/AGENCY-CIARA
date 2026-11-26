const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

const homeHeroTrack = document.querySelector("[data-home-slideshow]");
const homeHeroSlides = homeHeroTrack ? homeHeroTrack.querySelectorAll("img") : [];
const homeHeroIndicator = document.querySelector("[data-home-slide-indicator]");

if (homeHeroSlides.length > 1) {
  let activeHeroSlide = 0;
  homeHeroTrack.style.transform = "translateX(0%)";

  homeHeroSlides.forEach((slide, index) => {
    slide.classList.toggle("is-current", index === activeHeroSlide);
    slide.setAttribute("aria-hidden", String(index !== activeHeroSlide));
  });

  window.setInterval(() => {
    activeHeroSlide = (activeHeroSlide + 1) % homeHeroSlides.length;
    homeHeroTrack.style.transform = `translateX(-${activeHeroSlide * 100}%)`;
    homeHeroSlides.forEach((slide, index) => {
      const isCurrent = index === activeHeroSlide;
      slide.classList.toggle("is-current", isCurrent);
      slide.setAttribute("aria-hidden", String(!isCurrent));
    });

    if (homeHeroIndicator) {
      homeHeroIndicator.textContent = `${String(activeHeroSlide + 1).padStart(2, "0")} / ${String(homeHeroSlides.length).padStart(2, "0")}`;
    }
  }, 5000);
}

const year = document.querySelector("[data-year]");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const filterButtons = document.querySelectorAll("[data-filter]");
const packageCards = document.querySelectorAll(".package-card[data-category]");
const packageGrid = document.querySelector(".package-grid");
let packageRevealTimer = null;

if (packageGrid && packageCards.length > 0) {
  packageGrid.classList.add("is-sequencing");
  let nextPackageIndex = 0;

  const revealNextPackage = () => {
    packageCards[nextPackageIndex].classList.add("is-visible");
    nextPackageIndex += 1;
    if (nextPackageIndex === packageCards.length) {
      window.clearInterval(packageRevealTimer);
      packageRevealTimer = null;
    }
  };

  revealNextPackage();
  packageRevealTimer = window.setInterval(revealNextPackage, 1000);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    packageCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
      if (!card.hidden) {
        card.classList.add("is-visible");
      }
    });
    window.clearInterval(packageRevealTimer);
    packageRevealTimer = null;
  });
});

    const packageSlideshows = document.querySelectorAll("[data-slideshow]");

    packageSlideshows.forEach((slideshow) => {
      const slides = Array.from(slideshow.querySelectorAll("img"));
      if (slides.length < 2) {
        return;
      }

      let activeIndex = 0;
      slides.forEach((slide, index) => {
        slide.setAttribute("aria-hidden", String(index !== activeIndex));
      });

      window.setInterval(() => {
        activeIndex = (activeIndex + 1) % slides.length;
        slideshow.style.transform = `translateY(-${activeIndex * 100}%)`;
        slides.forEach((slide, index) => {
          slide.setAttribute("aria-hidden", String(index !== activeIndex));
        });
      }, 3000);
    });

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) {
      return;
    }
    formNote.textContent = "Thanks — your details are ready. This demo form isn’t connected to an inbox yet, so your note hasn’t been sent.";
    formNote.classList.add("form-note-attention");
  });
}
