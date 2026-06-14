import type { Book, ScoreCardData, Ritual } from '@/types/dashboard'

export const BOOK: Book = {
  month: 'Maio 2026',
  insights: [
    {
      label: 'Regra #1 — Trabalho profundo',
      text: 'A capacidade de focar sem distrações em tarefa cognitivamente exigente é a habilidade mais valiosa da economia moderna — e cada vez mais rara.',
    },
    {
      label: 'Regra #2 — Abrace o tédio',
      text: 'Concentração é músculo. Não verifique o celular toda vez que se entedia. Deixe a mente descansar — é aí que surgem as melhores ideias estratégicas.',
    },
    {
      label: 'Regra #3 — Drene as redes sociais',
      text: 'Antes de usar uma rede, aplique o teste do artesão: ela contribui substancialmente para o que importa? Se não, está drenando sua atenção.',
    },
    {
      label: 'Regra #4 — Limite o trabalho raso',
      text: 'E-mails, reuniões sem pauta e Slack preenchem o dia sem criar valor real. Agende-os em blocos fixos e limite o tempo que ocupam na sua semana.',
    },
    {
      label: 'A equação de Newport',
      text: '"Alto desempenho = Tempo × Intensidade de foco." Não é sobre horas trabalhadas — é sobre qualidade de presença que você traz para cada hora.',
    },
  ],
}

export const DEEP_WORK_TIPS: string[] = [
  'Reserve o primeiro bloco do dia para o trabalho mais difícil — antes de abrir o e-mail.',
  'Feche o dia com um ritual de encerramento: anote pendências e declare o trabalho concluído.',
  'Defina onde e por quanto tempo vai trabalhar. Contexto fixo amplifica o foco.',
  'Cada checagem de notificação pode interromper até 23 minutos de concentração profunda.',
  '4 horas de deep work superam 8 horas de trabalho fragmentado em resultado e satisfação.',
]

export const SCORE_CARDS: ScoreCardData[] = [
  {
    id: 'prosp',
    icon: '📞',
    name: 'Prospecção ativa',
    desc: 'Ações que geram novos negócios e receita para a Acelera RH',
    actions: [
      { id: 'a1', text: 'Enviei ou segui 1 proposta comercial hoje' },
      { id: 'a2', text: 'Fiz 1 contato novo de prospecção (LinkedIn, ligação ou e-mail)' },
      { id: 'a3', text: 'Atualizei o pipeline no Monday.com' },
      { id: 'a4', text: 'Registrei 1 insight de mercado ou sobre cliente' },
    ],
  },
  {
    id: 'exec',
    icon: '⚡',
    name: 'Execução & foco',
    desc: 'Indicadores de produtividade e qualidade de presença',
    actions: [
      { id: 'b1', text: 'Concluí meu bloco de deep work sem interrupções' },
      { id: 'b2', text: 'Finalizei as 3 tarefas do foco do dia' },
      { id: 'b3', text: 'Não fui engolido pelo operacional (< 20% do tempo)' },
      { id: 'b4', text: 'Fiz uma decisão estratégica e documentei o raciocínio' },
    ],
  },
  {
    id: 'people',
    icon: '🤝',
    name: 'Liderança & pessoas',
    desc: 'Desenvolver o time e a cultura da Acelera RH',
    actions: [
      { id: 'c1', text: 'Dei feedback direto e específico a alguém do time' },
      { id: 'c2', text: 'Alinhei expectativas com um(a) consultor(a) hoje' },
      { id: 'c3', text: 'Aprendi algo novo sobre R&S ou mercado de RH' },
      { id: 'c4', text: 'Registrei uma vitória do time no chat ou documento' },
    ],
  },
  {
    id: 'growth',
    icon: '📈',
    name: 'Crescimento pessoal',
    desc: 'Hábitos que compõem o executivo de alta performance',
    actions: [
      { id: 'd1', text: 'Li ou ouvi algo de desenvolvimento (livro, podcast, artigo)' },
      { id: 'd2', text: 'Refleti sobre o dia (journaling ou revisão de metas)' },
      { id: 'd3', text: 'Tive uma conversa estratégica com mentor, sócio ou par' },
      { id: 'd4', text: 'Defini 1 melhoria de processo para implementar esta semana' },
    ],
  },
]

export const DEFAULT_RITUALS: Ritual[] = [
  { id: 'ativ', icon: '🏃', name: 'Atividade física', desc: 'Correr, academia ou qualquer movimento' },
  { id: 'orca', icon: '🙏', name: 'Oração / meditação', desc: 'Momento de silêncio e intenção' },
  { id: 'alim', icon: '🥗', name: 'Alimentação saudável', desc: 'Dia sem processados ou fast food' },
  { id: 'leit', icon: '📚', name: 'Leitura', desc: '30 min do livro do mês' },
  { id: 'sono', icon: '😴', name: 'Sono de qualidade', desc: 'Dormir antes das 23h' },
  { id: 'agua', icon: '💧', name: 'Hidratação', desc: '2L de água no dia' },
]
