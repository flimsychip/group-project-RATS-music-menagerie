// FIX: placeholder and inconsistent code styling with rest of files

// window.addEventListener('DOMContentLoaded', async() => {
//   updateUIforLogin();
// });

document.getElementById('search-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    document.getElementById('results').innerHTML = 'Loading…';
    const query = document.getElementById('search-input').value.trim();
    const type  = document.getElementById('search-type').value;              

    try {
      const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${type}`);
      const items = await res.json();

      let list = 'No results found.';

      if (Array.isArray(items)) {
        document.getElementById('search').style = 'display: none';
        document.getElementById('landing').style = 'display: none';
        list = items.map(item => {
          // WE WANT ALBUMS ARTISTS GENRES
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
      alert(`Error: ${err.message}`);
    }
  });

document.getElementById('random').addEventListener('click', async (event) => {
  event.preventDefault();
  document.getElementById('results').innerHTML = 'Loading…';

  try {
    const res = await fetch('/search/random');
    const items = await res.json();

    // FIX: do stuff
    document.getElementById('results').innerHTML = 'not implemented yet';
  } catch (err) {
    alert(`Error: ${err.message}`);
  }
});