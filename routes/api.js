const express = require('express');
const router = express.Router();
const storage = require('../utils/storage');

// Obter placas
router.get('/placas', (req, res) => {
    res.json(storage.obterPlacas());
});

// Obter logs
router.get('/logs', (req, res) => {
    res.json(storage.obterLogs());
});

// Obter status
router.get('/status', (req, res) => {
    res.json(storage.obterStatusCamera());
});

// Limpar dados
router.delete('/dados', (req, res) => {
    const sucesso = storage.limparDados();
    res.json({ sucesso });
});

module.exports = router;