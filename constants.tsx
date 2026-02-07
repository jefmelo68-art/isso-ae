
import React from 'react';
import { 
  BookOpen, 
  Heart, 
  Hand, 
  Calculator, 
  Users, 
  Star,
  Quote
} from 'lucide-react';
import { Feature, Testimonial, FAQItem } from './types';

export const FEATURES: Feature[] = [
  {
    id: 1,
    title: "Leitura da Bíblia Acessível",
    description: "Trechos diários em texto e áudio, com linguagem clara e explicações simples. O app escolhe automaticamente passagens relevantes para seu dia.",
    icon: "BookOpen",
    items: [
      "Textos em português claro e acessível",
      "Áudio para ouvir enquanto faz outras atividades",
      "Explicação prática para aplicar no dia a dia"
    ]
  },
  {
    id: 2,
    title: "Versículo Personalizado",
    description: "Conte como está se sentindo e receba um versículo bíblico especialmente selecionado para seu momento atual.",
    icon: "Heart",
    items: [
      "Para momentos de ansiedade, medo ou dúvida",
      "Também para alegria, gratidão e celebração",
      "Palavras que falam diretamente ao seu coração"
    ]
  },
  {
    id: 3,
    title: "Orações Guiadas",
    description: "Ore com confiança usando nossas orações baseadas na Bíblia, para diferentes situações da vida.",
    icon: "Hand",
    items: [
      "Para medo, ansiedade e incertezas",
      "Para gratidão e decisões familiares",
      "Textos curtos e fáceis de acompanhar"
    ]
  },
  {
    id: 4,
    title: "Cálculo de Dízimo",
    description: "Uma ferramenta simples e respeitosa para ajudar na prática do dízimo, com explicação bíblica clara.",
    icon: "Calculator",
    items: [
      "Insira sua renda e calcule facilmente",
      "Explicação bíblica curta e respeitosa",
      "Sem pressão, apenas orientação"
    ]
  },
  {
    id: 5,
    title: "Modo Companheiro",
    description: "Mensagens diárias de apoio espiritual, frases bíblicas e lembretes suaves para oração e leitura.",
    icon: "Users",
    items: [
      "Notificações gentis que não sobrecarregam",
      "Acompanhamento espiritual discreto",
      "Frases que inspiram e confortam"
    ]
  },
  {
    id: 6,
    title: "Diferencial Exclusivo",
    description: "Não é só mais um app bíblico. É companhia espiritual diária para quem anda cansado ou confuso.",
    icon: "Star",
    items: [
      "Interface limpa e sem poluição visual",
      "Letras grandes para melhor leitura",
      "Navegação simples e intuitiva"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Maria",
    age: 68,
    role: "Aposentada",
    timeUsed: "Usa há 8 meses",
    avatar: "M",
    text: "Eu sempre tive dificuldade com tecnologia, mas este app é tão simples! As letras são grandes, os botões são fáceis de entender. Agora leio a Bíblia todos os dias.",
    rating: 5,
    color: "from-yellow-400 to-orange-500"
  },
  {
    id: 2,
    name: "João",
    age: 42,
    role: "Motorista",
    timeUsed: "Usa há 5 meses",
    avatar: "J",
    text: "Como caminhoneiro, passo muito tempo na estrada. O Companheiro Espiritual se tornou meu amigo de viagem. Ouço os áudios da Bíblia enquanto dirijo.",
    rating: 5,
    color: "from-blue-400 to-blue-600"
  },
  {
    id: 3,
    name: "Ana",
    age: 35,
    role: "Mãe de dois filhos",
    timeUsed: "Usa há 10 meses",
    avatar: "A",
    text: "Adoro o versículo personalizado - quando estou cansada, recebo exatamente a palavra que preciso ouvir para renovar minhas forças.",
    rating: 5,
    color: "from-purple-400 to-purple-600"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: "O app substitui a igreja ou a comunidade cristã?",
    answer: "Não, de forma alguma. O Companheiro Espiritual é um complemento à sua vida espiritual, não um substituto para a igreja. Acreditamos na importância do relacionamento com outros cristãos."
  },
  {
    id: 2,
    question: "É difícil usar o app para quem não entende de tecnologia?",
    answer: "Nosso app foi especialmente desenvolvido para pessoas com pouca familiaridade. A interface é extremamente simples, com letras grandes e botões amplos."
  },
  {
    id: 3,
    question: "Qual versão da Bíblia é utilizada no app?",
    answer: "Utilizamos a NVI (Nova Versão Internacional) e a NTLH (Nova Tradução na Linguagem de Hoje), conhecidas pela clareza."
  },
  {
    id: 4,
    question: "Quanto tempo por dia preciso dedicar?",
    answer: "Você decide! A leitura diária leva cerca de 5-10 minutos. O importante é a constância, não a quantidade de tempo."
  },
  {
    id: 5,
    question: "O app funciona sem internet?",
    answer: "Sim! Após o download inicial, o conteúdo principal fica disponível offline para leitura e orações."
  }
];
