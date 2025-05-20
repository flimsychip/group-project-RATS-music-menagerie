document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q');
  const type = params.get('type');
  renderBubbles(query, type);
});

let loading = false;
async function renderBubbles(query, type) {
  if(loading) return;
  loading = true;

  const center = document.querySelector('.bubble.center');
  const bubbles = [
    document.querySelector('.bubble.b1'),
    document.querySelector('.bubble.b2'),
    document.querySelector('.bubble.b3'),
    document.querySelector('.bubble.b4'),
    document.querySelector('.bubble.b5'),
    document.querySelector('.bubble.b6'),
    document.querySelector('.bubble.b7'),
    document.querySelector('.bubble.b8'),
    document.querySelector('.bubble.b9'),
    document.querySelector('.bubble.b10'),
  ];
  center.innerHTML = `${type} results for<br>${query}`;

  try {
    const username = localStorage.getItem('username'); // ideally we would do this on the backend but time crunch i can't think
    const res = await fetch(`/search?q=${encodeURIComponent(query)}&type=${encodeURIComponent(type)}&username=${encodeURIComponent(username)}`);
    const items = await res.json();

    bubbles.forEach((bubble, i) => {
      bubble.style.cursor = 'pointer';
      bubble.style.transform = `translate(${(Math.random() * 30) - 15}%, ${(Math.random() * 30) - 15}%)`;
      if(type == "album") {
        bubble.innerHTML = `<img id="bubble-img" src="${items[i].images[0].url}"><strong>${items[i].name}</strong>${items[i].artists.map(a=>a.name).join(', ')}`;
      }
      else if(type == "track") {
        bubble.innerHTML = `<img id="bubble-img" src="${items[i].album.images[0].url}"><strong>${items[i].name}</strong>${items[i].artists.map(a=>a.name).join(', ')}`;
      }
      bubble.onclick = () => {
        renderBubbles(items[i].name, type);
      };
    });
  } catch(err) {
    console.error('Error: ', err);
    center.textContent = 'Error loading results';
    bubbles.forEach(b => b.style.display = 'none');
  }
  
  loading = false;
}