require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();
const publicDirectory = path.join(__dirname, '../public');

app.use(express.json());
app.use(express.static(publicDirectory));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connecté'))
    .catch(err => console.error('Erreur MongoDB :', err));

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.type('html').send(`
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Connexion</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
        :root {
            color-scheme: light;
            --bg: #f4efe8;
            --bg-accent: #e8dfd2;
            --panel: rgba(255, 255, 255, 0.78);
            --panel-border: rgba(41, 37, 36, 0.08);
            --text: #1d1b19;
            --muted: #6f665f;
            --primary: #0f766e;
            --primary-dark: #0b5f59;
            --shadow: 0 24px 80px rgba(42, 32, 23, 0.14);
        }

        * { box-sizing: border-box; }

        body {
            margin: 0;
            min-height: 100vh;
            font-family: 'Inter', system-ui, sans-serif;
            color: var(--text);
            background:
                radial-gradient(circle at top left, rgba(15, 118, 110, 0.15), transparent 28%),
                radial-gradient(circle at bottom right, rgba(193, 88, 60, 0.14), transparent 30%),
                linear-gradient(135deg, var(--bg), var(--bg-accent));
        }

        .shell {
            min-height: 100vh;
            display: grid;
            grid-template-columns: minmax(280px, 1.1fr) minmax(320px, 0.9fr);
            gap: 2rem;
            align-items: center;
            padding: clamp(1.5rem, 4vw, 4rem);
        }

        .hero { max-width: 36rem; }

        .badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.45rem 0.8rem;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.55);
            border: 1px solid var(--panel-border);
            backdrop-filter: blur(12px);
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
        }

        .hero h1 {
            margin: 1rem 0 0.8rem;
            font-size: clamp(2.6rem, 6vw, 5.2rem);
            line-height: 0.95;
            letter-spacing: -0.06em;
        }

        .hero p {
            margin: 0;
            max-width: 34rem;
            font-size: 1.05rem;
            line-height: 1.7;
            color: var(--muted);
        }

        .card {
            width: min(100%, 30rem);
            justify-self: end;
            padding: 1.5rem;
            border-radius: 28px;
            background: var(--panel);
            border: 1px solid var(--panel-border);
            box-shadow: var(--shadow);
            backdrop-filter: blur(18px);
        }

        .card__header h2 { margin: 0; font-size: 1.6rem; }
        .card__header p { margin: 0.35rem 0 0; color: var(--muted); }

        .form {
            display: grid;
            gap: 1rem;
            margin-top: 1.5rem;
        }

        label {
            display: grid;
            gap: 0.45rem;
            font-weight: 600;
        }

        label span { font-size: 0.92rem; }

        input {
            width: 100%;
            padding: 0.95rem 1rem;
            border-radius: 16px;
            border: 1px solid rgba(27, 23, 20, 0.12);
            background: rgba(255, 255, 255, 0.9);
            color: var(--text);
            font: inherit;
            outline: none;
            transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
        }

        input:focus {
            border-color: rgba(15, 118, 110, 0.65);
            box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.14);
        }

        button {
            margin-top: 0.3rem;
            padding: 1rem 1.1rem;
            border: 0;
            border-radius: 16px;
            background: linear-gradient(135deg, var(--primary), var(--primary-dark));
            color: white;
            font: inherit;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.18s ease, filter 0.18s ease;
        }

        button:hover { transform: translateY(-1px); filter: brightness(1.03); }
        button:active { transform: translateY(0); }

        .message {
            min-height: 1.5rem;
            margin: 1rem 0 0;
            font-size: 0.95rem;
            color: var(--muted);
        }

        .message[data-state="error"] { color: #b42318; }
        .message[data-state="success"] { color: #067647; }

        @media (max-width: 900px) {
            .shell { grid-template-columns: 1fr; align-items: start; }
            .card { justify-self: stretch; }
        }

        @media (max-width: 640px) {
            .shell { padding: 1rem; }
            .card { padding: 1.1rem; border-radius: 22px; }
            .hero h1 { font-size: clamp(2.3rem, 14vw, 4rem); }
        }
    </style>
</head>
<body>
    <main class="shell">
        <section class="hero">
            <div class="badge">Auth API</div>
            <h1>Connecte-toi pour accéder à ton espace.</h1>
            <p>Une interface simple, propre et directement reliée à ton endpoint de connexion.</p>
        </section>

        <section class="card">
            <div class="card__header">
                <h2>Connexion</h2>
                <p>Utilise ton email et ton mot de passe.</p>
            </div>

            <form id="loginForm" class="form">
                <label>
                    <span>Email</span>
                    <input type="email" name="email" placeholder="alice@mail.com" required />
                </label>

                <label>
                    <span>Mot de passe</span>
                    <input type="password" name="password" placeholder="••••••••••••" required />
                </label>

                <button type="submit">Se connecter</button>
            </form>

            <p id="message" class="message" aria-live="polite"></p>
        </section>
    </main>

    <script>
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
                    headers: { 'Content-Type': 'application/json' },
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
    </script>
</body>
</html>
        `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));