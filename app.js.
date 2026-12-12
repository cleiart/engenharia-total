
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

  const clientes = JSON.parse(localStorage.getItem("engenhariaClientes") || "[]");
  clientes.push(nome);
  localStorage.setItem("engenhariaClientes", JSON.stringify(clientes));
  campo.value = "";
  mostrarClientes();
}

function mostrarClientes() {
  const clientes = JSON.parse(localStorage.getItem("engenhariaClientes") || "[]");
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
