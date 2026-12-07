// 1. Elementos da página
const caixas = document.querySelectorAll(".escolha");
const total = document.getElementById("total");
const botaoLimpar = document.getElementById("limpar");

// 2. Calcula o total dos pratos marcados
function calcularTotal() {
    let soma = 0;

    caixas.forEach(function (caixa) {
        if (caixa.checked) {
            soma = soma + Number(caixa.value);
        }
    });

    total.textContent = soma;

    if (soma > 0) {
        total.style.color = "green";
    } else {
        total.style.color = "black";
    }
}

// 3. Evento "change": recalcula ao marcar ou desmarcar
caixas.forEach(function (caixa) {
    caixa.addEventListener("change", calcularTotal);
});

// 4. Evento "click": limpa o pedido
if (botaoLimpar) {
    botaoLimpar.addEventListener("click", function () {
        caixas.forEach(function (caixa) {
            caixa.checked = false;
        });
        calcularTotal();
    });
}

// 5. Calcula logo ao abrir a página (só se o total existir nesta página)
if (total) {
    calcularTotal();
}