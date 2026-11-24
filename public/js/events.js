/*
========================================
GATHR - EVENTS
========================================
Handles event objects, creation, searching,
filtering, and cancellation.
*/

import { el } from "./utils.js";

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
   EVENT SEARCH
====================================== */

export function initializeEventSearch() {
    const search = el("event_search");

    if (!search) return;

    search.addEventListener("input", event => {
        const query = event.target.value.trim();

        console.log("Event search:", query);
    });
}

/* ======================================
   CREATE EVENT
====================================== */

// TODO

/* ======================================
   DISPLAY EVENTS
====================================== */

// TODO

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