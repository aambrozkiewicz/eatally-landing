const scrollBehavior = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";

document
  .querySelectorAll('a[href^="#"]:not([data-contact-modal]), [data-scroll-top], button[data-scroll-to]')
  .forEach((control) => {
    control.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const scrollTop = control.hasAttribute("data-scroll-top");
      const target = scrollTop
        ? document.querySelector("main")
        : document.getElementById(
            control.dataset.scrollTo ?? control.hash.slice(1),
          );

      if (!target) return;
      event.preventDefault();

      // Move keyboard focus along with the viewport, without changing the URL.
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.addEventListener("blur", () => target.removeAttribute("tabindex"), {
          once: true,
        });
      }
      target.focus({ preventScroll: true });

      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      } else {
        target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
    });
  });
