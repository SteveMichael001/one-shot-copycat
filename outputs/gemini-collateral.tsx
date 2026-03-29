```jsx
import React from 'react';
import { 
  ChevronDown, 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  Search, 
  Lightbulb, 
  PenTool,
  BarChart3,
  Users,
  TrendingUp,
  FileText,
  Briefcase,
  Globe,
  Twitter,
  Linkedin
} from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen font-sans text-gray-900">
      {/* Top Bar */}
      <div className="bg-[#dccfa3] py-2 text-center text-sm font-medium text-[#0b261d]">
        New Report: State of the Real Estate Market 2024 <a href="#" className="underline ml-2 inline-flex items-center">Read More <ArrowRight className="w-4 h-4 ml-1" /></a>
      </div>

      {/* Navigation */}
      <header className="bg-white py-4 px-8 flex justify-between items-center border-b border-gray-100 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#b59a59] to-yellow-200 flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-serif font-bold text-[#0b261d]">Collateral</span>
          <span className="text-xs text-gray-500 mt-1">Partners</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <a href="#" className="flex items-center gap-1 hover:text-[#b59a59]">Who We Serve <ChevronDown className="w-4 h-4" /></a>
          <a href="#" className="flex items-center gap-1 hover:text-[#b59a59]">Solutions <ChevronDown className="w-4 h-4" /></a>
          <a href="#" className="flex items-center gap-1 hover:text-[#b59a59]">Resources <ChevronDown className="w-4 h-4" /></a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 text-sm font-medium text-[#0b261d] border border-[#0b261d] rounded hover:bg-gray-50 transition-colors">
            Book Consultation
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-[#b59a59] rounded hover:bg-[#a38a4f] transition-colors flex items-center gap-2">
            Request Samples <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#0b261d] text-white py-32 px-8 relative overflow-hidden">
        {/* Subtle background lines simulation */}
        <div className="absolute inset-0 opacity-10 flex justify-around pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="w-px h-full bg-white"></div>
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            Clear Stories That <br />
            <span className="text-[#b59a59] italic">Close Deals</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Enable your firm to compete and win across every front with deal-winning narratives that turn complex strategies into capital raises and institutional credibility.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 text-sm font-medium text-white bg-[#b59a59] rounded hover:bg-[#a38a4f] transition-colors flex items-center gap-2">
              Request Samples <ArrowUpRight className="w-4 h-4" />
            </button>
            <button className="px-6 py-3 text-sm font-medium text-white border border-white rounded hover:bg-white/10 transition-colors flex items-center gap-2">
              Case Studies <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Logo Cloud */}
      <section className="bg-[#f9f9f9] py-12 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-8 flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale">
          {/* Placeholders for logos */}
          <div className="text-xl font-serif font-bold">LAGUNA</div>
          <div className="text-xl font-bold tracking-widest">SATORI NEURO</div>
          <div className="text-3xl font-serif font-bold">KBS</div>
          <div className="text-lg font-bold italic">TOMMY'S EXPRESS</div>
          <div className="text-xl font-bold flex items-center gap-2"><div className="w-6 h-6 border-2 border-current rounded-sm"></div> COLDWELL</div>
        </div>
      </section>

      {/* Everything You Need Section */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0b261d] mb-4">Everything You Need to<br/>Win More Business</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Combining strategic storytelling, deep industry research, and world-class design to turn complex ideas into clear, confident communication.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-8 border-b border-gray-200 mb-12 overflow-x-auto">
            {['Transaction Readiness', 'Investor Relations', 'Business Development', 'Strategic Positioning', 'Digital Communications'].map((tab, i) => (
              <button key={i} className={`pb-4 text-sm font-medium whitespace-nowrap ${i === 0 ? 'text-[#0b261d] border-b-2 border-[#0b261d]' : 'text-gray-500 hover:text-gray-900'}`}>
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-[#f9f9f9] rounded-xl p-12 flex flex-col md:flex-row items-center gap-12 relative">
             <button className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b59a59]"><ChevronDown className="w-8 h-8 rotate-90" /></button>
             <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b59a59]"><ChevronDown className="w-8 h-8 -rotate-90" /></button>

            <div className="flex-1 space-y-8 pl-8">
              <h3 className="text-3xl font-serif text-[#0b261d]">Transaction Readiness</h3>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Investment Memorandums</h4>
                <p className="text-gray-600 text-sm">Deal books that secure funding and close acquisitions by presenting clear investment cases backed by data and strategic rationale.</p>
              </div>
              
              <div>
                <h4 className="font-bold text-gray-900 mb-2">Management Presentations</h4>
                <p className="text-gray-600 text-sm">Executive pitch decks that drive M&A processes by articulating company value, market position, and growth potential.</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">Company Profiles</h4>
                <p className="text-gray-600 text-sm">Strategic overviews that position firms for sale, partnership, or investment by highlighting competitive advantages and value drivers.</p>
              </div>

              <p className="text-gray-500 italic text-sm">Preparing firms for capital raises, M&A transactions, and strategic exits.</p>

              <button className="px-6 py-3 text-sm font-medium text-white bg-[#b59a59] rounded hover:bg-[#a38a4f] transition-colors flex items-center gap-2">
                Explore Solutions <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 flex justify-center">
              {/* Tablet Placeholder */}
              <div className="w-full max-w-md aspect-[4/3] bg-gray-200 rounded-xl shadow-2xl border-8 border-gray-800 relative overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                 <div className="absolute inset-0 bg-white p-4 flex flex-col">
                    <div className="h-4 bg-gray-200 w-1/3 mb-4 rounded"></div>
                    <div className="flex-1 bg-gray-100 rounded flex gap-4 p-2">
                        <div className="w-1/2 bg-gray-200 rounded"></div>
                        <div className="w-1/2 flex flex-col gap-2">
                            <div className="h-8 bg-gray-200 rounded"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 px-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif text-center text-[#0b261d] mb-16">Why Choose Collateral Partners?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <BarChart3 className="w-8 h-8 text-[#b59a59]"/>, title: 'Built for Finance', desc: 'We work exclusively with financial services companies: private equity, venture capital, hedge funds, real estate managers, and family offices. We speak your language, and we know what investors and LPs expect.' },
              { icon: <Users className="w-8 h-8 text-[#b59a59]"/>, title: 'Investor Readiness', desc: 'Strong performance opens the door, but presentation decides what happens in the meeting. We equip you with collateral that proves your strategy and positions you to turn investor interest into actual commitments.' },
              { icon: <TrendingUp className="w-8 h-8 text-[#b59a59]"/>, title: 'Proven Track Record', desc: '300+ firms have relied on us to support fundraising efforts that secured over $10 billion. Our work consistently helps managers convert opportunity into commitments.' },
              { icon: <Search className="w-8 h-8 text-[#b59a59]"/>, title: 'Research-Backed Storytelling', desc: 'Every narrative we build is anchored in market research, TAM analysis, competitor benchmarks, and regulatory clarity.' },
              { icon: <Lightbulb className="w-8 h-8 text-[#b59a59]"/>, title: 'Simplifying Complexity', desc: 'From biotech pipelines to real estate acquisitions, we translate complex strategies into clear, compelling stories that investors understand and are willing to put money behind.' },
              { icon: <Globe className="w-8 h-8 text-[#b59a59]"/>, title: 'White-Glove Support', desc: 'We embed as a partner, not a vendor. Expect responsive communication, attention to detail, and materials that reflect your strategy at the highest level.' },
            ].map((feature, i) => (
              <div key={i} className="p-8 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow bg-white">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-serif text-[#0b261d] mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-8 bg-[#f9f9f9]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-[#0b261d] mb-16">Chosen By Sophisticated Businesses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-6xl font-serif text-[#b59a59] mb-4">$10B<span className="text-4xl">+</span></div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Capital Represented In Client Projects</div>
            </div>
            <div>
              <div className="text-6xl font-serif text-[#b59a59] mb-4">300<span className="text-4xl">+</span></div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Individual Client Engagements</div>
            </div>
            <div>
              <div className="text-6xl font-serif text-[#b59a59] mb-4">1,000<span className="text-4xl">+</span></div>
              <div className="text-sm font-medium text-gray-600 uppercase tracking-wider">Collateral Items Created</div>
            </div>
          </div>

          <button className="px-6 py-3 text-sm font-medium text-white bg-[#b59a59] rounded hover:bg-[#a38a4f] transition-colors inline-flex items-center gap-2">
            View Client Success Stories <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Complete Support Section */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0b261d] mb-4">Complete Deal-Closing Support</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Market research that finds your edge. Strategic messaging that makes it clear. Design that makes it memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Column 1 */}
            <div className="flex flex-col h-full border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-8 flex-1 bg-white">
                <Search className="w-8 h-8 text-[#b59a59] mb-6" />
                <h3 className="text-2xl font-serif text-[#0b261d] mb-4">Research</h3>
                <p className="text-gray-600 text-sm">Market intelligence that reveals where you win. Deep industry insights and data-backed analysis that give your materials clarity, credibility, and substance.</p>
              </div>
              <div className="bg-[#0b261d] p-8 text-white">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Market Intelligence</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Competitive Analysis</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Industry Insights</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Strategic Research</li>
                </ul>
              </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col h-full border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-8 flex-1 bg-white">
                <Lightbulb className="w-8 h-8 text-[#b59a59] mb-6" />
                <h3 className="text-2xl font-serif text-[#0b261d] mb-4">Strategy</h3>
                <p className="text-gray-600 text-sm">Investment theses built on logic and clarity. Messaging frameworks that articulate value, align stakeholders, and withstand due diligence across every stage of the process.</p>
              </div>
              <div className="bg-[#0b261d] p-8 text-white">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59] shrink-0 mt-0.5" /> <span>Clear Investment Narratives</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Competitive Positioning</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Institutional Messaging</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Strategic Frameworks</li>
                </ul>
              </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col h-full border border-gray-200 rounded-lg overflow-hidden">
              <div className="p-8 flex-1 bg-white">
                <PenTool className="w-8 h-8 text-[#b59a59] mb-6" />
                <h3 className="text-2xl font-serif text-[#0b261d] mb-4">Design</h3>
                <p className="text-gray-600 text-sm">Sophisticated visuals that match your strategy. Complex ideas transformed into clear, compelling presentations that earn attention, inspire confidence, and build lasting trust.</p>
              </div>
              <div className="bg-[#0b261d] p-8 text-white">
                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Professional Presentations</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Data Visualization</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Brand Consistency</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-[#b59a59]" /> Institutional Standards</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button className="px-6 py-3 text-sm font-medium text-white bg-[#b59a59] rounded hover:bg-[#a38a4f] transition-colors inline-flex items-center gap-2">
              Book Consultation <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Trusted Firms Section */}
      <section className="py-24 px-8 bg-[#f9f9f9]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0b261d] mb-4">Trusted By Leading Financial Firms</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Real estate funds that closed billion-dollar acquisitions. Private equity firms that raised oversubscribed funds. Hedge funds that won institutional mandates. When the stakes are high, sophisticated firms choose materials that actually work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
             <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-400 hover:text-gray-800 z-10"><ChevronDown className="w-6 h-6 -rotate-90" /></button>

            {[
              { title: 'Real Estate', desc: 'Elevate Your Real Estate Marketing Collateral', logos: ['FORT', 'KBS'] },
              { title: 'Emerging Manager', desc: 'Launch Like a Pro', logos: ['COMMONWEALTH', 'CRAIGMONT'] },
              { title: 'Corporate Businesses', desc: 'Strategic Communications for Market Leaders', logos: ['COLDWELL BANKER', 'coign.'] },
              { title: 'Private Equity', desc: 'Communicate With Confidence', logos: ['SATORI NEURO'] },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                <div className="p-6 flex-1">
                  <h3 className="text-xl font-serif text-[#0b261d] mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{card.desc}</p>
                  <a href="#" className="text-[#b59a59] text-sm font-medium flex items-center gap-1 hover:underline">Learn more <ArrowRight className="w-4 h-4" /></a>
                </div>
                <div className="bg-[#0b261d] p-4 flex justify-center items-center gap-4 text-white/70 text-xs font-bold tracking-wider">
                  {card.logos.map((logo, j) => <span key={j}>{logo}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif text-center text-[#0b261d] mb-16">Read Our Bespoke Research & Insights</h2>