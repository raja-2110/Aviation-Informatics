// The static site has no email transport. Let the visitor review and send.
const contactFormElement = document.querySelector("#contactForm");
contactFormElement.noValidate = false;
contactFormElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = (id) => document.getElementById(id).value.trim();
  const body =
    value("message") + "\n\n" + value("name") + "\n" + value("email");
  document.querySelector("#success").textContent =
    "Send the draft in your email app. If it does not open, email support@aviationinformatics.com directly.";
  location.href =
    "mailto:support@aviationinformatics.com?subject=" +
    encodeURIComponent(value("subject")) +
    "&body=" +
    encodeURIComponent(body);
});
