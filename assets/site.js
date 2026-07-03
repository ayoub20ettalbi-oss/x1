// Remplacer par le numero WhatsApp officiel de l'hotel, sans + ni espaces.
const WHATSAPP_NUMBER = "212600000000";

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const roomSelect = document.querySelector("#roomType");
if (roomSelect) {
  const params = new URLSearchParams(window.location.search);
  const requestedRoom = params.get("chambre");
  if (requestedRoom) {
    roomSelect.value = requestedRoom;
  }
}

const bookingForm = document.querySelector("#bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(bookingForm);
    const message = [
      "Bonjour, je souhaite réserver à ibis Casablanca Abdelmoumen.",
      "",
      `Nom: ${data.get("name")}`,
      `Telephone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Non indiqué"}`,
      `Arrivée: ${data.get("arrival")}`,
      `Nuits: ${data.get("nights")}`,
      `Chambre: ${data.get("room")}`,
      `Voyageurs: ${data.get("guests")}`,
      `Message: ${data.get("message") || "Aucun message supplémentaire"}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
