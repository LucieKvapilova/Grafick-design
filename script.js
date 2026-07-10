const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const year = document.querySelector("#year");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const project = data.get("project") || "Grafický projekt";
  const message = data.get("message");

  const recipient = "vas@email.cz";
  const subject = encodeURIComponent(`Poptávka: ${project}`);
  const body = encodeURIComponent(
    `Dobrý den,\n\n${message}\n\nJméno: ${name}\nE-mail: ${email}\nTyp projektu: ${project}`
  );

  status.textContent = "Otevírám e-mailovou aplikaci…";
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
