document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q');
  const type = params.get('type');

  const center = document.querySelector('.bubble.center');
  const bubbles = [
    document.querySelector('.bubble.b1'),
    document.querySelector('.bubble.b2'),
    document.querySelector('.bubble.b3'),
    document.querySelector('.bubble.b4'),
    document.querySelector('.bubble.b5'),
  ];

  center.innerHTML = `${type} results for<br>${query}`;

  try {
    const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${encodeURIComponent(type)}`);
    const items = await res.json();

    if(type == "album") {
      bubbles.forEach((bubble, i) => {
        bubble.innerHTML = `<img id="bubble-img" src="${items[i].images[0].url}"><strong>${items[i].name}</strong>${items[i].artists.map(a=>a.name).join(', ')}`;
      });
    } else if(type == "track") {
      bubbles.forEach((bubble, i) => {
        bubble.innerHTML = `<img id="bubble-img" src="${items[i].album.images[0].url}"><strong>${items[i].name}</strong>${items[i].artists.map(a=>a.name).join(', ')}`;
      });
    }
  } catch(err) {
    console.error('Error: ', err);
    center.textContent = 'Error loading results';
    bubbles.forEach(b => b.style.display = 'none');
  }
});
