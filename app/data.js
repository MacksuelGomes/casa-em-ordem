// Casa em Ordem — dados da rotina (sem dependências)
window.CASA_DATA = {
  // day: 0=domingo ... 6=sábado (padrão do Date.getDay)
  zones: [
    { day: 1, weekday: "Segunda", zone: "Cozinha", focus: "Bancadas livres e pia vazia mudam a cara da casa.", tasks: [
      { id: "coz-1", label: "Esvaziar a pia e guardar a louça seca", min: 4 },
      { id: "coz-2", label: "Limpar bancada e fogão", min: 4 },
      { id: "coz-3", label: "Checar geladeira: tirar o que venceu", min: 3 },
      { id: "coz-4", label: "Trocar pano de prato e tirar o lixo", min: 2 },
      { id: "coz-5", label: "Varrer o chão da cozinha", min: 2 }
    ]},
    { day: 2, weekday: "Terça", zone: "Banheiro", focus: "Pouco tempo, feito toda semana, nunca vira faxina pesada.", tasks: [
      { id: "ban-1", label: "Limpar pia, espelho e torneira", min: 4 },
      { id: "ban-2", label: "Limpar o vaso sanitário por dentro e por fora", min: 4 },
      { id: "ban-3", label: "Lavar o box ou a cortina do chuveiro (só o essencial)", min: 4 },
      { id: "ban-4", label: "Trocar toalha de rosto e tirar o lixo", min: 3 }
    ]},
    { day: 3, weekday: "Quarta", zone: "Quartos", focus: "Cama feita e chão livre: o quarto já parece outro.", tasks: [
      { id: "qua-1", label: "Arrumar as camas e arejar o quarto", min: 4 },
      { id: "qua-2", label: "Recolher roupas do chão e da cadeira", min: 4 },
      { id: "qua-3", label: "Limpar mesas de cabeceira e cômoda", min: 3 },
      { id: "qua-4", label: "Varrer ou aspirar o chão", min: 4 }
    ]},
    { day: 4, weekday: "Quinta", zone: "Sala e entrada", focus: "É o que você vê ao chegar. Merece os 15 minutos.", tasks: [
      { id: "sal-1", label: "Recolher o que não pertence à sala", min: 4 },
      { id: "sal-2", label: "Limpar mesa de centro, rack e controles", min: 3 },
      { id: "sal-3", label: "Organizar entrada: sapatos, chaves e correspondência", min: 4 },
      { id: "sal-4", label: "Varrer ou aspirar o chão", min: 4 }
    ]},
    { day: 5, weekday: "Sexta", zone: "Lavanderia e roupas", focus: "Fechar a semana sem pilha de roupa esperando.", tasks: [
      { id: "lav-1", label: "Lavar uma máquina de roupas (ou adiantar a que está esperando)", min: 4 },
      { id: "lav-2", label: "Dobrar e guardar as roupas secas", min: 6 },
      { id: "lav-3", label: "Limpar tanque e bancada da lavanderia", min: 3 },
      { id: "lav-4", label: "Separar a roupa do fim de semana", min: 2 }
    ]},
    { day: 6, weekday: "Sábado", zone: "Revisão leve", focus: "Só o que escapou na semana. Nada de faxina infinita.", tasks: [
      { id: "rev-1", label: "Passar pelos cômodos recolhendo o que ficou fora do lugar", min: 5 },
      { id: "rev-2", label: "Limpar o ponto mais usado da casa (você sabe qual é)", min: 5 },
      { id: "rev-3", label: "Conferir produtos de limpeza e anotar o que falta", min: 3 },
      { id: "rev-4", label: "Tirar todos os lixos da casa", min: 2 }
    ]},
    { day: 0, weekday: "Domingo", zone: "Descanso e preparo", focus: "Dia leve: preparar a semana em minutos e descansar.", tasks: [
      { id: "dom-1", label: "Deixar a pia vazia e a bancada livre", min: 5 },
      { id: "dom-2", label: "Separar roupa e itens de segunda-feira", min: 4 },
      { id: "dom-3", label: "Olhar a semana no app e ajustar o que precisar", min: 3 },
      { id: "dom-4", label: "Descansar sem culpa: a casa está em ordem", min: 3 }
    ]}
  ],
  dailyBase: [
    { id: "base-1", label: "Arrumar a cama", min: 2 },
    { id: "base-2", label: "Não dormir com louça na pia", min: 3 }
  ],
  destralhe: [
    { id: "des-1", day: "Dia 1", title: "Uma gaveta", label: "Esvaziar uma gaveta, tirar o que não usa e só devolver o que fica." },
    { id: "des-2", day: "Dia 2", title: "Banheiro", label: "Descartar produtos vencidos, vazios e amostras esquecidas." },
    { id: "des-3", day: "Dia 3", title: "Roupas", label: "Separar 5 peças que não servem ou não usa há mais de um ano." },
    { id: "des-4", day: "Dia 4", title: "Papéis", label: "Reunir papéis soltos, descartar o inútil e guardar o importante num lugar só." },
    { id: "des-5", day: "Dia 5", title: "Cozinha", label: "Tirar utensílios duplicados, potes sem tampa e o que nunca usa." },
    { id: "des-6", day: "Dia 6", title: "Cabos e miudezas", label: "Juntar cabos, carregadores e miudezas; ficar só com o que tem dono e uso." },
    { id: "des-7", day: "Dia 7", title: "A sacola sai de casa", label: "Levar a sacola de doação/descarte para fora. Destralhe só termina quando sai." }
  ],
  // Exemplo ilustrativo. NÃO é depoimento nem resultado de cliente real.
  example: {
    label: "Exemplo fictício",
    text: "Exemplo fictício (não é depoimento real): “Marina”, personagem inventada, faria cozinha na segunda e banheiro na terça, 15 minutos por dia, e chegaria ao sábado sem a faxina de 4 horas. Serve só para você visualizar a rotina."
  }
};
