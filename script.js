// Função principal que roda após o carregamento da página
document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista");
  const titulo = document.getElementById("titulo");
  const data = document.getElementById("data");
  const btnAdicionar = document.getElementById("adicionar");

  // Carrega compromissos do localStorage
  let compromissos = JSON.parse(localStorage.getItem("agenda")) || [];

  // Renderiza os compromissos na tela
  function renderizar() {
    lista.innerHTML = "";
    compromissos.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
              <span><strong>${item.titulo}</strong> — ${new Date(
        item.data
      ).toLocaleString("pt-BR")}</span>
              <button onclick="remover(${index})">Excluir</button>
          `;
      lista.appendChild(li);
    });
  }

  // Adiciona um novo compromisso
  btnAdicionar.addEventListener("click", () => {
    if (titulo.value === "" || data.value === "") {
      alert("Preencha todos os campos!");
      return;
    }

    const novo = {
      titulo: titulo.value,
      data: data.value,
    };

    compromissos.push(novo);
    localStorage.setItem("agenda", JSON.stringify(compromissos));
    titulo.value = "";
    data.value = "";
    renderizar();

    // Opcional: enviar para o servidor
    fetch("salvar.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novo),
    });
  });

  // Função global para remover um compromisso
  window.remover = function (index) {
    compromissos.splice(index, 1);
    localStorage.setItem("agenda", JSON.stringify(compromissos));
    renderizar();
  };

  // Carrega também do servidor (opcional)
  fetch("carregar.php")
    .then((res) => res.json())
    .then((dados) => {
      if (Array.isArray(dados)) {
        compromissos = dados;
        localStorage.setItem("agenda", JSON.stringify(compromissos));
        renderizar();
      }
    })
    .catch(() => renderizar());
});
