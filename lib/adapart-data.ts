export type ScreenId =
  | 'home'
  | 'menu'
  | 'laws'
  | 'videos'
  | 'activities'
  | 'history-activities'
  | 'culture-activities'
  | 'music-activities'
  | 'cards'
  | 'references'
  | 'about';

export type GradeFilter = 'todos' | '6-ano' | '7-ano' | '8-ano' | '9-ano';

export interface ActivityPdf {
  id: string;
  number: string;
  title: string;
  fileName: string;
  url: string;
  pagesLabel: string;
  sizeLabel: string;
  allowDownload?: boolean;
  previewImages: {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
}

export interface LegalItem {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  url: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  watchUrl: string;
  embedUrl: string;
}

export interface ActivityCategory {
  id: 'historia-da-arte' | 'manifestacoes-culturais' | 'musica';
  title: string;
  description: string;
  grades: Exclude<GradeFilter, 'todos'>[];
  templatesHint: string;
  driveUrl: string;
  screenTarget?: ScreenId;
  files?: ActivityPdf[];
}

export const ADAPART_INFO = {
  brandShort: 'AdapArt',
  brandSubtitle: 'Arte & Acessibilidade',
  appName: 'AdapArt — Arte & Acessibilidade',
  identityPhrase: 'A arte é para todos — e a acessibilidade transforma.',
  welcomeText:
    'Bem-vindo! Este é um espaço pensado para fortalecer a inclusão na sala de aula. Aqui, você encontra caminhos práticos para adaptar atividades respeitando as diferentes formas de aprender, com tutoriais, referenciais e modelos editáveis.',
  purposeText:
    'O AdapArt é um aplicativo de apoio à produção de atividades adaptadas para alunos com Transtorno do Espectro Autista (TEA).',
  authorText:
    'Aplicativo desenvolvido por Adriano Duarte Cardoso, sob orientação da Dra. Karilane Maria Silvino Rodrigues, no Mestrado Profissional em Educação Inclusiva em Rede Nacional (PROFEI).',
} as const;

export const ADAPART_CONTACTS = [
  {
    id: 'phone',
    label: 'Telefone / Contato',
    value: '(96) 9 9195-6117',
    href: 'tel:+5596991956117',
    actionLabel: 'Ligar',
    type: 'phone' as const,
  },
  {
    id: 'app-email',
    label: 'E-mail do AdapArt',
    value: 'adapart27@gmail.com',
    href: 'mailto:adapart27@gmail.com?subject=AdapArt%20%E2%80%94%20Contato%20e%20Sugest%C3%B5es',
    actionLabel: 'Enviar e-mail',
    type: 'email' as const,
  },
  {
    id: 'researcher-email',
    label: 'Desenvolvedor / Pesquisador',
    value: 'adrianoduartecardoso25@gmail.com',
    href: 'mailto:adrianoduartecardoso25@gmail.com?subject=AdapArt%20%E2%80%94%20Contato%20com%20o%20Pesquisador',
    actionLabel: 'Enviar e-mail',
    type: 'email' as const,
  },
];

export const AI_USAGE_DECLARATION = {
  title: 'Declaração de Uso de Inteligência Artificial',
  note: 'Documento assinado digitalmente — disponível apenas para consulta e visualização dentro do aplicativo (sem opção de download).',
} as const;

export const AI_DECLARATION_PDF: ActivityPdf = {
  id: 'declaracao-uso-ia',
  number: '1',
  title: 'Declaração de Uso de Inteligência Artificial',
  fileName: '',
  url: '',
  pagesLabel: '1 página',
  sizeLabel: 'Somente visualização',
  allowDownload: false,
  previewImages: [
    {
      src: '/assets/aistudio/previews/declaracao_uso_ia_p1.jpg',
      alt: 'Declaração de Uso de Inteligência Artificial assinada digitalmente por Adriano Duarte Cardoso — página 1',
      width: 1407,
      height: 1988,
    },
  ],
};

export const GRADE_FILTERS: { id: GradeFilter; label: string }[] = [
  { id: 'todos', label: 'Todos os anos' },
  { id: '6-ano', label: '6º ano' },
  { id: '7-ano', label: '7º ano' },
  { id: '8-ano', label: '8º ano' },
  { id: '9-ano', label: '9º ano' },
];

export const LEGAL_FRAMEWORKS: LegalItem[] = [
  {
    id: 'lei-12764',
    number: '1',
    category: 'Direitos no TEA',
    title: 'Lei nº 12.764/2012 — Lei Berenice Piana',
    summary:
      'Institui a Política Nacional de Proteção dos Direitos da Pessoa com Transtorno do Espectro Autista.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12764.htm',
  },
  {
    id: 'lei-13146',
    number: '2',
    category: 'Garantia de educação inclusiva',
    title: 'Lei nº 13.146/2015 — Lei Brasileira de Inclusão',
    summary:
      'Assegura e promove o exercício dos direitos e das liberdades fundamentais da pessoa com deficiência.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm',
  },
  {
    id: 'lei-9394',
    number: '3',
    category: 'Educação como direito de todos',
    title: 'Lei nº 9.394/1996 — LDB',
    summary:
      'Estabelece as diretrizes e bases da educação nacional, garantindo atendimento educacional especializado.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l9394.htm',
  },
  {
    id: 'lei-13977',
    number: '4',
    category: 'Identificação e prioridade',
    title: 'Lei nº 13.977/2020 — Lei Romeo Mion',
    summary:
      'Cria a Carteira de Identificação da Pessoa com Transtorno do Espectro Autista (Ciptea).',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13977.htm',
  },
  {
    id: 'cf-1988',
    number: '5',
    category: 'Base constitucional',
    title: 'Constituição Federal de 1988 — arts. 205 e 208',
    summary:
      'Define a educação como direito de todos e dever do Estado, incluindo o atendimento educacional especializado.',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
  },
  {
    id: 'decreto-7611',
    number: '6',
    category: 'Educação especial e AEE',
    title: 'Decreto nº 7.611/2011',
    summary:
      'Dispõe sobre a educação especial e o atendimento educacional especializado nas redes de ensino.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7611.htm',
  },
  {
    id: 'decreto-8368',
    number: '7',
    category: 'Regulamentação da Lei nº 12.764/2012',
    title: 'Decreto nº 8.368/2014',
    summary:
      'Regulamenta a Lei nº 12.764/2012 e detalha garantias de acesso à educação e aos serviços de apoio.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/decreto/d8368.htm',
  },
  {
    id: 'lei-8069',
    number: '8',
    category: 'Proteção integral',
    title: 'Lei nº 8.069/1990 — ECA, art. 54',
    summary:
      'Garante à criança e ao adolescente com deficiência o atendimento educacional especializado na rede regular.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
  },
];

export const VIDEOS_LIST: VideoItem[] = [
  {
    id: 'video-1',
    youtubeId: 'vkbD-qwGxoU',
    title: 'AdapArt: Conheça o aplicativo que facilita a criação de atividades acessíveis para professores',
    description:
      'Vídeo de apresentação do AdapArt, mostrando como o aplicativo apoia professores na criação e adaptação de atividades acessíveis.',
    watchUrl: 'https://www.youtube.com/watch?v=vkbD-qwGxoU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/vkbD-qwGxoU',
  },
  {
    id: 'video-2',
    youtubeId: 'ebTr0Po1rJA',
    title: 'Canva para Professores: Como fazer o cadastro e conseguir acesso gratuito aos recursos educacionais!',
    description:
      'Passo a passo simples para professores fazerem o cadastro gratuito e conseguirem acesso aos recursos educacionais do Canva.',
    watchUrl: 'https://www.youtube.com/watch?v=ebTr0Po1rJA',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ebTr0Po1rJA',
  },
  {
    id: 'video-3',
    youtubeId: 'spfA7lV05Gc',
    title: 'Como editar atividades em PDF no Canva? Transforme seus materiais em arquivos editáveis!',
    description:
      'Tutorial prático mostrando como editar atividades em PDF no Canva e transformar seus materiais em arquivos editáveis.',
    watchUrl: 'https://www.youtube.com/watch?v=spfA7lV05Gc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/spfA7lV05Gc',
  },
];

/* Substitua os links abaixo pelos links reais das pastas do Google Drive do projeto */
export const ADAPTED_ACTIVITIES: ActivityCategory[] = [
  {
    id: 'historia-da-arte',
    title: 'História da Arte',
    description:
      'Conteúdos das atividades: Arte Egípcia; Arte Grega; Arte Medieval; Renascimento; Barroco.',
    grades: ['6-ano', '7-ano', '8-ano', '9-ano'],
    templatesHint: '6º ao 9º ano · Modelos editáveis e atividades ilustradas',
    driveUrl: 'https://drive.google.com/drive/folders/',
    screenTarget: 'history-activities',
    files: [
      {
        id: 'arte-egipcia',
        number: '1',
        title: 'Arte Egípcia',
        fileName: 'Arte Egipcia - AdapArt.pdf',
        url: '/assets/aistudio/Arte_Eg_pcia_c529ec7d.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,3 MB',
        previewImages: [
          {
            src: '/assets/aistudio/Atividades_Adaptadas_Historia_da_Arte.pdf__3__e95ffb05.jpg',
            alt: 'Atividade adaptada de Arte Egípcia — página 1',
            width: 1414,
            height: 2000,
          },
          {
            src: '/assets/aistudio/Atividades_Adaptadas_Historia_da_Arte.pdf__4__62c2b84b.jpg',
            alt: 'Atividade adaptada de Arte Egípcia — página 2',
            width: 1414,
            height: 2000,
          },
        ],
      },
      {
        id: 'arte-grega',
        number: '2',
        title: 'Arte Grega',
        fileName: 'Arte Grega - AdapArt.pdf',
        url: '/assets/aistudio/Arte_Grega_8cea1d55.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '2,0 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/arte_grega_p1.jpg',
            alt: 'Atividade adaptada de Arte Grega — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/arte_grega_p2.jpg',
            alt: 'Atividade adaptada de Arte Grega — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'arte-medieval',
        number: '3',
        title: 'Arte Medieval',
        fileName: 'Arte Medieval - AdapArt.pdf',
        url: '/assets/aistudio/Arte_Medieval_5041b51f.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,3 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/arte_medieval_p1.jpg',
            alt: 'Atividade adaptada de Arte Medieval — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/arte_medieval_p2.jpg',
            alt: 'Atividade adaptada de Arte Medieval — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'renascimento',
        number: '4',
        title: 'Renascimento',
        fileName: 'Renascimento - AdapArt.pdf',
        url: '/assets/aistudio/Renascimento_8608e547.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '2,3 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/renascimento_p1.jpg',
            alt: 'Atividade adaptada de Renascimento — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/renascimento_p2.jpg',
            alt: 'Atividade adaptada de Renascimento — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'barroco',
        number: '5',
        title: 'Barroco',
        fileName: 'Barroco - AdapArt.pdf',
        url: '/assets/aistudio/Barroco_1c69c4c0.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '5,5 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/barroco_p1.jpg',
            alt: 'Atividade adaptada de Barroco — página 1',
            width: 1323,
            height: 1872,
          },
          {
            src: '/assets/aistudio/previews/barroco_p2.jpg',
            alt: 'Atividade adaptada de Barroco — página 2',
            width: 1323,
            height: 1872,
          },
        ],
      },
    ],
  },
  {
    id: 'manifestacoes-culturais',
    title: 'Manifestações Culturais',
    description:
      'Conteúdos das atividades: Marabaixo; Carimbó; Círio de Nazaré; Festival de Parintins; Cerâmica Marajoara.',
    grades: ['6-ano', '7-ano', '8-ano', '9-ano'],
    templatesHint: '6º ao 9º ano · Jogos visuais, colagens e leitura guiada',
    driveUrl: 'https://drive.google.com/drive/folders/',
    screenTarget: 'culture-activities',
    files: [
      {
        id: 'marabaixo',
        number: '1',
        title: 'Marabaixo',
        fileName: 'Marabaixo - AdapArt.pdf',
        url: '/assets/aistudio/MARABAIXO_314ed3fe.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '2,6 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/marabaixo_p1.jpg',
            alt: 'Atividade adaptada de Marabaixo — página 1',
            width: 1323,
            height: 1872,
          },
          {
            src: '/assets/aistudio/previews/marabaixo_p2.jpg',
            alt: 'Atividade adaptada de Marabaixo — página 2',
            width: 1323,
            height: 1872,
          },
        ],
      },
      {
        id: 'carimbo',
        number: '2',
        title: 'Carimbó',
        fileName: 'Carimbo - AdapArt.pdf',
        url: '/assets/aistudio/CARIMB__a6c73c34.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,0 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/carimbo_p1.jpg',
            alt: 'Atividade adaptada de Carimbó — página 1',
            width: 1323,
            height: 1872,
          },
          {
            src: '/assets/aistudio/previews/carimbo_p2.jpg',
            alt: 'Atividade adaptada de Carimbó — página 2',
            width: 1323,
            height: 1872,
          },
        ],
      },
      {
        id: 'cirio-de-nazare',
        number: '3',
        title: 'Círio de Nazaré',
        fileName: 'Cirio de Nazare - AdapArt.pdf',
        url: '/assets/aistudio/C_RIO_DE_NAZAR__a12bd31a.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '2,6 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/cirio_nazare_p1.jpg',
            alt: 'Atividade adaptada de Círio de Nazaré — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/cirio_nazare_p2.jpg',
            alt: 'Atividade adaptada de Círio de Nazaré — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'festival-de-parintins',
        number: '4',
        title: 'Festival de Parintins',
        fileName: 'Festival de Parintins - AdapArt.pdf',
        url: '/assets/aistudio/festival_de_parintins_95d771d0.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,6 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/parintins_p1.jpg',
            alt: 'Atividade adaptada de Festival de Parintins — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/parintins_p2.jpg',
            alt: 'Atividade adaptada de Festival de Parintins — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'ceramica-marajoara',
        number: '5',
        title: 'Cerâmica Marajoara',
        fileName: 'Ceramica Marajoara - AdapArt.pdf',
        url: '/assets/aistudio/CER_MICA_MARAJOARA_aa168295.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '1,8 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/marajoara_p1.jpg',
            alt: 'Atividade adaptada de Cerâmica Marajoara — página 1',
            width: 1323,
            height: 1872,
          },
          {
            src: '/assets/aistudio/previews/marajoara_p2.jpg',
            alt: 'Atividade adaptada de Cerâmica Marajoara — página 2',
            width: 1323,
            height: 1872,
          },
        ],
      },
    ],
  },
  {
    id: 'musica',
    title: 'Música',
    description:
      'Conteúdos das atividades: Música Indígena; Música Medieval; Elementos do Som; Elementos do Som II; Ritmo.',
    grades: ['6-ano', '7-ano', '8-ano', '9-ano'],
    templatesHint: '6º ao 9º ano · Percepção sonora e instrumentos ilustrados',
    driveUrl: 'https://drive.google.com/drive/folders/',
    screenTarget: 'music-activities',
    files: [
      {
        id: 'musica-indigena',
        number: '1',
        title: 'Música Indígena',
        fileName: 'Musica Indigena - AdapArt.pdf',
        url: '/assets/aistudio/musica_ind_gena_0e2392bd.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '2,0 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/musica_indigena_p1.jpg',
            alt: 'Atividade adaptada de Música Indígena — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/musica_indigena_p2.jpg',
            alt: 'Atividade adaptada de Música Indígena — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'musica-medieval',
        number: '2',
        title: 'Música Medieval',
        fileName: 'Musica Medieval - AdapArt.pdf',
        url: '/assets/aistudio/musica_medieval_a7f62930.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,2 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/musica_medieval_p1.jpg',
            alt: 'Atividade adaptada de Música Medieval — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/musica_medieval_p2.jpg',
            alt: 'Atividade adaptada de Música Medieval — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'elementos-do-som-1',
        number: '3',
        title: 'Elementos do Som 1',
        fileName: 'Elementos do Som 1 - AdapArt.pdf',
        url: '/assets/aistudio/elementos_do_som_I_66f2ac28.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '4,4 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/elementos_som_1_p1.jpg',
            alt: 'Atividade adaptada de Elementos do Som 1 — página 1',
            width: 1323,
            height: 1872,
          },
          {
            src: '/assets/aistudio/previews/elementos_som_1_p2.jpg',
            alt: 'Atividade adaptada de Elementos do Som 1 — página 2',
            width: 1323,
            height: 1872,
          },
        ],
      },
      {
        id: 'elementos-do-som-2',
        number: '4',
        title: 'Elementos do Som 2',
        fileName: 'Elementos do Som 2 - AdapArt.pdf',
        url: '/assets/aistudio/elementos_do_som_II_7741b81b.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '3,3 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/elementos_som_2_p1.jpg',
            alt: 'Atividade adaptada de Elementos do Som 2 — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/elementos_som_2_p2.jpg',
            alt: 'Atividade adaptada de Elementos do Som 2 — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
      {
        id: 'ritmo',
        number: '5',
        title: 'Ritmo',
        fileName: 'Ritmo - AdapArt.pdf',
        url: '/assets/aistudio/ritmo_d0da124a.pdf',
        pagesLabel: '2 páginas',
        sizeLabel: '1,8 MB',
        previewImages: [
          {
            src: '/assets/aistudio/previews/ritmo_p1.jpg',
            alt: 'Atividade adaptada de Ritmo — página 1',
            width: 1323,
            height: 1871,
          },
          {
            src: '/assets/aistudio/previews/ritmo_p2.jpg',
            alt: 'Atividade adaptada de Ritmo — página 2',
            width: 1323,
            height: 1871,
          },
        ],
      },
    ],
  },
];

export const VISUAL_CARDS_RESOURCE = {
  title: 'Biblioteca de cartões visuais',
  description:
    'Coleção de cartões de comunicação visual para apoiar rotinas, instruções passo a passo, escolhas de materiais e previsibilidade nas aulas de Arte. Visualize todas as páginas aqui no aplicativo ou baixe o PDF direto no celular.',
};

export const VISUAL_CARDS_PDFS: ActivityPdf[] = [
  {
    id: 'cartoes-menina',
    number: '1',
    title: 'Cartões de Comunicação Visual — Menina',
    fileName: 'Cartoes Comunicacao Visual - Menina - AdapArt.pdf',
    url: '/assets/aistudio/Cartoes_Comunicacao_Visual_Arte_6abe56f7.pdf',
    pagesLabel: '4 páginas (36 cartões)',
    sizeLabel: '104 KB',
    previewImages: [
      {
        src: '/assets/aistudio/previews/cartoes_menina_p1.jpg',
        alt: 'Cartões de Comunicação Visual (Menina) — página 1',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menina_p2.jpg',
        alt: 'Cartões de Comunicação Visual (Menina) — página 2',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menina_p3.jpg',
        alt: 'Cartões de Comunicação Visual (Menina) — página 3',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menina_p4.jpg',
        alt: 'Cartões de Comunicação Visual (Menina) — página 4',
        width: 1240,
        height: 1754,
      },
    ],
  },
  {
    id: 'cartoes-menino',
    number: '2',
    title: 'Cartões de Comunicação Visual — Menino',
    fileName: 'Cartoes Comunicacao Visual - Menino - AdapArt.pdf',
    url: '/assets/aistudio/Cartoes_Comunicacao_Visual_Arte_Menino__1__b0108b81.pdf',
    pagesLabel: '4 páginas (36 cartões)',
    sizeLabel: '98 KB',
    previewImages: [
      {
        src: '/assets/aistudio/previews/cartoes_menino_p1.jpg',
        alt: 'Cartões de Comunicação Visual (Menino) — página 1',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menino_p2.jpg',
        alt: 'Cartões de Comunicação Visual (Menino) — página 2',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menino_p3.jpg',
        alt: 'Cartões de Comunicação Visual (Menino) — página 3',
        width: 1240,
        height: 1754,
      },
      {
        src: '/assets/aistudio/previews/cartoes_menino_p4.jpg',
        alt: 'Cartões de Comunicação Visual (Menino) — página 4',
        width: 1240,
        height: 1754,
      },
    ],
  },
];

export const DEFAULT_ABNT_REFERENCES: string[] = [
  'BRASIL. Constituição da República Federativa do Brasil de 1988. Brasília, DF: Presidência da República, 1988.',
  'BRASIL. Lei nº 8.069, de 13 de julho de 1990. Dispõe sobre o Estatuto da Criança e do Adolescente e dá outras providências. Brasília, DF: Presidência da República, 1990.',
  'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996. Estabelece as diretrizes e bases da educação nacional. Brasília, DF: Presidência da República, 1996.',
  'BRASIL. Decreto nº 7.611, de 17 de novembro de 2011. Dispõe sobre a educação especial, o atendimento educacional especializado e dá outras providências. Brasília, DF: Presidência da República, 2011.',
  'BRASIL. Lei nº 12.764, de 27 de dezembro de 2012. Institui a Política Nacional de Proteção dos Direitos da Pessoa com Transtorno do Espectro Autista. Brasília, DF: Presidência da República, 2012.',
  'BRASIL. Decreto nº 8.368, de 2 de dezembro de 2014. Regulamenta a Lei nº 12.764, de 27 de dezembro de 2012. Brasília, DF: Presidência da República, 2014.',
  'BRASIL. Lei nº 13.146, de 6 de julho de 2015. Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência). Brasília, DF: Presidência da República, 2015.',
  'BRASIL. Lei nº 13.977, de 8 de janeiro de 2020. Altera a Lei nº 12.764, de 27 de dezembro de 2012 (Lei Romeo Mion). Brasília, DF: Presidência da República, 2020.',
];
