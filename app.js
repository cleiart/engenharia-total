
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
  const curva = document.getElementById("curvaDisjuntorManual");
console.log("Campo da curva encontrado:", curva);
  const modo = document.getElementById("modoDimensionamento").value;
  const campos = document.getElementById("camposManuais");

  campos.style.display = modo === "manual" ? "block" : "none";

  const metodo = document.getElementById("metodoInstalacao").value;
  const campoEnterrado = document.getElementById("tipoInstalacaoEnterrada");

  campoEnterrado.style.display = metodo === "D" ? "block" : "none";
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
const isolacao = document.getElementById("isolacaoCondutor").value;
const metodo = document.getElementById("metodoInstalacao").value;
const temperatura = Number(document.getElementById("temperaturaAmbiente").value);
const agrupamento = Number(document.getElementById("agrupamentoCircuitos").value);
  const disposicaoAgrupamento = document.getElementById("disposicaoAgrupamento").value;
  const tipoEnterrado = document.getElementById("tipoEnterrado").value;
  const distanciaCircuitosEnterrados = Number(
  document.getElementById("distanciaCircuitosEnterrados").value
);
  const distanciaEnterradaTexto =
  document.getElementById("distanciaCircuitosEnterrados").value.trim();
const condutoresCarregados = Number(document.getElementById("condutoresCarregados").value);
 const disposicaoF = document.getElementById("disposicaoF").value;
  const resultado = document.getElementById("resultadoDimensionamento");

  if (
  tensao <= 0 || potencia <= 0 || fp <= 0 || fp > 1 ||
  comprimento <= 0 || quedaMaxima <= 0 ||
  temperatura < 0 ||
  !Number.isFinite(distanciaCircuitosEnterrados) ||
  distanciaCircuitosEnterrados < 0 ||
  (metodo === "D" &&
    agrupamento > 1 &&
    distanciaEnterradaTexto === "") ||
  agrupamento < 1 ||
  !Number.isInteger(agrupamento) ||
  (
    metodo === "F" && (
      (condutoresCarregados !== 2 && condutoresCarregados !== 3) ||
      (condutoresCarregados === 2 && disposicaoF !== "justapostos") ||
      (condutoresCarregados === 3 &&
        disposicaoF !== "trifolio" &&
        disposicaoF !== "plano")
    )
  )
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
function obterFatorTemperatura(temperatura, isolacao, metodo) {
  const tabelaAr = {
    10: [1.22, 1.15],
    15: [1.17, 1.12],
    20: [1.12, 1.08],
    25: [1.06, 1.04],
    30: [1.00, 1.00],
    35: [0.94, 0.96],
    40: [0.87, 0.91],
    45: [0.79, 0.87],
    50: [0.71, 0.82],
    55: [0.61, 0.76],
    60: [0.50, 0.71],
    65: [null, 0.65],
    70: [null, 0.58],
    75: [null, 0.50],
    80: [null, 0.41]
  };

  const tabelaSolo = {
    10: [1.10, 1.07],
    15: [1.05, 1.04],
    20: [1.00, 1.00],
    25: [0.95, 0.96],
    30: [0.89, 0.93],
    35: [0.84, 0.89],
    40: [0.77, 0.85],
    45: [0.71, 0.80],
    50: [0.63, 0.76],
    55: [0.55, 0.71],
    60: [0.45, 0.65],
    65: [null, 0.60],
    70: [null, 0.53],
    75: [null, 0.46],
    80: [null, 0.38]
  };

  const tabela = metodo === "D" ? tabelaSolo : tabelaAr;
  const temperaturas = Object.keys(tabela).map(Number);

  const temperaturaUsada = temperaturas.find(
    t => t >= temperatura
  );

  if (temperaturaUsada === undefined) return null;

  const indice = isolacao === "PVC" ? 0 : 1;

  return tabela[temperaturaUsada][indice];
    }
  const secoes = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240];

  function calcularQueda(secao) {
    const quedaV = (fatorFase * resistividade * comprimento * corrente) / secao;
    return {
      volts: quedaV,
      percentual: (quedaV / tensao) * 100
    };
  }

const fatorTemperatura = obterFatorTemperatura(
  temperatura,
  isolacao,
  metodo
);

const fatorAgrupamento = obterFatorAgrupamento(
  agrupamento,
  disposicaoAgrupamento,
  metodo
);

if (fatorTemperatura === null) {
  resultado.textContent =
    "Temperatura fora da faixa disponível.";
  return;
}
if (fatorAgrupamento === null) {
  if (metodo === "D") {
    resultado.textContent =
      "O dimensionamento para instalações enterradas está em desenvolvimento. Os fatores específicos ainda precisam ser implementados e validados.";
  } else {
    resultado.textContent =
      "Não existe fator de agrupamento disponível para essa combinação de instalação. Revise o método e a disposição dos circuitos.";
  }

  return;
}

let secao;
let disjuntorTexto = "";
let capacidadeBase;
let capacidadeCorrigida;
let avisoCapacidade = "";

if (modo === "manual") {
  secao = Number(
    document.getElementById("secaoManual").value
  );

  const disjuntor = Number(
  document.getElementById("disjuntorManual").value
);

const polosDisjuntor = Number(
  document.getElementById("polosDisjuntorManual").value
);

const curvaDisjuntor = document.getElementById(
  "curvaDisjuntorManual"
).value;

const textoCurtoCircuito = document
  .getElementById("curtoCircuitoPresumido")
  .value.trim();

const curtoCircuitoPresumido =
  textoCurtoCircuito === ""
    ? null
    : Number(textoCurtoCircuito);

// A corrente de curto-circuito será obtida
// futuramente pelo cálculo automático.

const fabricantesCadastrados = JSON.parse(
  localStorage.getItem("engenhariaDisjuntoresFabricantes") || "[]"
);


const disjuntoresCompativeis = fabricantesCadastrados.filter(item =>
  Number(item.corrente) === Number(disjuntor) &&
  String(item.curva).trim() === String(curvaDisjuntor).trim() &&
  Number(item.polos) === Number(polosDisjuntor)
);
  
const resultadoInterrupcao = disjuntoresCompativeis.map(item => {
  const capacidades = item.capacidades || [{
    tensao: item.tensao || "",
    ka: item.ka,
    tipoKa: item.tipoKa || "Icn"
  }];

  const tensoesUtilizacao = item.tensoesUtilizacao || [];

 const tensaoReferenciaDisjuntor = ({
  220: 230,
  380: 400
})[tensao] ?? tensao;

const tensaoUtilizacaoCompativel = tensoesUtilizacao.some(
  tensaoAutorizada => Number(tensaoAutorizada) === tensaoReferenciaDisjuntor
);

const capacidadeEncontrada = capacidades.find(capacidade =>
  Number(String(capacidade.tensao).trim()) === tensaoReferenciaDisjuntor
);
  if (!capacidadeEncontrada) {
    return {
      marca: item.marca,
      modelo: item.modelo,
      capacidadeKA: null,
      tipoKa: null,
      tipoCompativel: false,
      atende: false,
      tensaoCompativel: false,
      tensaoUtilizacaoCompativel
    };
  }

  const tipoCompativel = capacidadeEncontrada.tipoKa === "Icn";

  const tensaoCompativel = tensaoUtilizacaoCompativel;

  const atende =
    curtoCircuitoPresumido !== null &&
    tipoCompativel &&
    tensaoCompativel &&
    Number(capacidadeEncontrada.ka) >= curtoCircuitoPresumido;

  return {
    marca: item.marca,
    modelo: item.modelo,
    capacidadeKA: capacidadeEncontrada.ka,
    tipoKa: capacidadeEncontrada.tipoKa,
    tipoCompativel,
    atende,
    tensaoCompativel,
    tensaoUtilizacaoCompativel
  };
});


  if (!secoes.includes(secao)) {
    resultado.textContent = "Selecione uma seção válida.";
    return;
  }

  capacidadeBase = obterCapacidadeCorrente(
    metodo,
    material,
    isolacao,
    condutoresCarregados,
    secao,
    disposicaoF
  );

  if (capacidadeBase === null) {
    resultado.textContent =
      "Não existe capacidade cadastrada para essa combinação.";
    return;
  }

  capacidadeCorrigida =
    capacidadeBase * fatorTemperatura * fatorAgrupamento;

disjuntorTexto =
  "\nDisjuntor escolhido: " + disjuntor + " A" +
  "\nCurva de disparo: " + curvaDisjuntor;

if (resultadoInterrupcao.length === 0) {
  disjuntorTexto +=
    "\nCapacidade de interrupção: NÃO VERIFICADA - nenhum modelo compatível cadastrado.";

} else {
  resultadoInterrupcao.forEach(item => {
    disjuntorTexto +=
      "\nFabricante: " + item.marca +
      " | Modelo: " + item.modelo;

    if (!item.tensaoUtilizacaoCompativel) {
      disjuntorTexto +=
        "\nTensão de utilização: NÃO CONFIRMADA - " +
        tensao + " V não consta entre as tensões autorizadas.";

    } else if (item.capacidadeKA === null) {
      disjuntorTexto +=
        "\nCapacidade de interrupção: NÃO VERIFICADA - não há capacidade kA cadastrada para " +
        tensao + " V.";

    } else {
      disjuntorTexto +=
        "\nCapacidade: " + item.capacidadeKA + " kA" +
        " | Classificação: " + item.tipoKa;

      if (curtoCircuitoPresumido === null) {
        disjuntorTexto +=
          "\nVerificação de kA: PENDENTE - informe a corrente de curto-circuito presumida.";

      } else if (!item.tipoCompativel) {
        disjuntorTexto +=
          "\nVerificação de kA: NÃO COMPARADA AUTOMATICAMENTE - requer análise técnica.";

      } else {
        disjuntorTexto +=
          "\nVerificação numérica de kA: " +
          (item.atende
            ? "ATENDE À COMPARAÇÃO"
            : "NÃO ATENDE À COMPARAÇÃO");
      }
    }
  });
}

  if (disjuntor < corrente) {
    disjuntorTexto +=
      "\nATENÇÃO: disjuntor abaixo da corrente calculada.";
  }

  if (corrente > capacidadeCorrigida) {
    avisoCapacidade =
      "\nATENÇÃO: corrente acima da capacidade corrigida do cabo.";
  }
  if (disjuntor > capacidadeCorrigida) {
  disjuntorTexto +=
    "\nATENÇÃO: disjuntor acima da capacidade corrigida do cabo.";
  }
if (
  corrente <= disjuntor &&
  disjuntor <= capacidadeCorrigida
) {
  disjuntorTexto +=
    "\nCoordenação de sobrecarga: ATENDE (Ib ≤ In ≤ Iz).";
} else {
  disjuntorTexto +=
    "\nCoordenação de sobrecarga: NÃO ATENDE (Ib ≤ In ≤ Iz).";
}
} else {
  secao = secoes.find(s => {
    const capacidade = obterCapacidadeCorrente(
      metodo,
      material,
      isolacao,
      condutoresCarregados,
      s,
      disposicaoF
    );
console.log(
  "TESTE MÉTODO F:",
  "Disposição:", disposicaoF,
  "Seção:", s,
  "Capacidade:", capacidade
);
    if (capacidade === null) return false;

    const corrigida =
      capacidade * fatorTemperatura * fatorAgrupamento;

    return (
      corrigida >= corrente &&
      calcularQueda(s).percentual <= quedaMaxima
    );
  });

  if (!secao) {
    resultado.textContent =
      "Nenhuma seção cadastrada atende aos critérios de corrente e queda de tensão.";
    return;
  }

  capacidadeBase = obterCapacidadeCorrente(
    metodo,
    material,
    isolacao,
    condutoresCarregados,
    secao,
    disposicaoF
  );

  capacidadeCorrigida =
    capacidadeBase * fatorTemperatura * fatorAgrupamento;
}


let descricaoInstalacao = "";

if (metodo === "B1") {
  descricaoInstalacao = "Condutores isolados em eletroduto";
} else if (metodo === "B2") {
  descricaoInstalacao = "Cabo multipolar em eletroduto";
} else if (metodo === "C") {
  descricaoInstalacao = "Cabos sobre superfície";
} else if (metodo === "D") {
  descricaoInstalacao = tipoEnterrado === "direto_protegido"
    ? "Cabo diretamente enterrado com proteção mecânica"
    : "Cabo em eletroduto subterrâneo";
} else if (metodo === "E") {
  descricaoInstalacao = "Cabo multipolar ao ar livre";
} else if (metodo === "F") {
  descricaoInstalacao = "Cabos unipolares ao ar livre";
}

if (fatorTemperatura === null) {
  resultado.textContent =
    "Temperatura fora da faixa disponível para essa isolação.";
  return;
      }
  const queda = calcularQueda(secao);

  resultado.textContent =
    "Corrente calculada: " + corrente.toFixed(2) + " A" +
    "\nSeção avaliada: " + secao + " mm²" +
    "\nCapacidade de corrente corrigida: " +
capacidadeCorrigida.toFixed(2) + " A" +
"\nFator de temperatura: " + fatorTemperatura +
"\nFator de agrupamento: " + fatorAgrupamento +
    "\nQueda de tensão estimada: " + queda.volts.toFixed(2) + " V" +
    "\nQueda percentual: " + queda.percentual.toFixed(2) + "%" +
    "\nInstalação: " + descricaoInstalacao +
    "\nLimite informado: " + quedaMaxima + "%" +
    disjuntorTexto +
    avisoCapacidade +
    "\n\nATENÇÃO: cálculo preliminar. A capacidade de corrente e a queda de tensão foram avaliadas, mas ainda é necessária a verificação da proteção, coordenação do disjuntor, condições reais de instalação e demais requisitos da NBR 5410.";
}

document.getElementById("modoDimensionamento")
  .addEventListener("change", atualizarModoDimensionamento);

atualizarModoDimensionamento();
document.getElementById("metodoInstalacao")
  .addEventListener("change", atualizarModoDimensionamento);
const bibliotecaCabos = [
  {material:"cobre", tipo:"flexivel", secao:1.5},
  {material:"cobre", tipo:"flexivel", secao:2.5},
  {material:"cobre", tipo:"flexivel", secao:4},
  {material:"cobre", tipo:"flexivel", secao:6},
  {material:"cobre", tipo:"flexivel", secao:10},
  {material:"cobre", tipo:"flexivel", secao:16},
  {material:"cobre", tipo:"flexivel", secao:25},
  {material:"cobre", tipo:"flexivel", secao:35},
  {material:"cobre", tipo:"flexivel", secao:50},
  {material:"cobre", tipo:"flexivel", secao:70},
  {material:"cobre", tipo:"flexivel", secao:95},
  {material:"cobre", tipo:"flexivel", secao:120},
  {material:"cobre", tipo:"flexivel", secao:150},
  {material:"cobre", tipo:"flexivel", secao:185},
  {material:"cobre", tipo:"flexivel", secao:240},

  {material:"cobre", tipo:"rigido", secao:1.5},
  {material:"cobre", tipo:"rigido", secao:2.5},
  {material:"cobre", tipo:"rigido", secao:4},
  {material:"cobre", tipo:"rigido", secao:6},
  {material:"cobre", tipo:"rigido", secao:10},
  {material:"cobre", tipo:"rigido", secao:16},
  {material:"cobre", tipo:"rigido", secao:25},
  {material:"cobre", tipo:"rigido", secao:35},
  {material:"cobre", tipo:"rigido", secao:50},
  {material:"cobre", tipo:"rigido", secao:70},
  {material:"cobre", tipo:"rigido", secao:95},
  {material:"cobre", tipo:"rigido", secao:120},
  {material:"cobre", tipo:"rigido", secao:150},
  {material:"cobre", tipo:"rigido", secao:185},
  {material:"cobre", tipo:"rigido", secao:240},

  {material:"aluminio", tipo:"flexivel", secao:16},
  {material:"aluminio", tipo:"flexivel", secao:25},
  {material:"aluminio", tipo:"flexivel", secao:35},
  {material:"aluminio", tipo:"flexivel", secao:50},
  {material:"aluminio", tipo:"flexivel", secao:70},
  {material:"aluminio", tipo:"flexivel", secao:95},
  {material:"aluminio", tipo:"flexivel", secao:120},
  {material:"aluminio", tipo:"flexivel", secao:150},
  {material:"aluminio", tipo:"flexivel", secao:185},
  {material:"aluminio", tipo:"flexivel", secao:240},

  {material:"aluminio", tipo:"rigido", secao:16},
  {material:"aluminio", tipo:"rigido", secao:25},
  {material:"aluminio", tipo:"rigido", secao:35},
  {material:"aluminio", tipo:"rigido", secao:50},
  {material:"aluminio", tipo:"rigido", secao:70},
  {material:"aluminio", tipo:"rigido", secao:95},
  {material:"aluminio", tipo:"rigido", secao:120},
  {material:"aluminio", tipo:"rigido", secao:150},
  {material:"aluminio", tipo:"rigido", secao:185},
  {material:"aluminio", tipo:"rigido", secao:240}
];

function consultarCabos() {
  const material = document.getElementById("filtroMaterialCabo").value;
  const tipo = document.getElementById("filtroTipoCabo").value;
  const secao = document.getElementById("filtroSecaoCabo").value;

  const encontrados = bibliotecaCabos.filter(cabo => {
    return (
      (material === "todos" || cabo.material === material) &&
      (tipo === "todos" || cabo.tipo === tipo) &&
      (secao === "todos" || cabo.secao === Number(secao))
    );
  });

  const resultado = document.getElementById("resultadoCabos");

  if (encontrados.length === 0) {
    resultado.textContent = "Nenhum cabo encontrado.";
    return;
  }

  resultado.innerHTML = "<h3>Cabos encontrados: " + encontrados.length + "</h3>";

  encontrados.forEach(cabo => {
    const item = document.createElement("p");
    item.textContent =
      "Material: " + cabo.material +
      " | Tipo: " + cabo.tipo +
      " | Seção: " + cabo.secao + " mm²";
    resultado.appendChild(item);
  });
}

const isolacoesCabos = [
  {
    nome: "PVC 70 °C",
    temperatura: 70,
    aplicacao: "Instalações elétricas de baixa tensão, conforme especificação do cabo."
  },
  {
    nome: "EPR 90 °C",
    temperatura: 90,
    aplicacao: "Instalações de baixa tensão com isolação EPR."
  },
  {
    nome: "XLPE 90 °C",
    temperatura: 90,
    aplicacao: "Instalações de baixa tensão com isolação XLPE."
  }
];

function consultarIsolacoes() {
  const resultado = document.getElementById("resultadoIsolacoes");

  if (!resultado) return;

  resultado.innerHTML = "<h3>Tipos de isolação disponíveis</h3>";

  isolacoesCabos.forEach(item => {
    const bloco = document.createElement("p");

    bloco.textContent =
      item.nome +
      " | Temperatura de referência: " + item.temperatura + " °C" +
      " | Aplicação: " + item.aplicacao;

    resultado.appendChild(bloco);
  });
}
console.log("Biblioteca de isolação carregada!");

const bibliotecaDisjuntores = [];

const correntesDisjuntores = [
  6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125
];

const polosDisjuntores = [1, 2, 3, 4];
const curvasDisjuntores = ["B", "C", "D"];

polosDisjuntores.forEach(polos => {
  correntesDisjuntores.forEach(corrente => {
    curvasDisjuntores.forEach(curva => {
      bibliotecaDisjuntores.push({
        polos,
        corrente,
        curva
      });
    });
  });
});




function consultarDisjuntores() {
  const polos = document.getElementById("filtroPolosDisjuntor").value;
  const corrente = document.getElementById("filtroCorrenteDisjuntor").value;
  const curva = document.getElementById("filtroCurvaDisjuntor").value;
  const ka = document.getElementById("filtroKADisjuntor").value;

  const genericos = bibliotecaDisjuntores.filter(item =>
    (polos === "todos" || item.polos === Number(polos)) &&
    (corrente === "todos" || item.corrente === Number(corrente)) &&
    (curva === "todas" || item.curva === curva)
  );

  const fabricantes = JSON.parse(
    localStorage.getItem("engenhariaDisjuntoresFabricantes") || "[]"
  );

  const reais = fabricantes.filter(item => {
    const capacidades = item.capacidades || [{
      ka: item.ka
    }];

    const atendeKA = ka === "todas" ||
      capacidades.some(capacidade =>
        Number(capacidade.ka) === Number(ka)
      );

    return (
      (polos === "todos" || Number(item.polos) === Number(polos)) &&
      (corrente === "todos" || Number(item.corrente) === Number(corrente)) &&
      (curva === "todas" || item.curva === curva) &&
      atendeKA
    );
  });

  const resultado = document.getElementById("resultadoDisjuntores");
  resultado.textContent = "";

  const titulo = document.createElement("h3");
  titulo.textContent =
    "Combinações genéricas: " + genericos.length +
    " | Fabricantes: " + reais.length;
  resultado.appendChild(titulo);

  genericos.forEach(item => {
    const bloco = document.createElement("p");
    bloco.textContent =
      "GENÉRICO | " + item.polos + " polos | " +
      item.corrente + " A | Curva " + item.curva +
      " | kA não cadastrado";
    resultado.appendChild(bloco);
  });

  reais.forEach(item => {
    const capacidades = item.capacidades || [{
      tensao: item.tensao || "",
      ka: item.ka,
      tipoKa: item.tipoKa || "Icn"
    }];

    const resumo = capacidades.map(capacidade =>
      capacidade.ka + " kA (" +
      capacidade.tipoKa + ") em " +
      capacidade.tensao + " V"
    ).join(" | ");

    const bloco = document.createElement("p");
    bloco.textContent =
      "FABRICANTE | " + item.marca + " | " +
      item.modelo + " | " + item.polos + " polos | " +
      item.corrente + " A | Curva " + item.curva +
      " | " + resumo;

    resultado.appendChild(bloco);
  });

  if (genericos.length === 0 && reais.length === 0) {
    resultado.appendChild(document.createTextNode(
      "Nenhum resultado encontrado para os filtros selecionados."
    ));
  }
}

function consultarDisjuntoresFabricantes() {
  const lista = JSON.parse(
    localStorage.getItem("engenhariaDisjuntoresFabricantes") || "[]"
  );

  const resultado = document.getElementById("resultadoDisjuntores");

  if (lista.length === 0) {
    resultado.textContent =
      "Nenhum disjuntor de fabricante cadastrado ainda.";
    return;
  }

  resultado.textContent = "Disjuntores de fabricantes cadastrados";

  lista.forEach(item => {
    const capacidades = item.capacidades || [{
      tensao: item.tensao || "",
      ka: item.ka,
      tipoKa: item.tipoKa || "Icn"
    }];

    const resumo = capacidades.map(capacidade =>
      capacidade.tensao + " V: " +
      capacidade.ka + " kA (" +
      capacidade.tipoKa + ")"
    ).join(" | ");

    const bloco = document.createElement("p");

    bloco.textContent =
      item.marca + " | " +
      item.modelo + " | " +
      item.polos + " polos | " +
      item.corrente + " A | Curva " +
      item.curva + " | " + resumo;

    resultado.appendChild(bloco);
  });
}

console.log("Biblioteca de disjuntores carregada!");
console.log("Total de combinações:", bibliotecaDisjuntores.length);
const chaveDisjuntoresFabricantes = "engenhariaDisjuntoresFabricantes";


function salvarDisjuntorFabricante() {
  const marca = document.getElementById("marcaDisjuntor").value.trim();
  const modelo = document.getElementById("modeloDisjuntor").value.trim();
  const polos = Number(document.getElementById("polosFabricante").value);
  const corrente = Number(document.getElementById("correnteFabricante").value);
  const curva = document.getElementById("curvaFabricante").value;
  const referencia = document.getElementById("referenciaFabricante").value.trim();
const textoTensoesUtilizacao = document
  .getElementById("tensoesUtilizacaoFabricante")
  .value.trim();
  const textoCapacidades = document
    .getElementById("capacidadesFabricante")
    .value.trim();

  if (!marca || !modelo || !referencia || corrente <= 0 || !textoCapacidades) {
    alert("Preencha todos os campos com dados válidos.");
    return;
  }

  const linhas = textoCapacidades.split("\n").filter(linha => linha.trim() !== "");

  const capacidades = [];

  for (const linha of linhas) {
    const partes = linha.split(";").map(parte => parte.trim());

    if (partes.length !== 3) {
      alert("Formato inválido. Use: tensão; kA; tipo.");
      return;
    }

    const tensao = partes[0];
    const ka = Number(partes[1].replace(",", "."));
    const tipoKa = partes[2].toUpperCase();
if (
 ! /^\d+(\.\d+)?$/.test(tensao) || 
  !Number.isFinite(ka) ||
  ka <= 0 ||
  !["ICN", "ICU", "ICS"].includes(tipoKa)
) {
      alert("Verifique os dados da linha: " + linha);
      return;
    }

    capacidades.push({
      tensao,
      ka,
      tipoKa: tipoKa === "ICN" ? "Icn" :
              tipoKa === "ICU" ? "Icu" : "Ics"
    });
  }


  const tensoesUtilizacao = textoTensoesUtilizacao === ""
    ? []
    : textoTensoesUtilizacao.split(";").map(tensao => Number(tensao.trim().replace(",", ".")));

  if (
    tensoesUtilizacao.some(tensao =>
      !Number.isFinite(tensao) || tensao <= 0
    ) ||
    new Set(tensoesUtilizacao).size !== tensoesUtilizacao.length
  ) {
    alert("Informe tensões válidas, positivas e sem repetição.");
    return;
  }

  const disjuntores = JSON.parse(
    localStorage.getItem(chaveDisjuntoresFabricantes) || "[]"
  );

  const primeiraCapacidade = capacidades[0];

  const novoDisjuntor = {
    marca,
    modelo,
    polos,
    corrente,
    curva,
    capacidades,
    tensoesUtilizacao,
    // Mantém compatibilidade temporária com registros antigos.
    ka: primeiraCapacidade.ka,
    tipoKa: primeiraCapacidade.tipoKa,
    tensao: primeiraCapacidade.tensao,

    referencia,
    dataCadastro: new Date().toISOString()
  };

  if (indiceEdicaoDisjuntor >= 0) {
    disjuntores[indiceEdicaoDisjuntor] = novoDisjuntor;
    indiceEdicaoDisjuntor = -1;
  } else {
    disjuntores.push(novoDisjuntor);
  }

  localStorage.setItem(
    chaveDisjuntoresFabricantes,
    JSON.stringify(disjuntores)
  );

  document.getElementById("marcaDisjuntor").value = "";
  document.getElementById("modeloDisjuntor").value = "";
  document.getElementById("correnteFabricante").value = "";
  document.getElementById("capacidadesFabricante").value = ""; 
  document.getElementById("tensoesUtilizacaoFabricante").value = "";
  document.getElementById("referenciaFabricante").value = "";

  mostrarDisjuntoresFabricantes();
  alert("Disjuntor salvo com sucesso!");
}


    

let indiceEdicaoDisjuntor = -1;


function mostrarDisjuntoresFabricantes() {
  const lista = document.getElementById("listaFabricantes");

  const disjuntores = JSON.parse(
    localStorage.getItem("engenhariaDisjuntoresFabricantes") || "[]"
  );

  lista.textContent = "";

  if (disjuntores.length === 0) {
    lista.textContent = "Nenhum disjuntor cadastrado.";
    return;
  }

  disjuntores.forEach((item, indice) => {
    const bloco = document.createElement("div");

    const capacidades = item.capacidades || [{
      tensao: item.tensao || "",
      ka: item.ka || "",
      tipoKa: item.tipoKa || "Icn"
    }];

    const resumoCapacidades = capacidades.map(capacidade =>
      capacidade.tensao + " V: " +
      capacidade.ka + " kA (" +
      capacidade.tipoKa + ")"
    ).join(" | ");
const resumoTensoesUtilizacao = (item.tensoesUtilizacao || [])
  .map(tensao => tensao + " V")
  .join("; ");
    const dados = document.createElement("p");

dados.textContent =
  item.marca + " | " + item.modelo + " | " +
  item.polos + " polos | " + item.corrente +
  " A | Curva " + item.curva + " | " +
  resumoCapacidades +
  " | Tensões autorizadas: " +
  (resumoTensoesUtilizacao || "Não informadas");  

    const editar = document.createElement("button");
    editar.textContent = "Editar";
    editar.onclick = function() {
      editarDisjuntorFabricante(indice);
    };

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.onclick = function() {
      excluirDisjuntorFabricante(indice);
    };

    bloco.appendChild(dados);
    bloco.appendChild(editar);
    bloco.appendChild(excluir);
    lista.appendChild(bloco);
  });
}

function excluirDisjuntorFabricante(indice) {
  if (!confirm("Deseja realmente excluir este disjuntor?")) {
    return;
  }

  const disjuntores = JSON.parse(
    localStorage.getItem(chaveDisjuntoresFabricantes) || "[]"
  );

  disjuntores.splice(indice, 1);

  localStorage.setItem(
    chaveDisjuntoresFabricantes,
    JSON.stringify(disjuntores)
  );

  mostrarDisjuntoresFabricantes();
  alert("Disjuntor excluído com sucesso!");
}
function editarDisjuntorFabricante(indice) {
  const disjuntores = JSON.parse(
    localStorage.getItem("engenhariaDisjuntoresFabricantes") || "[]"
  );

  const item = disjuntores[indice];

  if (!item) return;

  indiceEdicaoDisjuntor = indice;

  document.getElementById("marcaDisjuntor").value = item.marca;
  document.getElementById("modeloDisjuntor").value = item.modelo;
  document.getElementById("polosFabricante").value = item.polos;
  document.getElementById("correnteFabricante").value = item.corrente;
  document.getElementById("curvaFabricante").value = item.curva;

  const capacidades = item.capacidades || [{
    tensao: item.tensao || "",
    ka: item.ka || "",
    tipoKa: item.tipoKa || "Icn"
  }];

  document.getElementById("capacidadesFabricante").value =
    capacidades.map(capacidade =>
      capacidade.tensao + ";" +
      capacidade.ka + ";" +
      capacidade.tipoKa
    ).join("\n");
document.getElementById("tensoesUtilizacaoFabricante").value =
  (item.tensoesUtilizacao || []).join(";");
  document.getElementById("referenciaFabricante").value =
    item.referencia || "";

  alert("Altere os dados e salve para atualizar o disjuntor.");
}


mostrarDisjuntoresFabricantes();

// BIBLIOTECA DE CAPACIDADE DE CORRENTE (Iz)
const tabelaCapacidadeCorrente = {
  B1: {
  cobre: {
    PVC: {
      2: {
        1.5: 17.5,
        2.5: 24,
        4: 32,
        6: 41,
        10: 57,
        16: 76,
        25: 101,
        35: 125,
        50: 151,
        70: 192,
        95: 232,
        120: 269,
        150: 309,
        185: 353,
        240: 415
      },
      3: {
        1.5: 15.5,
        2.5: 21,
        4: 28,
        6: 36,
        10: 50,
        16: 68,
        25: 89,
        35: 110,
        50: 134,
        70: 171,
        95: 207,
        120: 239,
        150: 275,
        185: 314,
        240: 370
      }
    },

    EPR: {
      2: {
        1.5: 23,
        2.5: 31,
        4: 42,
        6: 54,
        10: 75,
        16: 100,
        25: 133,
        35: 164,
        50: 198,
        70: 253,
        95: 306,
        120: 354,
        150: 407,
        185: 464,
        240: 546
      },
     
      3: {
        1.5: 20,
        2.5: 28,
        4: 37,
        6: 48,
        10: 66,
        16: 88,
        25: 117,
        35: 144,
        50: 175,
        70: 222,
        95: 269,
        120: 312,
        150: 358,
        185: 408,
        240: 481
      }
    }
  },

  aluminio: {
    
    PVC: {
      2: {
        16: 60,
        25: 79,
        35: 97,
        50: 118,
        70: 150,
        95: 181,
        120: 210,
        150: 241,
        185: 275,
        240: 324
      },
      3: {
        16: 53,
        25: 70,
        35: 86,
        50: 104,
        70: 133,
        95: 161,
        120: 186,
        150: 214,
        185: 245,
        240: 288
      }
    },
    EPR: {
      2: {
        16: 79,
        25: 105,
        35: 130,
        50: 157,
        70: 200,
        95: 242,
        120: 281,
        150: 323,
        185: 368,
        240: 433
      },
      3: {
        16: 71,
        25: 93,
        35: 116,
        50: 140,
        70: 179,
        95: 217,
        120: 251,
        150: 289,
        185: 330,
        240: 389
      }
    }
  }
},
  B2: {
  cobre: {
    PVC: {
      2: {
        1.5: 16.5,
        2.5: 23,
        4: 30,
        6: 38,
        10: 52,
        16: 69,
        25: 90,
        35: 111,
        50: 133,
        70: 168,
        95: 201,
        120: 232,
        150: 265,
        185: 300,
        240: 351
      },
      3: {
        1.5: 15,
        2.5: 20,
        4: 27,
        6: 34,
        10: 46,
        16: 62,
        25: 80,
        35: 99,
        50: 118,
        70: 149,
        95: 179,
        120: 206,
        150: 236,
        185: 268,
        240: 313
      }
    },
    EPR: {
      2: {
        1.5: 22,
        2.5: 30,
        4: 40,
        6: 51,
        10: 69,
        16: 91,
        25: 119,
        35: 146,
        50: 175,
        70: 221,
        95: 265,
        120: 305,
        150: 349,
        185: 395,
        240: 462
      },
      3: {
        1.5: 19.5,
        2.5: 26,
        4: 35,
        6: 44,
        10: 60,
        16: 80,
        25: 105,
        35: 128,
        50: 154,
        70: 194,
        95: 233,
        120: 268,
        150: 307,
        185: 348,
        240: 407
      }
    }
  },

  aluminio: {
    PVC: {
      2: {
        16: 54,
        25: 71,
        35: 86,
        50: 104,
        70: 131,
        95: 157,
        120: 181,
        150: 206,
        185: 234,
        240: 274
      },
      3: {
        16: 48,
        25: 62,
        35: 77,
        50: 92,
        70: 116,
        95: 139,
        120: 160,
        150: 183,
        185: 208,
        240: 243
      }
    },
    EPR: {
      2: {
        16: 72,
        25: 94,
        35: 115,
        50: 138,
        70: 175,
        95: 210,
        120: 242,
        150: 277,
        185: 314,
        240: 368
      },
      3: {
        16: 64,
        25: 84,
        35: 103,
        50: 124,
        70: 156,
        95: 188,
        120: 216,
        150: 248,
        185: 281,
        240: 329
      }
    }
  }
},
C: {
  cobre: {
    PVC: {
      2: {
        1.5: 19.5,
        2.5: 27,
        4: 36,
        6: 46,
        10: 63,
        16: 85,
        25: 112,
        35: 138,
        50: 168,
        70: 213,
        95: 258,
        120: 299,
        150: 344,
        185: 392,
        240: 461
      },
      3: {
        1.5: 17.5,
        2.5: 24,
        4: 32,
        6: 41,
        10: 57,
        16: 76,
        25: 96,
        35: 119,
        50: 144,
        70: 184,
        95: 223,
        120: 259,
        150: 299,
        185: 341,
        240: 403
      }
    },
    EPR: {
      2: {
        1.5: 24,
        2.5: 33,
        4: 45,
        6: 58,
        10: 80,
        16: 107,
        25: 138,
        35: 171,
        50: 209,
        70: 269,
        95: 328,
        120: 382,
        150: 441,
        185: 506,
        240: 599
      },
      3: {
        1.5: 22,
        2.5: 30,
        4: 40,
        6: 52,
        10: 71,
        16: 96,
        25: 119,
        35: 147,
        50: 179,
        70: 229,
        95: 278,
        120: 322,
        150: 371,
        185: 424,
        240: 500
      }
    }
  },
  aluminio: {
    PVC: {
      2: {
        16: 66,
        25: 83,
        35: 103,
        50: 125,
        70: 160,
        95: 195,
        120: 226,
        150: 261,
        185: 298,
        240: 352
      },
      3: {
        16: 59,
        25: 73,
        35: 90,
        50: 110,
        70: 140,
        95: 170,
        120: 197,
        150: 227,
        185: 259,
        240: 305
      }
    },
    EPR: {
      2: {
        16: 84,
        25: 101,
        35: 126,
        50: 154,
        70: 198,
        95: 241,
        120: 280,
        150: 324,
        185: 371,
        240: 439
      },
      3: {
        16: 76,
        25: 90,
        35: 112,
        50: 136,
        70: 174,
        95: 211,
        120: 245,
        150: 283,
        185: 323,
        240: 382
      }
    }
  }
},
D: {
  cobre: {
    PVC: {
      2: {
        1.5: 22,
        2.5: 29,
        4: 38,
        6: 47,
        10: 63,
        16: 81,
        25: 104,
        35: 125,
        50: 148,
        70: 183,
        95: 216,
        120: 246,
        150: 278,
        185: 312,
        240: 361
      },
      3: {
        1.5: 18,
        2.5: 24,
        4: 31,
        6: 39,
        10: 52,
        16: 67,
        25: 86,
        35: 103,
        50: 122,
        70: 151,
        95: 179,
        120: 203,
        150: 230,
        185: 258,
        240: 297
      }
    },
    EPR: {
      2: {
        1.5: 26,
        2.5: 34,
        4: 44,
        6: 56,
        10: 73,
        16: 95,
        25: 121,
        35: 146,
        50: 173,
        70: 213,
        95: 252,
        120: 287,
        150: 324,
        185: 363,
        240: 419
      },
      3: {
        1.5: 22,
        2.5: 29,
        4: 37,
        6: 46,
        10: 61,
        16: 79,
        25: 101,
        35: 122,
        50: 144,
        70: 178,
        95: 211,
        120: 240,
        150: 271,
        185: 304,
        240: 351
      }
    }
  },
  aluminio: {
    PVC: {
      2: {
        16: 62,
        25: 80,
        35: 96,
        50: 113,
        70: 140,
        95: 166,
        120: 189,
        150: 213,
        185: 240,
        240: 277
      },
      3: {
        16: 52,
        25: 66,
        35: 80,
        50: 94,
        70: 117,
        95: 138,
        120: 157,
        150: 178,
        185: 200,
        240: 230
      }
    },
    EPR: {
      2: {
        16: 73,
        25: 93,
        35: 112,
        50: 132,
        70: 163,
        95: 193,
        120: 220,
        150: 249,
        185: 279,
        240: 322
      },
      3: {
        16: 61,
        25: 78,
        35: 94,
        50: 112,
        70: 138,
        95: 164,
        120: 186,
        150: 210,
        185: 236,
        240: 272
      }
    }
  }
},
E: {
  cobre: {
    PVC: {
      2: {
        1.5: 22,
        2.5: 30,
        4: 40,
        6: 51,
        10: 70,
        16: 94,
        25: 119,
        35: 148,
        50: 180,
        70: 232,
        95: 282,
        120: 328,
        150: 379,
        185: 434,
        240: 514
      },
      3: {
        1.5: 18.5,
        2.5: 25,
        4: 34,
        6: 43,
        10: 60,
        16: 80,
        25: 101,
        35: 126,
        50: 153,
        70: 196,
        95: 238,
        120: 276,
        150: 319,
        185: 364,
        240: 430
      }
    },
    EPR: {
      2: {
        1.5: 26,
        2.5: 36,
        4: 49,
        6: 63,
        10: 86,
        16: 115,
        25: 149,
        35: 185,
        50: 225,
        70: 289,
        95: 352,
        120: 410,
        150: 473,
        185: 542,
        240: 641
      },
      3: {
        1.5: 23,
        2.5: 32,
        4: 42,
        6: 54,
        10: 75,
        16: 100,
        25: 127,
        35: 158,
        50: 192,
        70: 246,
        95: 298,
        120: 346,
        150: 399,
        185: 456,
        240: 538
      }
    }
  },
  aluminio: {
    PVC: {
      2: {
        16: 73,
        25: 89,
        35: 111,
        50: 135,
        70: 173,
        95: 210,
        120: 244,
        150: 282,
        185: 322,
        240: 380
      },
      3: {
        16: 61,
        25: 78,
        35: 96,
        50: 117,
        70: 150,
        95: 183,
        120: 212,
        150: 245,
        185: 280,
        240: 330
      }
    },
    EPR: {
      2: {
        16: 91,
        25: 108,
        35: 135,
        50: 164,
        70: 211,
        95: 257,
        120: 300,
        150: 346,
        185: 397,
        240: 470
      },
      3: {
        16: 77,
        25: 97,
        35: 120,
        50: 146,
        70: 187,
        95: 227,
        120: 263,
        150: 304,
        185: 347,
        240: 409
      }
    }
  }
},
F: {
  cobre: {
    PVC: {
      2: {
        justapostos: {
          1.5: 22,
          2.5: 31,
          4: 41,
          6: 53,
          10: 73,
          16: 99,
          25: 131,
          35: 162,
          50: 196,
          70: 251,
          95: 304,
          120: 352,
          150: 406,
          185: 463,
          240: 546
        }
      },
      3: {
        trifolio: {
          1.5: 17,
          2.5: 24,
          4: 33,
          6: 43,
          10: 60,
          16: 82,
          25: 110,
          35: 137,
          50: 167,
          70: 216,
          95: 264,
          120: 308,
          150: 356,
          185: 409,
          240: 485
        },
        plano: {
          1.5: 18,
          2.5: 25,
          4: 34,
          6: 45,
          10: 63,
          16: 85,
          25: 114,
          35: 143,
          50: 174,
          70: 225,
          95: 275,
          120: 321,
          150: 372,
          185: 427,
          240: 507
        }
      }
    },
    EPR: {
      2: {
        justapostos: {
          1.5: 27,
          2.5: 37,
          4: 50,
          6: 65,
          10: 90,
          16: 121,
          25: 161,
          35: 200,
          50: 242,
          70: 310,
          95: 377,
          120: 437,
          150: 504,
          185: 575,
          240: 679
        }
      },
      3: {
        trifolio: {
          1.5: 21,
          2.5: 29,
          4: 40,
          6: 53,
          10: 74,
          16: 101,
          25: 135,
          35: 169,
          50: 207,
          70: 268,
          95: 328,
          120: 383,
          150: 444,
          185: 510,
          240: 607
        },
        plano: {
          1.5: 22,
          2.5: 30,
          4: 42,
          6: 55,
          10: 77,
          16: 105,
          25: 141,
          35: 176,
          50: 216,
          70: 279,
          95: 342,
          120: 400,
          150: 464,
          185: 533,
          240: 634
        }
      }
    }
  },
  aluminio: {
    PVC: {
      2: {
        justapostos: {
          16: 73,
          25: 98,
          35: 122,
          50: 149,
          70: 192,
          95: 235,
          120: 273,
          150: 316,
          185: 363,
          240: 430
        }
      },
      3: {
        trifolio: {
          16: 62,
          25: 84,
          35: 105,
          50: 128,
          70: 166,
          95: 203,
          120: 237,
          150: 274,
          185: 315,
          240: 375
        },
        plano: {
          16: 65,
          25: 87,
          35: 109,
          50: 133,
          70: 173,
          95: 212,
          120: 247,
          150: 287,
          185: 330,
          240: 392
        }
      }
    },
    EPR: {
      2: {
        justapostos: {
          16: 90,
          25: 121,
          35: 150,
          50: 184,
          70: 237,
          95: 289,
          120: 337,
          150: 389,
          185: 447,
          240: 530
        }
      },
      3: {
        trifolio: {
          16: 76,
          25: 103,
          35: 129,
          50: 159,
          70: 206,
          95: 253,
          120: 296,
          150: 343,
          185: 395,
          240: 471
        },
        plano: {
          16: 79,
          25: 107,
          35: 135,
          50: 165,
          70: 215,
          95: 264,
          120: 308,
          150: 358,
          185: 413,
          240: 492
        }
      }
    }
  }
}
};


function obterCapacidadeCorrente(
  metodo,
  material,
  isolacao,
  condutores,
  secao,
  disposicaoF
) {
  let tabela = tabelaCapacidadeCorrente[metodo];

  if (!tabela) return null;

  tabela = tabela[material];
  if (!tabela) return null;

  tabela = tabela[isolacao];
  if (!tabela) return null;

  tabela = tabela[condutores];
  if (!tabela) return null;

  // Método F possui tabelas diferentes
  // para cada disposição dos cabos.
  if (metodo === "F") {
    tabela = tabela[disposicaoF];

    if (!tabela) return null;
  }

  const capacidade = tabela[secao];

  return capacidade !== undefined ? capacidade : null;
}



function obterFatorAgrupamento(quantidade, disposicao, metodo) {
  if (
    !Number.isInteger(quantidade) ||
    quantidade < 1
  ) {
    return null;
  }

  // Não usar a Tabela 42 para instalação enterrada.
  if (metodo === "D") return null;

  const fatores = {
    feixe: [
      1.00, 0.80, 0.70, 0.65,
      0.60, 0.57, 0.54, 0.52,
      0.50, 0.45, 0.41, 0.38
    ],

    camada: [
      1.00, 0.85, 0.79, 0.75,
      0.73, 0.72, 0.72, 0.71,
      0.70, 0.70, 0.70, 0.70
    ],

    bandeja_perfurada: [
      1.00, 0.88, 0.82, 0.77,
      0.75, 0.73, 0.73, 0.72,
      0.72, 0.72, 0.72, 0.72
    ],

    leito: [
      1.00, 0.87, 0.82, 0.80,
      0.80, 0.79, 0.79, 0.78,
      0.78, 0.78, 0.78, 0.78
    ]
  };

  let tabela;

  if (disposicao === "feixe") {
    if (!["B1", "B2", "C", "E", "F"].includes(metodo)) {
      return null;
    }

    tabela = fatores.feixe;

  } else if (
    disposicao === "camada" ||
    disposicao === "bandeja_nao_perfurada"
  ) {
    if (metodo !== "C") return null;

    tabela = fatores.camada;

  } else if (disposicao === "bandeja_perfurada") {
    if (metodo !== "E" && metodo !== "F") {
      return null;
    }

    tabela = fatores.bandeja_perfurada;

  } else if (disposicao === "leito") {
    if (metodo !== "E" && metodo !== "F") {
      return null;
    }

    tabela = fatores.leito;

  } else {
    return null;
  }

  let indice;

  if (quantidade <= 8) {
    indice = quantidade - 1;
  } else if (quantidade <= 11) {
    indice = 8;
  } else if (quantidade <= 15) {
    indice = 9;
  } else if (quantidade <= 19) {
    indice = 10;
  } else {
    indice = 11;
  }

  return tabela[indice];
}


console.log("Biblioteca de capacidade de corrente preparada!");
function configurarDisposicaoF() {
  const metodo = document.getElementById("metodoInstalacao");
  const campo = document.getElementById("campoDisposicaoF");

  if (!metodo || !campo) return;

  function atualizarDisposicaoF() {
    campo.style.display =
      metodo.value === "F" ? "block" : "none";
  }

  metodo.addEventListener("change", atualizarDisposicaoF);

  atualizarDisposicaoF();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    configurarDisposicaoF
  );
} else {
  configurarDisposicaoF();
}
