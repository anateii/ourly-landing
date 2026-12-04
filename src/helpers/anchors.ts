// Keeps "#pricing", "#how" etc. out of the address bar.
//
// Clicking an in-page link ("#pricing", or "/#pricing" while already on that
// page) scrolls to the section without adding the hash to the URL. Smooth
// scrolling still comes from `scroll-behavior` in index.css, so "Reduce motion"
// is respected. Arriving from another page with a hash (e.g. /#pricing from a
// legal page) still scrolls there, then the hash is tidied away.

function cleanUrl() {
  history.replaceState(history.state, "", window.location.pathname + window.location.search);
}

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView();
  // Move keyboard focus to the section too, as a normal hash link would
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  return true;
}

export function setUpAnchorLinks() {
  document.addEventListener("click", (event) => {
    // Leave modified clicks alone (open in new tab, etc.)
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = (event.target as Element).closest?.("a[href*='#']");
    if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;

    const url = new URL(link.href);
    const samePage = url.origin === location.origin && url.pathname === location.pathname;
    if (!samePage || !url.hash) return;

    if (scrollToSection(decodeURIComponent(url.hash.slice(1)))) {
      event.preventDefault();
    }
  });

  if (location.hash) {
    // The sections are rendered by React, so scroll once the page has loaded
    const id = decodeURIComponent(location.hash.slice(1));
    window.addEventListener(
      "load",
      () => {
        scrollToSection(id);
        cleanUrl();
      },
      { once: true },
    );
  }
}
