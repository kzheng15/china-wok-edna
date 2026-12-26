const navButton = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const desktopLayout = window.matchMedia("(min-width: 48rem)");

function setNavigationOpen(open) {
  siteNav.hidden = !open;
  navButton.setAttribute("aria-expanded", String(open));
}

function updateNavigationLayout() {
  const focused = document.activeElement;
  navButton.hidden = desktopLayout.matches;
  setNavigationOpen(desktopLayout.matches);

  // Keep keyboard focus on a visible control when the layout changes.
  if (desktopLayout.matches && focused === navButton) {
    siteNav.querySelector("a").focus();
  } else if (!desktopLayout.matches && siteNav.contains(focused)) {
    navButton.focus();
  }
}

navButton.addEventListener("click", () => setNavigationOpen(siteNav.hidden));

siteNav.addEventListener("click", (event) => {
  if (!desktopLayout.matches && event.target.closest("a")) {
    setNavigationOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !navButton.hidden && !siteNav.hidden) {
    setNavigationOpen(false);
    navButton.focus();
  }
});

desktopLayout.addEventListener("change", updateNavigationLayout);
updateNavigationLayout();
