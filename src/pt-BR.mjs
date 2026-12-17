// Os três primeiros projetos formam a seleção da página inicial.
const paper = 'Handling Noisy Labels in Industrial Scenarios: A Data-Centric Approach for Lubrication Fault Diagnosis'
const poster = ['eniac-2026.pdf', 'Ver pôster do ENIAC', '6,4 MB']
const cv = [['cv-bruno-fr.pdf', 'Currículo em francês', '44 KB'], ['cv-bruno-en.pdf', 'Currículo em inglês', '43 KB']]

export default {
  lang: 'pt-BR',
  ui: {
    skip: 'Pular para o conteúdo', menu: 'Menu', close: 'Fechar', nav: 'Principal',
    back: 'Todos os projetos', next: 'Próximo projeto', nextNav: 'Navegação entre projetos',
    zoom: 'Ampliar imagem', full: 'Abrir imagem original', home: 'Página inicial',
    projects: 'Projetos', work: 'Projetos em destaque', more: 'Outros projetos',
    about: 'Trajetória', education: 'Formação', research: 'Pesquisa e ensino',
    publication: 'Publicação', contact: 'Contato', resume: 'Currículo (FR)',
    see: 'Ver projetos', top: 'Voltar ao topo', posterLabel: 'Pôster do ENIAC 2026',
    cover: 'Retrato de Bruno Forte', example: 'Demonstração do protótipo, sem áudio',
    chartLegend: ['Rótulos originais', 'Após tratamento'],
    regression: 'Reg. logística', classes: ['Com defeito', 'Sem defeito'], accuracy: 'Acertos por grupo'
  },
  home: {
    title: 'Bruno Forte | Engenharia de controle, eletrônica e IA aplicada',
    description: 'Estudante da UFSC e da ENSEEIHT em Toulouse. Projetos de diagnóstico industrial, controle de microrredes, eletrônica e visão computacional.',
    location: 'Toulouse, França',
    heading: ['Engenharia de controle,', 'eletrônica e ', 'IA aplicada.'],
    intro: 'Faço duplo diploma na UFSC e na ENSEEIHT. Uso dados de sensores para diagnosticar falhas e controlar sistemas físicos.',
    education: [
      ['Set 2026 — atual', 'Toulouse INP · ENSEEIHT', 'Duplo diploma em Eletrônica e Engenharia Elétrica', 'Toulouse, França'],
      ['Mar 2022 — atual', 'Universidade Federal de Santa Catarina', 'Engenharia de Controle e Automação', 'Florianópolis, Brasil']
    ],
    experience: [
      ['Set 2025 — Ago 2026', 'GAMA · UFSC e Dynamox', 'Estágio em aprendizado de máquina para diagnóstico industrial', 'lubrificacao'],
      ['Jun 2024 — Jul 2025', 'INCT CAPE · UFSC', 'Iniciação científica em controle de microrredes', 'microrrede'],
      ['Jun 2023 — Jun 2024', 'INCT CAPE · UFSC', 'Iniciação científica em hidrogênio verde', 'hidrogenio'],
      ['Ago 2023 — Jun 2024', 'UFSC', 'Monitoria de Teoria e Simulação do Controle de Processos']
    ],
    publication: {
      title: paper, label: 'ENIAC 2026', poster,
      text: 'Sou coautor deste artigo do GAMA e da Dynamox. Estudamos como erros nos registros de manutenção afetam o diagnóstico de falhas de lubrificação.',
      link: 'Conhecer a pesquisa', slug: 'lubrificacao'
    },
    cv
  },
  projects: [
    {
      slug: 'lubrificacao', org: 'GAMA · ENIAC 2026', area: 'Aprendizado de máquina',
      title: 'Diagnóstico de falhas de lubrificação', shortTitle: 'Diagnóstico por vibração',
      summary: 'Identificação de falhas de lubrificação a partir de sinais de 300 máquinas.',
      lead: 'Um sinal de vibração pode indicar uma falha que o relatório de manutenção não menciona. Investigamos como identificar essas divergências antes de treinar o classificador.',
      cover: ['auroc.svg','Comparação da AUROC dos quatro classificadores com os rótulos originais e após o tratamento.'],
      caption: 'Em três dos quatro modelos, o tratamento dos rótulos melhorou a capacidade de distinguir falhas de condições normais.',
      sections: [
        {title: 'O que havia nos dados',
          body: ['Trabalhamos com 2.458 sinais de vibração de 300 máquinas. Apenas 5,49% dos registros indicavam falha de lubrificação. Com tão poucos exemplos positivos, um erro na descrição da manutenção podia mudar bastante o que o modelo aprendia.',
          'Um especialista revisou 322 sinais e discordou do rótulo original em 28,26% desse subconjunto. Essa taxa descreve os casos revisados. A proporção de erros na base completa é desconhecida.']},
        {title: 'Da descrição em texto ao sinal',
          body: ['No estágio no GAMA, tratei os sinais de vibração, extraí atributos e usei expressões regulares para organizar os diagnósticos escritos em texto livre. Em Python, usei Hamilton e Hydra para separar as etapas do processamento e comparar configurações dos experimentos.',
          'Também desenvolvi modelos de diagnóstico e avaliei métodos para identificar rótulos suspeitos. Na abordagem da equipe, uma rede convolucional atribuiu uma pontuação a cada registro. Ordenamos os casos por essa pontuação e testamos quais rótulos corrigir e quais amostras retirar do treino.']},
        {title: 'O efeito de revisar os rótulos',
          body: ['Na melhor configuração, corrigimos 4% dos rótulos e filtramos 12% das amostras. Comparamos quatro classificadores treinados com 116 atributos dos sinais. A AUROC mede a capacidade de ordenar um caso com falha acima de um caso normal.'],
          table: {caption:'AUROC no teste, em porcentagem', heads:['Modelo','Original','Tratado'],rows:[['SVM','83,3','83,1'],['Regressão logística','80,3','89,6'],['Random Forest','87,8','91,3'],['XGBoost','86,2','88,7']]},
          after: 'O Random Forest atingiu o melhor resultado final, com ganho de 3,5 pontos percentuais. Já o SVM perdeu 0,2 ponto. O maior ganho veio da regressão logística, que passou de 80,3% para 89,6%.',
          file:poster}
      ]
    },
    {
      slug:'receptor-fm', org:'ENSEEIHT', area:'Eletrônica analógica',
      title:'Receptor óptico FM',
      summary:'Montagem e teste de um circuito que recupera música transmitida por luz.',
      lead:'O desafio era recuperar música transmitida por luz. O receptor precisava amplificar a corrente do fotodetector e extrair o áudio de uma portadora de 260 kHz.',
      cover:['placa.webp','Placa verde do receptor com as etapas de amplificação, demodulação e saída de áudio.'],
      caption:'Placa do receptor montada e testada em dupla com Amanda Leão de Oliveira.',
      sections:[
        {title:'Do fotodetector ao alto-falante',
          body:['O primeiro estágio converte a corrente do fotodetector em tensão. Em seguida, o amplificador de radiofrequência e o limitador preparam o sinal para a malha de captura de fase (PLL), que acompanha as variações de frequência da portadora. O filtro de áudio compensa a pré-ênfase do transmissor e atenua os resíduos de alta frequência antes da amplificação final.',
          'Trabalhei no dimensionamento, nas simulações em PSpice e nos testes dos estágios cascode e diferencial. Também participei do projeto do filtro de áudio. Para localizar a origem de oscilações na montagem, medi as tensões de polarização e comparei o sinal em pontos sucessivos da placa.']},
        {title:'Como separar ganho de saturação',
          body:['Com um sinal de entrada muito forte, a saída já chegava limitada e a razão entre as amplitudes deixava de representar o ganho. Atenuei a entrada e repeti as medidas. O pré-amplificador apresentou cerca de 60,6 dB de ganho e a cadeia de radiofrequência chegou a 84,5 dB no pico.'],
          figure:['osciloscopio.webp','Captura do osciloscópio durante o teste do receptor FM.','Ensaio com portadora de 260 kHz e modulação de 400 Hz. A saída filtrada ficou entre 800 e 840 mV pico a pico.']},
        {title:'A frequência que voltou a aparecer',
          body:['Para testar a demodulação separadamente, injetamos um sinal FM elétrico com um tom conhecido de 400 Hz. O pico medido na saída da PLL ficou em 400,66 Hz, dentro da resolução de 2,99 Hz da análise espectral. Ao testar o enlace óptico completo, conseguimos reproduzir música.'],
          figure:['fft.webp','Espectro de áudio com pico dominante em 400,66 Hz.','Espectro medido na saída do demodulador. O pico corresponde ao tom de teste.']}
      ]
    },
    {
      slug:'microrrede', org:'INCT CAPE · UFSC', area:'Controle e otimização',
      title:'Controle preditivo de uma microrrede', shortTitle:'Controle de microrrede',
      summary:'Controle preditivo da bateria e das cargas com base na geração solar e na tarifa de energia.',
      lead:'Vale a pena guardar a energia solar de agora para a noite? A resposta depende do consumo previsto, da tarifa e do desgaste da bateria a cada ciclo.',
      cover:['laboratoire-microreseau.webp','Bancada com baterias, inversor e emuladores das fontes solar e eólica.'],
      caption:'Bancada da microrrede no laboratório da UFSC, com baterias e emuladores de geração renovável.',
      sections:[
        {title:'Decidir quando usar cada recurso',body:['Na iniciação científica no INCT CAPE, desenvolvi em Python um controlador supervisório para a microrrede. O algoritmo decide quando carregar ou descarregar a bateria e em que horário acionar as cargas flexíveis.',
        'Organizei as séries de geração solar e demanda com pandas e formulei o problema de otimização no CVXPY. As potências são variáveis contínuas. Já a decisão de ligar uma carga em um intervalo é discreta. Essa combinação levou a uma formulação de programação inteira mista.']},
        {title:'Recalcular o plano com novas medições',body:['O controle preditivo baseado em modelo (MPC) calcula uma sequência de decisões para as próximas horas e aplica a primeira delas. Quando chegam novas medições, o controlador atualiza o estado da bateria e refaz o plano.',
        'Incluí o custo de degradação da bateria para que o algoritmo levasse em conta o desgaste ao avaliar uma possível economia na tarifa.'],
        figure:['painel.webp','Interface de supervisão com as curvas de potência e carga da microrrede.','Interface de supervisão usada no projeto da microrrede.']},
        {title:'Quanto confiar no modelo da bateria?',body:['A equipe alimentou o modelo com a potência medida na bancada e comparou a estimativa do estado de carga com os valores registrados pelo sistema de gerenciamento da bateria. O erro absoluto médio foi de cerca de 0,69 ponto percentual.'],
        figure:['soc.webp','Estado de carga medido em azul e simulado em verde ao longo de sucessivos ciclos de bateria.','Validação em malha aberta. As diferenças são mais visíveis perto de alguns picos de carga.'],
        after:'Também comparamos três estratégias em um mesmo cenário simulado. O custo foi de R$ 39,32 com o MPC, R$ 41,14 com a estratégia de priorizar a venda de energia e R$ 50,78 com a heurística de referência. Os valores se aplicam a esse cenário de simulação.'}
      ]
    },
    {
      slug:'hidrogenio', org:'INCT CAPE · UFSC', area:'Energia e controle',
      title:'Eficiência de um eletrolisador',
      summary:'Produção de hidrogênio, consumo de água e rendimento em simulação.',
      lead:'Aumentar a corrente do eletrolisador produz mais hidrogênio. Para escolher o ponto de operação, também é preciso saber quanta energia o processo consome.',
      cover:['laboratoire-hydrogene.webp','Sistema de produção e armazenamento de hidrogênio do laboratório.'],
      caption:'Bancada de hidrogênio do INCT CAPE na UFSC.',
      sections:[
        {title:'Onde a energia é usada',body:['Em um sistema de hidrogênio verde, o eletrolisador usa eletricidade para decompor água em hidrogênio e oxigênio. O hidrogênio pode ser armazenado e alimentar uma célula a combustível quando houver demanda por energia elétrica.',
          'Na minha primeira iniciação científica, estudei o controle preditivo do eletrolisador. Desenvolvi no MATLAB um modelo para simular como a corrente afeta a produção de hidrogênio, o consumo de água e a eficiência do equipamento.'],
          figure:['diagrama-h2.webp','Modelo do eletrolisador com alimentação de água, membrana e saída de hidrogênio.','Modelo do eletrolisador, da entrada de água à saída de hidrogênio.']},
        {title:'Produção e rendimento',body:['Comparei a energia do hidrogênio produzido com a energia elétrica consumida, usando os poderes caloríficos superior e inferior. A diferença entre os dois critérios está no aproveitamento do calor de condensação da água.',
          'Na simulação, o pico de produção de hidrogênio coincidiu com o ponto de menor eficiência térmica. Por isso, a escolha do ponto de operação depende da quantidade de hidrogênio necessária e da energia disponível.'],
          pair:[['eficiencia.webp','Curvas de produção de hidrogênio e consumo de água.','Produção de hidrogênio e consumo de água.'],['eletrolise.webp','Curvas de eficiência com os poderes caloríficos superior e inferior.','Eficiência para os dois critérios de cálculo.']]},
        {title:'Trabalho na bancada',body:['Na bancada, fiz ensaios com o eletrolisador e participei da recuperação e da instrumentação de uma célula a combustível. Nessa segunda etapa, testamos a conversão do hidrogênio de volta em eletricidade.']}
      ]
    },
    {
      slug:'motocicleta', org:'UFSC', area:'Controle e estimação',
      title:'Motocicleta autoequilibrável',
      summary:'Estimação dos estados de um sistema giroscópico com filtro de Kalman estendido.',
      lead:'Uma motocicleta parada tende a tombar. No protótipo, usamos um volante de inércia para produzir o torque necessário para corrigir a inclinação.',
      cover:['moto.webp','Protótipo verde da motocicleta, com volante de inércia, servo e eletrônica embarcada.'],
      caption:'Estrutura impressa em 3D e eletrônica do protótipo desenvolvido em equipe na UFSC.',
      sections:[
        {title:'Como gerar o torque de correção',body:['Quando o volante gira, um servomotor muda a orientação do seu eixo. A reação giroscópica gera um torque no corpo da motocicleta. A intensidade da correção depende do movimento do conjunto e da velocidade do volante.',
        'Montamos um protótipo com Arduino Nano e modelamos a dinâmica com quatro estados. Dois descrevem os ângulos do corpo e do conjunto giroscópico, e os outros dois representam as respectivas velocidades angulares.'],video:'prototipo.mp4',videoText:'Registro de bancada do protótipo físico da motocicleta.'},
        {title:'Estimar o que os sensores não medem diretamente',body:['Precisávamos reconstruir os estados usados pelo controlador a partir de medições com ruído. Estudamos um filtro de Kalman estendido (EKF), que usa o modelo não linear para prever o próximo estado e corrige essa previsão a cada nova leitura.',
        'Em simulação, analisamos a resposta a perturbações. Aos cinco segundos, o comando de velocidade angular volta a atingir o limite e depois se aproxima de zero.'],
        pair:[['estados.webp','Comando de velocidade angular em graus por segundo com uma perturbação no meio do ensaio.','Resposta do comando de controle à perturbação.'],['estimativa.webp','Ângulos e velocidades angulares estimados em simulação.','Estimativas do filtro com ruído de medição.']]}
      ]
    },
    {
      slug:'chestxray8', org:'UFSC', area:'Visão computacional',
      title:'Classificação de radiografias de tórax',
      summary:'O que uma rede aprende quando recebe apenas o rótulo da imagem?',
      lead:'No ChestX-ray8, o rótulo indica a presença de um achado, mas o modelo precisa descobrir onde procurar. Comparei três redes e examinei as regiões que mais contribuíram para suas previsões.',
      cover:['positivo.webp','Cinco radiografias e os mapas de ativação das redes ResNet e DenseNet em exemplos classificados corretamente.'],
      caption:'Acertos em casos positivos. Cada coluna reúne a radiografia original e os mapas de ativação da ResNet50 e da DenseNet121.',
      sections:[
        {title:'Separar pacientes antes de treinar',body:['Neste trabalho individual, usei 112.120 radiografias frontais de 30.805 pacientes. Como uma pessoa pode ter vários exames, fiz a divisão entre treino, validação e teste por paciente. Isso evita que o modelo encontre no teste outra radiografia de alguém que já viu no treinamento.',
        'Organizei os dados em TFRecords e treinei três arquiteturas para reconhecer oito classes com supervisão fraca, usando rótulos da imagem inteira.']},
        {title:'Comparação no conjunto de teste',body:['Calculei a média da AUROC entre as oito classes, dando o mesmo peso a cada uma. A DenseNet121 teve o melhor resultado médio, com diferença de apenas 0,0021 em relação à EfficientNetB5.'],
          table:{caption:'Desempenho de classificação',heads:['Arquitetura','AUROC macro'],rows:[['ResNet50','0,7754'],['DenseNet121','0,7841'],['EfficientNetB5','0,7820']]}},
        {title:'O que os mapas mostram',body:['Gerei mapas de ativação de classe (CAM) para a ResNet50 e a DenseNet121. Comparei casos positivos reconhecidos corretamente com casos que as redes deixaram passar. O objetivo era investigar se a resposta se concentrava em uma região localizada ou se ficava dispersa pela imagem.'],
          figure:['negativo.webp','Radiografias e mapas de ativação em casos de falsos negativos.','Falsos negativos. Cada coluna mostra um caso e os mapas de ativação das duas redes.'],
          after:'Esses mapas ajudam a interpretar o modelo. A validação da localização de uma lesão exigiria anotações clínicas específicas.',
          file:['chestxray8.pdf','Ler relatório completo','5,7 MB']}
      ]
    },
    {
      slug:'inspecao', org:'UFSC · Cremer', area:'Visão industrial',
      title:'Inspeção óptica de compressas cirúrgicas',
      summary:'Detecção de anomalias e análise da rejeição de peças boas.',
      lead:'Uma inspeção automática precisa identificar defeitos sem descartar uma parcela excessiva da produção. No projeto integrador com a Cremer, estudamos os dois lados dessa decisão.',
      cover:['inspecao.svg','O EfficientAD identificou 83,84% das peças defeituosas e classificou corretamente 37,63% das peças boas.'],
      caption:'Taxas médias de acerto do EfficientAD por condição da compressa nos ensaios do projeto.',
      sections:[
        {title:'Comparar peças do mesmo tipo',body:['Em equipe, organizamos as imagens por produto e usamos o CVAT para a anotação. Preparamos as imagens em escala de cinza, ajustamos o contraste e treinamos modelos por tipo de compressa para reduzir o efeito das diferenças visuais entre produtos.',
          'Com a biblioteca Anomalib, comparamos EfficientAD e FastFlow. Esses métodos aprendem o aspecto de uma peça normal e atribuem uma pontuação às diferenças encontradas em cada imagem.']},
        {title:'O custo de um falso alarme',body:['O EfficientAD reconheceu, em média, 83,84% das peças defeituosas. Entre as peças boas, acertou apenas 37,63%. Nesse ponto de operação, mais da metade das peças conformes seria rejeitada.',
        'Para escolher um limiar de rejeição, seria preciso comparar o custo do descarte indevido com o risco de liberar um defeito. A taxa de acerto nas peças defeituosas, isoladamente, não responde a essa questão.']},
        {title:'Da imagem à linha de produção',body:['Propusemos uma câmera monocromática com obturador global para capturar as peças em movimento. Na arquitetura proposta, um controlador lógico programável sincronizaria a decisão do modelo com o mecanismo de rejeição. A integração física ficou na etapa de projeto conceitual.']}
      ]
    }
  ]
}