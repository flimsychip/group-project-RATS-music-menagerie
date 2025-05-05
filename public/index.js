document.getElementById('search-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    document.getElementById('results').innerHTML = '<li>Loading…</li>';

    const query = document.getElementById('search-input').value.trim();
    const type  = document.getElementById('search-type').value;              

    try {
      const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}`);
      const items = await res.json();

      let list = '<li>No results found.</li>';

      if (Array.isArray(items)) {
        document.getElementById('search').style = 'display: none';
        document.getElementById('landing').style = 'display: none';
        list = items.map(item => {
          // FIX: WE WANT ALBUMS ARTISTS GENRES
          if (type === 'album') {
            const artists = item.artists.map(a => a.name).join(', ');
            return `<li>
                      <a href="${item.external_urls.spotify}" target="_blank">
                        🎵 ${item.name}
                      </a><br/>
                      <small>by ${artists} (${item.release_date})</small>
                    </li>`;
          } else {
            const artists = item.artists.map(a => a.name).join(', ');
            return `<li>
                      <a href="${item.external_urls.spotify}" target="_blank">
                        🎶 ${item.name}
                      </a><br/>
                      <small>by ${artists} — Album: ${item.album.name}</small>
                    </li>`;
          }
        }).join('');
      } 
      document.getElementById('results').innerHTML = list;
    } catch (err) {
      document.getElementById('results').innerHTML = `<li style="color: red;">Error: ${err.message}</li>`;
    }
  });

document.getElementById('random').addEventListener('click', async (event) => {
  event.preventDefault();
  document.getElementById('results').innerHTML = '<li>Loading…</li>';

  try {
    const res = await fetch('/search/random');
    const items = await res.json();

    // FIX: do stuff
    document.getElementById('results').innerHTML = '<li>not implemented yet</li>';
  } catch (err) {
    document.getElementById('results').innerHTML = `<li style="color: red;">Error: ${err.message}</li>`;
  }
});

// Sign up Modal stuff may or may not work I sorry
//   const signUpLink = document.getElementById('toggle-link');
//   const modal = document.getElementById('signUp-modal');
//   const closeModal = document.getElementById('close-modal');
//   const modalToggleLogin = document.getElementById('modal-toggle-login');

//   signUpLink.addEventListener('click', function(e) {
//     e.preventDefault();
//     modal.style.display = 'block';
//   });

//   closeModal.addEventListener('click', function() {
//     modal.style.display = 'none';
//   });

//   window.addEventListener('click', function(e) {
//     if (e.target === modal) {
//       modal.style.display = 'none';
//     }
//   });

//   modalToggleLogin.addEventListener('click', function(e) {
//     e.preventDefault();
//     modal.style.display = 'none';
//   });

// -------------------------------------------------------------------------------------------