document.getElementById('login-submit-button').addEventListener('click', async (event) => {
    event.preventDefault();
    document.getElementById('login-submit-button').innerHTML = 'Logging in...';
    document.getElementById('login-submit-button').disabled = true;
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (res.ok) {
            // use jwt here to store login across reloads
            document.getElementById('login-submit-button').textContent = 'Logged in!';
            setTimeout(() => {
                window.location.href = '/pages/user_profile';
            }, 1000);
        }
    } catch (err) {
        document.getElementById('login-submit-button').innerHTML = 'Log in';
        document.getElementById('login-submit-button').disabled = false;
        alert(`Error: ${err.message}`);
    }
});