const accessToken = 'BQBtGQ99s5cPdaaCTCXv0fJb1_pnMB-Ksd0lO4hxmHuPxa1X0OMDowPn7PnqmJU-2MrXO0gRgl1a5BpVQjlwN6ymMroDi0tnQpskx1LxjbzTWjHqgvG0VGzh7dXm5vFWEIP-D4cz7J6wEiRUY9DLmI96YRMw92RuTIMyEFoPTblGmW1QmWju-I9YA8OouZqY0avDzGnjIxcvjwJUm8LHoXJFGV_tPvkquKAT9yS4ZBP9NBfOz8IGmg6SGZsIk6iUNN5j52tlv7jpt2BwKu6iVcQBVZdqyMUIq3GgAGpiOekZ5DA';

document.getElementById('search-form')
  .addEventListener('submit', async () => {
    const query = document.getElementById('search-input').value.trim();
    const type  = document.getElementById('search-type').value;
    const url   = `https://api.spotify.com/v1/search`
                + `?q=${encodeURIComponent(query)}`
                + `&type=${type}`
                + `&limit=10`;

    document.getElementById('results').innerHTML = '<li>Loading…</li>';

    try {
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${accessToken}` }
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data = await res.json();
      const items = data[`${type}s`].items;

      const list = items.map(item => {
        if (type === 'album') {
          const artists = item.artists.map(a => a.name).join(', ');
          return `<li>
                    <a href="${item.external_urls.spotify}" target="_blank">
                      🎵 ${item.name}
                    </a><br/>
                    <small>by ${artists} (${item.release_date})</small>
                  </li>`;
        } else {
          // track
          const artists = item.artists.map(a => a.name).join(', ');
          return `<li>
                    <a href="${item.external_urls.spotify}" target="_blank">
                      🎶 ${item.name}
                    </a><br/>
                    <small>by ${artists} — Album: ${item.album.name}</small>
                  </li>`;
        }
      }).join('');
      document.getElementById('results').innerHTML = list || '<li>No results found.</li>';
    } catch (err) {
      document.getElementById('results').innerHTML =
        `<li style="color: red;">Error: ${err.message}</li>`;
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



