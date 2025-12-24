const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

// Cria diretório se não existir
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Salvar placa
exports.salvarPlaca = function(placa) {
    try {
        const timestamp = Date.now();
        const filename = path.join(DATA_DIR, `placa-${timestamp}.json`);
        
        const dados = {
            placa: placa.plateNumber,
            camera: placa.deviceName,
            mac: placa.mac,
            sn: placa.sn,
            timestamp
        };
        
        fs.writeFileSync(filename, JSON.stringify(dados));
        this.adicionarLog('placa', `Placa detectada: ${placa.plateNumber}`);
        
        return dados;
    } catch (error) {
        console.error('Erro ao salvar placa:', error);
        return null;
    }
};

// Salvar heartbeat
exports.salvarHeartbeat = function(mac) {
    try {
        const statusFile = path.join(DATA_DIR, 'camera-status.json');
        const dados = {
            mac,
            timestamp: Date.now()
        };
        
        fs.writeFileSync(statusFile, JSON.stringify(dados));
        this.adicionarLog('heartbeat', `Heartbeat recebido de ${mac}`);
    } catch (error) {
        console.error('Erro ao salvar heartbeat:', error);
    }
};

// Adicionar log
exports.adicionarLog = function(tipo, mensagem) {
    try {
        const logsFile = path.join(DATA_DIR, 'logs.json');
        let logs = [];
        
        if (fs.existsSync(logsFile)) {
            logs = JSON.parse(fs.readFileSync(logsFile, 'utf8'));
        }
        
        logs.push({
            tipo,
            mensagem,
            timestamp: Date.now()
        });
        
        // Mantém apenas últimos 100 logs
        if (logs.length > 100) {
            logs = logs.slice(-100);
        }
        
        fs.writeFileSync(logsFile, JSON.stringify(logs));
    } catch (error) {
        console.error('Erro ao salvar log:', error);
    }
};

// Obter todas as placas
exports.obterPlacas = function() {
    try {
        const files = fs.readdirSync(DATA_DIR)
            .filter(f => f.startsWith('placa-'))
            .sort()
            .reverse();
        
        return files.map(file => {
            const content = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
            return JSON.parse(content);
        });
    } catch (error) {
        console.error('Erro ao obter placas:', error);
        return [];
    }
};

// Obter logs
exports.obterLogs = function() {
    try {
        const logsFile = path.join(DATA_DIR, 'logs.json');
        if (fs.existsSync(logsFile)) {
            return JSON.parse(fs.readFileSync(logsFile, 'utf8'));
        }
        return [];
    } catch (error) {
        console.error('Erro ao obter logs:', error);
        return [];
    }
};

// Obter status da câmera
exports.obterStatusCamera = function() {
    try {
        const statusFile = path.join(DATA_DIR, 'camera-status.json');
        if (fs.existsSync(statusFile)) {
            return JSON.parse(fs.readFileSync(statusFile, 'utf8'));
        }
        return null;
    } catch (error) {
        console.error('Erro ao obter status:', error);
        return null;
    }
};

// Limpar dados
exports.limparDados = function() {
    try {
        const files = fs.readdirSync(DATA_DIR);
        files.forEach(file => {
            fs.unlinkSync(path.join(DATA_DIR, file));
        });
        return true;
    } catch (error) {
        console.error('Erro ao limpar dados:', error);
        return false;
    }
};