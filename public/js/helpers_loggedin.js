function isLoggedIn() {
    const token = localStorage.getItem('token');
    return token != null;
}

function logout() {
    localStorage.removeItem('token');
    alert('Session expired. Please log in again.');
    window.location.href = '/pages/login.html';
}

function updateUIforLogin(username = null, pfpUrl = null) {
    const loginButton = document.getElementById('login-button');
    const profileButton = document.getElementById('profile-button');
    const navbar = document.querySelector('.navbar');

    if(isLoggedIn() && username) {
        loginButton.style.display = 'none';
        profileButton.style.display = 'none';

        let wrapper = document.querySelector('.profile-wrapper');
        if(!wrapper) {
            wrapper = document.createElement('div');
            wrapper.classList.add('profile-wrapper');
            navbar.appendChild(wrapper);
        }
        wrapper.innerHTML = '';

        const icon = document.createElement('div');
        icon.classList.add('profile-icon');
        icon.style.cursor = 'pointer';
        icon.style.backgroundImage = `url(${pfpUrl})`;

        const menu = document.createElement('div');
        menu.classList.add('profile-menu');
        menu.innerHTML = `
            <strong>${username || 'defaultUser'}</strong><br>
            <a href="/pages/user_profile/${username || 'defaultUser'}">Profile</a><br>
            <a href="#">Lists</a><br>
            <a href="#">Settings</a><br>
            <a href="#" id="logout-link">Log out</a>
        `;
        icon.addEventListener('click', () => {
            menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
        });
        menu.style.display = 'none';

        wrapper.appendChild(icon);
        wrapper.appendChild(menu);

        document.getElementById('logout-link').addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    } else {
        loginButton.style.display = 'block';
        profileButton.style.display = 'none';
        
        const wrapper = document.querySelector('.profile-wrapper');
        if(wrapper) { wrapper.remove(); }
    }
}