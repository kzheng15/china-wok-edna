// Set enabled to false to hide the sign on every page.
const holidayNotice = {
  enabled: false,
  title: "Christmas Hours🎄",
  message: "We’ll be closed December 25 and 26, 2026. We will be open Sunday, December 27."
};

if (holidayNotice.enabled) {
  const notice = document.createElement("aside");
  notice.className = "holiday-notice";
  notice.setAttribute("aria-label", "Holiday announcement");
  const title = document.createElement("strong");
  title.textContent = holidayNotice.title;
  const message = document.createElement("span");
  message.textContent = holidayNotice.message;
  notice.append(title, message);
  document.querySelector(".site-header").after(notice);
}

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
