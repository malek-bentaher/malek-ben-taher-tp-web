const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const bookingForm = document.querySelector("#bookingForm");
const bookingMessage = document.querySelector("#bookingMessage");
const bookingDate = document.querySelector("#bookingDate");
bookingDate.min = new Date().toISOString().split("T")[0];

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#customerName").value.trim();
  const date = bookingDate.value;
  const people = Number(document.querySelector("#people").value);

  if (!name || !date || !Number.isInteger(people) || people < 1 || people > 12) {
    bookingMessage.textContent = "Veuillez remplir correctement tous les champs (1 à 12 personnes).";
    bookingMessage.className = "message error";
    return;
  }
  if (date < bookingDate.min) {
    bookingMessage.textContent = "Veuillez choisir une date à partir d’aujourd’hui.";
    bookingMessage.className = "message error";
    return;
  }
  bookingMessage.textContent = `Merci ${name} ! Votre demande pour ${people} personne(s) le ${date} est enregistrée dans cette démonstration.`;
  bookingMessage.className = "message success";
  bookingForm.reset();
  document.querySelector("#people").value = "2";
  bookingDate.min = new Date().toISOString().split("T")[0];
});
