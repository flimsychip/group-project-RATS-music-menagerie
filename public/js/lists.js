window.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (!token || !username) {
        let pathParts = window.location.pathname.split('/');
        let userOfPage = decodeURIComponent(pathParts[pathParts.length - 2]);
        alert(`Cannot view ${userOfPage}'s lists. You are not logged in!`)
        window.location.href = '/pages/login.html';
    }

    // FIXME: populate using lists route in user_routes.js
});