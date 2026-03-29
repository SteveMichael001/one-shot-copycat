```jsx
import React from 'react';

const LinearLandingPage = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-white/20">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/5 text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 0C3.58172 0 0 3.58172 0 8C0 12.4183 3.58172 16 8 16C12.4183 16 16 12.4183 16 8C16 3.58172 12.4183 0 8 0ZM8 14.5C4.41015 14.5 1.5 11.5899 1.5 8C1.5 4.41015 4.41015 1.5 8 1.5C11.5899 1.5 14.5 4.41015 14.5 8C14.5 11.5899 11.5899 14.5 8 14.5Z" fill="currentColor"/>
            <path d="M11.5 4.5L4.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Linear
        </div>
        <div className="hidden md:flex items-center gap-6 text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Product</a>
          <a href="#" className="hover:text-white transition-colors">Resources</a>
          <a href="#" className="hover:text-white transition-colors">Customers</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">New</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-zinc-400 hover:text-white transition-colors hidden md:block">Log in</a>
          <button className="bg-white text-black px-3 py-1.5 rounded-md font-medium hover:bg-zinc-200 transition-colors">Sign up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 max-w-[1200px] mx-auto relative">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tighter leading-[1.1] mb-6">
            The product development<br />system for teams and agents
          </h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-zinc-400 text-lg max-w-xl">
              Purpose-built for planning and building products. Designed for the AI era.
            </p>
            <div className="flex items-center gap-2 text-sm text-zinc-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span className="text-white font-medium">Issue tracking is dead</span>
              <span className="opacity-50">linear.app/next →</span>
            </div>
          </div>
        </div>

        {/* Hero Mockup */}
        <div className="mt-16 relative rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden shadow-2xl shadow-white/5">
          {/* Mockup Header */}
          <div className="flex items-center px-4 py-3 border-b border-white/5 text-xs text-zinc-500 gap-4">
            <div className="flex items-center gap-2 w-48">
              <div className="w-4 h-4 rounded bg-white/10"></div>
              <span className="text-zinc-300">Linear</span>
            </div>
            <div className="flex-1 flex items-center gap-2 bg-white/5 px-2 py-1 rounded border border-white/5">
              <span className="text-zinc-300">Faster app launch</span>
              <span className="text-yellow-500">★</span>
            </div>
            <div className="flex items-center gap-4">
              <span>02 / 145</span>
              <span>ENG-2703</span>
            </div>
          </div>
          {/* Mockup Body */}
          <div className="flex h-[500px]">
            {/* Sidebar */}
            <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-4 text-xs text-zinc-400">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm border border-zinc-600"></span> Inbox</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm border border-zinc-600"></span> My issues</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm border border-zinc-600"></span> Reviews</div>
              </div>
              <div className="mt-4">
                <div className="text-zinc-600 mb-2 font-medium">Workspace</div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-zinc-300"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Initiatives</div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Projects</div>
                </div>
              </div>
            </div>
            {/* Main Content */}
            <div className="flex-1 p-8 flex flex-col gap-6 overflow-hidden relative">
              <div>
                <h2 className="text-2xl font-medium text-white mb-2">Faster app launch</h2>
                <p className="text-sm text-zinc-400">Render UI before <code className="bg-white/10 px-1 rounded text-zinc-300">vehicle_state</code> sync when minimum required state is present, instead of blocking on full refresh during iOS startup.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <h3 className="text-sm font-medium text-white border-b border-white/5 pb-2">Activity</h3>
                
                <div className="flex gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-zinc-800 flex-shrink-0"></div>
                  <div>
                    <div className="text-zinc-300"><span className="font-medium text-white">Linear</span> created the issue via Slack on behalf of karri <span className="text-zinc-500">· 2min ago</span></div>
                  </div>
                </div>

                <div className="flex gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-zinc-800 flex-shrink-0"></div>
                  <div>
                    <div className="text-zinc-300"><span className="font-medium text-white">karri</span> <span className="text-zinc-500">· 4 min ago</span></div>
                    <p className="text-zinc-400 mt-1">Right now we show a spinner forever, which makes it look like the car disappeared...</p>
                  </div>
                </div>

                <div className="flex gap-3 text-sm ml-9">
                  <div className="w-6 h-6 rounded-full bg-zinc-800 flex-shrink-0"></div>
                  <div>
                    <div className="text-zinc-300"><span className="font-medium text-white">jori</span> <span className="text-zinc-500">· just now</span></div>
                    <p className="text-zinc-400 mt-1">@GitHub Copilot can you take a stab at this?</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500">
                      <span className="w-4 h-4 rounded bg-white/10"></span> jori connected GitHub Copilot · just now
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Agent Panel */}
              <div className="absolute right-8 top-8 w-80 bg-[#111111] border border-white/10 rounded-lg shadow-2xl flex flex-col">
                <div className="flex items-center justify-between p-3 border-b border-white/5 text-xs">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <span className="w-4 h-4 rounded bg-white/20"></span> GitHub Copilot
                  </div>
                  <span className="text-zinc-500">×</span>
                </div>
                <div className="p-4 text-xs text-zinc-400 flex flex-col gap-3">
                  <p>I received your request and will let you know when the PR is ready.</p>
                  <p>Start <code className="text-zinc-300">github-mcp-server</code> MCP server</p>
                  <p>Start <code className="text-zinc-300">playwright</code> MCP server</p>
                  <p>I'll start by exploring the repository structure to understand the codebase and then implement the necessary changes to render UI before <code className="text-zinc-300">vehicle_state</code> sync</p>
                  <div className="flex items-center gap-2 text-zinc-500 mt-2">
                    <span className="w-3 h-3 rounded-full border border-zinc-600 border-t-zinc-400 animate-spin"></span> Thinking
                  </div>
                </div>
                <div className="p-3 border-t border-white/5">
                  <div className="bg-white/5 border border-white/10 rounded px-3 py-2 text-xs text-zinc-500 flex justify-between items-center">
                    Message GitHub Copilot...
                    <span className="w-4 h-4 rounded bg-white/10"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="py-12 border-y border-white/5 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center opacity-50 grayscale gap-8 overflow-x-auto">
          <span className="text-xl font-bold tracking-tighter">▲Vercel</span>
          <span className="text-xl font-bold tracking-tighter">CURSOR</span>
          <span className="text-xl font-bold tracking-tighter">oscar</span>
          <span className="text-xl font-bold tracking-tighter">OpenAI</span>
          <span className="text-xl font-bold tracking-tighter">coinbase</span>
          <span className="text-xl font-bold tracking-tighter flex items-center gap-1"><span className="bg-white text-black px-1 rounded text-sm">$</span> Cash App</span>
          <span className="text-xl font-bold tracking-tighter">BOOM</span>
          <span className="text-xl font-bold tracking-tighter">ramp ↗</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 max-w-[1200px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-16 max-w-3xl leading-tight">
          <span className="text-white">A new species of product tool.</span> <span className="text-zinc-500">Purpose-built for modern teams with AI workflows at its core, Linear sets a new standard for planning and building products.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Feature 1 */}
          <div className="flex flex-col gap-6">
            <div className="h-48 border border-white/10 rounded-lg bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
              <span className="absolute top-3 left-3 text-[10px] text-zinc-600 font-mono">FIG 0.2</span>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                <path d="M60 20L100 40L60 60L20 40L60 20Z" stroke="white" strokeWidth="1"/>
                <path d="M60 30L90 45L60 60L30 45L60 30Z" stroke="white" strokeWidth="1"/>
                <path d="M60 40L80 50L60 60L40 50L60 40Z" stroke="white" strokeWidth="1"/>
                <path d="M20 40V80L60 100V60" stroke="white" strokeWidth="1"/>
                <path d="M100 40V80L60 100" stroke="white" strokeWidth="1"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">Built for purpose</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Linear is shaped by the practices and principles of world-class product teams.</p>
            </div>
          </div>
          {/* Feature 2 */}
          <div className="flex flex-col gap-6">
            <div className="h-48 border border-white/10 rounded-lg bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
              <span className="absolute top-3 left-3 text-[10px] text-zinc-600 font-mono">FIG 0.3</span>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                <path d="M60 20L80 30V50L60 60L40 50V30L60 20Z" stroke="white" strokeWidth="1"/>
                <path d="M40 50L60 60V80L40 70V50Z" stroke="white" strokeWidth="1"/>
                <path d="M80 50L60 60V80L80 70V50Z" stroke="white" strokeWidth="1"/>
                <path d="M60 60L80 70L60 80L40 70L60 60Z" stroke="white" strokeWidth="1"/>
                <path d="M85 35L105 45V65L85 75L65 65V45L85 35Z" stroke="white" strokeWidth="1"/>
                <path d="M35 65L55 75V95L35 105L15 95V75L35 65Z" stroke="white" strokeWidth="1"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">Powered by AI agents</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Designed for workflows shared by humans and agents. From drafting PRDs to pushing PRs.</p>
            </div>
          </div>
          {/* Feature 3 */}
          <div className="flex flex-col gap-6">
            <div className="h-48 border border-white/10 rounded-lg bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
              <span className="absolute top-3 left-3 text-[10px] text-zinc-600 font-mono">FIG 0.4</span>
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                <path d="M20 80L60 20L100 80" stroke="white" strokeWidth="1"/>
                <path d="M30 80L60 35L90 80" stroke="white" strokeWidth="1"/>
                <path d="M40 80L60 50L80 80" stroke="white" strokeWidth="1"/>
                <path d="M50 80L60 65L70 80" stroke="white" strokeWidth="1"/>
                <path d="M20 80H100" stroke="white" strokeWidth="1"/>
                <path d="M20 85H100" stroke="white" strokeWidth="1"/>
                <path d="M20 90H100" stroke="white" strokeWidth="1"/>
              </svg>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">Designed for speed</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Reduces noise and restores momentum to help teams ship with high velocity and focus.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <div className="flex flex-col gap-32 py-24">
        
        {/* Feature Block 1 */}
        <section className="px-6 max-w-[1200px] mx-auto w-full">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/3 flex flex-col gap-6 sticky top-24">
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-tight">Make product operations self-driving</h2>
              <p className="text-zinc-400 text-lg">Turn conversations and customer feedback into actionable issues that are routed, labeled, and prioritized for the right team.</p>
              <div className="text-sm text-zinc-500 flex items-center gap-2 mt-4">
                <span>1.0</span> <span className="text-white">Intake →</span>
              </div>
            </div>
            <div className="md:w-2/3 relative">
              {/* Mockup Container */}
              <div className="relative h-[600px] w-full">
                {/* Background Kanban */}
                <div className="absolute right-0 top-12 w-[80%] h-[500px] bg-[#0A0A0A] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex">
                  <div className="w-1/2 border-r border-white/5 p-4 flex flex-col gap-3">
                    <div className="text-xs font-medium text-zinc-400 mb-2">Todo <span className="text-zinc-600">71</span></div>
                    <div className="bg-white/5 border border-white/5 rounded p-3 text-xs">
                      <div className="text-zinc-500 mb-1">ENG-3028</div>
                      <div className="text-white mb-2">Remove UI inconsistencies</div>
                      <div className="flex gap-2"><span className="bg-red-500/20 text-red-400 px-1.5 rounded">Bug</span><span className="bg-white/10 px-1.5 rounded">Design</span></div>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded p-3 text-xs">
                      <div className="text-zinc-500 mb-1">ENG-2950</div>
                      <div className="text-white mb-2">TypeError: Cannot read properties</div>
                      <div className="flex gap-2"><span className="bg-red-500/20 text-red-400 px-1.5 rounded">Bug</span></div>
                    </div>
                  </div>
                  <div className="w-1/2 p-4 flex flex-col gap-3">
                    <div className="text-xs font-medium text-zinc-400 mb-2">In Progress <span className="text-zinc-600">3</span></div>
                    <div className="bg-white/5 border border-white/5 rounded p-3 text-xs">
                      <div className="text-zinc-500 mb-1">ENG-3012</div>
                      <div className="text-white mb-2">Remove contentData from GraphQL API</div>
                      <div className="flex gap-2"><span className="bg-white/10 px-1.5 rounded">ENG</span></div>
                    </div>
                  </div>
                </div>
                
                {/* Foreground Chat */}
                <div className="absolute left-0 top-0 w-[60%] h-[550px] bg-[#111111] border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden">
                  <div className="p-4 border-b border-white/5 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-white font-medium">
                      <span className="text-zinc-500">#</span> feedback
                    </div>
                    <span className="text-zinc-500">⋮</span>
                  </div>
                  <div className="flex-1 p-4 flex flex-col gap-6 overflow-y-auto text-sm">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0"></div>
                      <div>
                        <div className="flex items-baseline gap-2"><span className="font-medium text-white">lena</span><span className="text-xs text-zinc-500">2:30 PM</span></div>
                        <p className="text-zinc-300 mt-1">Anyone else noticing the iOS app feels slow to open if you haven't used it in a bit?</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0"></div>
                      <div>
                        <div className="flex items-baseline gap-2"><span className="font-medium text-white">didier</span><span className="text-xs text-zinc-500">3:10 PM</span></div>
                        <p className="text-zinc-300 mt