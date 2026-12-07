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
    if (!confirm('Are you sure you want to log out?')) return;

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

function initializeTableSearch() {
    document.querySelectorAll('.table-wrap').forEach(tableWrap => {
        const tbody = tableWrap.querySelector('tbody');
        if (!tbody || tableWrap.querySelector('.table-search')) return;

        const controls = document.createElement('div');
        controls.className = 'table-search';
        controls.style.cssText = 'display:flex;align-items:center;gap:8px;max-width:430px;margin-bottom:12px';

        const searchInput = document.createElement('input');
        searchInput.type = 'search';
        searchInput.className = 'search';
        searchInput.placeholder = 'Search records';
        searchInput.setAttribute('aria-label', 'Search records');
        searchInput.style.cssText = 'flex:1;width:100%;min-width:0';

        const clearButton = document.createElement('button');
        clearButton.type = 'button';
        clearButton.className = 'btn secondary';
        clearButton.textContent = '\u00D7';
        clearButton.setAttribute('aria-label', 'Clear search');
        clearButton.title = 'Clear search';
        clearButton.hidden = true;
        clearButton.style.cssText = 'width:38px;height:38px;flex:none;padding:0;font-size:20px;line-height:1';

        const filterRows = () => {
            const query = searchInput.value.trim().toLocaleLowerCase();
            clearButton.hidden = !searchInput.value;
            Array.from(tbody.rows).forEach(row => {
                row.hidden = Boolean(query) && !row.textContent.toLocaleLowerCase().includes(query);
            });
        };

        searchInput.addEventListener('input', filterRows);
        clearButton.addEventListener('click', () => {
            searchInput.value = '';
            filterRows();
            searchInput.focus();
        });

        controls.append(searchInput, clearButton);
        tableWrap.prepend(controls);
        new MutationObserver(filterRows).observe(tbody, { childList: true, subtree: true });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTableSearch, { once: true });
} else {
    initializeTableSearch();
}
