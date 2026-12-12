const NUMERO_DESTINO = "5511954703324"; // troque pelo número real

const formatarData = (iso) => {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
};

document.getElementById("form-nota").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const dados = new FormData(evento.target);
  const campo = (nome) => dados.get(nome).trim();

  const linhas = [
    "*Dados da Nota Fiscal*",
    `CPF/CNPJ: ${campo("cnpj")}`,
    `Inscrição Estadual: ${campo("inscricaoEstadual")}`,
    `Nome da empresa: ${campo("nomeEmpresa")}`,
    `Endereço: ${campo("endereco")}`,
    `CEP: ${campo("cep")}`,
    `Email: ${campo("email")}`,
    `Telefone: ${campo("telefone")}`,
    `Data: ${formatarData(campo("data"))}`,
  ];

  const observacao = campo("observacao");
  if (observacao) linhas.push(`Observação: ${observacao}`);

  const url = `https://wa.me/${NUMERO_DESTINO}?text=${encodeURIComponent(linhas.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
