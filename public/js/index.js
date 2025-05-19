document.getElementById('search-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const query = document.getElementById('search-input').value.trim();
    const type  = document.getElementById('search-type').value;              
    window.location.href = `/pages/search_result.html?q=${encodeURIComponent(query)}&type=${encodeURIComponent(type)}`;
  });