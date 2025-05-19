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
        const resSets = await fetch(`/user/${encodeURIComponent(username)}/settings`, { headers: { 'Authorization': `Bearer ${token}` }});
        const parsedSets = await resSets.json();
        const resUserInfo = await fetch(`/user/${encodeURIComponent(username)}`);
        const parsedUserInfo = await resUserInfo.json();

        const themeOpt = document.getElementById('settings-theme');
        themeOpt.style.cursor = 'pointer';
        const bioOpt = document.getElementById('settings-bio');
        bioOpt.style.cursor = 'pointer';
        const pfpOpt = document.getElementById('settings-pfp');
        pfpOpt.style.cursor = 'pointer';

        themeOpt.addEventListener('click', async(e) => {
            e.preventDefault();
            document.getElementById('settings-main').innerHTML = `Current theme:<br><br><input id="color-swatch" type="color" disabled value="#${parsedSets.theme}"><br><br>Pick a new color for your UI!<br>`;
            document.getElementById('settings-form').innerHTML = '<input id="color-picker" type="color"><br><br><button id="settings-submit-btn" type="submit">Save settings</button>';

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

        bioOpt.addEventListener('click', async(e) => {
            e.preventDefault();
            document.getElementById('settings-main').innerHTML = `Current bio:<br><br><strong>${parsedUserInfo.bio}</strong><br><br>Enter new bio: `;
            document.getElementById('settings-form').innerHTML = '<input id="bio-input" type="text"><button id="settings-submit-btn" type="submit">Save settings</button>';

            document.getElementById('settings-form').addEventListener('submit', async(e) => {
                e.preventDefault();
                const newBio = document.getElementById('bio-input').value;
                const res = await fetch(`/user/${encodeURIComponent(username)}/settings?bio=${newBio}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || res.status);
                }
                alert('Bio updated!');
                window.location.href = window.location.pathname;
            });
        });

        pfpOpt.addEventListener('click', async(e) => {
            e.preventDefault();
            document.getElementById('settings-main').innerHTML = `Current avatar:<br><br><img class="logo" src="${parsedUserInfo.pfp}"><br><br>Enter url for new avatar (must be publically accessible or on your local): `;
            document.getElementById('settings-form').innerHTML = '<input id="pfp-input" type="url"><button id="settings-submit-btn" type="submit">Save settings</button>';

            document.getElementById('settings-form').addEventListener('submit', async(e) => {
                e.preventDefault();
                const newPfp = document.getElementById('pfp-input').value;
                const res = await fetch(`/user/${encodeURIComponent(username)}/settings?pfp=${newPfp}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || res.status);
                }
                alert('Avatar updated!');
                updateUIforLogin();
            });
        });
    } catch(err) {
        console.error('Error: ', err);
    }
});