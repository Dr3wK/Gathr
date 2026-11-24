import { USERS_KEY } from "./config.js";
export function getUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    const users = stored ? JSON.parse(stored) : [];

    return Array.isArray(users) ? users : [];
  } catch (error) {
    console.error("Could not read users:", error);
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
