document.addEventListener('DOMContentLoaded', async () => {
    const albums = [
    document.querySelector('.a1'),
    document.querySelector('.a2'),
    document.querySelector('.a3'),
    document.querySelector('.a4'),
    document.querySelector('.a5'),
    document.querySelector('.a6'),
    document.querySelector('.a7'),
    document.querySelector('.a8'),
    ];

    const tracks = [
    document.querySelector('.t1'),
    document.querySelector('.t2'),
    document.querySelector('.t3'),
    document.querySelector('.t4'),
    document.querySelector('.t5'),
    document.querySelector('.t6'),
    document.querySelector('.t7'),
    document.querySelector('.t8'),
    ];

    try {
        const username = localStorage.getItem('username');
        const resAlbums = await fetch(`/user/${username}/history?type=album`);
        const albumsParsed = await resAlbums.json();
        const resTracks = await fetch(`/user/${username}/history?type=track`);
        const tracksParsed = await resTracks.json();

        albums.forEach((album, i) => {
            if(albumsParsed[i]) {
                album.style.cursor = 'pointer';
                album.innerHTML = `<u>${albumsParsed[i].query}</u>`;
                album.onclick = () => { window.location.href = (`/pages/search_result.html?q=${encodeURIComponent(albumsParsed[i].query)}&type=album`) };
            } else {
                album.innerHTML = 'get to searching!!';
            }
        });

        tracks.forEach((track, i) => {
            if(tracksParsed[i]) {
                track.style.cursor = 'pointer';
                track.innerHTML = `<u>${tracksParsed[i].query}</u>`;
                track.onclick = () => { window.location.href = (`/pages/search_result.html?q=${encodeURIComponent(tracksParsed[i].query)}&type=track`) };
            } else {
                track.innerHTML = 'get to searching!!';
            }
        });
    } catch(err) {
        console.error('Error: ', err);
    }
});