// controllers/handleAlarmData.js
module.exports = function handleAlarmData(req, res) {
    try {
        const dados = req.xmlData;
        
        if (!dados || !dados.plateNumber) {
            console.error('❌ Placa não encontrada nos dados');
            return res.sendStatus(400);
        }
        
        console.log('✅ Processando placa:', dados.plateNumber);
        
        // Aqui você processa e salva no banco
        // const resultado = await salvarPlaca({
        //     placa: dados.plateNumber,
        //     camera: dados.deviceName,
        //     mac: dados.mac,
        //     sn: dados.sn,
        //     timestamp: new Date()
        // });
        
        res.sendStatus(200);
    } catch (error) {
        console.error('❌ Erro ao processar placa:', error);
        res.sendStatus(500);
    }
};