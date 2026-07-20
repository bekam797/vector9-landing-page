"use client"

import { ShaderBackground } from "@/components/shader-background"
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Menu,
  Orbit,
  Radar,
  Satellite,
  ScanLine,
  ShieldCheck,
  X,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const capabilities = [
  {
    id: "01",
    label: "Detect",
    eyebrow: "Persistent awareness",
    title: "See the risk before it becomes a decision.",
    body: "Vector/9 fuses public catalogs, operator ephemerides, and live sensor feeds into one continuously reconciled orbital picture.",
    stat: "24/7",
    statLabel: "orbital watch",
    items: ["Multi-source correlation", "Uncertainty modeling", "Fleet-level screening"],
    Icon: Radar,
  },
  {
    id: "02",
    label: "Decide",
    eyebrow: "Decision-grade context",
    title: "From conjunction alert to a clear course of action.",
    body: "Every event is ranked by operational risk, mission constraints, and maneuver cost, so your team can act without sorting through noise.",
    stat: "3.2s",
    statLabel: "decision latency",
    items: ["Scenario comparison", "Maneuver tradeoffs", "Shared operator timeline"],
    Icon: ScanLine,
  },
  {
    id: "03",
    label: "Resolve",
    eyebrow: "Coordinated response",
    title: "Move with confidence. Keep everyone in sync.",
    body: "Plan, approve, and communicate collision-avoidance maneuvers from the same secure operational workspace.",
    stat: "1:1",
    statLabel: "verified handoff",
    items: ["Approval workflows", "Operator coordination", "Audit-ready records"],
    Icon: ShieldCheck,
  },
]

function VectorMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 3 36.5 32H3.5L20 3Z" stroke="currentColor" strokeWidth="2" />
      <path d="M20 13.5 27.3 26H12.7L20 13.5Z" fill="currentColor" />
      <circle cx="20" cy="20" r="18.2" stroke="currentColor" strokeOpacity=".35" />
    </svg>
  )
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </div>
  )
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <span>{children}</span>
    </div>
  )
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCapability, setActiveCapability] = useState(0)
  const capability = capabilities[activeCapability]
  const ActiveIcon = capability.Icon

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white selection:bg-[#ff4d24] selection:text-white">
      <ShaderBackground />

      <div className="grain" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="page-shell flex h-[72px] items-center justify-between">
          <Link href="#top" className="group flex items-center gap-3" aria-label="Vector Nine home">
            <VectorMark className="h-8 w-8 text-white transition-transform duration-500 group-hover:rotate-90" />
            <div className="leading-none">
              <div className="text-[13px] font-semibold tracking-[.17em]">VECTOR/9</div>
              <div className="mt-1 text-[8px] tracking-[.24em] text-white/40">ORBITAL SYSTEMS</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            <Link className="nav-link" href="#platform">Platform</Link>
            <Link className="nav-link" href="#network">Network</Link>
            <Link className="nav-link" href="#company">Company</Link>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-white/55">
              <span className="status-dot" />
              Network online
            </div>
            <Link href="mailto:mission@vector9.space" className="header-cta">
              Request access
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-white/15 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#070707]/95 px-5 py-5 md:hidden" aria-label="Mobile navigation">
            <div className="flex flex-col">
              {["Platform", "Network", "Company"].map((item) => (
                <Link
                  key={item}
                  className="border-b border-white/10 py-4 text-xl"
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <Link href="mailto:mission@vector9.space" className="mt-5 flex items-center justify-between bg-[#ff4d24] p-4 text-sm font-semibold uppercase tracking-[.12em]">
                Request access <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <div className="relative z-10">
        <section id="top" className="relative flex min-h-[100svh] items-end pt-28">
          <div className="page-shell w-full pb-8 md:pb-10">
            <div className="mb-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.2em] text-white/60 md:mb-16">
              <span className="status-dot" />
              Space traffic intelligence / LEO-GEO
            </div>

            <Reveal className="max-w-[1120px]">
              <h1 className="hero-title">
                Orbit is getting
                <br />
                <span className="text-white/36">crowded.</span> Keep clear.
              </h1>
            </Reveal>

            <div className="mt-10 grid items-end gap-8 md:mt-12 md:grid-cols-[1fr_420px]">
              <Reveal delay={120}>
                <Link href="#platform" className="round-arrow group" aria-label="Explore the platform">
                  <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
                </Link>
              </Reveal>

              <Reveal delay={180} className="border-l border-[#ff4d24] pl-5 md:pl-7">
                <p className="text-base leading-7 text-white/68 md:text-lg">
                  Decision-grade orbital awareness for operators who can&apos;t afford uncertainty. Detect risk, coordinate maneuvers, and keep the mission moving.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link href="mailto:mission@vector9.space" className="primary-cta">
                    Enter the network <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="#network" className="text-link">See how it works</Link>
                </div>
              </Reveal>
            </div>

            <div className="mt-12 grid border-y border-white/12 bg-black/15 backdrop-blur-sm sm:grid-cols-3 md:mt-16">
              {[
                ["42,719", "Objects tracked"],
                ["11.8M", "Paths screened / day"],
                ["03.2 SEC", "Median event latency"],
              ].map(([value, label], index) => (
                <div key={label} className={`telemetry-cell ${index < 2 ? "sm:border-r sm:border-white/12" : ""}`}>
                  <span className="font-mono text-lg tracking-[-.04em] text-white sm:text-xl">{value}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[.18em] text-white/42">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="company" className="section-block border-t border-white/10 bg-[#070707]/90 backdrop-blur-md">
          <div className="page-shell">
            <Reveal><SectionLabel index="00">The new operating environment</SectionLabel></Reveal>
            <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-[1fr_1.35fr] md:gap-20">
              <Reveal>
                <div className="orbit-visual" aria-hidden="true">
                  <div className="orbit-ring orbit-ring-one" />
                  <div className="orbit-ring orbit-ring-two" />
                  <div className="orbit-core"><VectorMark className="h-10 w-10" /></div>
                  <span className="orbit-node node-one" />
                  <span className="orbit-node node-two" />
                  <span className="orbit-node node-three" />
                  <div className="scan-line" />
                  <span className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[.16em] text-white/40">Live orbital picture / 04:19:22 UTC</span>
                </div>
              </Reveal>

              <div>
                <Reveal delay={80}>
                  <p className="kicker">The sky changed. The tools didn&apos;t.</p>
                  <h2 className="section-title mt-6">More assets. More alerts. Less room for doubt.</h2>
                </Reveal>
                <Reveal delay={140}>
                  <p className="mt-8 max-w-xl text-lg leading-8 text-white/55">
                    Legacy tracking tells you where an object was. VECTOR/9 tells you what happens next and gives every team the same operational truth to act on.
                  </p>
                </Reveal>
                <Reveal delay={180}>
                  <div className="mt-12 grid grid-cols-2 gap-px border border-white/10 bg-white/10">
                    <div className="bg-[#0a0a0a] p-5 md:p-7">
                      <Satellite className="mb-8 h-5 w-5 text-[#ff4d24]" />
                      <div className="text-3xl font-medium tracking-[-.05em] md:text-4xl">10×</div>
                      <div className="mt-2 text-xs text-white/42">More active satellites by 2030</div>
                    </div>
                    <div className="bg-[#0a0a0a] p-5 md:p-7">
                      <Orbit className="mb-8 h-5 w-5 text-[#ff4d24]" />
                      <div className="text-3xl font-medium tracking-[-.05em] md:text-4xl">1 sec</div>
                      <div className="mt-2 text-xs text-white/42">Can separate clear from critical</div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="section-block bg-[#f1eee7] text-[#0a0a0a]">
          <div className="page-shell">
            <Reveal>
              <div className="section-label section-label-dark"><span>01</span><span>Mission platform</span></div>
            </Reveal>

            <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
              <div>
                <Reveal>
                  <p className="kicker text-[#ff4d24]">One system. Every critical moment.</p>
                  <h2 className="section-title mt-5 max-w-xl text-[#0a0a0a]">Clarity from first signal to final maneuver.</h2>
                </Reveal>

                <div className="mt-12 border-t border-black/15">
                  {capabilities.map((item, index) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setActiveCapability(index)}
                      className={`capability-tab ${activeCapability === index ? "is-active" : ""}`}
                      aria-pressed={activeCapability === index}
                    >
                      <span className="font-mono text-[10px] text-black/38">{item.id}</span>
                      <span>{item.label}</span>
                      <ArrowUpRight className="ml-auto h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>

              <Reveal delay={100}>
                <div className="mission-panel" key={capability.id}>
                  <div className="mission-panel-top">
                    <div className="flex items-center gap-2">
                      <span className="status-dot" />
                      <span>OPERATIONAL VIEW / {capability.id}</span>
                    </div>
                    <span>V9-OS 4.8</span>
                  </div>

                  <div className="grid min-h-[470px] md:grid-cols-[1fr_180px]">
                    <div className="flex flex-col justify-between p-6 md:p-9">
                      <div>
                        <ActiveIcon className="h-8 w-8 text-[#ff4d24]" strokeWidth={1.5} />
                        <p className="mt-12 font-mono text-[10px] uppercase tracking-[.18em] text-white/42">{capability.eyebrow}</p>
                        <h3 className="mt-4 max-w-lg text-3xl font-medium leading-[1.08] tracking-[-.045em] text-white md:text-5xl">{capability.title}</h3>
                        <p className="mt-6 max-w-lg text-sm leading-7 text-white/52">{capability.body}</p>
                      </div>

                      <div className="mt-10 grid gap-3 sm:grid-cols-3">
                        {capability.items.map((item) => (
                          <div key={item} className="flex items-center gap-2 border-t border-white/12 pt-3 font-mono text-[9px] uppercase tracking-[.11em] text-white/55">
                            <Check className="h-3 w-3 text-[#ff4d24]" /> {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mission-stat">
                      <div className="crosshair" aria-hidden="true"><span /><span /></div>
                      <div>
                        <div className="font-mono text-4xl tracking-[-.08em] text-white">{capability.stat}</div>
                        <div className="mt-2 font-mono text-[9px] uppercase tracking-[.16em] text-white/38">{capability.statLabel}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="network" className="section-block border-t border-white/10 bg-[#080808]/92 backdrop-blur-md">
          <div className="page-shell">
            <Reveal><SectionLabel index="02">The network</SectionLabel></Reveal>

            <div className="mt-16 grid gap-10 md:mt-20 md:grid-cols-[1fr_1fr] md:gap-20">
              <Reveal>
                <h2 className="section-title">Built to connect the whole mission.</h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="max-w-lg text-lg leading-8 text-white/55">Plug VECTOR/9 into your existing flight dynamics stack, sensor providers, and command workflows. No rip-and-replace. No black box.</p>
              </Reveal>
            </div>

            <div className="mt-16 border-t border-white/12 md:mt-24">
              {[
                ["01", "Ingest", "Catalogs, ephemerides, sensor observations, mission constraints."],
                ["02", "Reconcile", "One continuously updated state for every object and event."],
                ["03", "Orchestrate", "Recommendations, approvals, and coordination in a shared timeline."],
              ].map(([index, title, copy]) => (
                <Reveal key={index}>
                  <div className="network-row group">
                    <span className="font-mono text-[10px] text-[#ff4d24]">{index}</span>
                    <h3 className="text-2xl tracking-[-.03em] md:text-4xl">{title}</h3>
                    <p className="max-w-md text-sm leading-6 text-white/48">{copy}</p>
                    <ArrowUpRight className="h-5 w-5 text-white/25 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#ff4d24]" />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-16 grid items-center gap-8 border border-white/12 bg-white/[.025] p-6 md:mt-24 md:grid-cols-[1fr_auto] md:p-10">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[.2em] text-white/35">Designed for mission-critical teams</div>
                  <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/65">
                    <span>Constellation operators</span>
                    <span>Mission control</span>
                    <span>Government programs</span>
                    <span>Insurers</span>
                  </div>
                </div>
                <ShieldCheck className="h-10 w-10 text-[#ff4d24]" strokeWidth={1.2} />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative min-h-[82svh] overflow-hidden border-t border-white/10">
          <div className="absolute inset-0 bg-black/25" />
          <div className="page-shell relative flex min-h-[82svh] flex-col justify-between py-20 md:py-28">
            <Reveal><SectionLabel index="03">Start a mission</SectionLabel></Reveal>

            <div className="max-w-5xl">
              <Reveal>
                <h2 className="cta-title">The next close approach is already moving.</h2>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                  <Link href="mailto:mission@vector9.space" className="primary-cta primary-cta-large">
                    Request a mission briefing <ArrowUpRight className="h-5 w-5" />
                  </Link>
                  <span className="font-mono text-[9px] uppercase tracking-[.17em] text-white/42">Response within one mission day</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <footer className="relative border-t border-white/10 bg-black/85 backdrop-blur-xl">
          <div className="page-shell grid gap-10 py-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <VectorMark className="h-8 w-8" />
                <span className="text-sm font-semibold tracking-[.16em]">VECTOR/9</span>
              </div>
              <p className="mt-5 max-w-sm text-xs leading-5 text-white/35">Orbital intelligence for an increasingly occupied sky.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[9px] uppercase tracking-[.14em] text-white/38">
              <Link className="hover:text-white" href="mailto:mission@vector9.space">Contact</Link>
              <Link className="hover:text-white" href="#top">Back to top</Link>
              <span>© 2026 V/9 Systems</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
