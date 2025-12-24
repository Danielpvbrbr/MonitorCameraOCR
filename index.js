const express = require('express');
const path = require('path');
const logCamera = require('./middleware/logCamera');
const cameraController = require('./controllers/cameraController');
const apiRoutes = require('./routes/api');

const app = express();

app.use(express.json());
app.use(express.text({ type: '*/*', limit: '20mb' }));

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

app.use(logCamera);

// Rotas API
app.use('/api', apiRoutes);

// Dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Serviço OCR Ativo 📹</h1>
        <a href="/dashboard">Acessar Painel de Monitoramento</a>
    `);
});

app.post('/', cameraController.processarRequisicao);

app.use((req, res) => res.sendStatus(200));

const PORT = 8082;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📊 Painel: http://localhost:${PORT}/dashboard\n`);
});