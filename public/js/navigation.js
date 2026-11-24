import { el } from "./utils.js";
import { currentUser } from "./state.js";
export function showScreen(screenId) {
  const target = el(screenId);

  if (!target) {
    console.warn("Screen not found:", screenId);
    return;
  }

  document.querySelectorAll(".screen").forEach(screen => {
    screen.hidden = screen.id !== screenId;
  });

  const isAuthScreen = [
    "login_screen",
    "signup_screen"
  ].includes(screenId);

  const header = el("app_header");
  const bottomNav = el("bottom_nav");
  const app = document.querySelector(".app");

  if (header) {
    header.hidden = isAuthScreen;
  }

  if (bottomNav) {
    bottomNav.hidden = isAuthScreen;
  }

  if (app) {
    app.classList.toggle("has-navigation", !isAuthScreen);
  }

  // The active tab is determined by the visible screen.
  document.querySelectorAll(".nav-tab").forEach(button => {
    const isActive = button.dataset.screen === screenId;

    button.classList.toggle("active", isActive);

    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  window.scrollTo(0, 0);
}

export function navigateTo(screenId, showAccount) {
  if (!currentUser) {
    showScreen("login_screen");
    return;
  }

  if (screenId === "account_screen") {
    showAccount();
    return;
  }

  showScreen(screenId);
}
