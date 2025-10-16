class Parquimetro {
    constructor() {
        this.valorMinimo = 1.00;
        this.valorPorHora = 2.00;
    }

    calcularTempo(valorInserido) {
        // Converte o valor para número e arredonda para 2 casas decimais
        const valor = parseFloat(valorInserido).toFixed(2);

        if (valor < this.valorMinimo) {
            return {
                status: 'erro',
                mensagem: 'Valor insuficiente. O valor mínimo é R$ 1,00.'
            };
        }

        // Calcula o tempo em horas
        const horas = Math.floor(valor / this.valorPorHora);
        const minutos = Math.floor((valor % this.valorPorHora) / (this.valorPorHora / 60));
        
        // Calcula o troco
        const valorTotal = (horas * this.valorPorHora) + (minutos * (this.valorPorHora / 60));
        const troco = (valor - valorTotal).toFixed(2);

        return {
            status: 'sucesso',
            tempo: {
                horas,
                minutos
            },
            troco: troco > 0 ? troco : 0
        };
    }
}

// Instância do parquímetro
const parquimetro = new Parquimetro();

// Função para calcular o tempo quando o botão for clicado
function calcularTempo() {
    const valorInput = document.getElementById('valor');
    const resultadoDiv = document.getElementById('resultado');
    
    const resultado = parquimetro.calcularTempo(valorInput.value);
    
    if (resultado.status === 'erro') {
        resultadoDiv.className = 'resultado erro';
        resultadoDiv.innerHTML = `<p>${resultado.mensagem}</p>`;
    } else {
        resultadoDiv.className = 'resultado sucesso';
        const tempoStr = `${resultado.tempo.horas} hora(s) e ${resultado.tempo.minutos} minuto(s)`;
        const trocoStr = resultado.troco > 0 ? `<p>Troco: R$ ${resultado.troco}</p>` : '';
        
        resultadoDiv.innerHTML = `
            <p>Tempo de estacionamento: ${tempoStr}</p>
            ${trocoStr}
        `;
    }
}