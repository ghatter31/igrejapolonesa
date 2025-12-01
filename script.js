// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const nav = document.querySelector(".nav")

mobileMenuBtn.addEventListener("click", () => {
  nav.classList.toggle("active")
})

// Smooth scroll for scroll indicator
const scrollIndicator = document.querySelector(".scroll-indicator")

scrollIndicator.addEventListener("click", () => {
  const quoteSection = document.querySelector(".quote-section")
  quoteSection.scrollIntoView({ behavior: "smooth" })
})

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) {
    nav.classList.remove("active")
  }
})

// Parallax effect on hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")

  if (hero) {
    hero.style.backgroundPositionY = scrolled * 0.5 + "px"
  }
})
