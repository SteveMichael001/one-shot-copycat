import type { ReactNode } from "react";

const financeReasons = [
  {
    title: "Clear underwriting",
    text: "Streamlined review for borrowers who need a direct path from inquiry to close.",
  },
  {
    title: "Structured support",
    text: "Hands-on guidance for terms, diligence, paperwork, and settlement coordination.",
  },
  {
    title: "Trusted process",
    text: "A refined workflow designed to reduce friction and keep everyone informed.",
  },
  {
    title: "Responsive teams",
    text: "Experienced specialists aligned across legal, operational, and lender touchpoints.",
  },
];

const stats = [
  { value: "$10B+", label: "Closed across bespoke transactions" },
  { value: "300+", label: "Relationships spanning lenders and investors" },
  { value: "1,000+", label: "Borrowers supported through complex debt processes" },
];

const closingSupport = [
  "Origination intake and qualification",
  "Debt package preparation",
  "Lender outreach and process management",
  "Diligence coordination and closing execution",
];

const partners = ["Apollo", "Blackstone", "Ares", "KKR", "Carlyle", "Brookfield"];

const researchCards = [
  "Market trends",
  "Capital stack analysis",
  "Borrower strategy",
  "Asset positioning",
  "Execution planning",
];

const footerLinks = [
  {
    title: "Solutions",
    items: ["Debt placement", "Bridge", "Agency", "Permanent", "Advisory"],
  },
  {
    title: "Company",
    items: ["About", "Team", "Testimonials", "Careers", "Contact"],
  },
  {
    title: "Resources",
    items: ["Insights", "Research", "FAQ", "Privacy", "Terms"],
  },
];

function CreamCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[28px] border border-[#d8ccb4] bg-[#f7f1e6] ${className}`}>
      {children}
    </div>
  );
}

export default function GptCollateral() {
  return (
    <main className="min-h-screen bg-[#024f43] text-[#11312d]">
      <div className="bg-[#d6bb64] px-4 py-2 text-center text-xs font-medium tracking-[0.18em] text-[#143a33] uppercase">
        Lending solutions built for certainty
      </div>

      <section className="px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[36px] bg-[#025247] px-6 py-5 text-white sm:px-8">
          <header className="flex items-center justify-between">
            <div className="text-lg font-semibold tracking-[0.2em] uppercase text-[#e8ddc8]">
              C Collateral
            </div>
            <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#research">Research</a>
              <a href="#contact">Contact</a>
            </nav>
            <button className="rounded-full border border-white/25 px-4 py-2 text-sm text-white">
              Speak with us
            </button>
          </header>

          <div className="py-16 text-center sm:py-24">
            <p className="text-sm uppercase tracking-[0.35em] text-[#d8c58d]">Private capital advisory</p>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-[#f7f1e6] sm:text-6xl">
              Clear Stories That Close Deals
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/72">
              Thoughtful debt placement, disciplined borrower support, and credible market
              positioning for complex real estate financings.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button className="rounded-full bg-[#d6bb64] px-6 py-3 text-sm font-semibold text-[#143a33]">
                Get Started
              </button>
              <button className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white">
                View Process
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-4 max-w-7xl text-center text-sm font-medium tracking-[0.24em] text-[#e7dcc8] uppercase">
          KBS
        </div>
      </section>

      <section id="services" className="bg-[#f5efe4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">Advisory services</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#173d36] sm:text-4xl">
              Everything You Need to Win More Business
            </h2>
          </div>

          <CreamCard className="mt-12 overflow-hidden">
            <div className="grid gap-8 p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
              <div>
                <div className="rounded-2xl bg-white px-4 py-3 text-sm text-[#4e5d59] shadow-sm">
                  Tailored origination support, narrative development, and closing guidance
                  for borrowers navigating sophisticated capital markets.
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    "Borrower intake and opportunity framing",
                    "Process strategy for lender engagement",
                    "Materials creation and decision support",
                    "Execution planning through close",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[#d8ccb4] bg-white/60 px-4 py-3 text-sm text-[#26453f]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-sm rounded-[28px] border border-[#d8ccb4] bg-white p-6 shadow-[0_24px_60px_rgba(58,56,36,0.12)]">
                  <div className="rounded-[22px] border border-[#e8dfcf] bg-[#fbf7ef] p-5">
                    <div className="flex items-center justify-between text-xs text-[#8f7e57]">
                      <span>Loan request summary</span>
                      <span>Preview</span>
                    </div>
                    <div className="mt-4 h-28 rounded-2xl bg-[linear-gradient(135deg,#eef4f2,#f8f2de)]" />
                    <div className="mt-4 space-y-3">
                      <div className="h-3 rounded-full bg-[#d8ccb4]/60" />
                      <div className="h-3 w-4/5 rounded-full bg-[#d8ccb4]/45" />
                      <div className="h-3 w-3/5 rounded-full bg-[#d8ccb4]/35" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CreamCard>
        </div>
      </section>

      <section className="bg-[#f5efe4] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">Why choose Collateral Finance?</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {financeReasons.map((reason) => (
              <CreamCard key={reason.title} className="p-7">
                <div className="mb-5 h-10 w-10 rounded-full bg-[#d6bb64]/35" />
                <h3 className="text-xl font-semibold text-[#173d36]">{reason.title}</h3>
                <p className="mt-3 leading-7 text-[#50645f]">{reason.text}</p>
              </CreamCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5efe4] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">
            Chosen by sophisticated borrowers
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-5xl font-semibold tracking-tight text-[#c79d2c]">{stat.value}</p>
                <p className="mt-3 text-sm leading-6 text-[#50645f]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-[#f5efe4] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">Complete debt closing support</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {closingSupport.map((item, index) => (
              <CreamCard key={item} className="p-7">
                <p className="text-sm font-medium tracking-[0.24em] text-[#8d7a50] uppercase">
                  Step {index + 1}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-[#173d36]">{item}</h3>
                <p className="mt-3 leading-7 text-[#50645f]">
                  Dedicated support to keep the process organized, credible, and moving.
                </p>
              </CreamCard>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5efe4] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[36px] bg-[#d6bb64] px-8 py-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#6b5725]">
            Powered by leading financial firms
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <div
                key={partner}
                className="rounded-full border border-[#9f8232]/20 bg-[#f6e6aa] px-4 py-3 text-sm font-medium text-[#6b5725]"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="bg-[#f5efe4] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">
              Real time borrower research & insights
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {researchCards.map((card) => (
              <div key={card} className="rounded-[28px] bg-[#045247] p-6 text-white shadow-sm">
                <div className="h-full min-h-[180px] rounded-[22px] border border-white/10 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#d8c58d]">Insight</p>
                  <h3 className="mt-4 text-2xl font-semibold">{card}</h3>
                  <p className="mt-4 leading-7 text-white/70">
                    Focused intelligence to shape the story, timing, and lender strategy.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#025247] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#d8c58d]">Testimonials</p>
          <p className="mx-auto mt-6 max-w-4xl text-2xl font-medium leading-10 text-[#f7f1e6] sm:text-3xl">
            “Collateral brought structure and credibility to a complicated financing process.
            Their team helped us stay organized, tell the right story, and close with
            confidence.”
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {["Managing Partner", "CFO", "Principal"].map((role, index) => (
              <div key={role} className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-left">
                <div className="h-12 w-12 rounded-full bg-[#d6bb64]/55" />
                <p className="mt-4 font-semibold text-[#f7f1e6]">Client {index + 1}</p>
                <p className="mt-1 text-sm text-white/65">{role}</p>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  Strong communication, disciplined process management, and reliable
                  execution from kickoff through closing.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5efe4] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8d7a50]">
            Your next deal starts with better collateral
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#173d36] sm:text-5xl">
            Start the conversation with a sharper story and a tighter process.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="rounded-full bg-[#025247] px-6 py-3 text-sm font-semibold text-white">
              Schedule Intro
            </button>
            <button className="rounded-full border border-[#173d36]/15 px-6 py-3 text-sm font-semibold text-[#173d36]">
              Download Overview
            </button>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#025247] px-4 pb-10 pt-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1fr_auto]">
            <div>
              <div className="text-lg font-semibold tracking-[0.2em] uppercase text-[#e8ddc8]">
                C Collateral
              </div>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
                Clear stories, disciplined execution, and debt advisory support for complex
                real estate transactions.
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-3">
              {footerLinks.map((column) => (
                <div key={column.title}>
                  <p className="text-sm font-medium text-[#f7f1e6]">{column.title}</p>
                  <div className="mt-4 space-y-3 text-sm text-white/62">
                    {column.items.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 border-t border-white/10 pt-6 text-sm text-white/50">
            © 2025 Collateral Finance. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
