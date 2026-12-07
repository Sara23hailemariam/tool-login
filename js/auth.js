// Shared authentication helpers used by register.js, login.js and dashboard.js.
// NOTE: everything is stored in the browser (localStorage). A real project
// would verify users and hash passwords on a server.
const Auth = (function () {
    const USERS_KEY = "users";
    const SESSION_KEY = "session";
    const ATTEMPTS_KEY = "loginAttempts";
    const MAX_ATTEMPTS = 5;
    const LOCK_MS = 30 * 1000;

    function read(store, key, fallback) {
        try {
            const value = store.getItem(key);
            return value ? JSON.parse(value) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function write(store, key, value) {
        store.setItem(key, JSON.stringify(value));
    }

    function normalizeEmail(email) {
        return email.trim().toLowerCase();
    }

    // SHA-256 hash, returned as a hex string.
    async function hashPassword(password) {
        const bytes = new TextEncoder().encode(password);
        const digest = await crypto.subtle.digest("SHA-256", bytes);
        return Array.from(new Uint8Array(digest))
            .map(function (b) { return b.toString(16).padStart(2, "0"); })
            .join("");
    }

    function getUsers() {
        return read(localStorage, USERS_KEY, []);
    }

    function findUser(email) {
        const target = normalizeEmail(email);
        return getUsers().find(function (u) { return u.email === target; });
    }

    // Used by the registration page.
    async function saveUser(user) {
        if (findUser(user.email)) {
            return { ok: false, error: "An account with this email already exists" };
        }
        const users = getUsers();
        users.push({
            name: user.name.trim(),
            email: normalizeEmail(user.email),
            passwordHash: await hashPassword(user.password)
        });
        write(localStorage, USERS_KEY, users);
        return { ok: true };
    }

    // Used by the login page. `remember` keeps the session after the browser closes.
    async function login(email, password, remember) {
        const key = normalizeEmail(email);
        const attempts = read(localStorage, ATTEMPTS_KEY, {});
        const record = attempts[key] || { count: 0, lockUntil: 0 };

        if (record.lockUntil > Date.now()) {
            const seconds = Math.ceil((record.lockUntil - Date.now()) / 1000);
            return { ok: false, error: "Too many failed attempts. Try again in " + seconds + " seconds" };
        }

        const user = findUser(key);
        const hash = await hashPassword(password);

        if (!user || user.passwordHash !== hash) {
            record.count += 1;
            if (record.count >= MAX_ATTEMPTS) {
                record.count = 0;
                record.lockUntil = Date.now() + LOCK_MS;
            }
            attempts[key] = record;
            write(localStorage, ATTEMPTS_KEY, attempts);
            return { ok: false, error: "Invalid email or password" };
        }

        delete attempts[key];
        write(localStorage, ATTEMPTS_KEY, attempts);

        const store = remember ? localStorage : sessionStorage;
        write(store, SESSION_KEY, { name: user.name, email: user.email });
        return { ok: true };
    }

    function getCurrentUser() {
        return read(sessionStorage, SESSION_KEY, null) || read(localStorage, SESSION_KEY, null);
    }

    function isLoggedIn() {
        return getCurrentUser() !== null;
    }

    function logout() {
        sessionStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(SESSION_KEY);
    }

    // Call at the top of a protected page.
    function requireLogin(redirectTo) {
        if (!isLoggedIn()) {
            window.location.replace(redirectTo || "login.html");
        }
    }

    return { saveUser, login, logout, getCurrentUser, isLoggedIn, requireLogin };
})();

if (typeof module !== "undefined") { module.exports = Auth; }