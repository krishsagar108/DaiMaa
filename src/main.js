const services = [
  { name: "Elderly care", description: "Everyday companionship", icon: "7b1cd.svg" },
  { name: "Babysitters & nannies", description: "Little ones, in good hands", icon: "9a1d2.svg" },
  { name: "Maids", description: "A helping hand at home", icon: "773a8.svg" },
  { name: "Cleaning helpers", description: "A fresh start, every day", icon: "4e1ad.svg" },
  { name: "Cooks", description: "Comfort in every meal", icon: "24af8.svg" },
  { name: "Non-medical attendants", description: "Support for daily routines", icon: "8a71c.svg" },
];

const servicesGrid = document.querySelector("#services-grid");
const searchInput = document.querySelector("#search-input");
const emptyState = document.querySelector("#empty-state");
let selectedService = "";

function renderServices() {
  const term = searchInput.value.trim().toLowerCase();
  const matches = services.filter((service) => service.name.toLowerCase().includes(term));
  servicesGrid.replaceChildren(
    ...matches.map((service) => {
      const button = document.createElement("button");
      button.className = `service-card${selectedService === service.name ? " selected" : ""}`;
      button.innerHTML = `<span class="service-icon"><img src="/assets/${service.icon}" alt="" /></span><strong>${service.name}</strong><small>${service.description}</small>`;
      button.addEventListener("click", () => {
        selectedService = service.name;
        renderServices();
      });
      return button;
    }),
  );
  emptyState.hidden = matches.length > 0 || !term;
  emptyState.textContent = `No services match “${searchInput.value}”. Try a broader search.`;
  return matches;
}

function toggleMenu(button, menu) {
  const willOpen = menu.hidden;
  document.querySelectorAll(".dropdown").forEach((dropdown) => (dropdown.hidden = true));
  document
    .querySelectorAll("[aria-expanded]")
    .forEach((control) => control.setAttribute("aria-expanded", "false"));
  menu.hidden = !willOpen;
  button.setAttribute("aria-expanded", String(willOpen));
}

document.querySelector("#account-button").addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMenu(event.currentTarget, document.querySelector("#account-menu"));
});
document.querySelector("#location-button").addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMenu(event.currentTarget, document.querySelector("#location-menu"));
});
document.querySelectorAll("#location-menu button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".location-label").textContent = button.textContent;
    document.querySelector("#location-menu").hidden = true;
    document.querySelector("#location-button").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu-wrap")) {
    document.querySelectorAll(".dropdown").forEach((menu) => (menu.hidden = true));
    document
      .querySelectorAll("[aria-expanded]")
      .forEach((button) => button.setAttribute("aria-expanded", "false"));
  }
});
document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (button.dataset.nav === "Find care")
      document.querySelector("#services").scrollIntoView({ behavior: "smooth" });
    if (button.dataset.nav === "Bookings")
      document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
  });
});
document.querySelector("#home-button").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  document
    .querySelectorAll(".nav-item")
    .forEach((item) => item.classList.toggle("active", item.dataset.nav === "Home"));
});
searchInput.addEventListener("input", renderServices);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const matches = renderServices();
  if (matches[0]) selectedService = matches[0].name;
  renderServices();
  document.querySelector("#services").scrollIntoView({ behavior: "smooth", block: "center" });
});
document.querySelector("#explore-all").addEventListener("click", () => {
  searchInput.value = "";
  renderServices();
});
document.querySelector("#story-card").addEventListener("click", () => {
  selectedService = "Elderly care";
  renderServices();
  document.querySelector("#services").scrollIntoView({ behavior: "smooth", block: "center" });
});
document.querySelector("#manage-booking").addEventListener("click", (event) => {
  const menu = document.querySelector("#booking-menu");
  menu.hidden = !menu.hidden;
  event.currentTarget.textContent = menu.hidden ? "Manage booking" : "Close details";
});

renderServices();
