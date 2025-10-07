const formImc = document.querySelector("#formImc");

formImc.addEventListener("submit", (ev) => {
    ev.preventDefault();

    const inPeso = document.querySelector("#peso").value.trim();
    const inAltura = document.querySelector("#altura").value.trim();

    const peso = parseFloat(inPeso);
    const altura = parseFloat(inAltura);

    if (peso === "" && altura === "") {
        alert(`Preencha peso e altura corretamente!`);
        return;
    }

    const imc = peso / Math.pow(altura, 2);

    const mensagemAntiga = formImc.querySelector("p");

    if (mensagemAntiga) {
        mensagemAntiga.remove();
    }

    const p = document.createElement("p");

    if (imc < 18.5) {
        p.textContent = `Seu IMC é de ${imc.toFixed(2)} ,baixo peso!`;
        p.style.color = "#a6ad22";
    } else if (imc >= 18.5 && imc <= 24.9) {
        p.textContent = `Seu IMC é de ${imc.toFixed(2)} ,peso normal!`;
        p.style.color = "#2aca48";
    } else if (imc >= 25 && imc <= 29.9) {
        p.textContent = `Seu IMC é de ${imc.toFixed(2)} ,sobrepeso!`;
        p.style.color = "#b62008ff";
    } else if (imc >= 30 && imc <= 34.9) {
        p.textContent = `Seu IMC é de ${imc.toFixed(2)} ,obesidade grau I !`;
        p.style.color = "#bb0707ff";
    } else if (imc >= 35 && imc <= 39.9) {
        p.textContent = `Seu IMC é de ${imc.toFixed(2)} ,obesidade grau II !!`;
        p.style.color = "#7a0404ff";
    } else if (imc >= 40) {
        p.textContent = `Seu IMC é de ${imc.toFixed(
            2
        )} ,obesidade grau III !!!`;
        p.style.color = "#3d0101ff";
    }

    formImc.append(p);
});

const btnMudarTema = document.querySelector("#mudarTema");
const body = document.body;

btnMudarTema.addEventListener("click", () => {
    const modoEscuroAtivo = body.classList.toggle("dark-theme");

    if (modoEscuroAtivo) {
        localStorage.setItem("tema", "escuro");
        btnMudarTema.textContent = "☀️ Modo Claro";
    } else {
        localStorage.setItem("tema", "claro");
        btnMudarTema.textContent = "🌙 Modo Escuro";
    }
});

const botaoLimparInputs = document.createElement("button");
botaoLimparInputs.textContent = "Limpar";
botaoLimparInputs.setAttribute("id", "btnLimpar");
formImc.append(botaoLimparInputs);

botaoLimparInputs.addEventListener("click", () => {
    formImc.querySelectorAll("input").forEach((input) => {
        input.value = "";
    });
});
