document.getElementById('signup-submit-button').addEventListener('click', async (event) => {
    event.preventDefault();
    document.getElementById('signup-submit-button').innerHTML = 'Signing up...';
    document.getElementById('signup-submit-button').disabled = true;
    const username = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    try {
        const res = await fetch('/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if(res.ok) {
            document.getElementById('signup-submit-button').innerHTML = 'Signed up! Please log in.';
            setTimeout(() => {
                window.location.href = '/pages/login.html';
            }, 1000);
        } else {
            document.getElementById('signup-submit-button').innerHTML = data.message;
            setTimeout(() => {
                document.getElementById('signup-submit-button').innerHTML = 'Sign up';
                document.getElementById('signup-submit-button').disabled = false;
            }, 3000);
        }
    } catch(err) {
        document.getElementById('signup-submit-button').innerHTML = 'Sign up';
        document.getElementById('signup-submit-button').disabled = false;
        alert(`Error: ${err.message}`);
    }
});