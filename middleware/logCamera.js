const extrairTodosCDATA = require('../utils/extrairTodosCDATA');
const fs = require('fs');

module.exports = function logCamera(req, res, next) {
    const timestamp = new Date().toISOString();
    
    // Se for XML, extrai os dados
    if (req.body && req.body.includes('<?xml')) {
        const dadosExtraidos = extrairTodosCDATA(req.body);
        req.xmlData = dadosExtraidos.dados;
        
        // Log limpo - apenas dados extraídos
        console.log(`
[${timestamp}] ${req.method} ${req.url}
DADOS EXTRAÍDOS:
${dadosExtraidos.array.join('\n')}
${'='.repeat(60)}
        `);
        
        // Salva em arquivo
        fs.appendFileSync('camera-requests.log', 
            `[${timestamp}] ${req.method} ${req.url}\n` +
            `DADOS EXTRAÍDOS:\n${dadosExtraidos.array.join('\n')}\n` +
            '='.repeat(60) + '\n'
        );
    }
    
    next();
};