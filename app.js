const config = window.usedPartsCarConfig;
const form = document.querySelector("#quote-form");
const status = document.querySelector("#form-status");
const submit = form.querySelector("button[type=submit]");
const partNeeded = document.querySelector("#part-needed");
const vin = document.querySelector("#vin");
const quoteEndpoint = config.quoteEndpoint.trim();

document.querySelector("#year").max = new Date().getFullYear() + 2;

vin.addEventListener("input", () => {
  const normalized = vin.value.trim().toUpperCase();
  if (vin.value !== normalized) {
    vin.value = normalized;
  }
});

if (config.contactEmail) {
  const contact = document.querySelector("#contact-link");
  contact.href = "mailto:" + config.contactEmail;
  contact.textContent = config.contactEmail;
}

if (!quoteEndpoint) {
  status.textContent = "Demo mode. Quote requests are not sent.";
}

for (const button of document.querySelectorAll("[data-part]")) {
  button.addEventListener("click", () => {
    partNeeded.value = button.dataset.part;
    document.querySelector("#quote").scrollIntoView();
    partNeeded.focus({ preventScroll: true });
  });
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!quoteEndpoint) {
    status.textContent = "Form validated. The demo did not send your request.";
    return;
  }
  submit.disabled = true;
  status.textContent = "Sending your request…";
  try {
    const response = await fetch(quoteEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });
    if (!response.ok) {
      throw new Error("Quote service rejected the request");
    }
    form.reset();
    status.textContent = "Quote request sent. Thank you!";
  } catch {
    status.textContent = "We couldn’t confirm delivery. Your details are still here. Please try again.";
  } finally {
    submit.disabled = false;
  }
});

submit.disabled = false;
