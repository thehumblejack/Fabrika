"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Language = "en" | "fr";

const CONTENT = {
  en: {
    nav: {
      proposal: "Fabrika platform proposal",
      option: "Option 2 // Full persuasive message",
      hint: "Use arrow keys"
    },
    labels: {
      subject: "Subject",
      fullSubject: "Full subject line",
      strategicValue: "Strategic value",
      scopeIntro: "What the platform would include",
      scopeTitle: "Three core layers.",
      sectionPrefix: "Section",
      whyTitle: "Why this is powerful for Fabrika",
      whySubtitle: "Strategic value and positioning.",
      roadmapTitle: "How we can execute it (clear roadmap)",
      roadmapSubtitle: "Three phases.",
      close: "Close",
      closeTitle: "I can lead this end-to-end."
    },
    slideLabels: ["Intro", "Scope", "Ticketing", "Membership", "Artist Ecosystem", "Strategic Value", "Roadmap", "Close"],
    hero: {
      title: "Build the Fabrika Platform.",
      introPoints: [
        "This goes beyond building a standard website for Fabrika.",
        "Fabrika already has a strong and loyal community ready for a bigger platform move.",
        "The platform powers the festival, keeps the community active all year, and supports Tunisian artists in a fair and scalable way."
      ],
      subjectLine: "Fabrika's next step: from festival site to a full platform + artist ecosystem.",
      subjectPoints: [
        "Hi Fabrika Team",
        "Focus on growth, ownership, and long-term ecosystem value.",
        "Not a standard brochure website."
      ]
    },
    pillars: [
      {
        id: "01",
        label: "Ticketing",
        title: "Festival website + full ticketing system (owned by Fabrika)",
        points: [
          "Event creation & management",
          "Ticket sales directly on the Fabrika site",
          "Promo codes / discounts / VIP packages",
          "QR check-in (fast entry)",
          "Analytics + audience data (Fabrika owns the customer relationship, not third parties)"
        ]
      },
      {
        id: "02",
        label: "Membership",
        title: "Membership / subscription (community growth + recurring revenue)",
        points: [
          "Early access to tickets, VIP access, limited drops",
          "Discounts via partner bars/venues and special events",
          "Members-only content & perks that make people feel part of Fabrika, not just buyers"
        ]
      },
      {
        id: "03",
        label: "Artist ecosystem",
        title: "Tunisian artist ecosystem (digital + real-world impact)",
        points: [
          "Artists can upload music (including unreleased tracks), promote releases, and reach fans directly",
          "Fans can listen on the platform (Spotify-like experience) and discover new talent",
          "Artists can sell masterclasses/courses, tickets to their own events, or exclusive content",
          "Community features: artists connecting with each other + collaborations locally and internationally",
          "A transparent, artist-first monetization model (revenue share designed to stay fair as artists grow)"
        ]
      }
    ],
    strategicImpact: [
      "Fabrika becomes more than a festival: a year-round cultural engine",
      "New income streams (ticketing, memberships, partnerships, artist marketplace)",
      "Stronger brand positioning: the platform that supports Tunisian music properly",
      "Built to scale: first Tunisia, then MENA/Africa, then international - with Fabrika as the reference"
    ],
    roadmap: [
      { phase: "Phase 1", points: ["New website + ticketing + admin tools (fast MVP)"] },
      { phase: "Phase 2", points: ["Membership tiers + perks + partner discounts"] },
      { phase: "Phase 3", points: ["Artist marketplace + streaming/listening + courses + community features"] }
    ],
    closePoints: [
      "Product design, UX/UI, development, and growth/marketing so the platform doesn't just exist, it actually scales.",
      "If you like the direction, I'd love to schedule a 30-45 minute meeting this week to talk more about these ideas in details and the vision I got.",
      "Would this work for you?"
    ],
    signoff: "Best, Hamza HAJ TAIEB // +21650644357 🇹🇳"
  },
  fr: {
    nav: {
      proposal: "Proposition de plateforme Fabrika",
      option: "Option 2 // Message complet et persuasif",
      hint: "Utilisez les fleches"
    },
    labels: {
      subject: "Objet",
      fullSubject: "Objet complet",
      strategicValue: "Valeur strategique",
      scopeIntro: "Ce que la plateforme inclura",
      scopeTitle: "Trois couches cles.",
      sectionPrefix: "Section",
      whyTitle: "Pourquoi c'est puissant pour Fabrika",
      whySubtitle: "Valeur strategique et positionnement.",
      roadmapTitle: "Comment l'executer (feuille de route claire)",
      roadmapSubtitle: "Trois phases.",
      close: "Conclusion",
      closeTitle: "Je peux piloter ce projet de bout en bout."
    },
    slideLabels: [
      "Intro",
      "Portee",
      "Billetterie",
      "Abonnement",
      "Ecosysteme Artistes",
      "Valeur Strategique",
      "Roadmap",
      "Conclusion"
    ],
    hero: {
      title: "Construisons la plateforme Fabrika.",
      introPoints: [
        "Cela va au-dela d'un simple site web pour Fabrika.",
        "Fabrika a deja une communaute forte et fidele, prete pour une etape plus grande.",
        "La plateforme alimente le festival, active la communaute toute l'annee et soutient les artistes tunisiens de facon juste et evolutive."
      ],
      subjectLine: "Prochaine etape pour Fabrika : passer d'un site de festival a une plateforme complete + un ecosysteme d'artistes.",
      subjectPoints: [
        "Bonjour equipe Fabrika",
        "Accent sur la croissance, la propriete et la valeur ecosystemique long terme.",
        "Pas un simple site vitrine."
      ]
    },
    pillars: [
      {
        id: "01",
        label: "Billetterie",
        title: "Site festival + systeme complet de billetterie (detenu par Fabrika)",
        points: [
          "Creation et gestion des evenements",
          "Vente de billets directement sur le site Fabrika",
          "Codes promo / reductions / packs VIP",
          "Check-in QR (entree rapide)",
          "Analytics + donnees audience (Fabrika garde la relation client, pas des tiers)"
        ]
      },
      {
        id: "02",
        label: "Abonnement",
        title: "Adhesion / abonnement (croissance communaute + revenus recurrents)",
        points: [
          "Acces anticipe aux billets, acces VIP, drops limites",
          "Reductions via bars/lieux partenaires et evenements speciaux",
          "Contenus et avantages membres pour se sentir partie de Fabrika, pas juste acheteurs"
        ]
      },
      {
        id: "03",
        label: "Ecosysteme artistes",
        title: "Ecosysteme d'artistes tunisiens (impact digital + reel)",
        points: [
          "Les artistes peuvent uploader leur musique (y compris des titres inedits), promouvoir leurs sorties et atteindre leurs fans directement",
          "Les fans peuvent ecouter sur la plateforme (experience type Spotify) et decouvrir de nouveaux talents",
          "Les artistes peuvent vendre masterclasses/cours, billets de leurs propres evenements ou contenus exclusifs",
          "Fonctionnalites communaute : connexions entre artistes + collaborations locales et internationales",
          "Modele de monetisation transparent et artist-first (partage de revenus equitable a mesure de la croissance)"
        ]
      }
    ],
    strategicImpact: [
      "Fabrika devient plus qu'un festival : un moteur culturel actif toute l'annee",
      "Nouvelles sources de revenus (billetterie, abonnements, partenariats, marketplace artistes)",
      "Positionnement de marque renforce : la plateforme qui soutient vraiment la musique tunisienne",
      "Concu pour scaler : Tunisie d'abord, puis MENA/Afrique, puis international - avec Fabrika comme reference"
    ],
    roadmap: [
      { phase: "Phase 1", points: ["Nouveau site + billetterie + outils admin (MVP rapide)"] },
      { phase: "Phase 2", points: ["Niveaux d'abonnement + avantages + reductions partenaires"] },
      {
        phase: "Phase 3",
        points: ["Marketplace artistes + streaming/ecoute + cours + fonctionnalites communaute"]
      }
    ],
    closePoints: [
      "Produit, UX/UI, developpement et croissance/marketing pour que la plateforme ne fasse pas que exister, mais scale vraiment.",
      "Si la direction vous parle, j'aimerais planifier une reunion de 30-45 minutes cette semaine pour discuter plus en detail de ces idees et de la vision.",
      "Est-ce que cela vous conviendrait ?"
    ],
    signoff: "Cordialement, Hamza HAJ TAIEB // +21650644357 🇹🇳"
  }
} as const;

export default function HomePage() {
  const shellRef = useRef<HTMLElement | null>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [language, setLanguage] = useState<Language>("en");

  const copy = CONTENT[language];
  const totalSlides = copy.slideLabels.length;

  const slideCountLabel = useMemo(
    () => `${String(activeSlide + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`,
    [activeSlide, totalSlides]
  );

  const scrollToSlide = useCallback(
    (index: number) => {
      const safeIndex = Math.max(0, Math.min(totalSlides - 1, index));
      const node = sectionRefs.current[safeIndex];

      if (!node) {
        return;
      }

      node.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [totalSlides]
  );

  useEffect(() => {
    const rootNode = shellRef.current;

    if (!rootNode) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) {
            setActiveSlide(index);
          }
        });
      },
      {
        root: rootNode,
        threshold: 0.58
      }
    );

    sectionRefs.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editable =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.isContentEditable === true;

      if (editable) {
        return;
      }

      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        scrollToSlide(activeSlide + 1);
      }

      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        scrollToSlide(activeSlide - 1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        scrollToSlide(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        scrollToSlide(totalSlides - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSlide, totalSlides, scrollToSlide]);

  return (
    <main ref={shellRef} className="presentation-shell">
      <div className="presentation-bg" aria-hidden="true" />
      <div className="presentation-glow" aria-hidden="true" />

      <header className="presentation-nav">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{copy.nav.proposal}</p>
          <p className="nav-title">{copy.nav.option}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-md border border-zinc-900/15 bg-white/70 p-1">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                language === "en" ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("fr")}
              className={`rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
                language === "fr" ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              FR
            </button>
          </div>
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 sm:block">{copy.nav.hint}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-700">{slideCountLabel}</p>
        </div>
      </header>

      <aside className="slide-rail" aria-label="Slide navigation">
        {copy.slideLabels.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`rail-item ${activeSlide === index ? "is-active" : ""}`}
            onClick={() => scrollToSlide(index)}
            aria-label={`Go to ${label}`}
          >
            <span className="rail-dot" aria-hidden="true" />
            <span className="rail-label">{label}</span>
          </button>
        ))}
      </aside>

      <div className="mx-auto flex w-full max-w-[1140px] flex-col px-4 sm:px-8">
        <section
          className="presentation-slide"
          data-index={0}
          ref={(node) => {
            sectionRefs.current[0] = node;
          }}
        >
          <div className="slide-frame">
            <div className="hero-grid">
              <div className="space-y-7 lg:col-span-7">
                <p className="kicker reveal" style={{ animationDelay: "70ms" }}>
                  {copy.labels.subject}
                </p>
                <h1 className="headline hero-headline reveal" style={{ animationDelay: "120ms" }}>
                  {copy.hero.title}
                </h1>
                <ul className="space-y-3 reveal" style={{ animationDelay: "190ms" }}>
                  {copy.hero.introPoints.map((point) => (
                    <li key={point} className="feature-row">
                      <span className="feature-dot" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 reveal" style={{ animationDelay: "260ms" }}>
                  {copy.pillars.map((pillar) => (
                    <span key={pillar.id} className="chip">
                      {pillar.label}
                    </span>
                  ))}
                </div>
              </div>

              <aside className="hero-stack reveal" style={{ animationDelay: "180ms" }}>
                <article className="panel panel-emphasis hero-panel-tight">
                  <p className="panel-label">{copy.labels.fullSubject}</p>
                  <p className="subject-line mt-3">{copy.hero.subjectLine}</p>
                  <ul className="mt-4 space-y-3">
                    {copy.hero.subjectPoints.map((point) => (
                      <li key={point} className="feature-row">
                        <span className="feature-dot" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="panel hero-value-panel">
                  <p className="panel-label">{copy.labels.strategicValue}</p>
                  <ul className="mt-4 space-y-3">
                    {copy.strategicImpact.slice(0, 3).map((point) => (
                      <li key={point} className="feature-row">
                        <span className="feature-dot" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </aside>
            </div>
          </div>
        </section>

        <section
          className="presentation-slide"
          data-index={1}
          ref={(node) => {
            sectionRefs.current[1] = node;
          }}
        >
          <div className="slide-frame">
            <div className="space-y-8">
              <div className="reveal" style={{ animationDelay: "70ms" }}>
                <p className="kicker">{copy.labels.scopeIntro}</p>
                <h2 className="section-title">{copy.labels.scopeTitle}</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {copy.pillars.map((pillar, index) => (
                  <article
                    key={pillar.id}
                    className="panel reveal h-full"
                    style={{ animationDelay: `${130 + index * 70}ms` }}
                  >
                    <p className="font-mono text-xs tracking-[0.16em] text-zinc-500">{pillar.id}</p>
                    <h3 className="card-title mt-4">{pillar.title}</h3>
                    <ul className="mt-4 space-y-2">
                      {pillar.points.slice(0, 2).map((point) => (
                        <li key={point} className="feature-row">
                          <span className="feature-dot" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {copy.pillars.map((pillar, index) => {
          const sectionIndex = index + 2;

          return (
            <section
              key={pillar.id}
              className="presentation-slide"
              data-index={sectionIndex}
              ref={(node) => {
                sectionRefs.current[sectionIndex] = node;
              }}
            >
              <div className="slide-frame">
                <div className="grid gap-7 lg:grid-cols-12 lg:gap-12">
                  <div className="reveal space-y-4 lg:col-span-4" style={{ animationDelay: "80ms" }}>
                    <p className="font-mono text-xs tracking-[0.16em] text-zinc-500">
                      {copy.labels.sectionPrefix} {pillar.id}
                    </p>
                    <h2 className="section-title compact-title">{pillar.title}</h2>
                  </div>

                  <div className="reveal lg:col-span-8" style={{ animationDelay: "170ms" }}>
                    <article className="panel">
                      <ul className="space-y-3">
                        {pillar.points.map((point) => (
                          <li key={point} className="feature-row">
                            <span className="feature-dot" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <section
          className="presentation-slide"
          data-index={5}
          ref={(node) => {
            sectionRefs.current[5] = node;
          }}
        >
          <div className="slide-frame">
            <div className="space-y-8">
              <div className="reveal" style={{ animationDelay: "70ms" }}>
                <p className="kicker">{copy.labels.whyTitle}</p>
                <h2 className="section-title">{copy.labels.whySubtitle}</h2>
              </div>

              <article className="panel reveal" style={{ animationDelay: "160ms" }}>
                <ul className="space-y-4">
                  {copy.strategicImpact.map((point) => (
                    <li key={point} className="feature-row">
                      <span className="feature-dot" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section
          className="presentation-slide"
          data-index={6}
          ref={(node) => {
            sectionRefs.current[6] = node;
          }}
        >
          <div className="slide-frame">
            <div className="space-y-8">
              <div className="reveal" style={{ animationDelay: "70ms" }}>
                <p className="kicker">{copy.labels.roadmapTitle}</p>
                <h2 className="section-title">{copy.labels.roadmapSubtitle}</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {copy.roadmap.map((item, index) => (
                  <article
                    key={item.phase}
                    className="panel reveal"
                    style={{ animationDelay: `${130 + index * 80}ms` }}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{item.phase}</p>
                    <ul className="mt-4 space-y-2">
                      {item.points.map((point) => (
                        <li key={point} className="feature-row">
                          <span className="feature-dot" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="presentation-slide"
          data-index={7}
          ref={(node) => {
            sectionRefs.current[7] = node;
          }}
        >
          <div className="slide-frame pb-8 sm:pb-12">
            <article className="panel reveal panel-cta" style={{ animationDelay: "120ms" }}>
              <p className="panel-label">{copy.labels.close}</p>
              <h2 className="section-title mt-4">{copy.labels.closeTitle}</h2>
              <ul className="mt-4 space-y-3">
                {copy.closePoints.map((point) => (
                  <li key={point} className="feature-row">
                    <span className="feature-dot" aria-hidden="true" />
                    <span className="text-base text-zinc-700">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-zinc-900/10 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">{copy.signoff}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
