import { DEFAULT_AVATARS } from "./config.js";
import { currentUser, setCurrentUser } from "./state.js";
import { el, normalizeUsername } from "./utils.js";
import { getUsers, saveUsers } from "./storage.js";
import { showScreen } from "./navigation.js";
export function showAccount() {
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
export function avatarPath(name) {
  return `/assets/images/avatars/${name}.png`;
}

export function getSelectedAvatar() {
  if (!currentUser) {
    return "basketball";
  }

  // Prefer the avatar saved in the user account.
  const saved = currentUser.avatar;

  return DEFAULT_AVATARS.includes(saved)
    ? saved
    : "basketball";
}

export function selectAvatar(name) {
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
  setCurrentUser(users[index]);

  updateAvatar();
}

export function updateAvatar() {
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

export function initializeAvatarPicker() {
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
