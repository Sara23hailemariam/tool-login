# Login and Registration System

A simple front-end login and registration system built with HTML, CSS and JavaScript.

## Features
- Registration with validation (Sara)
- Login with validation and inline error messages (Ezra)
- Passwords hashed with SHA-256 before they are stored
- Show/hide password and "Remember me"
- Lockout for 30 seconds after 5 failed login attempts
- Protected dashboard with logout

## Project structure
```
├── register.html      Registration page
├── login.html         Login page
├── dashboard.html     Page for logged-in users only
├── css/               register.css, login.css, dashboard.css
└── js/
    ├── auth.js        Shared logic: save users, login, logout, session
    ├── register.js    Registration form
    ├── login.js       Login form
    └── dashboard.js   Dashboard and logout
```

## How to run
Open the folder with a local server (for example the VS Code "Live Server" extension)
and start at `register.html`. Password hashing uses `crypto.subtle`, which needs
`localhost` or `https`.

## How to test
1. Register a new account in `register.html`. You are sent to the login page.
2. Log in with that account. You land on the dashboard.
3. Log out, then open `dashboard.html` directly: you are sent back to login.
4. Enter a wrong password 5 times to see the lockout message.

## Limitations
Users and sessions live in the browser's `localStorage`, so this is a learning
project. A real application would store users and check passwords on a server.

## Team
| Member | Feature |
|---|---|
| Sara | Registration interface |
| Ezra | Login interface, shared auth module, dashboard |