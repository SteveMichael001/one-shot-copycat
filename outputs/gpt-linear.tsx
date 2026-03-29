import type { ReactNode } from "react";

const logos = ["OpenAI", "Scale", "Ramp", "Vercel", "Perplexity", "Remote"];

const foundationCards = [
  {
    title: "Source of truth",
    text: "Ship with a single product definition across design, engineering, and operations.",
  },
  {
    title: "Shared vocabulary",
    text: "Align specs, launches, and changes around one durable operating layer.",
  },
  {
    title: "Fast decisions",
    text: "See the impact of scope, ownership, and change requests before they spread.",
  },
];

const lifecycleRows = [
  ["Spec coverage", "92%", "Across docs, issues, and releases"],
  ["Decision latency", "1.4d", "Average time to unblock work"],
  ["Open risks", "06", "Actively monitored this sprint"],
  ["Launch readiness", "81%", "Cross-functional completion score"],
];

const speedRows = [
  ["Roadmap model", "Live", "Updated from tickets and PRs every hour"],
  ["Owner sync", "Automatic", "Connect initiatives to the people responsible"],
  ["Change requests", "Tracked", "Surface cost, risk, and timeline shifts"],
  ["Release notes", "Generated", "Publish customer-ready summaries from source data"],
];

const integrityMetrics = [
  { label: "Coverage delta", value: "+18%" },
  { label: "Spec drift", value: "-42%" },
  { label: "Approval time", value: "-31%" },
];

const footerColumns = [
  {
    title: "Product",
    items: ["Platform", "Roadmaps", "Docs", "Release ops", "Security"],
  },
  {
    title: "Resources",
    items: ["Customers", "Guides", "Templates", "API", "Status"],
  },
  {
    title: "Company",
    items: ["About", "Careers", "Privacy", "Terms", "Contact"],
  },
];

function Panel({
  title,
  subtitle,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[28px] border border-white/10 bg-[#111317] shadow-[0_24px_80px_rgba(0,0,0,0.35)] ${className}`}
    >
      {(title || subtitle) && (
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            {title ? <p className="text-sm font-medium text-white">{title}</p> : null}
            {subtitle ? <p className="mt-1 text-xs text-white/45">{subtitle}</p> : null}
          </div>
          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/5" />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

export default function GptLinear() {
  return (
    <main className="min-h-screen bg-[#08090b] text-white">
      <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(circle_at_top,_rgba(131,145,255,0.14),_transparent_40%)]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold">
              L
            </div>
            <span className="text-sm font-medium tracking-[0.24em] text-white/70 uppercase">
              Linear Full
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
            <a href="#platform">Platform</a>
            <a href="#features">Features</a>
            <a href="#insights">Insights</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="hidden text-sm text-white/70 sm:inline-flex">Sign in</button>
            <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black">
              Start free
            </button>
          </div>
        </header>

        <div className="grid gap-12 pb-16 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">
              The product development system for teams and agents
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Build, ship, and refine products in one operating layer.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/62">
              A dark, structured workspace for product teams that need sharp context,
              visible tradeoffs, and launch-ready execution from the first spec to the
              final release.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
                Get started
              </button>
              <button className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80">
                Book a demo
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Panel title="Program overview" subtitle="Cross-functional execution">
              <div className="space-y-4 p-6">
                {[
                  ["Roadmap integrity", 82],
                  ["Spec alignment", 74],
                  ["Release readiness", 91],
                ].map(([label, value]) => (
                  <div key={label as string}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-white/65">{label as string}</span>
                      <span className="text-white">{value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-white/50 to-white"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Launch board" subtitle="Realtime status">
              <div className="space-y-3 p-6">
                {[
                  ["Scope signed off", "Done"],
                  ["Design locked", "Ready"],
                  ["Risk review", "Pending"],
                  ["Release notes", "Queued"],
                ].map(([label, status]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="text-sm text-white/70">{label}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white">
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>

        <div className="grid gap-5 border-y border-white/10 py-8 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div key={logo} className="text-center text-sm font-medium text-white/38">
              {logo}
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Work on stronger foundations</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Build product context once and reuse it across the entire lifecycle.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {foundationCards.map((card) => (
            <Panel key={card.title} className="p-8">
              <div className="mb-6 h-12 w-12 rounded-full border border-white/10 bg-white/5" />
              <h3 className="text-xl font-medium">{card.title}</h3>
              <p className="mt-3 leading-7 text-white/58">{card.text}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Make product data visible</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Create a living model of your roadmap, decisions, and delivery state.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/58">
              Pull tickets, specs, and launch tasks into a single operational view with
              enough structure to be useful and enough flexibility to stay current.
            </p>
          </div>

          <Panel title="Delivery matrix" subtitle="Ownership, dependency, and health">
            <div className="grid gap-3 p-6 sm:grid-cols-2">
              {lifecycleRows.map(([label, value, note]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-[#0c0f13] p-5">
                  <p className="text-sm text-white/45">{label}</p>
                  <p className="mt-3 text-3xl font-semibold">{value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/50">{note}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Panel title="System definition" subtitle="Structured product schema">
            <div className="grid gap-4 p-6 text-sm text-white/72">
              {[
                "workspace: product-platform",
                "initiative: launch-quality",
                "owner: product-ops",
                "signals: tickets, docs, pull_requests",
                "policies: approvals, release_gates, risk_thresholds",
                "outputs: roadmap, summaries, launch_briefs",
              ].map((line) => (
                <div
                  key={line}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 font-mono"
                >
                  {line}
                </div>
              ))}
            </div>
          </Panel>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Define the product surface</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Replace scattered planning rituals with a durable operating model.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/58">
              Turn product decisions into structured data that downstream teams can query,
              monitor, and extend without recreating context every sprint.
            </p>
          </div>
        </div>
      </section>

      <section id="insights" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Move with target speed</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Keep execution fast without losing the signal behind the work.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/58">
              Manage planning, ownership, and release quality in one place so your team
              can move quickly and still understand what changed and why.
            </p>
          </div>

          <Panel title="Operating table" subtitle="Source connected workflow">
            <div className="divide-y divide-white/10">
              {speedRows.map(([name, state, note]) => (
                <div key={name} className="grid gap-3 px-6 py-5 sm:grid-cols-[1.1fr_0.7fr_1fr]">
                  <p className="text-sm text-white/62">{name}</p>
                  <p className="text-sm font-medium text-white">{state}</p>
                  <p className="text-sm text-white/45">{note}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <Panel title="Review assistant" subtitle="Pull request synthesis">
            <div className="grid gap-4 p-6">
              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/8 p-5">
                <p className="font-mono text-sm text-emerald-200">
                  + Added launch checklist enforcement for high-risk milestones
                </p>
              </div>
              <div className="rounded-3xl border border-rose-500/20 bg-rose-500/8 p-5">
                <p className="font-mono text-sm text-rose-200">
                  - Removed manual approval fallback from release readiness flow
                </p>
              </div>
              <p className="text-sm leading-7 text-white/50">
                Summaries call out scope shifts, approval impacts, and downstream risk so
                reviewers can decide quickly.
              </p>
            </div>
          </Panel>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">
              Reports that pull requests can actually use
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Review code and product intent side by side.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/58">
              Give engineering, product, and operations the same summary of change so the
              release process doesn’t depend on institutional memory.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/40">Understand what changed</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Measure product integrity with trendlines instead of anecdotes.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/58">
              Audit readiness, drift, and coordination health over time to see whether the
              system is getting sharper as the product grows.
            </p>
          </div>

          <Panel title="Integrity metrics" subtitle="Quarter to date">
            <div className="space-y-6 p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {integrityMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-sm text-white/45">{metric.label}</p>
                    <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex h-56 items-end gap-4 rounded-[28px] border border-white/10 bg-[#0c0f13] p-6">
                {[28, 40, 36, 52, 48, 64, 76, 88].map((height, index) => (
                  <div key={height} className="flex flex-1 flex-col items-center gap-3">
                    <div
                      className="w-full rounded-t-2xl bg-gradient-to-t from-[#5077ff] to-[#8ba0ff]"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-white/35">W{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">Charging</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Flexible plans for focused teams, larger orgs, and platform deployments.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              name: "Starter",
              price: "$24",
              text: "For small product teams building a single operating layer.",
            },
            {
              name: "Scale",
              price: "$89",
              text: "For growing teams that need connected planning and launch controls.",
            },
            {
              name: "Enterprise",
              price: "Custom",
              text: "For organizations standardizing execution across multiple groups.",
            },
          ].map((tier, index) => (
            <Panel key={tier.name} className={index === 1 ? "border-white/20 bg-white/[0.05]" : ""}>
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.24em] text-white/45">{tier.name}</p>
                <p className="mt-5 text-5xl font-semibold">{tier.price}</p>
                <p className="mt-4 min-h-[84px] leading-7 text-white/58">{tier.text}</p>
                <button className="mt-8 w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
                  Choose {tier.name}
                </button>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel className="min-h-[260px] bg-[linear-gradient(135deg,rgba(209,224,255,0.95),rgba(240,244,255,0.92))] text-black">
            <div className="flex h-full flex-col justify-between p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-black/45">For product leaders</p>
                <h3 className="mt-4 max-w-sm text-3xl font-semibold tracking-tight">
                  Create durable systems for faster launches.
                </h3>
              </div>
              <button className="mt-8 w-fit rounded-full bg-black px-5 py-3 text-sm font-semibold text-white">
                See workflows
              </button>
            </div>
          </Panel>

          <Panel className="min-h-[260px] bg-[#d7ef2b] text-black">
            <div className="flex h-full flex-col justify-between p-8">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-black/45">For operators</p>
                <h3 className="mt-4 max-w-sm text-3xl font-semibold tracking-tight">
                  Tie process, execution, and reporting together.
                </h3>
              </div>
              <button className="mt-8 w-fit rounded-full bg-black px-5 py-3 text-sm font-semibold text-white">
                Explore platform
              </button>
            </div>
          </Panel>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 pb-10 pt-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.32em] text-white/40">
              Built for the future of software
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Start with context. Ship with confidence.
            </h2>
            <button className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
              Start free
            </button>
          </div>

          <div className="mt-20 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-lg font-medium">Linear Full</p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-white/45">
                A conceptual Next.js and Tailwind implementation of the full dark landing
                page mockup.
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-3">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <p className="text-sm font-medium text-white">{column.title}</p>
                  <div className="mt-4 space-y-3 text-sm text-white/45">
                    {column.items.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
