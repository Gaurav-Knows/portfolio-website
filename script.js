const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Message sent successfully!");

  contactForm.reset();
});