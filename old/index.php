
<?php
// Gathr frontend prototype.
// PHP authentication and database integration will be added later.

/*
Author: Drew Koning
Date: 11/18/2026
Senior Practicum 
Mount Vernon Nazarene University
*/
// <link rel="stylesheet" href="/assets/css/style.css">
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#6A8E7F">
  <title>Gathr</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="/assets/css/prototype_style.css">

  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js" defer></script>
  <script type="module" src="/js/app.js"></script>
</head>

<body>
  <div class="app">

    <!-- Shared header: hidden on authentication screens -->
    <header id="app_header" class="gathr-header" hidden>
      <div class="brand">
        <h1>Gathr</h1>
      </div>

      <button
        id="profile_button"
        class="profile-button"
        type="button"
        aria-label="Open profile"
      >
        <img
          id="header_avatar"
          src="/assets/images/avatars/basketball.png"
          alt="Your profile avatar"
        >
      </button>
    </header>

    <main id="main_content">

      <!-- LOGIN -->
      <section id="login_screen" class="screen auth-screen">
        <div class="auth-header">
          <div class="brand-mark">
            <i data-lucide="users-round"></i>
          </div>
          <h1>Gathr</h1>
          <p>Bring people together.</p>
        </div>

        <div class="auth-content">
          <h2>Welcome Back</h2>
          <p class="muted">Log in to discover what's happening.</p>

          <form id="login_form">
            <label for="username_input">Username</label>
            <input
              id="username_input"
              type="text"
              autocomplete="username"
              required
              placeholder="Enter your username"
            >

            <label for="password_input">Password</label>
            <input
              id="password_input"
              type="password"
              autocomplete="current-password"
              required
              placeholder="Enter your password"
            >

            <p id="login_error" class="form-error" role="alert" hidden></p>

            <button id="login_button" class="btn primary" type="submit">
              Log In
            </button>
          </form>

          <p class="auth-switch">
            Don't have an account?
            <button id="signup_navigation_button" class="text-button" type="button">
              Create Account
            </button>
          </p>
        </div>
      </section>

      <!-- SIGN UP -->
      <section id="signup_screen" class="screen auth-screen" hidden>
        <div class="auth-header">
          <div class="brand-mark">
            <i data-lucide="user-round-plus"></i>
          </div>
          <h1>Join Gathr</h1>
          <p>Find your people. Make memories.</p>
        </div>

        <div class="auth-content">
          <h2>Create Account</h2>
          <p class="muted">Get started with your Gathr profile.</p>

          <form id="signup_form">
            <label for="signup_name_input">Full Name</label>
            <input id="signup_name_input" type="text" required
              autocomplete="name" placeholder="Full name">

            <label for="signup_username_input">Username</label>
            <input id="signup_username_input" type="text" required
              autocomplete="username" placeholder="Username">

            <label for="signup_email_input">Email</label>
            <input id="signup_email_input" type="email" required
              autocomplete="email" placeholder="Email address">

            <label for="signup_password_input">Password</label>
            <input id="signup_password_input" type="password"
              minlength="6" required autocomplete="new-password"
              placeholder="At least 6 characters">

            <p id="signup_error" class="form-error" role="alert" hidden></p>

            <button id="signup_new_account_button" class="btn primary" type="submit">
              Create Account
            </button>
          </form>

          <p class="auth-switch">
            Already have an account?
            <button id="back_login_button" class="text-button" type="button">
              Log In
            </button>
          </p>
        </div>
      </section>

      <!-- EXPLORE -->
      <section id="event_screen" class="screen page-screen" hidden>
        <div class="page-heading">
          <span class="eyebrow">DISCOVER</span>
          <h2>Explore Events</h2>
          <p>Find something happening in your community.</p>
        </div>

        <div class="search-container">
          <i data-lucide="search"></i>
          <input
            id="event_search"
            type="search"
            placeholder="Search events..."
            aria-label="Search events"
          >
        </div>

        <div class="section-heading">
          <h3>Upcoming Events</h3>
        </div>

        <div id="events_container" class="events-container">
          <div class="empty-state">
            <i data-lucide="calendar-search"></i>
            <h3>Nothing here yet</h3>
            <p>Events will appear here once event creation is connected.</p>
          </div>
        </div>
      </section>

      <!-- HOST -->
      <section id="host_screen" class="screen page-screen" hidden>
        <div class="page-heading">
          <span class="eyebrow">BRING PEOPLE TOGETHER</span>
          <h2>Host an Event</h2>
          <p>Create an experience worth sharing.</p>
        </div>

        <div class="content-card">
          <div class="feature-icon">
            <i data-lucide="calendar-plus"></i>
          </div>
          <h3>Start Hosting</h3>
          <p>You'll be able to create events, invite people, and manage RSVPs here.</p>
          <button class="btn primary" type="button" disabled>
            Event Creation Coming Soon
          </button>
        </div>
      </section>

      <!-- MESSAGES -->
      <section id="messages_screen" class="screen page-screen" hidden>
        <div class="page-heading">
          <span class="eyebrow">CONNECT</span>
          <h2>Messages</h2>
          <p>Stay connected with your community.</p>
        </div>

        <div class="empty-state">
          <i data-lucide="messages-square"></i>
          <h3>No conversations yet</h3>
          <p>Your direct messages and group conversations will appear here.</p>
        </div>
      </section>

      <!-- MY EVENTS -->
      <section id="my_events_screen" class="screen page-screen" hidden>
        <div class="page-heading">
          <span class="eyebrow">YOUR COMMUNITY</span>
          <h2>My Events</h2>
          <p>Keep track of events you're attending or hosting.</p>
        </div>

        <div class="empty-state">
          <i data-lucide="calendar-days"></i>
          <h3>No events yet</h3>
          <p>Events you join or host will show up here.</p>
        </div>
      </section>

      <!-- PROFILE -->
      <section id="account_screen" class="screen page-screen" hidden>
        <div class="page-heading">
          <span class="eyebrow">YOUR ACCOUNT</span>
          <h2>My Profile</h2>
          <p>Manage your information and profile picture.</p>
        </div>

        <div class="profile-card">
          <div class="profile-avatar">
            <img
              id="account_avatar"
              src="/assets/images/avatars/basketball.png"
              alt="Selected profile avatar"
            >
          </div>

          <h3 id="account_name">Your Name</h3>
          <p id="account_username">@username</p>
          <p id="account_email" class="profile-email"></p>
        </div>

        <div class="settings-card">
          <div class="section-heading">
            <div>
              <h3>Choose Your Avatar</h3>
              <p>Pick a sports icon that represents you.</p>
            </div>
          </div>

          <div id="avatar_picker" class="avatar-grid"></div>
        </div>

        <div class="account-actions">
          <button id="account_logout_button" class="btn danger" type="button">
            <i data-lucide="log-out"></i>
            Log Out
          </button>
        </div>
      </section>

    </main>

    <!-- Shared bottom navigation -->
    <nav id="bottom_nav" class="gathr-bottom-nav" aria-label="Main navigation" hidden>
      <button class="nav-tab" data-screen="event_screen" type="button">
        <i data-lucide="compass"></i>
        <span>Explore</span>
      </button>

      <button class="nav-tab" data-screen="host_screen" type="button">
        <i data-lucide="circle-plus"></i>
        <span>Host</span>
      </button>

      <button class="nav-tab" data-screen="messages_screen" type="button">
        <i data-lucide="message-circle"></i>
        <span>Messages</span>
      </button>

      <button class="nav-tab" data-screen="my_events_screen" type="button">
        <i data-lucide="calendar-days"></i>
        <span>My Events</span>
      </button>
    </nav>

  </div>
</body>
</html>