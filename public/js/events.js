/*
========================================
GATHR - EVENTS
========================================
Handles event objects, creation, storage,
displaying, searching, and cancellation.
*/

import { el } from "./utils.js";
import { currentUser } from "./state.js";
import {
    hasRSVP,
    getRSVPCount,
    createRSVP,
    cancelRSVP,
    getUserRSVPs
} from "./rsvp.js";

/* ======================================
   EVENT STORAGE
====================================== */

const EVENT_STORAGE_KEY = "gathr-events-v1";

let events = [];

/* ======================================
   EVENT CLASS
====================================== */

export class Event {
    constructor(id, hostId, title, description,
                category, date, time, location, capacity) {

        this.id = id;
        this.hostId = hostId;
        this.title = title;
        this.description = description;
        this.category = category;
        this.date = date;
        this.time = time;
        this.location = location;
        this.capacity = capacity;
        this.status = "active";
    }

    cancel() {
        this.status = "cancelled";
    }

    isActive() {
        return this.status === "active";
    }
}

/* ======================================
   SAVE EVENTS
====================================== */

function saveEvents() {
    localStorage.setItem(
        EVENT_STORAGE_KEY,
        JSON.stringify(events)
    );
}

/* ======================================
   LOAD EVENTS
====================================== */

function loadEvents() {
    const storedEvents = localStorage.getItem(
        EVENT_STORAGE_KEY
    );

    if (!storedEvents) {
        events = [];
        return;
    }

    const eventData = JSON.parse(storedEvents);

    events = eventData.map(data => {
        const event = new Event(
            data.id,
            data.hostId,
            data.title,
            data.description,
            data.category,
            data.date,
            data.time,
            data.location,
            data.capacity
        );

        event.status = data.status;

        return event;
    });
}

/* ======================================
   EVENT SEARCH
====================================== */

export function initializeEventSearch() {

    // TODO: Implement event search.
}

/* ======================================
   CREATE EVENT FORM
====================================== */

export function initializeEventForm() {
    const form = el("create_event_form");
    const createButton = el("create_event_button");
    const cancelButton = el("cancel_create_event");

    if (!form || !createButton || !cancelButton) {
        console.warn("Event form elements not found.");
        return;
    }

    // Open form.
    createButton.addEventListener("click", () => {
        form.hidden = false;
        createButton.hidden = true;
    });

    // Close form.
    cancelButton.addEventListener("click", () => {
        form.reset();
        form.hidden = true;
        createButton.hidden = false;
    });

    // Submit form.
    form.addEventListener("submit", event => {
        event.preventDefault();

        if (createEvent()) {
            form.reset();
            form.hidden = true;
            createButton.hidden = false;
        }
    });

    // Load and display existing events.
    loadEvents();
    displayEvents();
}

/* ======================================
   CREATE EVENT
====================================== */

function createEvent() {

    if (!currentUser) {
        alert("You must be logged in to create an event.");
        return false;
    }

    const event = new Event(
        crypto.randomUUID(),
        currentUser.id ?? currentUser.username,
        el("event_title").value.trim(),
        el("event_description").value.trim(),
        el("event_category").value,
        el("event_date").value,
        el("event_time").value,
        el("event_location").value.trim(),
        Number(el("event_capacity").value)
    );

    // Add event to the array.
    events.push(event);

    // Save events locally.
    saveEvents();

    // Update the Events and RSVP screens.
    displayEvents();
    displayRSVPEvents();

    console.log("Event created:", event);

    return true;
}

/* ======================================
   DISPLAY EVENTS
====================================== */

export function displayEvents() {
    const eventList = el("event_list");

    if (!eventList) return;

    eventList.replaceChildren();

    if (events.length === 0) {
        eventList.classList.add("empty-state");

        const message = document.createElement("p");
        message.textContent = "No events yet.";

        eventList.appendChild(message);

        return;
    }

    eventList.classList.remove("empty-state");

    events.forEach(event => {
        eventList.appendChild(createEventCard(event));
    });
}

/* ======================================
   CREATE EVENT CARD
====================================== */

function createEventCard(event) {

    const card = document.createElement("div");
    card.className = "event-card";

    const title = document.createElement("h3");
    title.textContent = event.title;

    const category = document.createElement("p");
    category.textContent = event.category;

    const description = document.createElement("p");
    description.textContent = event.description;

    const date = document.createElement("p");
    date.textContent = "Date: " + event.date;

    const time = document.createElement("p");
    time.textContent = "Time: " + event.time;

    const location = document.createElement("p");
    location.textContent = "Location: " + event.location;

    // Attendance information.
    const attendance = document.createElement("p");

    const count = getRSVPCount(event.id);

    attendance.textContent =
        "Attending: " + count + "/" + event.capacity;

    // RSVP button.
    const rsvpButton = document.createElement("button");

    rsvpButton.type = "button";

    if (hasRSVP(event.id)) {

        rsvpButton.textContent = "Cancel RSVP";
        rsvpButton.className = "btn secondary";

    } else if (count >= event.capacity) {

        rsvpButton.textContent = "Event Full";
        rsvpButton.disabled = true;

    } else {

        rsvpButton.textContent = "RSVP";
        rsvpButton.className = "btn primary";
    }

    // RSVP button functionality.
    rsvpButton.addEventListener("click", () => {

        if (hasRSVP(event.id)) {
            cancelRSVP(event.id);
        } else {
            createRSVP(event);
        }

        displayEvents();
        displayRSVPEvents();
    });

    card.append(
        title,
        category,
        description,
        date,
        time,
        location,
        attendance,
        rsvpButton
    );

    return card;
}

/* ======================================
   DISPLAY RSVP EVENTS
====================================== */

export function displayRSVPEvents() {
    const rsvpList = el("rsvp_list");

    if (!rsvpList) return;

    rsvpList.replaceChildren();

    const userRSVPs = getUserRSVPs();

    const joinedEvents = events.filter(event =>
        userRSVPs.some(rsvp =>
            rsvp.eventId === event.id
        )
    );

    if (joinedEvents.length === 0) {

        rsvpList.classList.add("empty-state");

        const message = document.createElement("p");

        message.textContent = "No RSVPs yet.";

        rsvpList.appendChild(message);

        return;
    }

    rsvpList.classList.remove("empty-state");

    joinedEvents.forEach(event => {
        rsvpList.appendChild(createEventCard(event));
    });
}

/* ======================================
   FILTER EVENTS
====================================== */

// TODO

/* ======================================
   EDIT EVENT
====================================== */

// TODO

/* ======================================
   CANCEL EVENT
====================================== */

// TODO