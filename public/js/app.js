import { el } from "./utils.js";
import { showScreen, navigateTo } from "./navigation.js";
import { login, signup, logout, restoreSession } from "./auth.js";
import { showAccount, initializeAvatarPicker } from "./profile.js";
import { initializeEventSearch } from "./events.js";
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons.
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Login and signup forms.
  el("login_form").addEventListener("submit", login);
  el("signup_form").addEventListener("submit", signup);

  // Authentication screen navigation.
  el("signup_navigation_button").addEventListener(
    "click",
    () => showScreen("signup_screen")
  );

  el("back_login_button").addEventListener(
    "click",
    () => showScreen("login_screen")
  );

  // Bottom navigation.
  document.querySelectorAll(".nav-tab").forEach(button => {
    button.addEventListener("click", () => {
      navigateTo(button.dataset.screen, showAccount);
    });
  });

  // Top-right profile button.
  el("profile_button").addEventListener(
    "click",
    showAccount
  );

  // Logout.
  el("account_logout_button").addEventListener(
    "click",
    logout
  );

  // Avatar selection.
  initializeAvatarPicker();

  // Search placeholder.
  initializeEventSearch();

  // Restore a demo session if one exists.
  if (!restoreSession()) {
    showScreen("login_screen");
  }

  console.log("Gathr initialized successfully.");
});
