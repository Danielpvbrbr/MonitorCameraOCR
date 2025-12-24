const express = require('express');
const logCamera = require('./middleware/logCamera');
const cameraController = require('./controllers/cameraController');

const app = express();

app.use(express.text({ type: '*/*', limit: '20mb' }));
app.use(logCamera);

app.get('/', (req, res) => {
    res.send('Serviço Monitorando! 📹');
});

app.post('/', cameraController.processarRequisicao);

app.use((req, res) => res.sendStatus(200));

const PORT = 8082;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}\n`);
});