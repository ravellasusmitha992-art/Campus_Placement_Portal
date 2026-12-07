const API = 'http://localhost:8081/api';

async function api(path, options = {}) {
    const opts = {
        ...options,
        headers: { ...(options.headers || {}) }
    };

    if (opts.body && !(opts.body instanceof FormData)) {
        opts.headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(opts.body);
    }

    let response;

    try {
        response = await fetch(API + path, opts);
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Request was cancelled. Please try again.');
        }

        throw new Error('Unable to connect to the server. Please check your connection and try again.');
    }

    const responseText = await response.text();
    let data;

    try {
        data = responseText ? JSON.parse(responseText) : {};
    } catch (error) {
        data = {
            success: response.ok,
            message: responseText.trim()
        };
    }

    if (!response.ok || data.success === false) {
        const message = data.message || data.error || `Request failed with status ${response.status}`;
        throw new Error(message);
    }

    return data;
}

function session() {
    try {
        return JSON.parse(localStorage.getItem('placementUser') || 'null');
    } catch (e) {
        return null;
    }
}

function saveSession(u) {
    localStorage.setItem('placementUser', JSON.stringify(u));
}

function logout() {
    localStorage.removeItem('placementUser');
    location.href = 'login.html';
}

function requireRole(role) {
    const u = session();

    if (!u || u.role !== role) {
        location.href = 'login.html';
        return null;
    }

    return u;
}

function toast(msg) {
    const el = document.getElementById('toast');

    if (el) {
        el.textContent = msg;
        el.style.display = 'block';
        setTimeout(() => el.style.display = 'none', 2800);
    }
}
