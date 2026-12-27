import Link from "next/link";
import {
  ArrowRight, BarChart3, CalendarCheck2, Car, Database, Download, Gauge,
  GraduationCap, History, Languages, Linkedin, Mail, MapPin, Network,
  Phone, Presentation, Route, Settings2, ShieldCheck, Sparkles, Users, Workflow,
} from "lucide-react";

const metrics = [
  { value: "~240", label: "concessionárias na operação que acompanho" },
  { value: "~100 mil", label: "ordens de serviço por mês na base" },
  { value: "100%", label: "da rede conectada ao Online Service Booking" },
  { value: "7 analistas", label: "sob minha liderança no projeto de unificação de BI" },
  { value: "500+", label: "colaboradores treinados na minha trajetória no Grupo Parvi" },
  { value: "5+", label: "apresentações para a rede na Hyundai TV" },
];

const projects = [
  {
    icon: Database, tag: "Dados · Integração", title: "Busca ativa de ordens de serviço",
    text: "Diagnostiquei por que o recebimento de ordens de serviço em tempo real falhava — oscilações e atualizações nos concessionários geravam perdas silenciosas. Desenhei a solução: em vez de esperar o envio, passei a buscar ativamente as OS todos os dias via APIs dos DMS, com um hub desenvolvido com a autoever para salvar no banco e recuperar retroativos quando a comunicação falha.",
    points: ["Diagnóstico de causa raiz com análise de dados", "APIs dos DMS da rede", "Recuperação retroativa de ordens"],
  },
  {
    icon: CalendarCheck2, tag: "Produto digital · Rede", title: "Online Service Booking",
    text: "Liderei a reconstrução do agendamento online de serviços no site da Hyundai, um projeto que a empresa tentava tirar do papel havia anos. Reconstruí a iniciativa com os fornecedores e levei a solução a 100% da rede conectada. Identifiquei instabilidades na conexão via websocket e desenhei, com os fornecedores, a migração para APIs REST.",
    points: ["100% da rede conectada", "Gestão de fornecedores e rede", "Migração websocket → API REST"],
  },
  {
    icon: BarChart3, tag: "BI · Performance", title: "Reconstrução da área de dados do pós-venda",
    text: "Cheguei à Hyundai sem transição — a pessoa anterior havia saído sem passar nada — e em plena migração do Tableau para o Power BI. Aprendi a operação e os dados por conta própria, reconstruí relatórios e indicadores e passei a sustentar a leitura de performance do pós-venda para a liderança e para a rede.",
    points: ["Migração Tableau → Power BI", "KPIs de performance da rede", "Relatórios para aprovação da liderança"],
  },
  {
    icon: Users, tag: "Liderança · Governança de dados", title: "Unificação de bases e padrão de BI",
    text: "Lidero 7 analistas — todos abaixo do meu cargo — na unificação das bases de dados em um só lugar e na criação de um padrão de BI para a área, alinhando metas e próximos passos. Também treino 1 analista da minha área nas minhas atividades, garantindo continuidade da operação.",
    points: ["Liderança de 7 analistas", "Padrão único de BI", "Formação e mentoria de analista"],
  },
  {
    icon: Gauge, tag: "Indicadores · Retenção", title: "Retenção e histórico de passagens",
    text: "Criei o cálculo de retenção de veículos da Hyundai e alimento os relatórios mensais de retenção. Também criei um sistema de consulta ao histórico de passagens dos veículos que ficou conhecido internamente e hoje é usado por várias áreas da empresa.",
    points: ["Cálculo de retenção criado do zero", "Sistema usado por várias áreas", "Apoio direto a outras áreas com dados"],
  },
  {
    icon: Route, tag: "Transformação digital · Jornada", title: "Quadro digital da jornada do pós-venda",
    text: "Ajudei a criar o quadro digital de acompanhamento do serviço, transformando a jornada do pós-venda em um processo digital e sem papel — do agendamento à entrega. Apresento projetos e KPIs para a rede e para as lideranças, incluindo mais de 5 participações na Hyundai TV.",
    points: ["Jornada digital e paperless", "Boletins técnicos para a rede", "Apresentações para rede e liderança"],
  },
];

const timeline = [
  {
    period: "mar/2025 — atual", role: "Analista Sr. de Planejamento de Serviços",
    company: "Hyundai Motor Brasil · São Paulo/SP (híbrido)",
    text: "Reconstruí a área de dados do pós-venda sem transição e durante a migração Tableau → Power BI. Diagnostiquei as falhas no recebimento de ordens de serviço e desenhei a busca ativa diária via APIs dos DMS. Lidero o Online Service Booking até 100% da rede conectada e a unificação de bases/padrão de BI com 7 analistas. Sou o único analista de pós-venda com acesso direto ao banco Oracle, atendendo outras áreas com queries e extrações.",
  },
  {
    period: "jan/2025 — fev/2025", role: "Coordenador de Implantação e Suporte de Sistemas",
    company: "TI do Grupo Parvi · Recife/PE",
    text: "Implantei e acompanhei o WA, sistema de atendimento digital, em todas as lojas do grupo — incluindo concessionárias Chevrolet — e iniciei a implantação nas operações Jeep, Fiat e BYD. Treinei a equipe de agendamento para inserir o serviço no quadro digital de atendimento.",
  },
  {
    period: "jan/2024 — dez/2024", role: "Engenheiro de Processos",
    company: "Toyolex Toyota (Grupo Parvi) · Recife/PE",
    text: "Fui transferido para implantar o WA e digitalizar o atendimento porque já havia feito isso na Pateo. A rede tentava havia 1 ano; comigo, a primeira loja rodou em 1 mês. Treinei técnicos e consultores de serviço na nova rotina digital.",
  },
  {
    period: "jan/2018 — dez/2023", role: "Analista de Pós-Vendas",
    company: "Pateo Hyundai (Grupo Parvi) · Recife/PE",
    text: "Trabalhei direto com o diretor de pós-vendas, com a mesma visão que ele tinha da operação. Fui responsável pelos relatórios e KPIs, tive contato com CRM, NPS, HGSI, métricas de satisfação e agendamento ativo, e encabecei a implantação do WA em todas as lojas da Pateo.",
  },
];

const skillGroups = [
  { icon: BarChart3, title: "Performance e BI", items: ["Power BI", "KPIs de pós-venda", "Retenção de clientes", "NPS / HGSI / satisfação", "CRM", "Excel avançado"] },
  { icon: Database, title: "Dados e automação", items: ["SQL / Oracle", "Python", "Selenium", "APIs REST", "Automação de relatórios", "Extração de portais internos"] },
  { icon: Network, title: "Sistemas e integração", items: ["Integração com DMS", "Implantação de sistemas", "Atendimento digital (WA)", "Agendamento online", "Gestão de fornecedores"] },
  { icon: Users, title: "Liderança e operação", items: ["Liderança de analistas", "Treinamento de equipes", "Gestão de projetos", "Apresentação executiva", "Conhecimento técnico automotivo"] },
];

const education = [
  { title: "Engenharia Mecânica", place: "Wyden · 2015–2020" },
  { title: "Tecnólogo em Mecatrônica Industrial", place: "SENAI · 2014–2016" },
  { title: "ESL — English as a Second Language", place: "Baptist University of the Americas · 2015–2017" },
  { title: "Liderança e liderança de projetos", place: "Cursos LinkedIn Learning" },
];

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-muted-foreground">{text}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container relative mx-auto px-4 pb-20 pt-16 sm:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mx-auto mb-6 flex w-max max-w-full flex-wrap items-center justify-center gap-2 rounded-full border bg-background/70 px-4 py-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> São Paulo, SP
              <span className="text-border">|</span>
              <Sparkles className="h-4 w-4 text-primary" /> Planejamento de serviços · Pós-venda · BI
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Victor de Jesus Fazekas</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Analista Sênior de Planejamento de Serviços. Eu lidero a performance de
              pós-venda com dados: reconstruí a área de BI da Hyundai Motor Brasil,
              conectei 100% da rede ao agendamento online e transformo dados de
              ~240 concessionárias em decisão para a liderança e para a rede.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="#projetos" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90">
                Ver projetos na Hyundai <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="/CV.pdf" download className="inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition hover:bg-secondary">
                <Download className="h-4 w-4" /> Baixar currículo (PDF)
              </a>
              <a href="https://www.linkedin.com/in/victor-fazekas/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold transition hover:bg-secondary">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border bg-card p-5 text-center shadow-sm">
                <p className="text-2xl font-bold text-primary sm:text-3xl">{metric.value}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="container mx-auto scroll-mt-24 px-4 py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">Sobre mim</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Engenharia, dados e operação automotiva na mesma mesa</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>Sou engenheiro mecânico e tecnólogo em Mecatrônica Industrial. Construí minha trajetória no pós-venda automotivo: comecei trabalhando direto com o diretor de pós-vendas de um grande grupo de concessionárias, cuidando de relatórios, KPIs, CRM, NPS, HGSI e agendamento ativo — e encabeçando a digitalização do atendimento em todas as lojas.</p>
              <p>Hoje, na Hyundai Motor Brasil, eu sustento a leitura de performance de uma rede de cerca de 240 concessionárias e 100 mil ordens de serviço por mês. Reconstruí a área de dados sem transição, diagnostiquei falhas estruturais na integração com os DMS da rede, desenhei a busca ativa de ordens de serviço e lidero projetos que conectam a rede inteira, como o Online Service Booking.</p>
              <p>Meu diferencial é unir visão de operação, domínio de dados e capacidade de implantação: eu entendo o processo da oficina, modelo o indicador, construo a automação e treino a rede para usar. Também tenho conhecimento técnico dos componentes do carro — sem atuar como mecânico — o que me ajuda a conversar com a operação na mesma língua.</p>
            </div>
          </div>
          <aside className="space-y-4">
            {[
              { icon: Car, title: "Pós-venda automotivo", text: "Performance de rede, retenção, satisfação e jornada digital do serviço." },
              { icon: Workflow, title: "Integração de sistemas", text: "APIs de DMS, hubs de dados e implantação de atendimento digital em escala." },
              { icon: Presentation, title: "Comunicação executiva", text: "Apresento KPIs e projetos para lideranças e para toda a rede de concessionárias." },
              { icon: ShieldCheck, title: "Dados confiáveis", text: "Único analista de pós-venda com acesso direto ao banco Oracle na Hyundai." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                <item.icon className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section id="projetos" className="scroll-mt-24 bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <SectionTitle eyebrow="Projetos" title="O que eu construí na Hyundai" text="Projetos reais, em operação, com impacto direto na rede de concessionárias e na leitura de performance do pós-venda." />
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="flex flex-col rounded-3xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-2xl bg-primary/10 p-3 text-primary"><project.icon className="h-6 w-6" /></span>
                  <span className="text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">{project.tag}</span>
                </div>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.text}</p>
                <ul className="mt-5 space-y-2 border-t pt-4 text-sm">
                  {project.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="trajetoria" className="container mx-auto scroll-mt-24 px-4 py-20">
        <SectionTitle eyebrow="Trajetória" title="Da concessionária à montadora" text="Oito anos de pós-venda automotivo, sempre na interseção entre operação, dados e sistemas." />
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-border sm:left-1/2" />
          <div className="space-y-10">
            {timeline.map((item, index) => (
              <article key={item.role} className={`relative pl-12 sm:w-1/2 sm:pl-0 ${index % 2 === 0 ? "sm:pr-12" : "sm:ml-auto sm:pl-12"}`}>
                <span className={`absolute top-2 h-3 w-3 rounded-full bg-primary ring-4 ring-background ${index % 2 === 0 ? "left-[10px] sm:-right-[6px] sm:left-auto" : "left-[10px] sm:-left-[6px]"}`} />
                <div className="rounded-3xl border bg-card p-6 shadow-sm">
                  <p className="text-sm font-semibold text-primary">{item.period}</p>
                  <h3 className="mt-2 text-lg font-bold">{item.role}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{item.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="competencias" className="scroll-mt-24 bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <SectionTitle eyebrow="Competências" title="Ferramentas e frentes que eu domino" />
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title} className="rounded-3xl border bg-card p-6 shadow-sm">
                <group.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-4 font-bold">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="formacao" className="container mx-auto scroll-mt-24 px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-primary"><GraduationCap className="h-5 w-5" /> Formação</p>
            <div className="space-y-4">
              {education.map((item) => (
                <div key={item.title} className="rounded-2xl border bg-card p-5 shadow-sm">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-primary"><Languages className="h-5 w-5" /> Idiomas</p>
            <div className="space-y-4">
              {[
                { language: "Inglês", level: "Avançado", width: "w-[85%]" },
                { language: "Espanhol", level: "Intermediário na conversação · básico na escrita", width: "w-[55%]" },
                { language: "Português", level: "Nativo", width: "w-full" },
              ].map((item) => (
                <div key={item.language} className="rounded-2xl border bg-card p-5 shadow-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold">{item.language}</h3>
                    <p className="text-sm text-muted-foreground">{item.level}</p>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className={`h-full rounded-full bg-primary ${item.width}`} />
                  </div>
                </div>
              ))}
              <div className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                <History className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-muted-foreground">Também mantenho formação contínua em liderança e liderança de projetos, alinhada ao meu momento de liderar analistas e projetos transversais de dados e sistemas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="container mx-auto scroll-mt-24 px-4 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground shadow-lg sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Vamos conversar?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed opacity-90">
            Se você procura alguém para liderar performance de pós-venda, dados/BI ou
            implantação de sistemas automotivos, eu quero ouvir sobre o desafio.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="mailto:victor.fazekas@hotmail.com" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 font-semibold text-foreground transition hover:opacity-90"><Mail className="h-4 w-4" /> victor.fazekas@hotmail.com</a>
            <a href="tel:+5581996580195" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition hover:bg-primary-foreground/10"><Phone className="h-4 w-4" /> 81 99658-0195</a>
            <a href="https://www.linkedin.com/in/victor-fazekas/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition hover:bg-primary-foreground/10"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <a href="/CV.pdf" download className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3 font-semibold transition hover:bg-primary-foreground/10"><Download className="h-4 w-4" /> Currículo em PDF</a>
          </div>
        </div>
      </section>
    </main>
  );
}
