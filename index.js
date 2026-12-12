const NUMERO_DESTINO = "5511954703324"; // troque pelo número real

document.getElementById("form-nota").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(evento.target);

  const mensagem =
    `*Dados da Nota Fiscal*\n` +
    `CPF/CNPJ: ${dados.get("cnpj")}\n` +
    `Inscrição Estadual: ${dados.get("inscricaoEstadual")}\n` +
    `Nome da empresa: ${dados.get("nomeEmpresa")}\n` +
    `Endereco: ${dados.get("endereco")}\n` +
    `Cep: ${dados.get("cep")}\n` +
    `Email: ${dados.get("email")}\n` +
    `Observação: ${dados.get("observacao")}\n` +
    `Telefone: ${dados.get("telefone")}\n` +
    `Data: ${dados.get("data")}`;

  const url = `https://wa.me/${NUMERO_DESTINO}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
});
