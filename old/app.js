
/*
========================================
GATHR - MAIN JAVASCRIPT
========================================

Author: Drew Koning
Date: 11/20/2026
Senior Practicum 
Mount Vernon Nazarene University

php -S localhost:8000 -t public

Implemented:
- Screen navigation
- *User registration
- User login
- *Account information
- Logout
- Temporary storage: localStorage

TODO:
- Future backend: PHP + MySQL
- Post events
- Search events
- Filter events
- Group shout
- DMs
- RSVPs
- Cancel Events
- Remove RSVPs
========================================
*/


"use strict";

const USERS_KEY = "gathr-demo-users-v1";
const SESSION_KEY = "gathr-demo-session-v1";

const DEFAULT_AVATARS = [
  "basketball",
  "volleyball",
  "football",
  "baseball",
  "soccerball",
  "tennisball",
  "golfball",
  "hockeypuck",
  "lacrosse"
];

let currentUser = null;

/* ======================================
   HELPERS
====================================== */

function el(id) {
  return document.getElementById(id);
}

function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    const users = stored ? JSON.parse(stored) : [];

    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error("Could not read users:", error);
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function showError(elementId, message) {
  const element = el(elementId);
  if (!element) return;

  element.textContent = message;
  element.hidden = !message;
}

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

/* ======================================
   NAVIGATION
====================================== */

function showScreen(screenId) {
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

function navigateTo(screenId) {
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

/* ======================================
   LOGIN
====================================== */

function login(event) {
  event.preventDefault();

  showError("login_error", "");

  const username = el("username_input").value.trim();
  const password = el("password_input").value;

  const users = getUsers();

  const user = users.find(account =>
    normalizeUsername(account.username) ===
      normalizeUsername(username) &&
    account.password === password
  );

  if (!user) {
    showError(
      "login_error",
      "Incorrect username or password."
    );
    return;
  }

  currentUser = user;

  // Temporary demo session, not a secure authentication session.
  sessionStorage.setItem(
    SESSION_KEY,
    user.username
  );

  updateAvatar();
  showScreen("event_screen");
}

/* ======================================
   SIGN UP
====================================== */

function signup(event) {
  event.preventDefault();

  showError("signup_error", "");

  const name = el("signup_name_input").value.trim();
  const username = el("signup_username_input").value.trim();
  const email = el("signup_email_input").value.trim();
  const password = el("signup_password_input").value;

  if (!name || !username || !email || !password) {
    showError("signup_error", "Please complete all fields.");
    return;
  }

  if (password.length < 6) {
    showError(
      "signup_error",
      "Password must contain at least 6 characters."
    );
    return;
  }

  const users = getUsers();

  const usernameExists = users.some(user =>
    normalizeUsername(user.username) ===
    normalizeUsername(username)
  );

  if (usernameExists) {
    showError(
      "signup_error",
      "That username is already taken."
    );
    return;
  }

  const emailExists = users.some(user =>
    user.email.toLowerCase() === email.toLowerCase()
  );

  if (emailExists) {
    showError(
      "signup_error",
      "An account with that email already exists."
    );
    return;
  }

  const newUser = {
    name,
    username,
    email,
    password, // DEMO ONLY - never use real passwords here
    avatar: "basketball"
  };

  users.push(newUser);
  saveUsers(users);

  currentUser = newUser;

  sessionStorage.setItem(
    SESSION_KEY,
    newUser.username
  );

  el("signup_form").reset();

  updateAvatar();
  showScreen("event_screen");
}

/* ======================================
   SESSION RESTORATION
====================================== */

function restoreSession() {
  const username = sessionStorage.getItem(SESSION_KEY);

  if (!username) {
    return false;
  }

  const user = getUsers().find(account =>
    normalizeUsername(account.username) ===
    normalizeUsername(username)
  );

  if (!user) {
    sessionStorage.removeItem(SESSION_KEY);
    return false;
  }

  currentUser = user;

  updateAvatar();
  showScreen("event_screen");

  return true;
}

/* ======================================
   LOGOUT
====================================== */

function logout() {
  currentUser = null;

  sessionStorage.removeItem(SESSION_KEY);

  el("login_form").reset();

  showError("login_error", "");
  showError("signup_error", "");

  updateAvatar();
  showScreen("login_screen");
}

/* ======================================
   PROFILE
====================================== */

function showAccount() {
  if (!currentUser) {
    showScreen("login_screen");
    return;
  }

  el("account_name").textContent =
    currentUser.name || "Gathr User";

  el("account_username").textContent =
    `@${currentUser.username}`;

  el("account_email").textContent =
    currentUser.email || "";

  updateAvatar();
  showScreen("account_screen");
}

/* ======================================
   DEFAULT AVATARS
====================================== */

function avatarPath(name) {
  return `/assets/images/avatars/${name}.png`;
}

function getSelectedAvatar() {
  if (!currentUser) {
    return "basketball";
  }

  // Prefer the avatar saved in the user account.
  const saved = currentUser.avatar;

  return DEFAULT_AVATARS.includes(saved)
    ? saved
    : "basketball";
}

function selectAvatar(name) {
  if (!currentUser) return;
  if (!DEFAULT_AVATARS.includes(name)) return;

  const users = getUsers();

  const index = users.findIndex(user =>
    normalizeUsername(user.username) ===
    normalizeUsername(currentUser.username)
  );

  if (index === -1) return;

  users[index].avatar = name;

  saveUsers(users);

  // Keep the current user in sync.
  currentUser = users[index];

  updateAvatar();
}

function updateAvatar() {
  const selected = getSelectedAvatar();
  const path = avatarPath(selected);

  const headerAvatar = el("header_avatar");
  const accountAvatar = el("account_avatar");

  if (headerAvatar) {
    headerAvatar.src = path;
  }

  if (accountAvatar) {
    accountAvatar.src = path;
  }

  document.querySelectorAll(".avatar-option").forEach(button => {
    const isSelected =
      button.dataset.avatar === selected;

    button.classList.toggle("selected", isSelected);

    button.setAttribute(
      "aria-pressed",
      String(isSelected)
    );
  });
}

function initializeAvatarPicker() {
  const picker = el("avatar_picker");

  if (!picker) return;

  picker.innerHTML = "";

  DEFAULT_AVATARS.forEach(name => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "avatar-option";
    button.dataset.avatar = name;

    button.setAttribute(
      "aria-label",
      `Select ${name} avatar`
    );

    const img = document.createElement("img");

    img.src = avatarPath(name);
    img.alt = `${name} profile picture`;
    img.loading = "lazy";

    button.appendChild(img);

    button.addEventListener("click", () => {
      selectAvatar(name);
    });

    picker.appendChild(button);
  });

  updateAvatar();
}

/* ======================================
   EVENT SEARCH - PLACEHOLDER
====================================== */

function initializeEventSearch() {
  const search = el("event_search");

  if (!search) return;

  search.addEventListener("input", event => {
    const query = event.target.value.trim();

    // Event filtering will be implemented
    // when event data is available.
    console.log("Event search:", query);
  });
}

/* ======================================
   INITIALIZE GATHR
====================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons.
  if (window.lucide) {
    lucide.createIcons();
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
      navigateTo(button.dataset.screen);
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