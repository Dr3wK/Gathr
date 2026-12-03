/*
========================================
GATHR - MAIN APPLICATION
========================================
Initializes application functionality
and connects user interface elements.
*/

import { el } from "./utils.js";
import { showScreen, navigateTo } from "./navigation.js";
import { login, signup, logout, restoreSession } from "./auth.js";
import { showAccount, initializeAvatarPicker } from "./profile.js";
import {
    initializeEventSearch,
    initializeEventForm,
    displayEvents,
    displayRSVPEvents
} from "./events.js";

/* ======================================
   INITIALIZE APPLICATION
====================================== */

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

            const screenId = button.dataset.screen;

            navigateTo(screenId, showAccount);

            if (screenId === "event_screen") {
                displayEvents();
            }

            if (screenId === "rsvp_screen") {
                displayRSVPEvents();
            }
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

    // Event functionality.
    initializeEventSearch();
    initializeEventForm();

    // Restore existing session.
    if (!restoreSession()) {
        showScreen("login_screen");
    }

    // Display events and user RSVPs.
    displayEvents();
    displayRSVPEvents();

    console.log("Gathr initialized successfully.");
});