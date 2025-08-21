// "Banco de dados" fake
const produtos = [
  { id: 1, nome: "Cimento 50kg", preco: 35.90, categoria: "cimento", img: "https://cdn-icons-png.flaticon.com/512/3097/3097015.png" },
  { id: 2, nome: "Areia 1m³", preco: 120.00, categoria: "areia", img: "https://cdn-icons-png.flaticon.com/512/3079/3079058.png" },
  { id: 3, nome: "Tijolo 6 furos", preco: 1.20, categoria: "tijolo", img: "https://cdn-icons-png.flaticon.com/512/1546/1546109.png" },
  { id: 4, nome: "Telha Cerâmica", preco: 3.50, categoria: "telha", img: "https://cdn-icons-png.flaticon.com/512/2390/2390651.png" },
  { id: 5, nome: "Pá de Construção", preco: 45.00, categoria: "ferramenta", img: "https://cdn-icons-png.flaticon.com/512/3219/3219985.png" },
  { id: 6, nome: "Colher de Pedreiro", preco: 25.00, categoria: "ferramenta", img: "https://cdn-icons-png.flaticon.com/512/3410/3410030.png" }
];

let carrinho = [];

function carregarProdutos(lista = produtos) {
  const container = document.getElementById("produtos");
  container.innerHTML = "";
  lista.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p>Preço: R$ ${p.preco.toFixed(2)}</p>
      <button onclick="adicionarCarrinho(${p.id})">Adicionar</button>
    `;
    container.appendChild(card);
  });
}

function adicionarCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  document.getElementById("qtd-carrinho").innerText = carrinho.length;
}

function verCarrinho() {
  document.getElementById("modal-carrinho").style.display = "block";
  const itens = document.getElementById("itens-carrinho");
  itens.innerHTML = "";

  let total = 0;
  carrinho.forEach((item, index) => {
    total += item.preco;
    itens.innerHTML += `
      <p>${item.nome} - R$ ${item.preco.toFixed(2)} 
      <button onclick="removerItem(${index})">❌</button></p>`;
  });

  document.getElementById("total").innerText = "Total: R$ " + total.toFixed(2);
}

function removerItem(index) {
  carrinho.splice(index, 1);
  document.getElementById("qtd-carrinho").innerText = carrinho.length;
  verCarrinho();
}

function fecharCarrinho() {
  document.getElementById("modal-carrinho").style.display = "none";
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }
  alert("Compra finalizada com sucesso! 🎉");
  carrinho = [];
  document.getElementById("qtd-carrinho").innerText = 0;
  fecharCarrinho();
}

// 🔍 Busca e filtro
document.getElementById("busca").addEventListener("input", e => {
  const termo = e.target.value.toLowerCase();
  const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
  carregarProdutos(filtrados);
});

document.getElementById("filtro").addEventListener("change", e => {
  const categoria = e.target.value;
  if (categoria === "todos") {
    carregarProdutos(produtos);
  } else {
    carregarProdutos(produtos.filter(p => p.categoria === categoria));
  }
});

// Inicialização
window.onload = () => carregarProdutos();
