const handleAlarmData = require('./handleAlarmData');

exports.processarRequisicao = function(req, res) {
    const tamanho = req.body?.length || 0;
    
    // Heartbeat (pequeno)
    if (tamanho < 1000) {
        console.log('📡 HEARTBEAT\n');
        return res.sendStatus(200);
    }
    
    // Placa detectada (grande)
    if (req.xmlData?.plateNumber) {
        console.log(`🚗 PLACA: ${req.xmlData.plateNumber}\n`);
        return handleAlarmData(req, res);
    }
    
    res.sendStatus(200);
};