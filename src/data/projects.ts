export interface Project {
  slug: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  title: { pt: string; en: string };
  description: { pt: string; en: string };
}

export const projects: Project[] = [
  {
    slug: "ai-chatbot",
    image: "/projects/ai-chatbot.png",
    tags: ["Next.js", "OpenAI", "RAG", "TypeScript"],
    liveUrl: "#",
    repoUrl: "#",
    title: {
      pt: "Chatbot Inteligente com RAG",
      en: "Intelligent Chatbot with RAG",
    },
    description: {
      pt: "Chatbot alimentado por I.A. com Retrieval-Augmented Generation para respostas contextuais baseadas em documentos proprietários.",
      en: "AI-powered chatbot with Retrieval-Augmented Generation for contextual answers based on proprietary documents.",
    },
  },
  {
    slug: "analytics-dashboard",
    image: "/projects/analytics-dashboard.png",
    tags: ["React", "Python", "PostgreSQL", "Chart.js"],
    liveUrl: "#",
    repoUrl: "#",
    title: {
      pt: "Dashboard de Analytics",
      en: "Analytics Dashboard",
    },
    description: {
      pt: "Painel interativo de visualização de dados em tempo real com métricas de negócio e relatórios automatizados.",
      en: "Interactive real-time data visualization dashboard with business metrics and automated reports.",
    },
  },
  {
    slug: "automation-platform",
    image: "/projects/automation-platform.png",
    tags: ["Python", "LangChain", "Docker", "APIs"],
    liveUrl: "#",
    repoUrl: "#",
    title: {
      pt: "Plataforma de Automação com I.A.",
      en: "AI Automation Platform",
    },
    description: {
      pt: "Sistema de automação de processos empresariais utilizando agentes de I.A. para tarefas repetitivas e análise de dados.",
      en: "Business process automation system using AI agents for repetitive tasks and data analysis.",
    },
  },
];
