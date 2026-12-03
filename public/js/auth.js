/*
========================================
GATHR - AUTHENTICATION
========================================
Handles login, signup, session restoration,
and logout.
*/

import { SESSION_KEY } from "./config.js";
import { setCurrentUser } from "./state.js";
import { el, showError, normalizeUsername } from "./utils.js";
import { getUsers, saveUsers } from "./storage.js";
import { showScreen } from "./navigation.js";
import { updateAvatar } from "./profile.js";
import { displayEvents, displayRSVPEvents } from "./events.js";

/* ======================================
   LOGIN
====================================== */

export function login(event) {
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

    setCurrentUser(user);

    // Temporary demo session.
    sessionStorage.setItem(
        SESSION_KEY,
        user.username
    );

    updateAvatar();

    // Refresh event and RSVP information.
    displayEvents();
    displayRSVPEvents();

    showScreen("event_screen");
}

/* ======================================
   SIGNUP
====================================== */

export function signup(event) {
    event.preventDefault();

    showError("signup_error", "");

    const name = el("signup_name_input").value.trim();
    const username = el("signup_username_input").value.trim();
    const email = el("signup_email_input").value.trim();
    const password = el("signup_password_input").value;

    if (!name || !username || !email || !password) {
        showError(
            "signup_error",
            "Please complete all fields."
        );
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
        password, // DEMO ONLY
        avatar: "basketball"
    };

    users.push(newUser);
    saveUsers(users);

    setCurrentUser(newUser);

    sessionStorage.setItem(
        SESSION_KEY,
        newUser.username
    );

    el("signup_form").reset();

    updateAvatar();

    // Refresh event and RSVP information.
    displayEvents();
    displayRSVPEvents();

    showScreen("event_screen");
}

/* ======================================
   RESTORE SESSION
====================================== */

export function restoreSession() {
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

    setCurrentUser(user);

    updateAvatar();

    // Restore event and RSVP information.
    displayEvents();
    displayRSVPEvents();

    showScreen("event_screen");

    return true;
}

/* ======================================
   LOGOUT
====================================== */

export function logout() {
    setCurrentUser(null);

    sessionStorage.removeItem(SESSION_KEY);

    el("login_form").reset();

    showError("login_error", "");
    showError("signup_error", "");

    // Reset unfinished event creation.
    const eventForm = el("create_event_form");
    const createButton = el("create_event_button");

    if (eventForm) {
        eventForm.reset();
        eventForm.hidden = true;
    }

    if (createButton) {
        createButton.hidden = false;
    }

    updateAvatar();

    // Clear user-specific RSVP information.
    displayEvents();
    displayRSVPEvents();

    showScreen("login_screen");
}