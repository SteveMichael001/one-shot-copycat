

```tsx
"use client";

import { useState } from "react";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState("transaction");

  const tabs = [
    { id: "transaction", label: "Transaction Readiness" },
    { id: "industry", label: "Industry Studies" },
    { id: "market", label: "Market Positioning" },
    { id: "strategy", label: "Strategic Messaging" },
    { id: "taste", label: "Taste Communications" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-emerald-900 text-white text-center text-xs py-1.5 px-4">
        New Report | Trends in Tax-Free Supply-Based M&A |{" "}
        <span className="underline cursor-pointer">Read More →</span>
      </div>

      {/* Navigation */}
      <nav className="bg-emerald-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-xl font-bold tracking-tight">
              <span className="text-amber-400">◆</span> Collateral
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#" className="hover:text-amber-300 transition">
              Who We Serve ▾
            </a>
            <a href="#" className="hover:text-amber-300 transition">
              Solutions ▾
            </a>
            <a href="#" className="hover:text-amber-300 transition">
              Resources ▾
            </a>
            <a
              href="#"
              className="text-sm hover:text-amber-300 transition"
            >
              Contact Us
            </a>
            <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-5 py-2 rounded text-sm transition">
              Book Consultation
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-emerald-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-2 leading-tight">
            Clear Stories That
          </h1>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-amber-400">
            Close Deals
          </h1>
          <p className="text-lg text-emerald-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Enable your firm to compete and win against every
            rival with data-proving portfolio brief and company
            strategies into capital raises and institutional credibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-8 py-3.5 rounded text-sm transition">
              Book Consultation
            </button>
            <button className="border border-white/40 hover:border-white text-white font-semibold px-8 py-3.5 rounded text-sm transition">
              View Portfolio →
            </button>
          </div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-emerald-400 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Logo Bar */}
      <section className="bg-stone-50 py-10 border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-center gap-12 opacity-60">
          <span className="text-xl font-bold tracking-wider text-stone-600">
            SATORI
          </span>
          <span className="text-xl font-bold tracking-wider text-stone-600">
            ◆ NEURO
          </span>
          <span className="text-xl font-bold tracking-wider text-stone-600">
            KBS
          </span>
          <span className="text-xl font-bold tracking-wider text-stone-600">
            TORMENT&apos;S
          </span>
        </div>
      </section>

      {/* Everything You Need Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
            Everything You Need to
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-6">
            Win More Business
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Combining strategic storytelling, deep industry research, and smart
            design to help turn your raw ideas into sharp, confident communications.
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "bg-emerald-900 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-stone-50 rounded-2xl p-8 text-left max-w-3xl mx-auto">
            {activeTab === "transaction" && (
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-2">
                  Transaction Readiness
                </h3>
                <p className="text-sm text-stone-500 mb-6 font-medium">
                  Investment Memorandums
                </p>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  Powerful investment narratives turning raw data points to polished,
                  clear investment cases crafted to stand strategically and win.
                </p>

                <p className="text-sm text-stone-500 mb-2 font-medium">
                  Investor Pitch Decks
                </p>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  Data-rich visual decks that drill it in for LP perspectives in attracting partners
                  capital, building trust, and enabling confident investment decisions.
                </p>

                <p className="text-sm text-stone-500 mb-2 font-medium">
                  Company Profiles
                </p>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  Comprehensive deep-dives into target firms, for value generation, or
                  in auction for highlights to surface the better angles and value drivers.
                </p>

                <p className="text-stone-600 text-sm leading-relaxed mb-8">
                  Preparing firms for capital raises, add-on transactions, and
                  strategic sales.
                </p>

                <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-6 py-3 rounded text-sm transition">
                  Explore Solutions →
                </button>
              </div>
            )}
            {activeTab !== "transaction" && (
              <div className="text-center py-8">
                <p className="text-stone-500">
                  Content for {tabs.find((t) => t.id === activeTab)?.label}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 text-center mb-16">
            Why Choose Collateral Partners?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📊",
                title: "Built for Finance",
                description:
                  "We work exclusively with Private Equity, Investment Banking, Credit and multi-strategy alternative shops who need real analytical depth in their storytelling materials.",
              },
              {
                icon: "⚡",
                title: "Investor Readiness",
                description:
                  "Going well beyond aesthetics on the slide, all deliverables are built with institutional investors and LP presentation standards in mind at every step.",
              },
              {
                icon: "📈",
                title: "Proven Track Record",
                description:
                  "With $10+ billion raised and aided over 300+ transactions, Collateral bridges smart communication with execution-level strategy for tangible results.",
              },
              {
                icon: "✏️",
                title: "Research-Backed Storytelling",
                description:
                  "Every narrative is rooted in data, supported by real company, market analysis, regulatory context, and competitive landscape intelligence.",
              },
              {
                icon: "🔄",
                title: "Simplifying Complexity",
                description:
                  "We translate complex business models into clean, concise narratives that resonate on institutional terms with LPs and co-investors.",
              },
              {
                icon: "🤝",
                title: "White Glove Support",
                description:
                  "No chatbots or generic tier support. Our clients get a team of real specialist advisors, market analysts dedicated from research through final delivery.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-emerald-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chosen By Sophisticated Businesses */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">
            Chosen By Sophisticated Businesses
          </h2>
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {[
              {
                number: "$10B+",
                label: "Capital Represented in Deal Processes",
              },
              {
                number: "300+",
                label: "Individual Deals Completed in",
              },
              {
                number: "1,000+",
                label: "Collateral Pieces Created",
              },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-amber-400 mb-3">
                  {stat.number}
                </div>
                <p className="text-emerald-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-8 py-3.5 rounded text-sm transition">
            See What Business Love →
          </button>
        </div>
      </section>

      {/* Complete Deal-Closing Support */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
              Complete Deal-Closing Support
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
              Market research that finds your edge. Strategy messaging
              that makes it stick. Design that makes it memorable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Research",
                description:
                  "Market intelligence that creates sharp leads for insights. Real data by insights that position your firm uniquely with credible evidence.",
                features: [
                  "Market Intelligence",
                  "Competitive Analysis",
                  "Industry Reports",
                ],
                color: "bg-emerald-50",
                borderColor: "border-emerald-200",
              },
              {
                title: "Strategy",
                description:
                  "Messaging frameworks that give you clarity. Messaging & focused narratives that win, ensuring every conversation with investors resonates.",
                features: [
                  "Deal Positioning",
                  "Institutional Messaging",
                  "Narrative Architecture",
                ],
                color: "bg-amber-50",
                borderColor: "border-amber-200",
              },
              {
                title: "Design",
                description:
                  "Institutional-grade that look and feel institutional. Strategic, confident visual tools that raise perception, build trust, confidence, and compelling firms.",
                features: [
                  "Presentation Materials",
                  "Brand Consistency",
                  "Visual Storytelling",
                ],
                color: "bg-stone-50",
                borderColor: "border-stone-200",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`${item.color} border ${item.borderColor} rounded-xl p-8`}
              >
                <h3 className="text-xl font-bold text-emerald-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  {item.description}
                </p>
                <ul className="space-y-3">
                  {item.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-center gap-3 text-sm text-stone-700"
                    >
                      <span className="w-5 h-5 bg-emerald-900 text-white rounded-full flex items-center justify-center text-xs">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-8 py-3.5 rounded text-sm transition">
              Explore All Solutions →
            </button>
          </div>
        </div>
      </section>

      {/* Trusted By Leading Financial Firms */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
              Trusted By Leading Financial Firms
            </h2>
            <p className="text-stone-600 max-w-3xl mx-auto leading-relaxed text-sm">
              Real estate funds that closed billion-dollar transactions. Private equity firms that
              raised oversubscribed funds. Managers that hit their institutional mandates. When
              the stakes are high, sophisticated firms choose materials that actually work.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-12">
            {[
              {
                type: "Real Estate",
                desc: "Focus on Real Estate Marketing Materials",
              },
              {
                type: "Investing Manager",
                desc: "Manager Pitch Materials",
              },
              {
                type: "Corporate Businesses",
                desc: "Strategic Communications in E-Rates",
              },
              {
                type: "Private Client",
                desc: "Private Client Materials",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-sm text-center"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🏢</span>
                </div>
                <h4 className="font-bold text-emerald-900 text-sm mb-2">
                  {item.type}
                </h4>
                <p className="text-xs text-stone-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-8 mt-12 opacity-40">
            {["KBS", "SATORI", "NEURO", "TORMENT'S"].map((logo, idx) => (
              <span
                key={idx}
                className="text-lg font-bold tracking-wider text-stone-600"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Research & Insights */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
              Read Our Bespoke Research & Insights
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "State of the Mid-Market",
                tag: "Report",
                color: "bg-emerald-900",
              },
              {
                title: "Private Markets Fundraising Trends",
                tag: "Analysis",
                color: "bg-amber-700",
              },
              {
                title: "The Hidden Value in Operational",
                tag: "Insight",
                color: "bg-stone-700",
              },
              {
                title: "The Capital Markets Report",
                tag: "Report",
                color: "bg-emerald-800",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`${item.color} rounded-xl p-6 text-white min-h-[200px] flex flex-col justify-between hover:scale-105 transition cursor-pointer`}
              >
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full w-fit">
                  {item.tag}
                </span>
                <div>
                  <h4 className="font-bold text-lg leading-tight mt-4">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 text-center mb-16">
            Testimonials
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Instead of trying to source an associate, we contracted Collateral Partners to help us bring together our first fund marketing deck and the results have been phenomenal. We'd happily work with them again on future initiatives.",
                name: "Joel Johnson",
                firm: "Real Advisory Partners",
              },
              {
                quote:
                  "Collateral Partners' research capabilities particularly surprised us in institutional fundraising and LP perspective. We found their commercial experience particularly helpful.",
                name: "Eve Capalat",
                firm: "Eve Capital",
              },
              {
                quote:
                  "Collateral Partners delivered a professional-grade analysis of our market positioning. The combination of macro / sector analysis, competitive benchmarking, and brand positioning made them a valuable partner.",
                name: "Paul Parsons",
                firm: "Pica Partners",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 shadow-sm">
                <p className="text-sm text-stone-600 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center text-emerald-800 font-bold text-sm">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-emerald-900">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-stone-500">{testimonial.firm}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-8 py-3.5 rounded text-sm transition">
              Read More Reviews →
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-2">
            Your Next Deal Starts
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-6">
            With Better Collateral
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-10 leading-relaxed">
            Great strategies get overlooked when they&apos;re not presented the
            right way. Don&apos;t let weak communication cost you the allocation.
          </p>
          <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-10 py-4 rounded text-sm transition">
            Book Consultation →
          </button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-emerald-900">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white">
            <h3 className="text-xl font-bold mb-1">
              Don&apos;t miss out the latest research
            </h3>
            <p className="text-emerald-200 text-sm">
              and insights, signup to our newsletter
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="px-4 py-3 rounded text-sm flex-1 md:w-64 bg-emerald-800 border border-emerald-700 text-white placeholder-emerald-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-emerald-900 font-semibold px-6 py-3 rounded text-sm transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="text-xl font-bold mb-4">
                <span className="text-amber-400">◆</span> Collateral
              </div>
              <p className="text-emerald-300 text-xs leading-relaxed">
                We make bespoke strategic financial
                communications materials
                for financial firms.
              </p>
            </div>

            {/* Research & Insights */}
            <div>
              <h4 className="font-bold text-sm mb-4">Research & Insights</h4>
              <ul className="space-y-2.5">
                {[
                  "State of the mid-market",
                  "Private Market fundraising",
                  "The Operational Edge",
                  "Capital Markets Update",
                  "The Value Realization Way",
                  "All Collateral Views",
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-emerald-300 text-xs hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions */}
            <div>
              <h4 className="font-bold text-sm mb-4">Solutions</h4>
              <ul className="space-y-2.5">
                {[
                  "Transaction Readiness",
                  "Investor Decks",
                  "Industry Reports",
                  "Strategic Messaging",
                  "Market Research",
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-emerald-300 text-xs hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who We Serve + Company */}
            <div>
              <h4 className="font-bold text-sm mb-4">Who We Serve</h4>
              <ul className="space-y-2.5 mb-8">
                {[
                  "Fund Managers",
                  "Real Estate",
                  "Private Credit",
                  "Private Equity",
                  "Venture",
                  "Emerging Manager",
                ].map((item, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-emerald-300 text-xs hover:text-white transition"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>

              <h4 className="font-bold text-sm mb-4">Company</h4>
              <ul className="space-y-2.5">
                {["about", "partnerships", "careers", "Testimonials", "Blog", "Referral Program", "Contact Us"].map(
                  (item, idx) => (
                    <li key={idx}>
                      <a
                        href="#"
                        className="text-emerald-300 text-xs hover:text-white transition capitalize"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-emerald-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-emerald-400 text-xs">
              © 2024 Collateral Partners. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-emerald-400 text-xs hover:text-white transition"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-emerald-400 text-xs hover:text-white transition"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
```