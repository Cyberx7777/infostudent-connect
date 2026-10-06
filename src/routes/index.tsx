import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, QrCode, Utensils, MessageSquare, UserRoundCheck, ShieldCheck, ChartNoAxesCombined, Megaphone, Layers3, Cpu, Users, GraduationCap, Check, Mail, Instagram, Phone, MapPin, Plus, ChevronDown, MoveUpRight, ClipboardCheck, EyeOff, ScanLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import infoLogo from '@/assets/infostudent-logo-v2.png.asset.json';
import schoolLogo from '@/assets/marwin-logo-v2.png.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'InfoStudent — Gestão Escolar Inteligente' },
    { name: 'description', content: 'Conheça o InfoStudent, projeto desenvolvido por estudantes da EEEP Marwin para apoiar a gestão escolar e ampliar a participação estudantil.' },
    { property: 'og:title', content: 'InfoStudent — Gestão Escolar Inteligente' },
    { property: 'og:description', content: 'Tecnologia que conecta. Estudantes que transformam. Um projeto desenvolvido por estudantes da EEEP Marwin.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const navigation = [['inicio', 'Início'], ['projeto', 'O Projeto'], ['funcionalidades', 'Funcionalidades'], ['como-funciona', 'Como Funciona'], ['resultados', 'Resultados'], ['trajetoria', 'Trajetória'], ['equipe', 'Equipe'], ['contato', 'Contato']] as const;
const features = [
  { icon: QrCode, name: 'Frequência por QR Code', text: 'Registro de frequência utilizando identificação por QR Code.' },
  { icon: Utensils, name: 'Controle do almoço escolar', text: 'Registro da intenção dos estudantes em relação ao almoço escolar, auxiliando o planejamento do refeitório.' },
  { icon: MessageSquare, name: 'Avaliações estudantis', text: 'Permite que estudantes avaliem diferentes aspectos da experiência escolar.' },
  { icon: UserRoundCheck, name: 'Avaliação anônima ou identificada', text: 'O estudante pode realizar avaliações de forma anônima ou optar pela identificação, conforme o funcionamento definido pelo projeto.' },
  { icon: ShieldCheck, name: 'Segurança e confiabilidade dos dados', text: 'Cuidado com a organização, o armazenamento e a utilização das informações do sistema.' },
  { icon: ChartNoAxesCombined, name: 'Painel gestor com relatórios objetivos', text: 'Apresentação organizada das informações coletadas para auxiliar a gestão escolar.' },
  { icon: Megaphone, name: 'Comunicação formal de avisos', text: 'Espaço destinado à organização e comunicação de avisos e informações escolares.' },
];
const steps = [
  ['Participação', 'O estudante interage com o sistema por meio dos recursos disponibilizados pela escola.', Users],
  ['Registro', 'As informações são registradas pelo sistema.', QrCode],
  ['Organização', 'Os dados são organizados para facilitar sua consulta e utilização.', Layers3],
  ['Gestão', 'As informações podem apoiar a análise dos processos escolares e a tomada de decisões.', ChartNoAxesCombined],
] as const;
const timelineStages: { name: string; date: string; text: string; current?: boolean }[] = [
  { name: 'Ideia', date: '22 de abril de 2026', text: 'Surgimento da ideia inicial do projeto. Após discussões e análises, chegamos à proposta de desenvolver um totem interativo para coleta de feedback público, permitindo que os alunos registrassem e avaliassem problemas relacionados à escola, como infraestrutura e alimentação, encaminhando essas informações diretamente para a gestão.' },
  { name: 'Desenvolvimento', date: '27 de abril de 2026', text: 'Início do desenvolvimento do projeto, inicialmente denominado CivicTech, com a criação das primeiras funcionalidades da plataforma.' },
  { name: 'Protótipo', date: '4 de maio de 2026', text: 'Lançamento da primeira versão funcional do sistema, com a implementação do fluxo de avaliações e das primeiras interfaces do projeto.' },
  { name: 'Testes', date: '21 de maio de 2026', text: 'Início dos testes práticos da plataforma, com as funcionalidades de avaliação, leitura de QR Codes e registro de frequência funcionando integralmente, além da implementação de novos recursos ao sistema.' },
  { name: 'Apresentações', date: '1 de junho de 2026', text: 'Apresentação do projeto para estudantes, professores e equipe escolar, demonstrando as funcionalidades desenvolvidas e o potencial da plataforma para apoiar a rotina escolar.' },
  { name: 'Evolução do projeto', date: '5 de junho de 2026 — atualmente', text: 'Expansão contínua da plataforma e adoção do nome InfoStudent, acompanhadas pela integração de novos recursos, API, gerenciamento de dados, cardápio, eventos, refeitório, relatórios e funcionamento efetivo dos QR Codes.', current: true },
];
const people = ['Ana Kelly Vieira Mendes', 'Carlos Rafael Silva Soares', 'Maria Izadora Alves Gaspar', 'Rafael Levi Caetano Vasconcelos'];
const metrics = [
  { icon: ClipboardCheck, value: '49', label: 'Avaliações realizadas' },
  { icon: Users, value: '12', label: 'Turmas atendidas' },
  { icon: EyeOff, value: '18', label: 'Respostas anônimas' },
  { icon: UserRoundCheck, value: '31', label: 'Respostas identificadas' },
  { icon: QrCode, value: '✓', label: 'Operação efetiva' },
  { icon: ScanLine, value: '45 Diários', label: 'Registros realizados' },
] as const;

function SectionHeading({ number, eyebrow, title, text }: { number: string; eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span>{number}</span>{eyebrow}</p><h2>{title}</h2>{text && <p className="section-description">{text}</p>}</div>;
}

function Index() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }); }, { rootMargin: '-15% 0px -65% 0px' });
    navigation.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    const revealObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }); }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    return () => { observer.disconnect(); revealObserver.disconnect(); };
  }, []);
  return <>
    <a className="skip-link" href="#projeto">Ir para o conteúdo</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="InfoStudent — início"><img src={infoLogo.url} alt="InfoStudent" /><span>INFOSTUDENT<small>Gestão Escolar Inteligente</small></span></a>
        <nav aria-label="Menu principal" className="desktop-nav">{navigation.map(([id, name]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{name}{id === 'contato' && <ArrowUpRight size={14} />}</a>)}</nav>
        <Button variant="ghost" size="icon" className="mobile-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Menu para celular">{navigation.map(([id, name]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{name}<ArrowUpRight size={16} /></a>)}</nav>}
    </header>
    <main>
      <section id="inicio" className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span className="status-dot" /> DA ESCOLA. PARA A ESCOLA.</p>
            <h1>TECNOLOGIA<br />QUE CONECTA.<br /><span>ESTUDANTES<br />QUE TRANSFORMAM.</span></h1>
            <p className="hero-subtitle">InfoStudent — Gestão Escolar Inteligente</p>
            <p className="hero-description">Uma solução desenvolvida por estudantes para apoiar a gestão escolar, ampliar a participação estudantil e transformar informações do cotidiano escolar em dados úteis para a tomada de decisões.</p>
            <div className="hero-actions"><Button asChild className="cta-orange" size="lg"><a href="#projeto">Conheça o projeto<ArrowUpRight /></a></Button><Button asChild variant="ghost" size="lg" className="cta-light"><a href="#como-funciona">Como funciona<ArrowRight /></a></Button></div>
          </div>
          <div className="hero-identity" aria-label="Identidade do InfoStudent">
            <div className="identity-orbit orbit-one" /><div className="identity-orbit orbit-two" />
            <span className="tech-node node-one"><QrCode /></span><span className="tech-node node-two"><Users /></span><span className="tech-node node-three"><ChartNoAxesCombined /></span>
            <span className="identity-caption caption-top">PARTICIPAÇÃO + TECNOLOGIA</span>
            <img src={infoLogo.url} alt="Logo oficial do InfoStudent" className="hero-logo" fetchPriority="high" />
            <div className="identity-label"><span className="status-dot" /> CONECTANDO A COMUNIDADE ESCOLAR</div>
          </div>
        </div>
        <div className="container hero-bottom"><span><GraduationCap size={18} /> Desenvolvido por estudantes da EEEP Marwin</span><a href="#projeto">Conheça essa história<ChevronDown size={16} /></a></div>
      </section>
      <section id="projeto" className="section container reveal">
        <div className="project-intro"><SectionHeading number="01" eyebrow="O PROJETO" title="O que é o InfoStudent?" /><p>O InfoStudent é um sistema desenvolvido por estudantes da <strong>EEEP Marwin</strong> com o objetivo de apoiar processos da gestão escolar e ampliar a participação dos estudantes por meio da tecnologia.</p></div>
        <div className="pillars">{[{ icon: Layers3, title: 'Gestão', text: 'Informações organizadas para apoiar processos e decisões da escola.' }, { icon: Cpu, title: 'Tecnologia', text: 'Uso de recursos digitais para tornar processos escolares mais organizados e acessíveis.' }, { icon: Users, title: 'Protagonismo estudantil', text: 'Participação dos estudantes na construção de informações e avaliações sobre o ambiente escolar.' }].map(({ icon: Icon, title, text }, i) => <article className="pillar" key={title}><div className="pillar-top"><Icon size={28} strokeWidth={1.5} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="funcionalidades" className="section soft-section"><div className="container reveal"><div className="heading-row"><SectionHeading number="02" eyebrow="RECURSOS DO PROJETO" title="Funcionalidades" text="Tecnologia a serviço das necessidades reais da escola." /><span className="section-note">A rotina escolar,<br />mais organizada.</span></div><div className="feature-grid">{features.map(({ icon: Icon, name, text }, i) => <article className="feature-card" key={name}><div className="feature-top"><span className="icon-box"><Icon size={23} strokeWidth={1.5} /></span><span className="feature-index">0{i + 1}</span></div><h3>{name}</h3><p>{text}</p></article>)}<div className="feature-statement"><GraduationCap size={34} strokeWidth={1.3} /><p>Uma escola conectada começa com a participação de todos.</p><a href="#como-funciona">Veja como funciona<ArrowUpRight size={19} /></a></div></div></div></section>
      <section id="como-funciona" className="section container reveal"><SectionHeading number="03" eyebrow="DO REGISTRO À DECISÃO" title="Como funciona" text="A participação estudantil se transforma em informações que podem apoiar a escola." /><div className="steps">{steps.map(([name, text, Icon], i) => <article className="step" key={name}><div className="step-number">0{i + 1}<span><Icon size={19} /></span></div><h3>{name}</h3><p>{text}</p></article>)}</div><div className="flow">{['ESTUDANTE', 'INFOSTUDENT', 'DADOS ORGANIZADOS', 'GESTÃO ESCOLAR'].map((label, i) => <div key={label}><span>{label}</span>{i < 3 && <ArrowRight size={20} />}</div>)}</div></section>
      <section className="impact section"><div className="container impact-inner reveal"><div><p className="eyebrow"><span>04</span> IMPACTO E PROPÓSITO</p><h2>Tecnologia aplicada<br />à realidade escolar<span>.</span></h2><p>Desenvolvido dentro da escola, com um olhar atento ao que acontece todos os dias.</p><div className="impact-symbol"><GraduationCap size={54} strokeWidth={1.2} /><span>EDUCAÇÃO<br /><strong>+ PARTICIPAÇÃO</strong></span></div></div><div className="impact-list">{['Facilitar processos da rotina escolar', 'Organizar informações', 'Ampliar a participação dos estudantes', 'Apoiar a gestão escolar', 'Auxiliar o planejamento do refeitório', 'Transformar avaliações e registros em informações úteis'].map(text => <div key={text}><Check size={19} /><span>{text}</span></div>)}<p>O projeto busca auxiliar na redução de desperdícios e pode contribuir para um planejamento mais adequado do refeitório.</p></div></div></section>
      <section id="resultados" className="section container reveal"><div className="heading-row"><SectionHeading number="05" eyebrow="ACOMPANHAMENTO" title="Resultados reais. Evolução contínua." text="Um espaço para registrar os dados e as observações dos testes do projeto." /><span className="pending-label"><span /> Dados do projeto</span></div><div className="results-grid">{metrics.map(({ icon: Icon, value, label }) => <article className="metric-card" key={label}><span className="metric-icon"><Icon size={18} strokeWidth={1.5} /></span><strong className="metric-value">{value}</strong><span className="metric-label">{label}</span></article>)}</div><div className="results-extra"><label className="result-note"><span>Período de testes</span><input aria-label="Período de testes" placeholder="Período a confirmar" /></label><label className="result-note result-note-wide"><span>Resultados observados</span><input aria-label="Resultados observados" placeholder="Informações a serem preenchidas posteriormente" /></label></div><p className="field-note">Valores informados pela equipe do projeto, sujeitos a atualização. Alterações nesta página não são salvas nem publicadas.</p></section>
      <section id="trajetoria" className="section soft-section"><div className="container reveal"><SectionHeading number="06" eyebrow="UM PROJETO EM CONSTRUÇÃO" title="Nossa trajetória" text="Da primeira ideia às próximas possibilidades. Cada etapa faz parte dessa história." /><div className="timeline">{['Ideia', 'Desenvolvimento', 'Protótipo', 'Testes', 'Apresentações', 'Evolução do projeto'].map((name, i) => <article className="timeline-item" key={name}><div className="timeline-marker">0{i + 1}</div><h3>{name}</h3><label><span className="sr-only">Data de {name}</span><input aria-label={`Data de ${name}`} placeholder="Data a confirmar" /></label><label><span className="sr-only">Acontecimento de {name}</span><textarea aria-label={`Acontecimento de ${name}`} placeholder="Adicionar acontecimento confirmado" rows={2} /></label></article>)}</div><p className="field-note">Datas e acontecimentos aguardam confirmação. Alterações não são salvas nem publicadas.</p></div></section>
      <section id="equipe" className="section container reveal"><SectionHeading number="07" eyebrow="PROTAGONISMO NA PRÁTICA" title="Quem está por trás do InfoStudent?" text="Estudantes que transformam necessidades da escola em possibilidades com tecnologia." /><div className="team-grid">{people.map((name, i) => <article className="team-card" key={name}><div className="team-avatar" aria-hidden="true"><span>{name.split(' ').slice(0, 2).map(word => word[0]).join('')}</span><span className="avatar-detail"><Plus size={18} /></span></div><span className="team-number">EQUIPE / 0{i + 1}</span><h3>{name}</h3></article>)}</div><div className="school-row"><div><GraduationCap size={24} /><span>Orientação<strong>Prof. Bruno Cruz</strong></span></div><div><Cpu size={24} /><span>Área<strong>Robótica / Desenvolvimento de Sistemas</strong></span></div><div className="school-origin"><img src={schoolLogo.url} alt="Logo original da EEEP Marwin" loading="lazy" /><span>Instituição de origem<strong>EEEP Marwin</strong></span></div></div></section>
      <section className="partners"><div className="container partners-inner reveal"><div><p className="eyebrow">PARA ESCOLAS, INSTITUIÇÕES E INTERESSADOS</p><h2>Vamos transformar a<br />gestão escolar juntos?</h2><p>O InfoStudent nasceu dentro da escola e foi desenvolvido a partir de necessidades reais do ambiente escolar. O projeto busca evoluir continuamente por meio de testes, participação estudantil e desenvolvimento tecnológico.</p></div><Button asChild size="lg" className="cta-orange"><a href="#contato">Entrar em contato<MoveUpRight /></a></Button></div></section>
      <section id="contato" className="section container reveal"><div className="contact-grid"><div><SectionHeading number="08" eyebrow="CONTATO" title="Vamos conversar?" text="Educação e tecnologia se conectam por meio de pessoas." /><div className="contact-location"><MapPin size={20} /><span>Instituição<strong>EEEP Marwin</strong></span></div></div><div className="contact-fields">{[{ Icon: Mail, name: 'E-mail' }, { Icon: Instagram, name: 'Instagram' }, { Icon: Phone, name: 'WhatsApp' }].map(({ Icon, name }) => <label key={name}><Icon size={21} /><span>{name}<input aria-label={name} placeholder="Contato a ser informado" /></span><ArrowUpRight size={17} className="contact-arrow" /></label>)}<p className="field-note">Contatos aguardam confirmação. Campos editáveis, sem publicação automática.</p></div></div><div className="qr-pending"><QrCode size={27} /><div><strong>CONHEÇA O INFOSTUDENT</strong><p>O QR Code será disponibilizado após a definição do endereço oficial do site.</p></div><span className="pending-label">Em breve</span></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-main"><div><a className="footer-wordmark" href="#inicio">INFOSTUDENT<span> — GESTÃO ESCOLAR INTELIGENTE</span></a><p>Tecnologia que conecta. Estudantes que transformam.</p></div><a href="#inicio" className="back-top" aria-label="Voltar ao início"><ArrowUpRight size={20} /></a></div><div className="container footer-bottom"><span>InfoStudent · EEEP Marwin</span><span>Educação. Tecnologia. Protagonismo.</span></div></footer>
  </>;
}
