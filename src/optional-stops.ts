const OPTIONAL_STORAGE_KEY = "kagawa-show-optional";

export interface OptionalStopsStore {
  isShown: () => boolean;
  set: (next: boolean) => void;
  subscribe: (listener: (shown: boolean) => void) => () => void;
}

function readInitialState(): boolean {
  try {
    return localStorage.getItem(OPTIONAL_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export function createOptionalStopsStore(
  toggles: HTMLInputElement[],
): OptionalStopsStore {
  let shown = readInitialState();
  const listeners = new Set<(next: boolean) => void>();

  function syncDom() {
    document.body.classList.toggle("hide-optional", !shown);
    for (const input of toggles) {
      input.checked = shown;
    }
  }

  function set(next: boolean) {
    if (shown === next) {
      syncDom();
      return;
    }
    shown = next;
    syncDom();
    try {
      localStorage.setItem(OPTIONAL_STORAGE_KEY, String(shown));
    } catch {
      // Ignore storage errors.
    }
    for (const listener of listeners) {
      listener(shown);
    }
  }

  syncDom();

  for (const input of toggles) {
    input.addEventListener("change", () => set(input.checked));
  }

  return {
    isShown: () => shown,
    set,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
