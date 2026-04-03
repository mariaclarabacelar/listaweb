const precoGasolina = 6.79;
const precoEtanol = 5.40;
const precoDiesel = 6.20;

// 1. Arrow Function
const formatarMoeda = (valor) => {
    return "R$ " + valor.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

// 1. Arrow Function + 3. Validações
const calcularAbastecimento = (precoCombustivel, litros) => {
    const campoResultado = document.getElementById("resultado");

    if (isNaN(litros) || litros === "") {
        alert("O campo de litros não pode estar vazio!");
        campoResultado.textContent = "Insira um valor.";
        return;
    }

    if (litros <= 0) {
        alert("A quantidade de litros deve ser maior que zero!");
        campoResultado.textContent = "Valor inválido.";
        return;
    }

    let valorTotal = precoCombustivel * litros;
    campoResultado.textContent = formatarMoeda(valorTotal);
};

// 1. Arrow Function + 2. Objeto em vez de Switch
const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litros = parseFloat(document.getElementById("litros").value);

    const tabelaPrecos = {
        "gasolina": precoGasolina,
        "etanol": precoEtanol,
        "diesel": precoDiesel
    };

    const precoPorLitro = tabelaPrecos[tipo];

    if (!precoPorLitro) {
        return;
    }

    calcularAbastecimento(precoPorLitro, litros);
};

// Eventos
document.getElementById("combustivel").addEventListener("change", atualizarValor);
document.getElementById("litros").addEventListener("input", atualizarValor);

// 1. Função anônima do keydown como Arrow Function
document.getElementById("litros").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        atualizarValor();
    }
});