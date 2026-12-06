const dialog = document.querySelector("#kontakt");
const contactTitle = dialog.querySelector("#contact-title");
const contactDescription = dialog.querySelector(".dialog-copy p");
const contactSubmit = dialog.querySelector('button[type="submit"]');
let contactSending = false;
document.querySelectorAll("[data-contact-modal]").forEach((el) =>
  el.addEventListener("click", (e) => {
    e.preventDefault();
    if (contactSending) return;
    const onboarding = el.dataset.contactKind === "onboarding";
    contactTitle.textContent = onboarding
      ? "Umów wdrożenie online"
      : "Umów demo";
    contactDescription.textContent = onboarding
      ? "Jedno spotkanie online w cenie abonamentu. Odezwiemy się, żeby ustalić termin i pomóc Ci uruchomić zamówienia w Twoim cateringu."
      : "Odezwiemy się w ciągu jednego dnia roboczego i pokażemy Eatally na przykładzie Twojego cateringu.";
    dialog.querySelector('[name="subject"]').value = onboarding
      ? "Spotkanie wdrożeniowe Eatally"
      : "Nowe demo Eatally";
    contactSubmit.disabled = false;
    contactSubmit.textContent = onboarding
      ? "Poproś o termin spotkania"
      : "Umów demo";
    dialog.querySelector(".form-status").textContent = "";
    dialog.showModal();
    window.analytics?.track("open_contact", {
      form: onboarding ? "onboarding" : "contact",
    });
    requestAnimationFrame(() =>
      dialog
        .querySelector("#contact-title")
        .focus({ preventScroll: true }),
    );
  }),
);
dialog
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
const form = dialog.querySelector("form");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = form.querySelector("button");
  const status = form.querySelector(".form-status");
  contactSending = true;
  button.disabled = true;
  button.textContent = "Wysyłanie…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error();
    form.reset();
    status.classList.remove("is-error");
    status.classList.add("is-success");
    status.textContent = "Dziękujemy. Odezwiemy się wkrótce.";
    button.textContent = "Wysłano ✓";
    window.analytics?.track("send_contact", { form: "contact" });
  } catch {
    status.classList.remove("is-success");
    status.classList.add("is-error");
    status.textContent =
      "Nie udało się wysłać. Napisz: eatally@ambrozkiewicz.com";
    button.disabled = false;
    button.textContent = "Spróbuj ponownie";
  } finally {
    contactSending = false;
  }
});
