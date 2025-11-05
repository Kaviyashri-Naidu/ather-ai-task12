export default function AetherSolutionsPage() {
  const sections = [
    {
      id: "ai-solutions",
      kicker: "AI Solutions",
      title: "Build intelligent systems that drive outcomes",
      body:
        "From custom chatbots and RAG to predictive analytics and AI‑powered apps, we design production‑ready systems that are measurable, scalable, and secure.",
      ctaPrimary: { label: "Get Started", href: "#contact" },
      ctaSecondary: { label: "View Documentation", href: "#docs" },
      align: "left",
      icon: "💬",
    },
    {
      id: "chatbots-rag",
      title: "Custom Chatbots & RAG Systems",
      body:
        "Retrieval‑augmented assistants that answer with your knowledge base, automate FAQs, and integrate with CRM, support, and data sources.",
      ctaPrimary: { label: "Explore Use Cases", href: "#use-cases" },
      align: "right",
      icon: "🤖",
    },
    {
      id: "predictive-analytics",
      title: "Predictive Analytics Models",
      body:
        "Forecast demand, churn, risk, and revenue using tested ML pipelines. Ship dashboards and alerts your teams actually use.",
      ctaPrimary: { label: "See Live Demos", href: "#demos" },
      align: "left",
      icon: "📈",
    },
    {
      id: "nlp-cv",
      title: "NLP & Computer Vision Projects",
      body:
        "Document parsing, entity extraction, sentiment, OCR, detection, tracking, and facial recognition—built with robust evaluation and guardrails.",
      ctaPrimary: { label: "Explore Capabilities", href: "#capabilities" },
      align: "right",
      icon: "🧠",
    },
    {
      id: "ai-apps",
      title: "AI‑Powered Web & Mobile Apps",
      body:
        "Ship modern apps with generative features: summarization, recommendations, and adaptive UX. Built with Next.js and secure APIs.",
      ctaPrimary: { label: "Request a Demo", href: "#contact" },
      align: "left",
      icon: "📱",
    },
  ];

  const grids = [
    {
      header: "Process Automation",
      sub: "Replace repetitive work with deterministic flows and autonomous agents.",
      items: [
        "Sales & Marketing Automation",
        "HR & Recruitment AI Agents",
        "Finance & Accounting Workflows",
        "Customer Support Automation",
      ],
    },
    {
      header: "AI Consulting",
      sub: "Strategy that ties models to business value.",
      items: [
        "Enterprise AI Roadmap",
        "Digital Transformation Strategy",
        "AI Infrastructure & MLOps",
      ],
    },
    {
      header: "Innovation Labs",
      sub: "De‑risk R&D and validate frontier tech fast.",
      items: [
        "Quantum AI Research & Development",
        "AI Hackathons",
        "Capstone Projects",
        "Startup Builder Program",
      ],
    },
    {
      header: "Tools & Integrations",
      sub: "Connect data and automate reliably.",
      items: ["n8n", "Odoo ERP", "Data Pipeline Automation"],
    },
    {
      header: "Growth Solutions",
      sub: "Pipeline, retention, and ROI—measured.",
      items: [
        "AI‑Powered Marketing",
        "Customer Intelligence",
        "Predictive Analytics for Growth",
      ],
    },
    {
      header: "Tech Stack",
      sub: "Proven, scalable, maintainable.",
      items: ["Python", "LlamaIndex", "TensorFlow Quantum", "Next.js"],
    },
    {
      header: "AI Agent Development",
      sub: "Autonomous tools that work within your guardrails.",
      items: ["Internal AI Assistants", "Data Analysis Bots", "Workflow AI Agents"],
    },
    {
      header: "Case Studies",
      sub: "Impact shipped to production.",
      items: [
        "AI for E‑Commerce",
        "AI for Healthcare",
        "AI for Manufacturing",
        "Quantum‑AI Proof of Concepts",
      ],
    },
    {
      header: "Consulting Services",
      sub: "Hands‑on guidance through delivery.",
      items: ["Automation Audit", "Implementation Strategy", "ROI Optimization"],
    },
    {
      header: "Partnerships",
      sub: "The right help at the right stage.",
      items: ["For Startups", "For Enterprises", "AI Investment & Venture Support"],
    },
    {
      header: "Success Stories",
      sub: "Real results from real customers.",
      items: ["Client Testimonials", "Case Studies", "Partner Spotlights"],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top nav stub */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-cyan-400/90" />
            <span className="font-semibold tracking-tight">Aether AI</span>
          </div>
          <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
            {[
              "Home",
              "About Us",
              "Services",
              "Technology",
              "Contact",
            ].map((l) => (
              <a key={l} href="#" className="hover:text-white">
                {l}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-cyan-400"
          >
            Request a Demo
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-16 md:pb-12 md:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-cyan-400 font-medium">AI Solutions</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">
              Natural Language Processing
            </h1>
            <p className="mt-4 max-w-xl text-zinc-300">
              Unlock human‑like understanding from text and voice. Our NLP services power
              everything from intelligent chatbots to deep sentiment analysis, transforming
              how you interact with data.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-cyan-400"
              >
                Get Started
              </a>
              <a
                href="#docs"
                className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-zinc-900"
              >
                View Documentation
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-2xl border border-zinc-800/80 bg-zinc-900/40" />
        </div>
      </section>

      {/* Alternating feature blocks */}
      <div className="mx-auto max-w-6xl space-y-10 px-6 md:space-y-20">
        {sections.slice(1).map((s, i) => (
          <section
            key={s.id}
            className={`grid items-center gap-8 md:grid-cols-2 ${
              i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
            }`}
          >
            <div className="aspect-[4/3] rounded-2xl border border-zinc-800/80 bg-zinc-900/40 flex items-center justify-center text-5xl">
              <span aria-hidden>{s.icon}</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{s.title}</h2>
              <p className="mt-3 max-w-xl text-zinc-300">{s.body}</p>
              <div className="mt-5">
                <a
                  href={s.ctaPrimary.href}
                  className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-cyan-400"
                >
                  {s.ctaPrimary.label}
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Core Capabilities */}
      <section id="capabilities" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Core AI Capabilities
          </h3>
          <p className="mt-3 text-zinc-300">
            Our platform is built on a foundation of powerful, adaptable AI technologies
            designed to solve complex business challenges.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {["Predictive Analytics", "Data Automation", "Machine Learning"].map(
            (t) => (
              <div
                key={t}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
              >
                <div className="text-2xl">⚡</div>
                <h4 className="mt-3 text-lg font-semibold">{t}</h4>
                <p className="mt-2 text-sm text-zinc-300">
                  {t === "Predictive Analytics" &&
                    "Anticipate market trends and customer behavior with high‑accuracy models."}
                  {t === "Data Automation" &&
                    "Automate data collection, processing, and analysis to boost efficiency and reduce errors."}
                  {t === "Machine Learning" &&
                    "Deploy self‑improving algorithms that learn from data to make smarter decisions over time."}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Grids from image #1 */}
      <section className="mx-auto max-w-6xl px-6 pb-8 md:pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          {grids.map((g) => (
            <div
              key={g.header}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6"
            >
              <h5 className="text-xl font-bold">{g.header}</h5>
              <p className="mt-1 text-sm text-zinc-400">{g.sub}</p>
              <ul className="mt-4 space-y-2 text-zinc-200">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center md:p-12">
          <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Ready to Transform Your Business?
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-300">
            Discover how Aether AI can be tailored to your specific needs. Schedule a free
            consultation with our AI experts today and unlock your organization's full potential.
          </p>
          <div className="mt-6">
            <a
              href="#contact"
              className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-cyan-400"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/60">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-zinc-400">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-5 w-5 rounded-md bg-cyan-400/90" />
            <span className="font-medium text-zinc-200">Aether AI</span>
          </div>
          <p>
            Innovating the future with intelligent solutions that empower businesses and drive progress.
          </p>
          <nav className="mt-4 flex flex-wrap items-center justify-center gap-4">
            {["Company", "About Us", "Technology", "Services", "Contact", "Legal"].map(
              (l) => (
                <a key={l} href="#" className="hover:text-zinc-200">
                  {l}
                </a>
              )
            )}
          </nav>
          <p className="mt-4">© 2024 Aether AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
