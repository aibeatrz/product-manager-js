let lista =
  document.getElementById("lista");

let inputNome =
  document.getElementById("nome");

let inputPreco =
  document.getElementById("preco");

let botao =
  document.getElementById("btn");

let inputBuscar =
  document.getElementById("buscar");

let contador =
  document.getElementById("contador");

let concluidos =
  document.getElementById("concluidos");

let total =
  document.getElementById("total");

let maisCaro =
  document.getElementById("maisCaro");

let btnDarkMode =
  document.getElementById("darkMode");

let btnOrdenarNome =
  document.getElementById("ordenarNome");

let btnOrdenarPreco =
  document.getElementById("ordenarPreco");

let btnFavoritos =
  document.getElementById("favoritos");

/* MODAL */
let modal =
  document.getElementById("modal");

let confirmarRemover =
  document.getElementById("confirmarRemover");

let cancelarRemover =
  document.getElementById("cancelarRemover");

let toast =
  document.getElementById("toast"); 

let modalEditar =
  document.getElementById("modalEditar");

let editarNome =
  document.getElementById("editarNome");

let editarPreco =
  document.getElementById("editarPreco");

let salvarEdicao =
  document.getElementById("salvarEdicao");

let cancelarEdicao =
  document.getElementById("cancelarEdicao");

let produtoEditando =
  null;

let produtoParaRemover =
  null;

let produtos = [];

let mostrarFavoritos =
  false;



/* SALVAR */
function salvar() {

  localStorage.setItem(
    "produtos",
    JSON.stringify(produtos)
  );
}

function mostrarToast(mensagem) {
  toast.innerText =
  mensagem;

  toast.style.opacity =
  "1";

  setTimeout(() => {
    toast.style.opacity =
    "0";

  }, 2000);
}



/* CRIAR PRODUTO */
function criarProduto(produto) {

  let li =
    document.createElement("li");

  li.innerText =
    produto.nome +
    " - R$" +
    produto.preco;



  /* CHECKBOX */
  let checkbox =
    document.createElement("input");

  checkbox.type =
    "checkbox";

  checkbox.checked =
    produto.concluido;



  checkbox.addEventListener(
    "change",
    () => {

      produto.concluido =
        checkbox.checked;

      salvar();

      renderizar();

    }
  );



  /* EDITAR */
  let btnEditar =
    document.createElement("button");

  btnEditar.innerText =
    "Editar";



  btnEditar.addEventListener(
    "click",
    () => {

      produtoEditando =
        produto;

      modalEditar.classList.remove(
        "modal-escondido"
      );

      editarNome.value =
        produto.nome;

      editarPreco.value =
        produto.preco;

      
      }

  );



  /* REMOVER */
  let btnRemover =
    document.createElement("button");

  btnRemover.innerText =
    "Remover";



  btnRemover.addEventListener(
    "click",
    () => {

      produtoParaRemover =
        produto;

      modal.classList.remove(
        "modal-escondido"
      );

    }
  );



  /* FAVORITO */
  let btnFavorito =
    document.createElement("button");

  btnFavorito.innerText =
    "⭐";



  btnFavorito.addEventListener(
    "click",
    () => {

      produto.favorito =
        !produto.favorito;

      salvar();

      renderizar();

    }
  );



  /* RISCADO */
  if (produto.concluido) {

    li.style.textDecoration =
      "line-through";
  }



  /* FAVORITO */
  if (produto.favorito) {

    li.classList.add(
      "favorito"
    );
  }



  li.prepend(checkbox);

  li.appendChild(btnEditar);

  li.appendChild(btnRemover);

  li.appendChild(btnFavorito);

  li.classList.add("novo-produto");

  return li;
}



/* RENDERIZAR */
function renderizar() {

  lista.innerHTML = "";



  let busca =
    inputBuscar.value.toLowerCase();



  let filtrados =
    produtos.filter((produto) =>

      produto.nome
        .toLowerCase()
        .includes(busca)
    );



  if (mostrarFavoritos) {

    filtrados =
      filtrados.filter(
        (produto) =>
          produto.favorito
      );
  }



  let concluidosLista =
    filtrados.filter(
      (produto) =>
        produto.concluido
    );



  let pendentesLista =
    filtrados.filter(
      (produto) =>
        !produto.concluido
    );



  let tituloConcluidos =
    document.createElement("h2");

  tituloConcluidos.innerText =
    "✅ Concluídos";

  lista.appendChild(
    tituloConcluidos
  );



  concluidosLista.forEach(
    (produto) => {

      let li =
        criarProduto(produto);

      lista.appendChild(li);

    }
  );



  let tituloPendentes =
    document.createElement("h2");

  tituloPendentes.innerText =
    "❗ Pendentes";

  lista.appendChild(
    tituloPendentes
  );



  pendentesLista.forEach(
    (produto) => {

      let li =
        criarProduto(produto);

      lista.appendChild(li);

    }
  );



  contador.innerText =
    "Total de produtos: " +
    filtrados.length;



  concluidos.innerText =
    "Produtos concluídos: " +
    concluidosLista.length;



  let somaTotal =
    produtos.reduce(
      (acumulador, produto) =>

        acumulador +
        Number(produto.preco)

      , 0
    );



  total.innerText =
    "Valor total: R$" +
    somaTotal;



  if (produtos.length > 0) {

    let produtoMaisCaro =
      produtos.reduce(
        (maior, produto) =>

          Number(produto.preco) >
          Number(maior.preco)

            ? produto
            : maior
      );



    maisCaro.innerText =
      "Produto mais caro: " +

      produtoMaisCaro.nome +

      " - R$" +

      produtoMaisCaro.preco;
  }
}



/* BUSCAR */
inputBuscar.addEventListener(
  "input",
  () => {

    renderizar();

  }
);



/* ORDENAR NOME */
btnOrdenarNome.addEventListener(
  "click",
  () => {

    produtos.sort((a, b) =>

      a.nome.localeCompare(b.nome)
    );

    renderizar();

  }
);



/* ORDENAR PREÇO */
btnOrdenarPreco.addEventListener(
  "click",
  () => {

    produtos.sort((a, b) =>

      a.preco - b.preco
    );

    renderizar();

  }
);



/* FAVORITOS */
btnFavoritos.addEventListener(
  "click",
  () => {

    mostrarFavoritos =
      !mostrarFavoritos;

    renderizar();

  }
);



/* DARK MODE */
btnDarkMode.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "dark"
    );

    localStorage.setItem(
      "darkMode",
      document.body.classList.contains("dark")
    );

  }
);



/* ENTER */
inputPreco.addEventListener(
  "keypress",
  (evento) => {

    if (evento.key === "Enter") {

      botao.click();
    }

  }
);



/* CONFIRMAR REMOÇÃO */
confirmarRemover.addEventListener(
  "click",
  () => {

    produtos =
      produtos.filter(
        (p) =>
          p !== produtoParaRemover
      );

    salvar();

    renderizar();

    modal.classList.add(
      "modal-escondido"
    );

  }
);



/* CANCELAR */
cancelarRemover.addEventListener(
  "click",
  () => {

    modal.classList.add(
      "modal-escondido"
    );

  }
);



/* LOCAL STORAGE */
let dados =
  localStorage.getItem("produtos");

if (dados) {

  produtos =
    JSON.parse(dados);

  renderizar();
}



/* DARK MODE SALVO */
let darkModeSalvo =
  localStorage.getItem("darkMode");

if (darkModeSalvo === "true") {

  document.body.classList.add(
    "dark"
  );
}



/* ADICIONAR */
botao.addEventListener(
  "click",
  () => {

    let nome =
      inputNome.value;

    let preco =
      inputPreco.value;



    if (
      nome === "" ||
      preco === ""
    ) {

      mostrarToast(
        "⚠️ Preencha todos os campos!"
      )

      return;
    }


    let existe =
      produtos.some(
        (p) =>
          p.nome === nome
      );



    if (existe) {

      mostrarToast(
        "❌ Este produto já existe."
      );

      return;
    }




    let produto = {

      nome: nome,

      preco: preco,

      concluido: false,

      favorito: false
    };



    produtos.push(produto);

    salvar();

    renderizar();

    mostrarToast(
      "✅ Produto adicionado!"
    );

    botao.innerText =
    "✅ Adicionado!";

    setTimeout(() => {
    botao.innerText =
    "Adicionar";

    },2000);



    inputNome.value = "";

    inputPreco.value = "";

    inputNome.focus();

  }
);

salvarEdicao.addEventListener(
  "click",
() => {

    produtoEditando.nome =
      editarNome.value;

    produtoEditando.preco =
      editarPreco.value;

    salvar();

    renderizar();

    modalEditar.classList.add(
      "modal-escondido"
    );

    mostrarToast(
      "Produto editado!"
    );


  }
);

cancelarEdicao.addEventListener(
  "click",
  () => {

    modalEditar.classList.add(
      "modal-escondido"
    );

  }
);


