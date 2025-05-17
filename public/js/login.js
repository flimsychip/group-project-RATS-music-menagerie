document.getElementById('login-submit-button').addEventListener('click', async (event) => {
    event.preventDefault();
    document.getElementById('login-submit-button').innerHTML = 'Logging in...';
    document.getElementById('login-submit-button').disabled = true;
    const username = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if(res.ok) {
            // ADD: in other files, require token for access to settings, top right view etc
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', username);
            document.getElementById('login-submit-button').innerHTML = 'Logged in!';
            setTimeout(() => {
                logout();
            }, 3600000);
            setTimeout(() => {
                window.location.href = `/pages/user_profile/${username}`;
            }, 1000);
        } else {
            document.getElementById('login-submit-button').innerHTML = data.message;
            setTimeout(() => {
                document.getElementById('login-submit-button').innerHTML = 'Log in';
                document.getElementById('login-submit-button').disabled = false;
            }, 3000);
        }
    } catch(err) {
        document.getElementById('login-submit-button').innerHTML = 'Log in';
        document.getElementById('login-submit-button').disabled = false;
        alert(`Error: ${err.message}`);
    }
});