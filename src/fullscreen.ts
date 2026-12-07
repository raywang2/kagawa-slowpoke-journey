import { onLangChange, t } from "./i18n";

/** Native fullscreen with a viewport fallback for browsers that cannot enter it. */
export function installFullscreen(
  card: HTMLElement,
  button: HTMLButtonElement,
  onResize: () => void,
) {
  let fallback = false;
  let active = false;
  const originalRole = card.getAttribute("role");

  function syncLabel() {
    const mapText = t().map;
    button.textContent = active ? mapText.exitFullscreen : mapText.fullscreen;
  }

  function sync() {
    const next = fallback || document.fullscreenElement === card;
    if (next === active) return;
    active = next;
    card.classList.toggle("is-fullscreen", active);
    document.body.classList.toggle("map-fullscreen-open", active);
    syncLabel();
    button.setAttribute("aria-pressed", String(active));
    if (active) {
      card.setAttribute("role", "dialog");
      card.setAttribute("aria-modal", "true");
    } else {
      if (originalRole) card.setAttribute("role", originalRole);
      else card.removeAttribute("role");
      card.removeAttribute("aria-modal");
    }
    button.focus({ preventScroll: true });
    requestAnimationFrame(onResize);
  }

  async function toggle() {
    button.disabled = true;
    try {
      if (document.fullscreenElement === card) {
        await document.exitFullscreen();
      } else if (fallback) {
        fallback = false;
      } else {
        if (
          document.fullscreenEnabled &&
          typeof card.requestFullscreen === "function"
        ) {
          try {
            await card.requestFullscreen();
            sync();
            return;
          } catch {
            // Rejected native requests can still use the viewport mode.
          }
        }
        fallback = true;
      }
    } catch {
      // If exiting is rejected, keep the button aligned with the actual state.
    } finally {
      sync();
      button.disabled = false;
    }
  }

  function keydown(event: KeyboardEvent) {
    if (!active) return;
    if (event.key === "Escape" && fallback) {
      event.preventDefault();
      fallback = false;
      sync();
    } else if (event.key === "Tab" && fallback) {
      const controls = [
        ...card.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]',
        ),
      ].filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      if (!first || !last) return;
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !card.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !card.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  button.addEventListener("click", toggle);
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("keydown", keydown);
  const offLang = onLangChange(syncLabel);

  return () => {
    offLang();
    button.removeEventListener("click", toggle);
    document.removeEventListener("fullscreenchange", sync);
    document.removeEventListener("keydown", keydown);
    fallback = false;
    if (document.fullscreenElement === card)
      void document.exitFullscreen().catch(() => {});
    card.classList.remove("is-fullscreen");
    document.body.classList.remove("map-fullscreen-open");
  };
}
