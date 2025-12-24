function extrairTodosCDATA(xml) {
  const regex = /<(\w+)[^>]*><!\[CDATA\[(.*?)\]\]><\/\1>/g;
  const resultados = [];
  const objeto = {};
  let match;

  while ((match = regex.exec(xml)) !== null) {
    const chave = match[1];
    const valor = match[2].trim();
    
    resultados.push(`${chave}: ${valor}`);
    objeto[chave] = valor; // Adiciona ao objeto
  }

  return {
    array: resultados,    // Para logs/debug
    dados: objeto         // Para acessar facilmente
  };
}

module.exports = extrairTodosCDATA;