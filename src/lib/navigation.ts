/** Smoothly scroll to an anchor target via MotionProvider's rankloop:scroll-to event. */
export function scrollToSection(href: string, focusInputId?: string) {
  window.dispatchEvent(new CustomEvent("rankloop:scroll-to", { detail: href }));

  if (focusInputId) {
    setTimeout(() => {
      const input = document.getElementById(focusInputId) as HTMLInputElement | null;
      input?.focus();
    }, 350);
  }
}
