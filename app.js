
function calcularCorrente() {
  const tipo = document.getElementById("tipoCircuito").value;
  const tensao = Number(document.getElementById("tensao").value);
  const potencia = Number(document.getElementById("potencia").value);
  const fp = Number(document.getElementById("fatorPotencia").value);

  if (tensao <= 0 || potencia <= 0 || fp <= 0 || fp > 1) {
    alert("Informe valores válidos. O fator de potência deve estar entre 0 e 1.");
    return;
  }

  let corrente;

  if (tipo === "tri") {
    corrente = potencia / (Math.sqrt(3) * tensao * fp);
  } else {
    corrente = potencia / (tensao * fp);
  }

  document.getElementById("resultadoEletrico").textContent =
    "Corrente calculada: " + corrente.toFixed(2) + " A";
}

function calcularConsumo() {
  const potencia = Number(document.getElementById("potenciaConsumo").value);
  const horas = Number(document.getElementById("horasUso").value);
  const dias = Number(document.getElementById("diasUso").value);

  if (potencia <= 0 || horas <= 0 || horas > 24 || dias <= 0 || dias > 31) {
    alert("Informe valores válidos de potência, horas e dias.");
    return;
  }

  const consumo = (potencia / 1000) * horas * dias;

  document.getElementById("resultadoConsumo").textContent =
    "Consumo mensal: " + consumo.toFixed(2) + " kWh";
}

function calcularArea() {
  const comprimento = Number(document.getElementById("comprimento").value);
  const largura = Number(document.getElementById("largura").value);

  if (comprimento <= 0 || largura <= 0) {
    alert("Informe medidas válidas.");
    return;
  }

  const area = comprimento * largura;

  document.getElementById("resultado").textContent =
    "Área: " + area.toLocaleString("pt-BR") + " m²";
}

function calcularVolume() {
  const c = Number(document.getElementById("c").value);
  const l = Number(document.getElementById("l").value);
  const a = Number(document.getElementById("a").value);

  if (c <= 0 || l <= 0 || a <= 0) {
    alert("Informe as três medidas válidas.");
    return;
  }

  const volume = c * l * a;

  document.getElementById("resultadoVolume").textContent =
    "Volume: " + volume.toLocaleString("pt-BR") + " m³";
}

function salvarCliente() {
  const campo = document.getElementById("cliente");
  const nome = campo.value.trim();

  if (!nome) {
    alert("Digite o nome do cliente ou da obra.");
    return;
  }

  const clientes = JSON.parse(
    localStorage.getItem("engenhariaClientes") || "[]"
  );

  clientes.push(nome);

  localStorage.setItem(
    "engenhariaClientes",
    JSON.stringify(clientes)
  );

  campo.value = "";
  mostrarClientes();
}

function mostrarClientes() {
  const clientes = JSON.parse(
    localStorage.getItem("engenhariaClientes") || "[]"
  );

  const lista = document.getElementById("lista");

  lista.innerHTML = "";

  clientes.forEach(nome => {
    const item = document.createElement("li");
    item.textContent = nome;
    lista.appendChild(item);
  });
}

mostrarClientes();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}

function atualizarModoDimensionamento() {
  const modo = document.getElementById("modoDimensionamento").value;
  const campos = document.getElementById("camposManuais");

  campos.style.display = modo === "manual" ? "block" : "none";
}

function calcularDimensionamento() {
  const fase = document.getElementById("faseDimensionamento").value;
  const tensao = Number(document.getElementById("tensaoDimensionamento").value);
  const potencia = Number(document.getElementById("potenciaDimensionamento").value);
  const fp = Number(document.getElementById("fpDimensionamento").value);
  const comprimento = Number(document.getElementById("comprimentoCircuito").value);
  const material = document.getElementById("materialCondutor").value;
  const quedaMaxima = Number(document.getElementById("quedaMaxima").value);
  const modo = document.getElementById("modoDimensionamento").value;

  const resultado = document.getElementById("resultadoDimensionamento");

  if (
    tensao <= 0 || potencia <= 0 || fp <= 0 || fp > 1 ||
    comprimento <= 0 || quedaMaxima <= 0
  ) {
    resultado.textContent = "Preencha os dados corretamente.";
    return;
  }

  let corrente;

  if (fase === "tri") {
    corrente = potencia / (Math.sqrt(3) * tensao * fp);
  } else {
    corrente = potencia / (tensao * fp);
  }

  const resistividade = material === "cobre" ? 0.0175 : 0.0282;
  const fatorFase = fase === "tri" ? Math.sqrt(3) : 2;

  const secoes = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50];

  function calcularQueda(secao) {
    const quedaV = (fatorFase * resistividade * comprimento * corrente) / secao;
    return {
      volts: quedaV,
      percentual: (quedaV / tensao) * 100
    };
  }

  let secao;
  let disjuntorTexto = "";

  if (modo === "manual") {
    secao = Number(document.getElementById("secaoManual").value);

    const disjuntor = Number(document.getElementById("disjuntorManual").value);

    disjuntorTexto = "\nDisjuntor escolhido: " + disjuntor + " A";

    if (disjuntor < corrente) {
      disjuntorTexto += "\nATENÇÃO: disjuntor abaixo da corrente calculada.";
    }
  } else {
    secao = secoes.find(s => calcularQueda(s).percentual <= quedaMaxima);

    if (!secao) {
      resultado.textContent =
        "Nenhuma seção da lista atende ao limite de queda de tensão. Será necessário avaliar uma seção maior.";
      return;
    }
  }

  const queda = calcularQueda(secao);

  resultado.textContent =
    "Corrente calculada: " + corrente.toFixed(2) + " A" +
    "\nSeção avaliada: " + secao + " mm²" +
    "\nQueda de tensão estimada: " + queda.volts.toFixed(2) + " V" +
    "\nQueda percentual: " + queda.percentual.toFixed(2) + "%" +
    "\nLimite informado: " + quedaMaxima + "%" +
    disjuntorTexto +
    "\n\nATENÇÃO: cálculo preliminar. A seção automática considera somente queda de tensão. Não confirma capacidade de corrente, proteção ou conformidade com a NBR 5410. É necessária análise técnica completa.";
}

document.getElementById("modoDimensionamento")
  .addEventListener("change", atualizarModoDimensionamento);

atualizarModoDimensionamento();
