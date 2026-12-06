export const contactDialog = () => `<dialog class="contact-dialog" id="kontakt" aria-labelledby="contact-title">
      <div class="dialog-layout">
        <button class="dialog-close" type="button" aria-label="Zamknij">
          ×
        </button>
        <div class="dialog-copy">
          <h2 id="contact-title" tabindex="-1">Umów demo</h2>
          <p>
            Odezwiemy się w ciągu jednego dnia roboczego i pokażemy Eatally na
            przykładzie Twojego cateringu.
          </p>
        </div>
        <form
          class="contact-form"
          action="https://api.web3forms.com/submit"
          method="POST"
        >
          <input
            type="hidden"
            name="access_key"
            value="a2a3d410-fde3-415e-b42c-b34c2f70ab68"
          /><input
            type="hidden"
            name="subject"
            value="Nowe demo Eatally"
          /><label>Imię<input name="name" required autocomplete="name" /></label
          ><label
            >Nazwa cateringu<input
              name="restaurant"
              required
              autocomplete="organization" /></label
          ><label
            >E-mail<input
              name="email"
              type="email"
              required
              autocomplete="email" /></label
          ><label
            ><span>Telefon <small>opcjonalnie</small></span
            ><input name="phone" type="tel" autocomplete="tel" /></label
          ><button class="button primary" type="submit">Umów demo</button>
          <p class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
    </dialog>`;
