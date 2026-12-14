/* ==========================================================
   CONFIGURAÇÃO DO SITE — edite só este arquivo
   ========================================================== */

window.CONFIG = {
  /* Nomes do casal (aparecem no topo, em letra cursiva) */
  casal: "Lucélia e Genésio",            // ex.: "Maria & João"  (vazio = mostra "Lista de presentes")

  /* Dados do PIX — NÃO invente: use os dados do documento da cliente.
     Enquanto "chave" estiver vazia, as janelas mostram um aviso
     no lugar do QR Code. */
  pix: {
    chave: "43956769104",   // CPF 439.567.691-04 (do QR Code da cliente)          // CPF, CNPJ, e-mail, telefone (+5511999999999) ou chave aleatória
    recebedor: "Lucelia Batista Firmiano",      // nome do titular da conta (máx. 25 letras, sem acento)
    cidade: "Imperatriz"          // cidade do titular (máx. 15 letras, sem acento)
  },

  /* Presentes. Para colocar a foto depois, basta salvar o arquivo
     com o nome indicado em "img" dentro da pasta img/ — não precisa
     mexer em mais nada. Enquanto o arquivo não existir, aparece o
     espaço reservado. */
  /* METAS E VALORES ARRECADADOS
     "meta" = quanto vocês querem juntar em cada presente.
     "arrecadado" = quanto já entrou na conta para aquele presente.
     O site não consegue ver o extrato do banco sozinho: quando entrar
     um PIX, some o valor em "arrecadado" do presente certo. */
  presentes: [
    { nome: "Doce mimo",                    valor: 100, meta: 1000, arrecadado: 0, img: "img/01_doce_mimo_inteira.jpg",
      descricao: "Um agradinho doce para começar a vida a dois com sabor." },
    { nome: "Abraço em forma de carinho",   valor: 150, meta: 1500, arrecadado: 0, img: "img/02_abraco_inteira.jpg",
      descricao: "Aquele abraço apertado, só que direto na conta dos noivos." },
    { nome: "Sementinha de amor",           valor: 200, meta: 2000, arrecadado: 0, img: "img/03_sementinha_plantas_inteira.jpg",
      descricao: "Uma sementinha para o futuro do casal crescer bonito." },
    { nome: "Passeio inesquecível",         valor: 250, meta: 2500, arrecadado: 0, img: "img/04_passeio_passaporte_inteira.jpg",
      descricao: "Para um passeio a dois que vai virar história para contar." },
    { nome: "Jantar romântico",             valor: 300, meta: 3000, arrecadado: 0, img: "img/05_jantar_romantico_inteira.jpg",
      descricao: "Mesa para dois, luz baixa e um brinde em sua homenagem." },
    { nome: "Carinho para o destino",       valor: 350, meta: 3500, arrecadado: 0, img: "img/08_praia_bebidas_inteira.jpg",
      descricao: "Um empurrãozinho para a viagem dos sonhos dos noivos." },
    { nome: "Dia de descanso",              valor: 400, meta: 4000, arrecadado: 0, img: "img/07_dia_descanso_pipoca_inteira.jpg",
      descricao: "Depois da festa, um dia inteiro de sossego merecido." },
    { nome: "Um passo rumo ao destino",     valor: 450, meta: 4500, arrecadado: 0, img: "img/08_um_passo_rumo_ao_destino.jpg", posicao: "center top",
      descricao: "Mais um passo para o casal chegar ao destino escolhido." }
  ],

  /* Cartão especial de valor livre */
  especial: {
    titulo: "QUEM QUER DAR DINHEIRO?",
    img: "img/quem-quer-dar-dinheiro-2.jpg",
    descricao: "Não tem valor certo: tem o tamanho do seu amor por nós, solte o PIX com carinho, faça parte da nossa história, deixe o seu amor virar presente e nos ajude a realizar esse sonho.",
    arrecadado: 0       // total recebido pelo valor livre
  }
};
