<section id="event_screen" class="screen" hidden>

    <h2>Events</h2>

    <!-- CREATE EVENT BUTTON -->

    <button id="create_event_button" type="button" class="btn primary">
        <i data-lucide="plus"></i>
        Create Event
    </button>

    <!-- CREATE EVENT FORM -->

    <form id="create_event_form" hidden>

        <h3>Create Event</h3>

        <label for="event_title">Event Name</label>
        <input id="event_title" type="text" required>

        <label for="event_description">Description</label>
        <textarea id="event_description" required></textarea>

        <label for="event_category">Category</label>
        <select id="event_category" required>
            <option value="">Select Category</option>
            <option value="Sports">Sports</option>
            <option value="Social">Social</option>
            <option value="Academic">Academic</option>
            <option value="Faith">Faith</option>
            <option value="Other">Other</option>
        </select>

        <label for="event_date">Date</label>
        <input id="event_date" type="date" required>

        <label for="event_time">Time</label>
        <input id="event_time" type="time" required>

        <label for="event_location">Location</label>
        <input id="event_location" type="text" required>

        <label for="event_capacity">Capacity</label>
        <input id="event_capacity" type="number" min="1" required>

        <button type="submit" class="btn primary">
            Create Event
        </button>

        <button id="cancel_create_event" type="button" class="btn secondary">
            Cancel
        </button>

    </form>

    <!-- SEARCH EVENTS -->

    <div class="search-container">
        <i data-lucide="search"></i>
        <input id="event_search" type="search"
               aria-label="Search events"
               placeholder="Search events">
    </div>

    <!-- EVENT LIST -->

    <div id="event_list" class="empty-state">
        <p>No events yet.</p>
    </div>

</section>