```tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronDown,
  Clock3,
  FileText,
  Gift,
  GraduationCap,
  Layers3,
  ListChecks,
  LockKeyhole,
  Menu,
  MonitorSmartphone,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PurchaseButton } from "@/components/purchase-button";
import { bonuses, subjectGroups } from "@/lib/combao";
import studyImage from "@/assets/combao-study.webp.asset.json";
import coverImage from "@/assets/resumo-capa.webp.asset.json";
import topicImage from "@/assets/resumo-topico.webp.asset.json";
import diagramImage from "@/assets/resumo-esquema.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Combão de Resumos para Concursos | Mais foco na sua revisão" },
      {
        name: "description",
        content:
          "Conheça o Combão de Resumos para Concursos: 35 matérias organizadas, materiais em PDF e bônus para sua preparação. Confira as condições na Kiwify.",
      },
      { property: "og:title", content: "Combão de Resumos para Concursos" },
      {
        property: "og:description",
        content:
          "Menos excesso. Mais foco. Conheça os resumos organizados para aproveitar melhor seu tempo de estudo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { href: "#combao", label: "O Combão" },
  { href: "#materias", label: "Matérias" },
  { href: "#bonus", label: "Bônus" },
  { href: "#duvidas", label: "Dúvidas" },
];

const faqs = [
  [
    "O que é o Combão de Resumos?",
    "É um conjunto de resumos digitais para concursos públicos, com 35 matérias jurídicas e não jurídicas. O conteúdo é organizado em tópicos, quadros e destaques para apoiar o estudo e a revisão.",
  ],
  [
    "Como recebo e acesso os materiais?",
    "A compra é realizada na Kiwify. Após a confirmação do pagamento, as instruções de acesso à Área do Aluno são enviadas ao e-mail informado no checkout.",
  ],
  [
    "Posso estudar pelo celular ou imprimir?",
    "Sim. Segundo o produtor, os materiais são disponibilizados em PDF e podem ser lidos no celular, tablet ou computador, além de impressos para uso pessoal.",
  ],
  [
    "Por quanto tempo tenho acesso?",
    "O produtor divulga acesso vitalício e atualizações mensais. Confira as condições vigentes da oferta no checkout antes de concluir a compra.",
  ],
  [
    "Os bônus estão incluídos?",
    "A página do produtor divulga quatro bônus: Caderno de Lei Seca, Caderno de Jurisprudência, Caderno de Erros e Guia de como estudar para concurso público. Confirme a composição atual da oferta no checkout.",
  ],
  [
    "Existe garantia?",
    "O produtor informa garantia de 7 dias. Dentro desse prazo, siga as orientações da Kiwify para solicitar o reembolso, conforme as condições da compra.",
  ],
  [
    "O material garante minha aprovação?",
    "Não. Os resumos são um recurso de apoio. A preparação depende da sua dedicação, do edital, da prática de questões e de outros fatores. Nenhum material garante aprovação.",
  ],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [allSubjects, setAllSubjects] = useState(false);

  return (
    <>
      <div className="announcement">
        <BookOpen size={14} />
        <span>Seu próximo capítulo começa com uma boa preparação.</span>
        <span className="announcement-note">Mais organização. Mais foco.</span>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand" aria-label="Combão de Resumos, início">
            <span className="brand-icon">
              <Layers3 />
            </span>
            <span>
              combão<span className="brand-caption">RESUMOS PARA CONCURSOS</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <PurchaseButton className="header-purchase">Quero o Combão</PurchaseButton>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navegação mobile">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ArrowRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="inicio">
          <img
            className="hero-image"
            src={studyImage.url}
            alt="Mesa de estudos com anotações, tablet e cadernos sem marca; imagem ilustrativa"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="container hero-content">
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" /> SEU TEMPO DE ESTUDO VALE MAIS
            </div>
            <h1>
              Combão de Resumos<span>para Concursos.</span>
            </h1>
            <p className="hero-subtitle">
              Menos páginas. Mais clareza.
              <br />
              <strong>Mais foco no que você precisa estudar.</strong>
            </p>
            <p className="hero-description">
              Transforme o excesso de conteúdo em uma revisão organizada, objetiva e que cabe na sua
              rotina.
            </p>
            <div className="hero-buttons">
              <PurchaseButton variant="hero">Quero meu Combão</PurchaseButton>
              <Button asChild variant="heroOutline" className="secondary-hero">
                <a href="#combao">
                  Conhecer os resumos <ArrowDown />
                </a>
              </Button>
            </div>
            <div className="hero-assurances">
              <span>
                <ShieldCheck /> Compra segura
              </span>
              <span>
                <MonitorSmartphone /> Material digital
              </span>
              <span>
                <CheckCheck /> Conteúdo organizado
              </span>
            </div>
          </div>
          <div className="hero-side-note">
            <span className="note-icon">
              <BookOpen />
            </span>
            <span>
              Um estudo mais leve.
              <br />
              <strong>Uma preparação mais focada.</strong>
            </span>
          </div>
        </section>

        <div className="facts-strip">
          <div className="container facts-inner">
            {[
              { icon: Layers3, title: "35 matérias", text: "em um só Combão" },
              { icon: FileText, title: "Resumos em PDF", text: "estude onde quiser" },
              {
                icon: RefreshCw,
                title: "Conteúdo atualizado",
                text: "revisões mensais do produtor",
              },
              {
                icon: ShieldCheck,
                title: "7 dias de garantia",
                text: "para comprar com tranquilidade",
              },
            ].map((fact) => (
              <div className="fact" key={fact.title}>
                <fact.icon />
                <div>
                  <strong>{fact.title}</strong>
                  <span>{fact.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="section" id="combao">
          <div className="container intro-grid">
            <div>
              <div className="eyebrow">MENOS EXCESSO, MAIS DIREÇÃO</div>
              <h2>
                Seu edital já é extenso.
                <br />
                Seu material não precisa
                <br />
                complicar ainda mais.
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                Horas de leitura, dezenas de abas abertas e aquela sensação de que ainda falta muita
                coisa. Estudar para concurso não precisa ser uma corrida contra o volume de
                conteúdo.
              </p>
              <p>
                O <strong>Combão de Resumos</strong> reúne matérias em materiais diretos e
                esquematizados. Uma forma de organizar seus estudos e voltar aos pontos importantes
                com mais facilidade.
              </p>
              <a className="text-link" href="#materias">
                Veja o que está no Combão <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="container pain-grid">
            {[
              {
                icon: Clock3,
                title: "Pouco tempo para estudar?",
                text: "Sua rotina é cheia e cada hora disponível precisa ser bem aproveitada.",
              },
              {
                icon: Layers3,
                title: "Conteúdo que não acaba?",
                text: "Apostilas extensas tornam difícil identificar os pontos importantes.",
              },
              {
                icon: RefreshCw,
                title: "A revisão fica para depois?",
                text: "Sem um material organizado, retomar o que você estudou exige mais esforço.",
              },
            ].map((item) => (
              <article className="pain-item" key={item.title}>
                <item.icon />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section benefits-section" id="beneficios">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">UMA NOVA FORMA DE REVISAR</div>
              <h2>
                Organização que faz diferença
                <br />
                na sua rotina de estudos.
              </h2>
              <p>Seu esforço continua essencial. O material certo ajuda a dar direção a ele.</p>
            </div>

            <div className="benefits-grid">
              {[
                {
                  icon: Clock3,
                  title: "Aproveite melhor seu tempo",
                  text: "Tópicos objetivos para direcionar sua leitura, sem se perder no excesso.",
                },
                {
                  icon: ListChecks,
                  title: "Encontre o que precisa",
                  text: "Matérias organizadas e sumários navegáveis para consultar cada assunto.",
                },
                {
                  icon: Target,
                  title: "Revise com mais foco",
                  text: "Quadros comparativos e destaques ajudam a retomar conceitos importantes.",
                },
                {
                  icon: MonitorSmartphone,
                  title: "Leve seus estudos com você",
                  text: "Leia os PDFs no celular, tablet, computador ou em sua versão impressa.",
                },
              ].map((item) => (
                <article className="benefit-item" key={item.title}>
                  <span className="feature-icon">
                    <item.icon />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="center-cta">
              <PurchaseButton>Quero organizar meus estudos</PurchaseButton>
            </div>
          </div>
        </section>

        <section className="section" id="materias">
          <div className="container">
            <div className="heading-with-aside">
              <div>
                <div className="eyebrow">UM COMBÃO. MUITAS POSSIBILIDADES.</div>
                <h2>
                  Do Português ao Direito.
                  <br />
                  Seu conteúdo, reunido.
                </h2>
              </div>
              <p>
                35 matérias para apoiar sua preparação.
                <br />
                Sempre confira os conteúdos exigidos no seu edital.
              </p>
            </div>

            <div className="subjects-grid">
              {subjectGroups.map((group, i) => (
                <article className="subject-card" key={group.name}>
                  <div className="subject-top">
                    <span className="feature-icon">
                      {i === 0 ? (
                        <BookOpen />
                      ) : i === 1 ? (
                        <Scale />
                      ) : i === 2 ? (
                        <ListChecks />
                      ) : (
                        <GraduationCap />
                      )}
                    </span>
                    <span className="subject-count">{group.subjects.length} matérias</span>
                  </div>
                  <h3>{group.name}</h3>
                  <ul>
                    {(allSubjects ? group.subjects : group.subjects.slice(0, 4)).map((subject) => (
                      <li key={subject}>
                        <Check size={14} />
                        {subject}
                      </li>
                    ))}
                  </ul>
                  {!allSubjects && group.subjects.length > 4 && (
                    <span className="more-subjects">+ {group.subjects.length - 4} matérias</span>
                  )}
                </article>
              ))}
            </div>

            <div className="subject-actions">
              <Button
                variant="outline"
                onClick={() => setAllSubjects(!allSubjects)}
                aria-expanded={allSubjects}
              >
                {allSubjects ? "Recolher matérias" : "Ver as 35 matérias"}
                <ChevronDown className={allSubjects ? "rotate-180" : ""} />
              </Button>
              <PurchaseButton>Quero acesso ao Combão</PurchaseButton>
            </div>
          </div>
        </section>

        <section className="section material-section" id="materiais">
          <div className="container material-grid">
            <div>
              <div className="eyebrow">FEITO PARA ESTUDAR E REVISAR</div>
              <h2>
                Clareza em cada tópico.
                <br />
                Organização em cada página.
              </h2>
              <p>
                Segundo o produtor, os resumos combinam texto objetivo, quadros comparativos e
                destaques para facilitar a consulta.
              </p>
              <ul className="check-list">
                <li>
                  <Check /> Tópicos organizados por matéria
                </li>
                <li>
                  <Check /> Conceitos e pontos de atenção em destaque
                </li>
                <li>
                  <Check /> Jurisprudência com indicação da fonte
                </li>
                <li>
                  <Check /> Revisão de véspera em cada matéria
                </li>
              </ul>
              <PurchaseButton>Quero conhecer o material</PurchaseButton>
            </div>

            <div className="material-gallery">
              <span className="gallery-label">PÁGINAS REAIS · DIREITO ADMINISTRATIVO</span>
              {[
                { image: coverImage, label: "Capa e sumário" },
                { image: topicImage, label: "Tópicos e anotações" },
                { image: diagramImage, label: "Quadros e esquemas" },
              ].map((item) => (
                <figure key={item.label}>
                  <img
                    src={item.image.url}
                    alt={`Página oficial do resumo de Direito Administrativo: ${item.label}`}
                    loading="lazy"
                    width={270}
                    height={382}
                  />
                  <figcaption>{item.label}</figcaption>
                </figure>
              ))}
              <span className="preview-disclaimer gallery-label">
                Imagens do produtor, utilizadas com autorização do afiliado.
              </span>
            </div>
          </div>
        </section>

        <section className="section" id="bonus">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">
                <Gift size={15} /> MAIS RECURSOS PARA SUA PREPARAÇÃO
              </div>
              <h2>O estudo não termina no resumo.</h2>
              <p>Quatro bônus divulgados pelo produtor para acompanhar seu acesso.</p>
            </div>

            <div className="bonus-grid">
              {bonuses.map((bonus, i) => (
                <article className="bonus-item" key={bonus.title}>
                  <div className="bonus-index">
                    BÔNUS <span>0{i + 1}</span>
                  </div>
                  <BookOpen className="bonus-icon" />
                  <h3>{bonus.title}</h3>
                  <p>{bonus.text}</p>
                  <span className="included">
                    <Check size={14} /> Incluído na oferta divulgada
                  </span>
                </article>
              ))}
            </div>

            <div className="center-cta">
              <PurchaseButton>Quero o Combão com os bônus</PurchaseButton>
              <p className="fine-print">Confira a disponibilidade atual dos bônus no checkout.</p>
            </div>
          </div>
        </section>

        <section className="section offer-section" id="oferta">
          <div className="container offer-grid">
            <div className="offer-copy">
              <div className="eyebrow">INVISTA EM UMA PREPARAÇÃO ORGANIZADA</div>
              <h2>
                Seu tempo é precioso.
                <br />
                Dê mais direção
                <br />
                aos seus estudos.
              </h2>
              <p>
                Reúna seus materiais, simplifique a revisão e dê o próximo passo na sua preparação
                com o Combão de Resumos para Concursos.
              </p>
              <div className="offer-guarantee">
                <ShieldCheck />
                <div>
                  <strong>7 dias de garantia</strong>
                  <span>Conforme as condições informadas pelo produtor.</span>
                </div>
              </div>
              <p className="offer-note">
                Sem promessas de aprovação. Com foco em apoiar sua jornada.
              </p>
            </div>

            <div className="offer-card">
              <span className="offer-badge">
                <Sparkles size={14} /> SEU PRÓXIMO PASSO
              </span>
              <h3>Combão de Resumos</h3>
              <p className="offer-subtitle">Todas as matérias. Um só acesso.</p>
              <ul className="check-list">
                {[
                  "35 matérias jurídicas e não jurídicas",
                  "Materiais digitais em PDF",
                  "Acesso vitalício divulgado pelo produtor",
                  "Atualizações mensais",
                  "4 bônus para complementar seus estudos",
                ].map((item) => (
                  <li key={item}>
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="offer-price">
                <span>Consulte o valor e as condições</span>
                <strong>no checkout oficial</strong>
                <p>Preço e formas de pagamento atualizados na Kiwify.</p>
              </div>
              <PurchaseButton>Quero adquirir meu Combão</PurchaseButton>
              <div className="secure-checkout">
                <LockKeyhole size={13} /> Pagamento seguro pela Kiwify
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="container faq-grid">
            <div>
              <div className="eyebrow">DECIDA COM TRANQUILIDADE</div>
              <h2>
                Ficou com
                <br />
                alguma dúvida?
              </h2>
              <p>
                As respostas que você precisa
                <br />
                antes de dar o próximo passo.
              </p>
              <ShieldCheck className="faq-symbol" />
            </div>

            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={18} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-section">
          <div className="container">
            <div className="eyebrow">UM PASSO DE CADA VEZ. COM MAIS FOCO.</div>
            <h2>
              Sua preparação merece
              <br />
              um material à altura.
            </h2>
            <p>Conheça o Combão e encontre uma nova forma de organizar seus estudos.</p>
            <PurchaseButton variant="hero">Quero meu Combão de Resumos</PurchaseButton>
            <div className="final-trust">
              <ShieldCheck size={15} /> Compra segura · Material digital · 7 dias de garantia
            </div>
          </div>
        </section>

        {/* VÍDEO NO FINAL DA PÁGINA */}
        <section
          className="section"
          id="video-final"
          style={{ background: "#101014", padding: "64px 20px" }}
        >
          <div className="container" style={{ textAlign: "center" }}>
            <div className="eyebrow">CONHEÇA MAIS</div>
            <h2 style={{ marginBottom: "16px" }}>Assista ao vídeo</h2>
            <p style={{ margin: "0 auto 28px", maxWidth: "620px" }}>
              Confira o conteúdo em vídeo e conheça mais sobre o universo dos concursos.
            </p>

            <div
              style={{
                maxWidth: "430px",
                margin: "0 auto",
                overflow: "hidden",
                borderRadius: "16px",
                background: "#000",
                boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
              }}
            >
              <video
                controls
                playsInline
                preload="metadata"
                style={{ width: "100%", display: "block" }}
              >
                <source
                  src="/SaveClip.App_AQMkUoruerHJcDvFLx_eTINUp7eF4BNvtCFgPj1G8PBEpbbiYtScJW0_YXnEwLXRYKtDmTyGSYNM3DRxcCG-5NkTlKNAOq4zxmMZlIo.mp4"
                  type="video/mp4"
                />
                Seu navegador não suporta a reprodução de vídeo.
              </video>
            </div>

            <p style={{ fontSize: "13px", marginTop: "18px", opacity: 0.7 }}>
              Conteúdo em vídeo. Este material não representa necessariamente um depoimento sobre
              o Combão de Resumos.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a className="brand" href="#inicio">
              <span className="brand-icon">
                <Layers3 />
              </span>
              <span>
                combão<span className="brand-caption">RESUMOS PARA CONCURSOS</span>
              </span>
            </a>
            <a className="text-link" href="#inicio">
              Voltar ao início <ArrowUpRightIcon />
            </a>
          </div>

          <div className="footer-bottom">
            <p>
              <strong>Divulgação por afiliado.</strong> Esta é uma página independente de divulgação
              do Combão de Resumos para Concursos. Ao comprar pelo nosso link, podemos receber uma
              comissão, sem custo adicional para você. A venda, a entrega e o suporte do produto são
              de responsabilidade do produtor e da plataforma Kiwify.
            </p>
            <p>
              Informações baseadas na página do produtor. Preço, bônus e condições podem mudar;
              confirme no checkout. Imagem de ambiente ilustrativa. Não há garantia de aprovação em
              concursos.
            </p>
            <span>© 2026 · Combão de Resumos · Página independente de afiliado.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={16} className="-rotate-45" />;
}
```
