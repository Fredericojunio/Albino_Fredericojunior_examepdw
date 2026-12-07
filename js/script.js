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

// 6. Elementos do formulário (só existe em contacto.html)
const formulario = document.getElementById("formulario");

// 7. Escreve uma mensagem no <span> de erro de um campo
function mostrarErro(campo, mensagem) {
    document.getElementById("erro-" + campo).textContent = mensagem;
}

// 8. Evento "submit": valida antes de enviar
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        let temErros = false;

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const pessoas = document.getElementById("pessoas").value;
        const turno = document.getElementById("turno").value;

        ["nome", "email", "telefone", "pessoas", "turno"].forEach(function (campo) {
            mostrarErro(campo, "");
        });

        if (nome === "") {
            mostrarErro("nome", "Escreva o seu nome.");
            temErros = true;
        }

        if (email === "") {
            mostrarErro("email", "Escreva o seu email.");
            temErros = true;
        } else if (!email.includes("@") || !email.includes(".")) {
            mostrarErro("email", "Email inválido.");
            temErros = true;
        }

        if (!/^[0-9]{9}$/.test(telefone)) {
            mostrarErro("telefone", "O telefone deve ter 9 dígitos.");
            temErros = true;
        }

        if (pessoas === "" || Number(pessoas) < 1 || Number(pessoas) > 20) {
            mostrarErro("pessoas", "Indique entre 1 e 20 pessoas.");
            temErros = true;
        }

        if (turno === "") {
            mostrarErro("turno", "Escolha um turno.");
            temErros = true;
        }

        if (temErros) {
            evento.preventDefault();
        } else {
            alert("Reserva enviada com sucesso!");
        }
    });
}
