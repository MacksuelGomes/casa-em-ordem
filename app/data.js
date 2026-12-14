// Casa em Ordem — app-guia v2 (dados, sem dependências)
window.CASA_DATA = {
  zonas: [
    { id:"cozinha", nome:"Cozinha", foco:"Bancadas livres e pia vazia mudam a cara da casa.",
      pronto:"Pia vazia, bancada livre, fogão sem gordura visível e lixo trocado.",
      tarefas:[
        {id:"coz-1",label:"Esvaziar a pia e guardar a louça seca",min:4,como:"Lave ou coloque na máquina o que está na pia; guarde o que já secou antes de lavar o resto."},
        {id:"coz-2",label:"Limpar bancada e fogão",min:4,como:"Tire tudo da bancada, passe pano com detergente, volte só o que mora ali. Fogão: só a superfície, sem desmontar."},
        {id:"coz-3",label:"Checar geladeira: tirar o que venceu",min:3,como:"Olhe a prateleira da frente e os potes abertos. Venceu ou cheirou mal, sai hoje."},
        {id:"coz-4",label:"Trocar pano de prato e tirar o lixo",min:2,como:"Pano usado vai para lavar; lixo amarrado sai da cozinha, não fica encostado na porta."},
        {id:"coz-5",label:"Varrer o chão da cozinha",min:2,como:"Do fundo para a porta, recolhendo migalhas debaixo da mesa e do fogão."},
        {id:"coz-6",label:"Passar pano úmido no chão",min:5,como:"Só se o dia for de 25 minutos ou a cozinha for o ponto que mais incomoda."}
      ]},
    { id:"banheiro", nome:"Banheiro", foco:"Pouco tempo, feito toda semana, nunca vira faxina pesada.",
      pronto:"Pia e espelho limpos, vaso desinfetado, lixo trocado e toalha seca.",
      tarefas:[
        {id:"ban-1",label:"Limpar pia, espelho e torneira",min:4,como:"Produto multiuso, pano de microfibra. Espelho por último, com pano seco."},
        {id:"ban-2",label:"Limpar o vaso sanitário por dentro e por fora",min:4,como:"Água sanitária ou desinfetante dentro, pano com produto fora: tampa, base e atrás."},
        {id:"ban-3",label:"Box ou cortina: só o essencial",min:4,como:"Retire cabelos do ralo, passe escova no piso do box. Vidro completo é pesado mensal."},
        {id:"ban-4",label:"Trocar toalha de rosto e tirar o lixo",min:3,como:"Toalha úmida de vários dias vai para lavar; saco novo no lixinho."},
        {id:"ban-5",label:"Repor papel, sabonete e conferir o que falta",min:2,como:"O que estiver acabando entra na lista de compras do app na hora."}
      ]},
    { id:"quartos", nome:"Quartos", foco:"Cama feita e chão livre: o quarto já parece outro.",
      pronto:"Camas feitas, nenhuma roupa no chão ou na cadeira e superfícies livres.",
      tarefas:[
        {id:"qua-1",label:"Arrumar as camas e arejar o quarto",min:4,como:"Janela aberta 10 minutos enquanto faz o resto. Cama feita é a âncora visual do quarto."},
        {id:"qua-2",label:"Recolher roupas do chão e da cadeira",min:4,como:"Três destinos só: lavar, guardar ou cabide de uso. Cadeira não é guarda-roupa."},
        {id:"qua-3",label:"Limpar mesas de cabeceira e cômoda",min:3,como:"Tire tudo, limpe, volte só o que usa toda noite."},
        {id:"qua-4",label:"Varrer ou aspirar o chão",min:4,como:"Em volta da cama e nos cantos, onde a poeira acumula."},
        {id:"qua-5",label:"Trocar roupa de cama (se já passou de uma semana)",min:6,como:"Lençol e fronhas. A usada vai direto para a máquina ou cesto."}
      ]},
    { id:"sala", nome:"Sala e entrada", foco:"É o que você vê ao chegar. Merece os minutos do dia.",
      pronto:"Entrada livre, superfícies sem acúmulo e nada de outro cômodo morando na sala.",
      tarefas:[
        {id:"sal-1",label:"Recolher o que não pertence à sala",min:4,como:"Caixa do fora do lugar: junte tudo e devolva cada item ao cômodo dele no fim."},
        {id:"sal-2",label:"Limpar mesa de centro, rack e controles",min:3,como:"Pano seco ou levemente úmido. Controle e celular carregando têm lugar fixo."},
        {id:"sal-3",label:"Organizar entrada: sapatos, chaves e correspondência",min:4,como:"Ponto de pouso: gancho para chaves, bandeja para papéis, limite de pares de sapato na porta."},
        {id:"sal-4",label:"Varrer ou aspirar o chão",min:4,como:"Tapete sacudido ou aspirado por cima; embaixo do sofá é pesado mensal."},
        {id:"sal-5",label:"Almofadas e manta no lugar",min:2,como:"Dois minutos que fazem a sala parecer arrumada na foto e na vida."}
      ]},
    { id:"lavanderia", nome:"Lavanderia e roupas", foco:"Fechar a semana sem pilha de roupa esperando.",
      pronto:"Nenhuma roupa seca esperando para guardar e cesto sob controle.",
      tarefas:[
        {id:"lav-1",label:"Lavar uma máquina de roupas",min:4,como:"Separe por cor só o básico. Uma máquina por dia vence a montanha do sábado."},
        {id:"lav-2",label:"Dobrar e guardar as roupas secas",min:6,como:"Direto do varal ou da secadora para o armário. Pilha na cama vira pilha na cadeira."},
        {id:"lav-3",label:"Limpar tanque e bancada da lavanderia",min:3,como:"Retire fiapos, passe pano, confira sabão e amaciante para a lista de compras."},
        {id:"lav-4",label:"Separar a roupa do próximo dia",min:2,como:"Sua e das crianças, se houver. Manhã sem decisão é manhã sem atraso."},
        {id:"lav-5",label:"Passar só o que realmente precisa",min:6,como:"Uniforme e camisa social. O resto, pendurado certo, dispensa ferro."}
      ]},
    { id:"quintal", nome:"Quintal e varanda", foco:"Área externa cuidada aos poucos não vira mato nem depósito.",
      pronto:"Chão varrido, nada quebrado acumulado e plantas regadas.",
      tarefas:[
        {id:"qui-1",label:"Varrer quintal ou varanda",min:5,como:"Folhas e poeira para um canto só, recolha no fim."},
        {id:"qui-2",label:"Regar plantas e tirar folhas secas",min:4,como:"Confira a terra com o dedo antes de regar de novo."},
        {id:"qui-3",label:"Recolher o que virou depósito",min:4,como:"Caixa, balde e objeto sem uso: destino hoje — guardar, doar ou descartar."},
        {id:"qui-4",label:"Conferir ralo e água parada",min:2,como:"Água parada é foco de mosquito. Esvazie pratos de vaso e baldes."}
      ]},
    { id:"escritorio", nome:"Escritório / cantinho de estudo", foco:"Mesa livre, cabeça livre para trabalhar ou estudar.",
      pronto:"Mesa só com o que está em uso, cabos sob controle e papéis arquivados.",
      tarefas:[
        {id:"esc-1",label:"Limpar a mesa e deixar só o essencial",min:4,como:"O que não é de hoje sai da mesa. Gaveta ou caixa, não pilha ao lado."},
        {id:"esc-2",label:"Arquivar papéis e descartar rascunhos",min:4,como:"Importante vai para a pasta; o resto, reciclagem. Papel solto é bagunça visual."},
        {id:"esc-3",label:"Organizar cabos e carregadores",min:3,como:"Um lugar fixo para cada cabo. Cabo sem dono vai para o destralhe."},
        {id:"esc-4",label:"Varrer ou aspirar em volta da mesa",min:3,como:"Embaixo da cadeira também."}
      ]}
  ],
  base: [
    {id:"base-1",label:"Arrumar a cama",min:2,como:"Dois minutos que mudam o quarto inteiro."},
    {id:"base-2",label:"Não dormir com louça na pia",min:3,como:"Fechamento da cozinha: pia vazia, bancada livre, lixo fora se estiver cheio."},
    {id:"base-3",label:"Reset de 2 minutos no ponto mais usado",min:2,como:"Recolha o que acumulou no sofá, mesa ou entrada durante o dia."}
  ],
  modos: {
    visita: { titulo:"Visita em 30 minutos", desc:"Roteiro por impacto visual: o que a visita vê primeiro. Não é faxina, é cenário.",
      tarefas:[
        {id:"vis-1",label:"Entrada e sala: recolher tudo que está fora do lugar",min:7,como:"Caixa ou sacola: junte e esconda num cômodo fechado se precisar. Depois devolve."},
        {id:"vis-2",label:"Banheiro de visita: pia, espelho, vaso e toalha limpa",min:7,como:"É o cômodo que a visita usa sozinha. Papel reposto e lixo trocado."},
        {id:"vis-3",label:"Cozinha: pia vazia e bancada livre",min:7,como:"Louça lavada ou dentro da máquina. Bancada livre passa sensação de casa cuidada."},
        {id:"vis-4",label:"Chão dos caminhos: varrer entrada, sala e corredor",min:5,como:"Só por onde a visita anda. Cantos podem esperar."},
        {id:"vis-5",label:"Toque final: almofadas, luz e cheiro",min:4,como:"Janela aberta 5 minutos, almofadas no lugar, lixo fora da casa."}
      ]},
    cansado: { titulo:"Dia cansado — fechamento mínimo de 5 minutos", desc:"Hoje não é dia de zona. É dia de não deixar amanhã pior.",
      tarefas:[
        {id:"can-1",label:"Pia vazia ou louça de molho organizada",min:2,como:"Só tirar o grosso. Amanhã a zona volta."},
        {id:"can-2",label:"Lixo cheio para fora",min:1,como:"Se não estiver cheio, pula sem culpa."},
        {id:"can-3",label:"Roupa do chão para o cesto",min:1,como:"Sem dobrar, sem guardar. Só sair do chão."},
        {id:"can-4",label:"Preparar o básico de amanhã e descansar",min:1,como:"Roupa separada, chave no lugar. Dia fechado."}
      ]},
    dificil: { titulo:"Semana difícil — só o essencial", desc:"Doença, obra, bebê, luto, trabalho puxado: a casa entra em modo sobrevivência, sem culpa.",
      tarefas:[
        {id:"dif-1",label:"Pia e comida: nada estragando na bancada",min:5,como:"Louça básica e restos fora. Higiene mínima protege a saúde."},
        {id:"dif-2",label:"Lixo fora todos os dias",min:2,como:"É o que mais gera cheiro e bicho quando acumula."},
        {id:"dif-3",label:"Roupa essencial lavando em ciclo curto",min:5,como:"Só uniforme, íntimas e toalha. O resto espera a semana passar."},
        {id:"dif-4",label:"Banheiro: vaso e pia com desinfetante rápido",min:3,como:"Dois minutos, sem esfregar box."}
      ]}
  },
  destralhe: [
    {id:"des-1",dia:"Dia 1",title:"Uma gaveta",label:"Esvaziar uma gaveta, decidir item a item e só devolver o que fica."},
    {id:"des-2",dia:"Dia 2",title:"Banheiro",label:"Descartar produtos vencidos, vazios e amostras esquecidas."},
    {id:"des-3",dia:"Dia 3",title:"Roupas",label:"Separar 5 peças que não servem ou não usa há mais de um ano."},
    {id:"des-4",dia:"Dia 4",title:"Papéis",label:"Reunir papéis soltos, descartar o inútil e guardar o importante num lugar só."},
    {id:"des-5",dia:"Dia 5",title:"Cozinha",label:"Tirar utensílios duplicados, potes sem tampa e o que nunca usa."},
    {id:"des-6",dia:"Dia 6",title:"Cabos e miudezas",label:"Juntar cabos e carregadores; ficar só com o que tem dono e uso."},
    {id:"des-7",dia:"Dia 7",title:"A sacola sai de casa",label:"Levar a sacola de doação/descarte para fora. Destralhe só termina quando sai."}
  ],
  decisoes: ["Fica","Doa","Vende","Descarta"],
  pesado: [
    {id:"pes-forno",label:"Forno e fogão por dentro",min:35,dica:"Produto desengordurante agindo enquanto você faz outra coisa."},
    {id:"pes-geladeira",label:"Geladeira completa (prateleiras e borracha)",min:30,dica:"Tire tudo de uma prateleira por vez para não virar bagunça."},
    {id:"pes-vidros",label:"Vidros e espelhos da casa",min:25,dica:"Dia nublado risca menos. Pano de microfibra seco no fim."},
    {id:"pes-rejunte",label:"Rejunte e box do banheiro",min:30,dica:"Escova e água sanitária com ventilação. Nunca misture produtos."},
    {id:"pes-armarios",label:"Um armário por vez (cozinha ou guarda-roupa)",min:40,dica:"Esvazie, limpe, volte só o que usa. O resto é destralhe."},
    {id:"pes-filtros",label:"Filtros: ar-condicionado, exaustor e máquina de lavar",min:20,dica:"Filtro sujo gasta mais energia e força o aparelho."},
    {id:"pes-sofa",label:"Embaixo de sofá, cama e geladeira",min:20,dica:"Onde a poeira mora. Aspire e passe pano úmido."},
    {id:"pes-paredes",label:"Paredes, interruptores e maçanetas",min:20,dica:"Pano úmido com detergente neutro, só onde a mão alcança."}
  ],
  comprasBase: ["Detergente","Desinfetante","Água sanitária","Saco de lixo","Papel higiênico","Sabão em pó/líquido","Amaciante","Esponja","Pano de microfibra","Álcool 70%","Multiuso","Sabonete"],
  manutencaoBase: [
    {item:"Filtro do ar-condicionado",cadaDias:30},
    {item:"Limpeza da máquina de lavar",cadaDias:30},
    {item:"Trocar esponja da cozinha",cadaDias:14},
    {item:"Desentupir ralos (preventivo)",cadaDias:90},
    {item:"Revisar validade dos produtos de limpeza",cadaDias:90},
    {item:"Caixa d'água (limpeza)",cadaDias:180},
    {item:"Extintor / validade do gás",cadaDias:365}
  ],
  contasBase: ["Energia","Água","Internet","Aluguel/condomínio","Gás"],
  guia: [
    {t:"1 · Diagnóstico antes da rotina",p:"Casa de quem mora sozinho não é casa com criança e cachorro. O app monta a semana a partir dos seus cômodos, moradores, tempo real por dia e dias possíveis. Rotina que ignora a sua vida vira culpa em três dias."},
    {t:"2 · Pouco por dia, uma zona por vez",p:"Manutenção curta impede o acúmulo que transforma limpeza em maratona. Cada zona tem critério de “pronto”: não é perfeição, é o ponto em que você pode parar sem a casa pedir mais."},
    {t:"3 · A ordem dentro da zona",p:"Recolher antes de limpar, de cima para baixo, do fundo para a porta. Limpar em volta da bagunça é enxugar gelo: primeiro cada coisa volta ao lugar, depois o pano passa."},
    {t:"4 · Retomada sem culpa",p:"Perdeu dias? Não compense dobrando. O app redistribui só o essencial (pia, lixo, banheiro) e descarta o resto: a zona perdida volta na próxima semana. Recomeçar custa minutos, não um sábado."},
    {t:"5 · Modos para dias reais",p:"Visita em 30 minutos é cenário por impacto visual. Dia cansado é fechamento mínimo de 5 minutos. Semana difícil é sobrevivência higiênica. Ter um modo para cada dia é o que mantém o sistema vivo."},
    {t:"6 · Dividir para não sobrar para um",p:"Tarefas com responsável e rodízio semanal tiram a casa das costas de uma pessoa só. Quem fez fica registrado — sem discussão sobre quem “nunca ajuda”."},
    {t:"7 · Destralhe com decisão e prazo",p:"Cada item decide: fica, doa, vende ou descarta. E a sacola tem prazo para sair de casa, porque sacola encostada na parede é só bagunça com outro nome."},
    {t:"8 · O pesado sem sábado perdido",p:"Forno, geladeira, vidros, rejunte: um item por semana, em rodízio. Em dois meses a casa inteira passou pelo pesado sem nenhum dia de faxina infinita."},
    {t:"9 · Onde guardei, contas e manutenção",p:"Inventário pesquisável acaba com o “cadê aquilo?”. Manutenção com vencimento evita o filtro esquecido e o ralo entupido. Contas da casa com dia de vencimento evitam multa e corte."},
    {t:"10 · Revisão de domingo",p:"Cinco minutos olhando os gráficos: o que funcionou, qual zona atrasou, quem fez o quê. Ajuste o tempo ou os dias se a semana real não coube no plano. O plano serve a você, não o contrário."}
  ],
  example: "Exemplo fictício (não é depoimento real): “Marina”, personagem inventada, faria cozinha na segunda e banheiro na terça, 15 minutos por dia, e chegaria ao sábado sem a faxina de 4 horas. Serve só para você visualizar a rotina."
};
