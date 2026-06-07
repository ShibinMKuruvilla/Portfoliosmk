/* ==========================================
   SHIBIN PORTFOLIO JAVASCRIPT
========================================== */

/* ===========================
   PAGE LOADER
=========================== */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";

    setTimeout(() => {
      loader.remove();
    }, 600);
  }, 1200);
});

/* ===========================
   TYPING EFFECT
=========================== */

const typed = new Typed(".auto-type", {
  strings: [
    "Digital Marketer",
    "Graphic Designer",
    "Video Editor",
    "Creative Problem Solver"
  ],
  typeSpeed: 70,
  backSpeed: 45,
  backDelay: 1500,
  loop: true
});

/* ===========================
   AOS ANIMATION
=========================== */

AOS.init({
  duration: 1200,
  once: false,
  offset: 100
});

/* ===========================
   SCROLL PROGRESS BAR
=========================== */

window.addEventListener("scroll", () => {

  let scrollTop =
    document.documentElement.scrollTop;

  let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  let scrollPercent =
    (scrollTop / scrollHeight) * 100;

  document.getElementById(
    "progress-bar"
  ).style.width = scrollPercent + "%";
});

/* ===========================
   BACK TO TOP BUTTON
=========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

/* ===========================
   SMOOTH NAVIGATION
=========================== */

document.querySelectorAll(
  '.nav-links a'
).forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    const target =
      document.querySelector(
        this.getAttribute("href")
      );

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});

/* ===========================
   MOBILE MENU
=========================== */

const menuBtn =
  document.querySelector(".menu-btn");

const navLinks =
  document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

/* ===========================
   NAVBAR SCROLL EFFECT
=========================== */

const navbar =
  document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 80) {

    navbar.style.background =
      "rgba(8, 28, 21, 0.95)";

    navbar.style.boxShadow =
      "0 5px 20px rgba(0,0,0,0.3)";

  } else {

    navbar.style.background =
      "rgba(8, 28, 21, 0.7)";

    navbar.style.boxShadow =
      "none";
  }

});

/* ===========================
   SKILL CARD HOVER GLOW
=========================== */

const skillCards =
  document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.boxShadow =
      "0 0 30px rgba(34,197,94,0.4)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.boxShadow = "none";

  });

});

/* ===========================
   GALLERY IMAGE ANIMATION
=========================== */

const galleryImages =
  document.querySelectorAll(".gallery-item img");

galleryImages.forEach(img => {

  img.addEventListener("mouseenter", () => {

    img.style.filter =
      "brightness(1.1)";

  });

  img.addEventListener("mouseleave", () => {

    img.style.filter =
      "brightness(1)";
  });

});

/* ===========================
   CONTACT FORM
=========================== */

const form =
  document.querySelector(".contact-form");

if(form){

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
      "Thank you for contacting me! I'll get back to you soon."
    );

    form.reset();

  });

}

/* ===========================
   ACTIVE NAV LINK
=========================== */

const sections =
  document.querySelectorAll("section");

const navItems =
  document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop =
      section.offsetTop - 150;

    const sectionHeight =
      section.clientHeight;

    if (
      pageYOffset >= sectionTop
      &&
      pageYOffset <
      sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("current");

    if (
      link.getAttribute("href")
      === "#" + current
    ) {
      link.classList.add("current");
    }

  });

});

/* ===========================
   COUNTER ANIMATION
=========================== */

const counters =
  document.querySelectorAll(".stat-box h3");

const speed = 200;

counters.forEach(counter => {

  const animate = () => {

    const value =
      +counter.innerText.replace("+","");

    const data =
      +counter.getAttribute("data-target") || value;

    const time =
      data / speed;

    if (value < data) {

      counter.innerText =
        Math.ceil(value + time) + "+";

      setTimeout(animate, 20);

    } else {

      counter.innerText =
        data + "+";
    }

  };

});

/* ===========================
   REVEAL ELEMENTS
=========================== */

const revealElements =
  document.querySelectorAll(
    ".skill-card, .gallery-item, .timeline-item"
  );

const revealOnScroll = () => {

  revealElements.forEach(el => {

    const windowHeight =
      window.innerHeight;

    const revealTop =
      el.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {

      el.classList.add("show");

    }

  });

};

window.addEventListener(
  "scroll",
  revealOnScroll
);

revealOnScroll();

/* ===========================
   FLOATING PARTICLE EFFECT
=========================== */

function createParticle() {

  const particle =
    document.createElement("span");

  particle.classList.add("particle");

  document.body.appendChild(particle);

  let size =
    Math.random() * 10 + 5;

  particle.style.width =
    size + "px";

  particle.style.height =
    size + "px";

  particle.style.left =
    Math.random() * window.innerWidth + "px";

  particle.style.top =
    window.innerHeight + "px";

  particle.style.position =
    "fixed";

  particle.style.borderRadius =
    "50%";

  particle.style.background =
    "rgba(34,197,94,0.2)";

  particle.style.pointerEvents =
    "none";

  particle.style.zIndex = "-1";

  let duration =
    Math.random() * 5000 + 4000;

  particle.animate(
    [
      {
        transform: "translateY(0)",
        opacity: 1
      },
      {
        transform: "translateY(-120vh)",
        opacity: 0
      }
    ],
    {
      duration: duration
    }
  );

  setTimeout(() => {

    particle.remove();

  }, duration);

}

setInterval(createParticle, 500);

/* ===========================
   CONSOLE SIGNATURE
=========================== */

console.log(`
========================================
Portfolio Developed for
Shibin M Kuruvilla
MERN Stack Developer
Digital Marketer
Graphic Designer
========================================
`);