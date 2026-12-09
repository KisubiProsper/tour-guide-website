const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Tour cards preselect the relevant experience in the enquiry form.
document.querySelectorAll("[data-tour]").forEach(link => {
  link.addEventListener("click", () => {
    const tourSelect = document.querySelector("#tour");
    const requestedTour = link.dataset.tour;
    const matchingOption = [...tourSelect.options].find(option => option.text === requestedTour);
    if (matchingOption) tourSelect.value = matchingOption.value;
  });
});

// The form creates a WhatsApp enquiry. It does not store information or take payment.
document.querySelector("#bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const details = [
    "Hello Austral Africa Tours! I would like to enquire about a tour.",
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Number of travellers: ${data.get("guests")}`,
    `Tour: ${data.get("tour")}`,
    data.get("date") ? `Preferred date: ${data.get("date")}` : "",
    data.get("message") ? `Additional details: ${data.get("message")}` : ""
  ].filter(Boolean).join("\n");

  const whatsappUrl = `https://wa.me/27680966330?text=${encodeURIComponent(details)}`;
  document.querySelector("#formFeedback").textContent = "Opening WhatsApp with your enquiry details…";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
