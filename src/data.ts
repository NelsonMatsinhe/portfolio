export const siteInfo = {
  name: "Nelson Matsinhe",
  fullName: "Nelson Alexandre Matsinhe",
  role: "Desenvolvedor Full-Stack",
  location: "Maputo, Moçambique",
  email: "nelson.a.matsinhe@gmail.com",
  phone: "+258 845 013 839",
  social: {
    github: "https://github.com/NelsonMatsinhe",
    linkedin: "https://www.linkedin.com/in/nelson-matsinhe/",
    whatsapp: "https://wa.me/258845013839",
  },
};

export interface Project {
  id: string;
  title: string;
  label: string;
  type: string;
  short: string;
  description: string;
  contribution?: string;
  tech: string[];
  features: string[];
  url?: string;
  previews?: string[];
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "versalmovie", label: "VersalMovie", title: "VersalMovie", type: "Aplicação móvel",
    short: "Criei uma aplicação móvel para pesquisar filmes e séries, ver trailers e guardar favoritos.",
    description: "O VersalMovie consulta o catálogo do TMDB e apresenta informação sobre filmes e séries.",
    contribution: "Desenvolvi a aplicação em React Native e integrei a API do TMDB para obter os dados dos filmes e das séries.",
    tech: ["React Native"],
    features: ["Pesquisa de filmes e séries", "Detalhes e elenco", "Consulta de trailers", "Gestão de favoritos"],
    previews: ["/portfolio/projects/previews/versalmovie-1.webp", "/portfolio/projects/previews/versalmovie-2.webp", "/portfolio/projects/previews/versalmovie-3.webp"],
    images: ["/portfolio/projects/versalmovie/Screenshot%20From%202026-10-08%2012-49-11.png", "/portfolio/projects/versalmovie/Screenshot%20From%202026-10-08%2012-49-29.png", "/portfolio/projects/versalmovie/Screenshot%20From%202026-10-08%2012-49-50.png", "/portfolio/projects/versalmovie/Screenshot%20From%202026-10-08%2012-50-07.png"],
  },
  {
    id: "dashboard-tempo", label: "Painel unificado", title: "Painel unificado", type: "Plataforma interna",
    short: "Reuni a gestão de quatro plataformas num só painel para a equipa gerir conteúdos, utilizadores e estatísticas.",
    description: "O painel centraliza a administração dos portais Tempo, Kipekee, InvesteMoz e Informação Pública.",
    contribution: "Desenvolvi o painel em Laravel e React e integrei as plataformas com o sistema de autenticação criado por um colega.",
    tech: ["Laravel", "React"],
    features: ["Gestão de utilizadores", "Estatísticas das plataformas", "Gestão de conteúdos"],
  },
  {
    id: "informacao-publica-tempo", label: "Info Pública", title: "Informação Pública Tempo", type: "Portal de informação",
    short: "Com um colega, criei de raiz o portal de informação pública da Revista Tempo.",
    description: "O portal organiza conteúdos de interesse público para consulta online.",
    contribution: "Criei as páginas em React e implementei a lógica de consulta dos conteúdos em Laravel.",
    tech: ["Laravel", "React", "Tailwind CSS"],
    features: ["Organização e consulta de informação pública", "Navegação pelos conteúdos do portal"],
    url: "https://infopublica.tempo.co.mz/",
    previews: ["/portfolio/projects/previews/informacao-publica-tempo-1.webp", "/portfolio/projects/previews/informacao-publica-tempo-2.webp"],
    images: ["/portfolio/projects/informacao-publica-tempo/Screenshot%20From%202026-10-08%2013-03-18.png", "/portfolio/projects/informacao-publica-tempo/Screenshot%20From%202026-10-08%2013-04-00.png"],
  },
  {
    id: "klc-marketplace", label: "KLC Market", title: "KLC Marketplace", type: "Marketplace",
    short: "Corrigi a listagem de produtos e melhorei a forma como as páginas aparecem nas pesquisas e nas redes sociais.",
    description: "A minha intervenção incluiu melhorias de layout, SEO, desempenho e acessibilidade.",
    contribution: "Implementei metadados de SEO e Open Graph, integrei as métricas da Meta e corrigi falhas na apresentação dos produtos.",
    tech: ["Laravel", "Quasar", "Vue.js"],
    features: ["Revisão do layout", "Correção de problemas", "Melhorias de SEO, desempenho e acessibilidade"],
    url: "https://klcmarket.shop/",
    previews: ["/portfolio/projects/previews/klc-marketplace-1.webp", "/portfolio/projects/previews/klc-marketplace-2.webp", "/portfolio/projects/previews/klc-marketplace-3.webp"],
    images: ["/portfolio/projects/klc-marketplace/Screenshot%20From%202026-10-08%2012-56-40.png", "/portfolio/projects/klc-marketplace/Screenshot%20From%202026-10-08%2012-57-00.png", "/portfolio/projects/klc-marketplace/Screenshot%20From%202026-10-08%2012-57-43.png", "/portfolio/projects/klc-marketplace/Screenshot%20From%202026-10-08%2012-58-00.png"],
  },
  {
    id: "lugarcerto", label: "LugarCerto", title: "LugarCerto.co.mz", type: "Marketplace de serviços",
    short: "Liga clientes a prestadores de serviços para pesquisa, comparação e contratação.",
    description: "A plataforma aproxima clientes e prestadores de serviços.",
    contribution: "Personalizei o tema, traduzi componentes para português e criei as páginas da plataforma.",
    tech: ["WordPress"],
    features: ["Pesquisa de prestadores", "Comparação de serviços", "Contacto e contratação de prestadores"],
    url: "https://lugarcerto.co.mz/",
  },
  {
    id: "precos-baixos", label: "Preços Baixos", title: "PrecosBaixos.co.mz", type: "Comércio eletrónico",
    short: "Geri o catálogo da loja online, incluindo a actualização dos produtos e das respectivas imagens.",
    description: "Plataforma de comércio eletrónico baseada em WordPress e WooCommerce.",
    contribution: "Participei no desenvolvimento da loja e na manutenção do catálogo em WooCommerce.",
    tech: ["WordPress", "WooCommerce"],
    features: ["Catálogo de produtos", "Gestão de encomendas", "Funcionalidades de comércio eletrónico"],
    url: "https://precosbaixos.co.mz/",
    previews: ["/portfolio/projects/previews/precos-baixos-1.webp"],
    images: ["/portfolio/projects/precos-baixos/PB.png"],
  },
  {
    id: "sistema-estaleiro", label: "Estaleiro", title: "Sistema de Gestão de Estaleiro", type: "Sistema de gestão",
    short: "Projecto académico na UEM para gerir a produção de blocos e pavês, o stock e as vendas de um estaleiro.",
    description: "O sistema reúne áreas de gestão de estaleiros de materiais de construção.",
    tech: ["Java", "Hibernate"],
    features: ["Produção e matérias-primas", "Stock e vendas", "Clientes e colaboradores", "Relatórios"],
  },
];

export const experience = [
  {
    company: "Revista Tempo, Lda", role: "Desenvolvedor Web", period: "Dezembro de 2025 — Presente",
    summary: "Criei um painel em Laravel e React para gerir utilizadores, estatísticas e conteúdos de quatro plataformas da Tempo.",
  },
  {
    company: "KLC Tecnologia e Inovação, Lda", role: "Colaborador de Desenvolvimento", period: "Junho de 2025 — Dezembro de 2025",
    summary: "Desenvolvi protótipos e corrigi falhas no KLC Marketplace com Laravel e Vue.js.",
  },
  {
    company: "Startup-Tecal Consultoria", role: "Desenvolvedor Web e Gestor de Website", period: "2024 — 2025",
    summary: "Criei o site institucional em WordPress e tratei do domínio, do alojamento e das cópias de segurança.",
  },
  {
    company: "GrowIT", role: "Gestor de Conteúdo e Desenvolvimento Web", period: "2022 — 2024",
    summary: "Ajudei a criar o site da Fundação da UEM e geri o catálogo da loja PrecosBaixos.co.mz.",
  },
];
