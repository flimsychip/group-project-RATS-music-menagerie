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
        // Apply saved color palette, if available
        if (parsedSets.palette) {
            for (const [varName, value] of Object.entries(parsedSets.palette)) {
                document.documentElement.style.setProperty(varName, value);
            }
        }
        const resUserInfo = await fetch(`/user/${encodeURIComponent(username)}`);
        const parsedUserInfo = await resUserInfo.json();


        const themeOpt = document.getElementById('settings-theme');
        themeOpt.style.cursor = 'pointer';
        const bioOpt = document.getElementById('settings-bio');
        bioOpt.style.cursor = 'pointer';
        const pfpOpt = document.getElementById('settings-pfp');
        pfpOpt.style.cursor = 'pointer';
        const paletteOpt = document.getElementById('settings-palette');
        paletteOpt.style.cursor = 'pointer';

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

        paletteOpt.addEventListener('click', async(e) => {
        e.preventDefault();

        const palettes = {
            'High Contrast': {
                '--bgColor': '#000000',
                '--textColor': '#FFFFFF',
                '--accentColor': '#FFD700',
                '--cardBg': '#1a1a1a'
            },
            'Soft': {
                '--bgColor': '#fdf6e3',
                '--textColor': '#657b83',
                '--accentColor': '#b58900',
                '--cardBg': '#fefbec'
            },
            'Dark Mode': {
                '--bgColor': '#1e1e1e',
                '--textColor': '#c0c0c0',
                '--accentColor': '#007acc',
                '--cardBg': '#2c2c2c'
            }
        };

        let html = '';
        for (const [name, vars] of Object.entries(palettes)) {
            html += `<div class="palette-option" data-name="${name}" style="cursor:pointer; border:1px solid #ccc; margin-bottom:1rem; padding:1rem;">
                <strong>${name}</strong><br>`;
            for (const color of Object.values(vars)) {
                html += `<span style="display:inline-block; background:${color}; width:30px; height:30px; margin-right:5px;"></span>`;
            }
            html += '</div>';
        }

        document.getElementById('settings-main').innerHTML = `Choose a UI color palette:`;
        document.getElementById('settings-form').innerHTML = html;

        document.querySelectorAll('.palette-option').forEach(opt => {
            opt.addEventListener('click', async () => {
                const name = opt.dataset.name;
                const selectedVars = palettes[name];

                // Apply palette
                for (const [varName, value] of Object.entries(selectedVars)) {
                    document.documentElement.style.setProperty(varName, value);
                }

                // Save to server (send the variables object)
                const res = await fetch(`/user/${encodeURIComponent(username)}/settings/palette`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(selectedVars)
                });

                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || res.status);
                }

                alert(`${name} palette applied!`);
            });
        });
    });

    } catch(err) {
        console.error('Error: ', err);
    }
});