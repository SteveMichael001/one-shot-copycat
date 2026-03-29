

```tsx
"use client";

import React, { useState } from "react";

export default function LinearLandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white font-sans antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2.65 11.6a8.1 8.1 0 0 0 5.75 5.75L2.65 11.6Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M1.667 10c0-.236.01-.47.03-.7L9.3 18.303c-.23.02-.464.03-.7.03A8.333 8.333 0 0 1 1.667 10Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M10.9 18.2l-9.1-9.1a8.3 8.3 0 0 1 .6-2.3l10.8 10.8a8.3 8.3 0 0 1-2.3.6Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M14.1 16.8L3.2 5.9a8.3 8.3 0 0 1 1.4-1.7L16.5 16a8.3 8.3 0 0 1-2.4.8Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M16.8 14.7L5.3 3.2a8.3 8.3 0 0 1 2.4-1.2l10.1 10.1a8.3 8.3 0 0 1-1 2.6Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M18.2 10.5L9.5 1.8a8.3 8.3 0 0 1 2.9-.1l6 6a8.3 8.3 0 0 1-.2 2.8Z"
                  fill="#5E6AD2"
                />
                <path
                  d="M17.6 7L13 2.4a8.3 8.3 0 0 1 3.4 2.2A8.3 8.3 0 0 1 17.6 7Z"
                  fill="#5E6AD2"
                />
              </svg>
              <span className="text-sm font-semibold tracking-tight">
                Linear
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {["Features", "Method", "Customers", "Changelog", "Pricing", "Company", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-[13px] text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden sm:block text-[13px] text-gray-400 hover:text-white transition-colors"
            >
              Log in
            </a>
            <a
              href="#"
              className="text-[13px] bg-[#5E6AD2] hover:bg-[#6E7AE2] text-white px-4 py-1.5 rounded-md font-medium transition-colors"
            >
              Sign up
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 relative">
              <svg
                viewBox="0 0 80 80"
                fill="none"
                className="w-full h-full"
              >
                <path
                  d="M40 10L50 20L60 15L55 30L70 35L58 42L65 55L50 48L45 65L40 50L35 65L30 48L15 55L22 42L10 35L25 30L20 15L30 20L40 10Z"
                  stroke="#5E6AD2"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.6"
                />
                <rect
                  x="28"
                  y="28"
                  width="24"
                  height="24"
                  stroke="#5E6AD2"
                  strokeWidth="1.5"
                  fill="none"
                  rx="2"
                  transform="rotate(12 40 40)"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            The product development
            <br />
            system for teams and agents
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Linear streamlines product development with AI workflows at its
            core. Plan, build, and ship software faster.
          </p>
          <div className="flex items-center justify-center gap-4 mb-6">
            <a
              href="#"
              className="bg-[#5E6AD2] hover:bg-[#6E7AE2] text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors"
            >
              Get started
            </a>
            <a
              href="#"
              className="border border-white/10 hover:border-white/20 text-gray-300 hover:text-white px-6 py-2.5 rounded-md text-sm font-medium transition-colors"
            >
              Talk to sales
            </a>
          </div>
        </div>

        {/* Hero Screenshot */}
        <div className="max-w-6xl mx-auto mt-16 rounded-xl overflow-hidden border border-white/10 bg-[#111113]">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-white/10"></div>
            <div className="w-3 h-3 rounded-full bg-white/10"></div>
            <div className="w-3 h-3 rounded-full bg-white/10"></div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white/5 rounded px-8 py-1 text-xs text-gray-500">
                linear.app
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="flex gap-4">
              {/* Sidebar */}
              <div className="w-48 shrink-0 hidden md:block">
                <div className="space-y-1">
                  {[
                    "Inbox",
                    "My Issues",
                    "Views",
                    "Roadmap",
                    "Projects",
                    "Teams",
                  ].map((item, i) => (
                    <div
                      key={item}
                      className={`px-3 py-1.5 rounded text-xs ${i === 1 ? "bg-white/5 text-white" : "text-gray-500"}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              {/* Main content */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-sm font-medium">Active Issues</div>
                  <div className="bg-white/5 rounded px-2 py-0.5 text-xs text-gray-500">
                    24
                  </div>
                </div>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-3 py-2 rounded hover:bg-white/[0.02] group"
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${i < 3 ? "border-[#5E6AD2]" : i < 5 ? "border-yellow-500" : "border-gray-600"}`}
                    ></div>
                    <div className="text-xs text-gray-300 flex-1">
                      <div
                        className="h-2 bg-white/10 rounded"
                        style={{ width: `${60 + Math.random() * 30}%` }}
                      ></div>
                    </div>
                    <div className="text-[10px] text-gray-600">
                      {["High", "Medium", "Low", "Urgent"][i % 4]}
                    </div>
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-blue-500"></div>
                  </div>
                ))}
              </div>
              {/* Detail panel */}
              <div className="w-64 shrink-0 hidden lg:block border-l border-white/5 pl-4">
                <div className="text-xs text-gray-500 mb-3">Issue Detail</div>
                <div className="space-y-3">
                  <div className="h-3 bg-white/5 rounded w-3/4"></div>
                  <div className="h-2 bg-white/5 rounded w-full"></div>
                  <div className="h-2 bg-white/5 rounded w-5/6"></div>
                  <div className="h-2 bg-white/5 rounded w-2/3"></div>
                  <div className="mt-4 p-3 bg-white/[0.02] rounded border border-white/5">
                    <div className="text-[10px] text-gray-600 mb-2">
                      Properties
                    </div>
                    {["Status", "Priority", "Assignee", "Label"].map((p) => (
                      <div
                        key={p}
                        className="flex items-center justify-between py-1"
                      >
                        <span className="text-[10px] text-gray-500">{p}</span>
                        <div className="h-2 bg-white/5 rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="max-w-4xl mx-auto mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {[
            "Vercel",
            "Ramp",
            "Loom",
            "Cash App",
            "Coinbase",
            "Arc",
            "Descript",
            "Retool",
          ].map((company) => (
            <span
              key={company}
              className="text-sm text-gray-600 font-medium tracking-wide"
            >
              {company}
            </span>
          ))}
        </div>
      </section>

      {/* Intro Feature */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
            A new species of product tool.{" "}
            <span className="text-gray-500">
              Purpose-built for modern teams with AI workflows at its core,
              Linear sets a new standard for planning and building products.
            </span>
          </h2>
        </div>
      </section>

      {/* Feature 1: Make product operations self-driving */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                Make product
                <br />
                operations self-driving
              </h2>
            </div>
            <div>
              <p className="text-gray-400 leading-relaxed">
                Turn conversations and customer feedback
                into action. AI agents automatically triage,
                classify, and prioritize for the right team.
              </p>
            </div>
          </div>
          {/* Feature screenshots */}
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <div className="bg-[#111113] border border-white/5 rounded-xl p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#5E6AD2]/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 2L10 6L14 7L11 10L12 14L8 12L4 14L5 10L2 7L6 6L8 2Z" fill="#5E6AD2" />
                    </svg>
                  </div>
                  <div className="text-sm font-medium">AI Triage Agent</div>
                </div>
                <p className="text-xs text-gray-500">
                  Automatically categorizes and routes incoming issues
                </p>
              </div>
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white/[0.02] rounded-lg p-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#5E6AD2]"></div>
                    <div className="flex-1">
                      <div
                        className="h-2 bg-white/10 rounded"
                        style={{ width: `${50 + Math.random() * 40}%` }}
                      ></div>
                    </div>
                    <div className="px-2 py-0.5 rounded text-[10px] bg-[#5E6AD2]/10 text-[#5E6AD2]">
                      {["Bug", "Feature", "Improvement", "Task"][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#111113] border border-white/5 rounded-xl p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8L6.5 11.5L13 5" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-sm font-medium">Auto-Assignment</div>
                </div>
                <p className="text-xs text-gray-500">
                  Routes issues to the right team member automatically
                </p>
              </div>
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white/[0.02] rounded-lg p-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500"></div>
                    <div className="flex-1">
                      <div
                        className="h-2 bg-white/10 rounded mb-1"
                        style={{ width: `${60 + Math.random() * 30}%` }}
                      ></div>
                      <div
                        className="h-1.5 bg-white/5 rounded"
                        style={{ width: `${30 + Math.random() * 20}%` }}
                      ></div>
                    </div>
                    <div className="text-[10px] text-gray-600">
                      {["2m ago", "5m ago", "12m ago", "1h ago"][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Define the product direction */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                Define the
                <br />
                product direction
              </h2>
            </div>
            <div>
              <p className="text-gray-400 leading-relaxed">
                Plan and navigate from idea to launch. Map
                out milestones, track dependencies, write
                roadmaps, and ship up-to-date PRDs.
              </p>
            </div>
          </div>
          <div className="mt-16 bg-[#111113] border border-white/5 rounded-xl overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-sm font-medium">Roadmap</div>
                <div className="flex gap-2">
                  {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                    <div
                      key={q}
                      className="px-3 py-1 rounded text-xs text-gray-500 hover:bg-white/5 cursor-pointer"
                    >
                      {q}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: "AI Agent Framework", progress: 85, color: "#5E6AD2" },
                  { name: "Real-time Collaboration", progress: 60, color: "#22C55E" },
                  { name: "Mobile App v2", progress: 35, color: "#F59E0B" },
                  { name: "Enterprise SSO", progress: 90, color: "#8B5CF6" },
                  { name: "API v3", progress: 45, color: "#EC4899" },
                  { name: "Analytics Dashboard", progress: 20, color: "#06B6D4" },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-4">
                    <div className="w-40 text-xs text-gray-400 shrink-0">
                      {item.name}
                    </div>
                    <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${item.progress}%`,
                          backgroundColor: item.color,
                        }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 w-8 text-right">
                      {item.progress}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Move work forward across teams and agents */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                Move work forward
                <br />
                across teams and agents
              </h2>
            </div>
            <div>
              <p className="text-gray-400 leading-relaxed">
                Build and deploy AI agents that work alongside
                your team. Work on complex tasks together
                or delegate full workflows end to end.
              </p>
            </div>
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Issue Tracking",
                description: "Track every issue from creation to completion",
                icon: "📋",
              },
              {
                title: "Sprint Planning",
                description: "Organize sprints with drag-and-drop boards",
                icon: "🏃",
              },
              {
                title: "Agent Workflows",
                description: "Automate repetitive tasks with AI agents",
                icon: "🤖",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-[#111113] border border-white/5 rounded-xl p-6"
              >
                <div className="text-2xl mb-4">{feature.icon}</div>
                <h3 className="text-sm font-semibold mb-2">{feature.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 space-y-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-8 bg-white/[0.02] rounded border border-white/5 flex items-center px-3"
                    >
                      <div
                        className="h-1.5 bg-white/10 rounded"
                        style={{ width: `${40 + Math.random() * 50}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature 4: Review PRs and agent output */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                Review PRs and
                <br />
                agent output
              </h2>
            </div>
            <div>
              <p className="text-gray-400 leading-relaxed">
                Understand code changes at a glance with
                inline diffs and AI-generated summaries.
                Review, discuss, and merge — all within Linear.
              </p>
            </div>
          </div>
          <div className="mt-16 bg-[#111113] border border-white/5 rounded-xl overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1V13M1 7H13" stroke="#666" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-sm font-medium">
                  feat: add AI agent pipeline
                </span>
                <span className="text-xs text-gray-600 ml-auto">#1247</span>
              </div>
              <div className="font-mono text-xs space-y-0">
                {[
                  { type: "context", content: "  import { Agent } from '@linear/agents';" },
                  { type: "context", content: "  import { Pipeline } from '@linear/pipeline';" },
                  { type: "context", content: "" },
                  { type: "add", content: "+ export class TriageAgent extends Agent {" },
                  { type: "add", content: "+   async process(issue: Issue) {" },
                  { type: "add", content: "+     const classification = await this.classify(issue);" },
                  { type: "add", content: "+     await this.route(issue, classification);" },
                  { type: "add", content: "+   }" },
                  { type: "add", content: "+ }" },
                  { type: "context", content: "" },
                  { type: "remove", content: "- // TODO: implement auto-triage" },
                  { type: "remove", content: "- function manualTriage(issue) {" },
                  { type: "remove", content: "-   return null;" },
                  { type: "remove", content: "- }" },
                ].map((line, i) => (
                  <div
                    key={i}
                    className={`px-4 py-0.5 ${
                      line.type === "add"
                        ? "bg-green-500/10 text-green-400"
                        : line.type === "remove"
                          ? "bg-red-500/10 text-red-400"
                          : "text-gray-500"
                    }`}
                  >
                    {line.content || "\u00A0"}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 5: Understand progress at scale */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                Understand
                <br />
                progress at scale
              </h2>
            </div>
            <div>
              <p className="text-gray-400 leading-relaxed">
                Track the perceived cost of product development.
                Get project updates on cadence and dashboards
                that surface what needs your attention.
              </p>
            </div>
          </div>
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <div className="bg-[#111113] border border-white/5 rounded-xl p-6">
              <div className="text-xs text-gray-500 mb-4">
                Cycle Progress
              </div>
              <div className="flex items-end gap-1 h-32">
                {Array.from({ length: 20 }).map((_, i) => {
                  const height = 20 + Math.random() * 80;
                  return (
                    <div
                      key={i}
                      className="flex-1 rounded-t"
                      style={{
                        height: `${height}%`,
                        backgroundColor:
                          i < 14
                            ? "#5E6AD2"
                            : i < 17
                              ? "#5E6AD2aa"
                              : "#5E6AD244",
                      }}
                    ></div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-gray-600">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
            <div className="bg-[#111113] border border-white/5 rounded-xl p-6">
              <div className="text-xs text-gray-500 mb-4">Team Velocity</div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white/[0.02] rounded-lg p-3 border border-white/5">
                  <div className="text-2xl font-bold">142</div>
                  <div className="text-[10px] text-gray-500">
                    Issues completed
                  </div>
                </div>
                <div className="bg-white/[0.02] rounded-lg p-3 border border-white/5">
                  <div className="text-2xl font-bold text-green-400">+18%</div>
                  <div className="text-[10px] text-gray-500">
                    vs last cycle
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { team: "Engineering", count: 87, color: "#5E6AD2" },
                  { team: "Design", count: 34, color: "#F59E0B" },
                  { team: "Product", count: 21, color: "#22C55E" },
                ].map((team) => (
                  <div key={team.team} className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: team.color }}
                    ></div>
                    <span className="text-xs text-gray-400 flex-1">
                      {team.team}
                    </span>
                    <span className="text-xs text-gray-500">
                      {team.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Changelog Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-16 text-center">
            Changelog
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[