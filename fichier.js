// Année auto dans le footer
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Menu burger (mobile)
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Effet hover doux sur les projets (JS pour montrer l’usage du DOM)
document.querySelectorAll(".project").forEach(card => {
  card.addEventListener("mouseenter", () => card.style.boxShadow = "0 12px 22px rgba(0,0,0,0.35)");
  card.addEventListener("mouseleave", () => card.style.boxShadow = "");
});

// Validation du formulaire de contact
const form = document.getElementById("contactForm");
if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Reset messages
    [nameError, emailError, messageError, formSuccess].forEach(el => { if (el) el.textContent = ""; });

    let valid = true;

    // Nom
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      nameError.textContent = "Le nom doit contenir au moins 2 caractères.";
      valid = false;
    }

    // Email
    if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Veuillez entrer une adresse email valide.";
      valid = false;
    }

    // Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      messageError.textContent = "Votre message doit contenir au moins 10 caractères.";
      valid = false;
    }

    if (valid) {
      // Simulation d’envoi (sans backend)
      formSuccess.textContent = "Merci ! Votre message a été bien pris en compte.";
      form.reset();

      // Optionnel: afficher un toast simple
      alert("Message envoyé (simulation). Intégrez un backend plus tard si nécessaire.");
    }
  });
}