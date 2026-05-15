const form = document.getElementById('loginForm');
const message = document.getElementById('message');

function setMessage(text, state) {
    message.textContent = text;
    message.dataset.state = state || '';
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');

    setMessage('Connexion en cours...', '');

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Connexion impossible');
        }

        setMessage('Connexion réussie.', 'success');
        console.log('Token reçu:', data.token);
        form.reset();
    } catch (error) {
        setMessage(error.message, 'error');
    }
});
