const bibliotecas = [
  {
    nome: "Lista configurável",
    categoria: "Documentação",
    descricao:
      "Espaço inicial para você cadastrar as bibliotecas reais do seu projeto sem expor dependências incorretas por padrão.",
    link: "#",
    textoLink: "Editar esta lista",
  },
  {
    nome: "Frontend do site",
    categoria: "Interface",
    descricao:
      "A página foi criada em HTML, CSS e JavaScript puros para facilitar publicação rápida, manutenção simples e adaptação futura.",
    link: "#",
    textoLink: "Base atual do projeto",
  },
  {
    nome: "Área de dependências",
    categoria: "Transparência",
    descricao:
      "Use esta seção para informar nome da biblioteca, finalidade, licença e link oficial sempre que desejar ampliar a documentação pública.",
    link: "#",
    textoLink: "Atualizar documentação",
  },
];

function formatarDataAtual() {
  const elementos = document.querySelectorAll("[data-current-date]");
  const dataFormatada = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  elementos.forEach((elemento) => {
    elemento.textContent = dataFormatada;
  });
}

function criarCardBiblioteca(item) {
  const artigo = document.createElement("article");
  artigo.className = "libs-card";

  const linkHtml =
    item.link && item.link !== "#"
      ? `<a href="${item.link}" target="_blank" rel="noreferrer">${item.textoLink}</a>`
      : `<span class="text-link" aria-disabled="true">${item.textoLink}</span>`;

  artigo.innerHTML = `
    <div class="libs-card-header">
      <h3>${item.nome}</h3>
      <span class="libs-badge">${item.categoria}</span>
    </div>
    <p>${item.descricao}</p>
    ${linkHtml}
  `;

  return artigo;
}

function renderizarBibliotecas() {
  const preview = document.querySelector("[data-libs-preview]");
  const completo = document.querySelector("[data-libs-full]");
  const contador = document.querySelector("[data-libs-count]");

  if (contador) {
    contador.textContent = `${bibliotecas.length} item(ns) prontos para documentar.`;
  }

  if (preview) {
    bibliotecas.slice(0, 3).forEach((item) => {
      preview.appendChild(criarCardBiblioteca(item));
    });
  }

  if (completo) {
    bibliotecas.forEach((item) => {
      completo.appendChild(criarCardBiblioteca(item));
    });
  }
}

formatarDataAtual();
renderizarBibliotecas();
