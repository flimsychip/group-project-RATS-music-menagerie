function isLoggedIn() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    return (token != null && username != null);
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    alert('Logged out. Please log in again.');
    window.location.href = '/pages/login.html';
}

function updateUIforLogin(username = null, userID = null, pfpUrl = null) {
    const loginButton = document.getElementById('login-button');
    const profileButton = document.querySelector('.profile-wrapper');

    if(isLoggedIn()) {
        loginButton.style.display = 'none';
        profileButton.style.display = 'block';

        if(!username) {
            username = localStorage.getItem('username');
        }

        const icon = profileButton.querySelector('.profile-icon');
        const menu = profileButton.querySelector('.profile-menu');

        icon.style.backgroundImage = `url(${pfpUrl || '/imgs/default_rat.png'})`;
        icon.style.cursor = 'pointer';

        menu.innerHTML = `
            <strong>${username || 'defaultUser'}</strong><br>
            <a href="/pages/user_profile/${username || 'defaultUser'}">Profile</a><br>
            <a href="/pages/user_profile/${username || 'defaultUser'}/lists">Lists</a><br>
            <a href="/pages/user_profile/${username || 'defaultUser'}/settings">Settings</a><br>
            <a href="#" id="logout-button">Log out</a>
        `;
        menu.style.display = 'none';
        menu.querySelector('#logout-button').addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    } else {
        loginButton.style.display = 'block';
        profileButton.style.display = 'none';
    }
}

function profileToggle() {
  const profileButton = document.querySelector('.profile-wrapper');
  const icon = profileButton.querySelector('.profile-icon');
  const menu = profileButton.querySelector('.profile-menu');

  icon.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
  });

  document.addEventListener('click', (e) => {
    if (!profileButton.contains(e.target)) {
      menu.style.display = 'none';
    }
  });
}

async function updateUIforSettings() {
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  try {
    const res = await fetch(`/user/${encodeURIComponent(username)}/settings`, { headers: { 'Authorization': `Bearer ${token}` }});
    const parsed = await res.json();
    document.querySelector('.navbar').style.backgroundColor = '#' + parsed.theme;
  } catch(err) {
    console.error('Error: ', err);
  }
}

function generalSetup() {
  // switch login/signup button with pfp button
  window.addEventListener('DOMContentLoaded', async() => {
    const username = localStorage.getItem('username');
    if(isLoggedIn()) {
      try {
        const res = await fetch(`/user/${username}`);
        const info = await res.json();
        updateUIforLogin(username, info.id, info.pfp);
        await updateUIforSettings();
      } catch(err) {
        console.error('Error: ', err);
        updateUIforLogin(username);
      }
    } else {
      updateUIforLogin(username);
    }
    profileToggle();
  });

  // setup random
  document.getElementById('random').addEventListener('click', async (event) => {
    event.preventDefault();
    let words = ['cat', 'dog', 'bird', 'hamster', 'toucan', 'parrot', 'love', 'oliver', 'seal', 'hammy', 'ladybug', 'beetle', 'bug', 'burger', 'webdev', 'game', 'classical', 'poop', 'reggae', 'rock', 'jpop', 'indie', 'cookie', 'baby', 'heart', 'night', 'time', 'girl', 'dance', 'life', 'dream', 'world', 'music', 'rain', 'fire', 'sky', 'light', 'dark', 'wind', 'summer', 'moon', 'star', 'home', 'goodbye', 'forever', 'feel', 'alone', 'hope', 'mind', 'road', 'wild', 'dreams', 'tool', 'math', 'bolero', 'yearn', 'hardcore', 'hxc', 'fish', 'coyote', 'bad', 'good', 'she', 'he'];
    let randWord = words[Math.floor(Math.random() * words.length)];
    let offset = Math.floor(Math.random() * 1000);
    let type = (Math.floor(Math.random() * 2) == 0) ? 'album' : 'track';
    window.location.href = `/pages/search_result.html?q=${randWord}&type=${encodeURIComponent(type)}&offset=${offset}`;
  });
}

document.addEventListener('DOMContentLoaded', generalSetup);