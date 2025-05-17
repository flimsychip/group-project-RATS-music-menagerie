window.addEventListener('DOMContentLoaded', async () => {
    let pathParts = window.location.pathname.split('/');
    const username = decodeURIComponent(pathParts[pathParts.length - 1]);
    const token = localStorage.getItem('token');

    updateUIforLogin(username);

    if (!token || !username) {
        alert('Cannot view profile. You are not logged in!')
        window.location.href = '/pages/login.html';
    }

    document.getElementById('profile-username').innerHTML = username;
    try {
        const res = await fetch(`/user/${username}`);
        const info = await res.json();

        if(res.ok) {
            document.getElementById('profile-bio').innerHTML = info.bio;
            document.getElementById('profile-pic').src = info.pfp;
        } else {
            alert('Failed to load user info');
        }
    } catch (err) {
        alert(`Error: ${err.message}`);
    }
});