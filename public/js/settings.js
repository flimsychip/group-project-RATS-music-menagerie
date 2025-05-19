window.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (!token || !username) {
        let pathParts = window.location.pathname.split('/');
        let userOfPage = decodeURIComponent(pathParts[pathParts.length - 2]);
        alert(`Cannot view ${userOfPage}'s settings. You are not logged in!`)
        window.location.href = '/pages/login.html';
    }

    try {
        const res = await fetch(`/user/${encodeURIComponent(username)}/settings`, { headers: { 'Authorization': `Bearer ${token}` }});
        const parsed = await res.json();

        const themeOpt = document.getElementById('settings-theme');
        themeOpt.style.cursor = 'pointer';

        themeOpt.addEventListener('click', async(e) => {
            e.preventDefault();
            document.getElementById('settings-main').innerHTML = `Current theme:<br><br><input id="color-swatch" type="color" disabled value="#${parsed.theme}"><br><br>Pick a new color for your UI!<br><br><form id="settings-form"><input id="color-picker" type="color"><br><br><button type="submit">Save settings!</button></form>`;

            document.getElementById('settings-form').addEventListener('submit', async(e) => {
                e.preventDefault();
                const newTheme = document.getElementById('color-picker').value.replace('#','');
                const res = await fetch(`/user/${encodeURIComponent(username)}/settings?theme=${newTheme}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || res.status);
                }
                alert('Theme updated!');
                updateUIforSettings();
                document.getElementById('color-swatch').value = '#' + newTheme;
            });
        });
    } catch(err) {
        console.error('Error: ', err);
    }
});