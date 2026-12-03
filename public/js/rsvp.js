/*
========================================
GATHR - RSVP
========================================
Handles RSVP objects, attendance,
local storage, and RSVP cancellation.
*/

import { currentUser } from "./state.js";

/* ======================================
   RSVP STORAGE
====================================== */

const RSVP_STORAGE_KEY = "gathr-rsvps-v1";

let rsvps = JSON.parse(
    localStorage.getItem(RSVP_STORAGE_KEY) || "[]"
);

/* ======================================
   RSVP CLASS
====================================== */

export class RSVP {
    constructor(id, userId, eventId) {
        this.id = id;
        this.userId = userId;
        this.eventId = eventId;
        this.createdAt = new Date().toISOString();
    }
}

/* ======================================
   SAVE RSVPS
====================================== */

function saveRSVPs() {
    localStorage.setItem(
        RSVP_STORAGE_KEY,
        JSON.stringify(rsvps)
    );
}

/* ======================================
   CURRENT USER ID
====================================== */

function getUserId() {
    return currentUser?.id ?? currentUser?.username;
}

/* ======================================
   CHECK RSVP
====================================== */

export function hasRSVP(eventId) {
    const userId = getUserId();

    if (userId == null) return false;

    return rsvps.some(rsvp =>
        rsvp.userId === userId &&
        rsvp.eventId === eventId
    );
}

/* ======================================
   ATTENDANCE COUNT
====================================== */

export function getRSVPCount(eventId) {
    return rsvps.filter(rsvp =>
        rsvp.eventId === eventId
    ).length;
}

/* ======================================
   CREATE RSVP
====================================== */

export function createRSVP(event) {
    const userId = getUserId();

    if (userId == null) return false;

    if (hasRSVP(event.id)) {
        return false;
    }

    if (getRSVPCount(event.id) >= event.capacity) {
        alert("This event is full.");
        return false;
    }

    const rsvp = new RSVP(
        crypto.randomUUID(),
        userId,
        event.id
    );

    rsvps.push(rsvp);

    saveRSVPs();

    return true;
}

/* ======================================
   CANCEL RSVP
====================================== */

export function cancelRSVP(eventId) {
    const userId = getUserId();

    if (userId == null) return;

    rsvps = rsvps.filter(rsvp =>
        !(rsvp.userId === userId &&
          rsvp.eventId === eventId)
    );

    saveRSVPs();
}

/* ======================================
   GET USER RSVPS
====================================== */

export function getUserRSVPs() {
    const userId = getUserId();

    if (userId == null) return [];

    return rsvps.filter(rsvp =>
        rsvp.userId === userId
    );
}