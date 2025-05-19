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
        logout();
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
    document.querySelector('.dropbtn').style.backgroundColor = '#' + parsed.theme;
    document.querySelector('.landing').style.color = '#' + parsed.theme;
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
      logout();
    }
    profileToggle();
  });

  // setup random
  document.getElementById('random').addEventListener('click', async (event) => {
    event.preventDefault();
    let words = ['cat', 'dog', 'bird', 'hamster', 'toucan', 'love', 'oliver', 'seal', 'hammy', 'ladybug', 
      'beetle', 'bug', 'burger', 'webdev', 'game', 'classical', 'poop', 'reggae', 'rock', 'jpop', 'indie', 
      'cookie', 'math', 'bolero', 'yearn', 'hxc', 'fish', 'coyote', 'bad', 'good', 'she', 
      'he', 'pokemon', 'gurt', 'yo', 'purple mountains', 'billy joel', 'chet baker', 'el cuarteto de nos', 'mac miller', 'mf doom',
      'frank sinatra', 'steel pulse', 'andre nickatina', 'sade', 'king gizz', 'los enanitos verdes', 
      'the smiths', 'sublime', 'tsol', 'dead kennedys', 'misfits', 'agent orange', 'descendents', 
      'circle jerks', 'operation ivy', 'black flag', 'adolescents', 'germs', 'butthole surfers', 'minutemen', 
      'crass', 'bad brains', 'patti smith', 'fugazi', 'elliot smith', 'zulu', 'wire', 'los crudos', 
      'dean martin', 'bobby darin', 'modern baseball', 'sports', 'townes van zandt', 'jerry jeff walker', 
      'silver jews', 'vashti bunyan', 'natalia lafourcade', 'kishi bashi', 'ween', 'angelo badalamenti', 
      'built to spill', 'bill callahan', 'bob seger', 'bill withers', 'sun kil moon', 'yo la tengo', 
      'schoolboy q', 'laufey', 'john coltrane', 'miles davis', 'roy orbison', 'glenn miller', 'northstar', 
      'merchant ships', 'origami angel', 'foxtails', 'midwest pen pals', 'orchid', 'daniel johnston', 
      'sufjan stevens', 'snowing', 'capn jazz', 'modest mouse', 'mom jeans', 'car seat headrest', 
      'joyce manor', 'free throw', 'jim croce', 'francoise hardy', 'nico play', 'guty cardenas', 'al martino', 
      'sun ra', 'tool', 'mulatu astatke', 'jeff buckley', 'david bowie', 'dean blunt', 
      'the streets', 'the strokes', 'swans', 'radiohead', 'tyler the creator', 'mazzy star', 'kali uchis', 
      'sign crushes motorist', 'neutral milk hotel', 'yung lean', 'bladee', 'red hot chili peppers', 
      'al green', 'luiz bonfa', 'jeff rosenstock', 'velvet underground', 'creedence clearwater revival', 
      'glen campbell', 'thee sacred souls', 'bobby womack', 'jamiroquai', 'bob marley', '311', 'van morrison', 
      'madvillain', 'king geedorah', 'willie nelson', 'the doors', 'jay electronica', 'chancho en piedra', 
      'odisseo', 'kodak black', 'simon and garfunkel', 'everclear', 'vaundy', 'roger miller', 'los bunkers', 
      'smog', 'frank zappa', 'billy boyo'];
    let randWord = words[Math.floor(Math.random() * words.length)];
    let offset = Math.floor(Math.random() * 1000);
    let type = (Math.floor(Math.random() * 2) == 0) ? 'album' : 'track';
    window.location.href = `/pages/search_result.html?q=${randWord}&type=${encodeURIComponent(type)}&offset=${offset}`;
  });
}

document.addEventListener('DOMContentLoaded', generalSetup);