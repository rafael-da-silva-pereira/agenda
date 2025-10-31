# 🗓️ Agenda Simples — HTML, CSS, JavaScript e PHP

## 📖 Sobre o Projeto

A **Agenda Simples** é uma aplicação web desenvolvida com **HTML, CSS, JavaScript e PHP**, que permite **adicionar, visualizar e remover compromissos** de forma prática e rápida.

Os compromissos são armazenados de duas formas:

- **localStorage (navegador):** garante que os dados não sejam perdidos ao recarregar a página.
- **JSON (servidor):** os compromissos também são salvos no arquivo `agenda.json` via PHP.

Este projeto é ideal para estudos de **integração entre front-end e back-end**, **manipulação de DOM**, uso de **localStorage**, e **requisições AJAX (fetch)**.

---

## 🧱 Estrutura do Projeto

agenda/
│
├── index.html # Página principal
├── style.css # Estilos e layout
├── script.js # Lógica de funcionamento (front-end)
├── salvar.php # Recebe e salva compromissos em JSON
├── carregar.php # Retorna compromissos salvos
└── agenda.json # (Gerado automaticamente após salvar algo)

⚙️ Tecnologias Utilizadas

- 🧩 **HTML5** — Estrutura da página
- 🎨 **CSS3** — Estilização e layout responsivo
- ⚡ **JavaScript (ES6)** — Interatividade e manipulação do DOM
- 🐘 **PHP 8+** — Lógica de back-end
- 📂 **JSON** — Armazenamento de dados
