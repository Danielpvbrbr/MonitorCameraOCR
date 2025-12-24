const storage = require('../utils/storage');

exports.processarRequisicao = function(req, res) {
    const tamanho = req.body?.length || 0;
    
    // Heartbeat (pequeno)
    if (tamanho < 1000) {
        console.log('📡 HEARTBEAT\n');
        if (req.xmlData?.mac) {
            storage.salvarHeartbeat(req.xmlData.mac);
        }
        return res.sendStatus(200);
    }
    
    // Placa detectada (grande)
    if (req.xmlData?.plateNumber) {
        console.log(`🚗 PLACA: ${req.xmlData.plateNumber}\n`);
        storage.salvarPlaca(req.xmlData);
        return res.sendStatus(200);
    }
    
    res.sendStatus(200);
};