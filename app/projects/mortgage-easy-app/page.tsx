"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import {
  ArrowLeft,
  Users,
  Target,
  Lightbulb,
  CheckCircle2,
  TrendingUp,
  Search,
  BarChart3,
  Shield,
  Code,
  Rocket,
  ExternalLink,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function MortgageEasyAppPage() {
  const [hoveredWireframe, setHoveredWireframe] = useState<string | null>(null)
  const [hoverTimer, setHoverTimer] = useState<NodeJS.Timeout | null>(null)
  const [hoveredPrototype, setHoveredPrototype] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (hoverTimer) clearTimeout(hoverTimer)
    }
  }, [hoverTimer])

  const handleMouseEnter = (src: string) => {
    if (hoverTimer) clearTimeout(hoverTimer)
    const timer = setTimeout(() => {
      setHoveredWireframe(src)
    }, 500)
    setHoverTimer(timer)
  }

  const handleMouseLeave = () => {
    if (hoverTimer) clearTimeout(hoverTimer)
    setHoveredWireframe(null)
  }

  const handleHoverStart = (id: string, src: string) => {
    setHoveredPrototype(src)
  }

  const handleHoverEnd = () => {
    setHoveredPrototype(null)
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-5xl mx-auto">
          <Link href="/#projects">
            <Button variant="ghost" className="mb-8 group hover:bg-secondary/20">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Projects
            </Button>
          </Link>

          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">SaaS</Badge>
              <Badge variant="secondary">FinTech</Badge>
              <Badge variant="secondary">Real Estate</Badge> {/* Changed from Lead Generation */}
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-balance">Mortgage Easy App</h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              A SaaS platform designed to help homebuyers understand what they can realistically afford while giving
              realtors a simple way to gain visibility, capture qualified leads, and close deals faster through
              personalized, SEO-optimized pages.
            </p>

            <div className="pt-4">
              <a
                href="https://mortgageeasyapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors group"
              >
                <span className="text-lg font-medium">View Live Project</span>
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Project Image */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <Card className="overflow-hidden border-2 hover:shadow-xl transition-all duration-500">
            <div className="relative aspect-[16/10] bg-gradient-to-br from-blue-500/10 to-indigo-500/10">
              <Image src="/images/product-20mockup.png" alt="Mortgage Easy App preview" fill className="object-cover" />
            </div>
          </Card>
        </div>
      </section>

      {/* My Role & Scope section */}
      <section className="px-6 py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-secondary/10 rounded-xl">
              <Target className="h-6 w-6 text-secondary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">My Role & Scope</h2>
          </div>

          <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
            <p className="text-lg leading-relaxed mb-6">
              I was the <strong>sole product designer</strong>, responsible for end-to-end ownership of the user
              experience:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <span>Problem definition and UX strategy</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <span>User flows and information architecture</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <span>Interaction and responsive design</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <span>Design validation and iteration</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                <span>Translating UX decisions directly into a shipped product using AI-assisted workflows</span>
              </li>
            </ul>
            <p className="text-lg leading-relaxed mt-6 text-muted-foreground">
              I treated this as a production product, designing with scalability, performance, and real-world
              constraints in mind.
            </p>
          </Card>
        </div>
      </section>

      {/* The Problem section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-destructive/10 rounded-xl">
                <AlertTriangle className="h-6 w-6 text-destructive" /> {/* Changed from Target */}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">The Problem</h2> {/* Changed from Problem Statement */}
            </div>

            <Card className="p-8 border-2 border-destructive/20 bg-destructive/5 mb-6">
              <p className="text-xl leading-relaxed">
                Buying a home is one of the most complex financial decisions people make, yet most mortgage tools
                prioritize <strong>calculations over comprehension</strong>.
              </p>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 border-2 hover:border-destructive transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-destructive">For Homebuyers</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Mortgage calculators were confusing and number-heavy</li>
                  <li>Users struggled to understand tradeoffs, not just monthly payments</li>
                  <li>Financial anxiety caused drop-off before meaningful insight</li>
                </ul>
              </Card>

              <Card className="p-8 border-2 hover:border-destructive transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-destructive">For Realtors</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Limited visibility in search results</li>
                  <li>No simple way to offer value before asking for contact information</li>
                  <li>Lead capture tools felt disconnected from real buyer intent</li>
                </ul>
              </Card>
            </div>

            <Card className="p-8 border-2 border-destructive/30 bg-destructive/5 mt-6">
              <h3 className="text-xl font-semibold mb-4">The Gap</h3>
              <p className="text-lg leading-relaxed">
                No unified tool that combines smart calculators, local housing assistance programs, and realtor-branded
                lead capture in one experience. The product needed to bridge financial tools that are technically accurate
                but emotionally overwhelming with marketing tools that generate traffic but fail to guide real decisions.
              </p>
            </Card>
          </div>
        </section>

      {/* Goals section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Goals</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <CheckCircle2 className="h-8 w-8 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Clarity Over Calculation</h3>
                <p className="text-sm text-muted-foreground">
                  Help homebuyers understand affordability clearly, not just calculate it
                </p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <CheckCircle2 className="h-8 w-8 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Trust Before Conversion</h3>
                <p className="text-sm text-muted-foreground">
                  Build trust and deliver value before asking for commitment
                </p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <CheckCircle2 className="h-8 w-8 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Scalable Lead Capture</h3>
                <p className="text-sm text-muted-foreground">
                  Give realtors a scalable way to capture and nurture qualified leads
                </p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Constraints & Tradeoffs section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Constraints & Tradeoffs</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-2 hover:border-primary transition-all">
                <p className="text-muted-foreground">Mortgage logic is inherently complex but needed to feel simple</p>
              </Card>
              <Card className="p-6 border-2 hover:border-primary transition-all">
                <p className="text-muted-foreground">Users needed confidence before being asked to convert</p>
              </Card>
              <Card className="p-6 border-2 hover:border-primary transition-all">
                <p className="text-muted-foreground">SEO requirements influenced page structure and content hierarchy</p>
              </Card>
              <Card className="p-6 border-2 hover:border-primary transition-all">
                <p className="text-muted-foreground">Product had to work seamlessly across mobile and desktop</p>
              </Card>
            </div>

            <Card className="p-8 border-2 border-primary/30 bg-primary/5 mt-6">
              <p className="text-lg leading-relaxed">
                These constraints shaped every design decision - balancing technical accuracy with emotional clarity, SEO
                needs with user experience, and speed of execution without sacrificing UX quality.
              </p>
            </Card>
          </div>
        </section>
      

      {/* Market Research section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Search className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Market Research</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 bg-background border-2 hover:border-secondary transition-all hover:shadow-lg">
                <div className="text-3xl font-bold text-secondary mb-2">80%</div>
                <p className="text-sm text-muted-foreground">
                  of first-time buyers are unaware of local/state housing grants
                </p>
              </Card>
              <Card className="p-6 bg-background border-2 hover:border-secondary transition-all hover:shadow-lg">
                <div className="text-3xl font-bold text-secondary mb-2">High Intent</div>
                <p className="text-sm text-muted-foreground">
                  Keyword searches: "mortgage calculator [city]", "first-time buyer grants in [state]"
                </p>
              </Card>
              <Card className="p-6 bg-background border-2 hover:border-secondary transition-all hover:shadow-lg">
                <div className="text-3xl font-bold text-secondary mb-2">Low Quality</div>
                <p className="text-sm text-muted-foreground">
                  Realtors spend heavily on lead-gen but complain about recycled leads
                </p>
              </Card>
            </div>

            <Card className="p-8 border-2 border-secondary/30 bg-secondary/5 mt-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-secondary" />
                Opportunity
              </h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Visibility + Trust + Lead Ownership</strong> in one tool.
              </p>
            </Card>
          </div>
        </section>
      

      {/* User Personas section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">User Personas</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex-shrink-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">S</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Sarah</h3>
                    <p className="text-muted-foreground">First-Time Homebuyer, Age 29</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Income</p>
                    <p>$65k annually</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Goal</p>
                    <p className="text-muted-foreground">Buy a starter home within 12 months</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Pain Points</p>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>Confused about affordability</li>
                      <li>Hidden costs uncertainty</li>
                      <li>Unaware of grants available</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Needs</p>
                    <p className="text-muted-foreground">A trustworthy tool that shows real numbers and grants</p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex-shrink-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">J</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">James</h3>
                    <p className="text-muted-foreground">Realtor, Age 41</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Background</p>
                    <p>Runs a small team in Atlanta</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Goal</p>
                    <p className="text-muted-foreground">Capture more exclusive leads without paying Zillow</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Pain Points</p>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>Spends $1500/month on leads</li>
                      <li>60% of leads are junk</li>
                      <li>Low brand visibility</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary mb-1">Needs</p>
                    <p className="text-muted-foreground">
                      A co-branded page that ranks locally and brings in quality buyers
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Process section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Lightbulb className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Process</h2>
            </div>

            <div className="space-y-8">
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  Understanding User Behavior
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Instead of assuming users wanted "more data," I focused on how people make financial decisions under
                  stress.
                </p>
                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium">Users don't trust numbers they don't understand</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium">Too many inputs upfront increases abandonment</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium">Comparison and explanation matter more than precision</p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  Defining the Core Flow
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I designed the experience around progressive clarity, not instant results.
                </p>
                <ul className="space-y-2 text-muted-foreground mt-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Short, approachable input flow</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Results framed around understanding, not judgment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Clear explanation of what the numbers mean</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Visual comparison instead of dense tables</span>
                  </li>
                </ul>
                <p className="text-muted-foreground mt-4">This helped users feel guided instead of evaluated.</p>
              </Card>

              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  Realtor Value Without Aggressive Sales
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For realtor-facing pages, the challenge was building trust before lead capture.
                </p>
                <ul className="space-y-2 text-muted-foreground mt-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Co-branded pages focused on education first</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Soft CTAs placed after value delivery</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>SEO-optimized structure without feeling promotional</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Clear separation between guidance and contact</span>
                  </li>
                </ul>
                <p className="text-muted-foreground mt-4">This positioned realtors as helpers, not salespeople.</p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* User Journey Maps section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-12">
            <h2 className="text-3xl md:text-4xl font-bold">User Journey Maps</h2>

            {/* Homebuyer Journey */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-secondary">Homebuyer Journey</h3>
              <Card className="p-8 border-2 overflow-x-auto">
                <div className="min-w-[800px] space-y-8">
                  <div className="grid grid-cols-5 gap-4">
                    {[
                      { step: "1", action: "Google search: 'how much house can I afford in Atlanta'" },
                      { step: "2", action: "Finds local realtor's Mortgage Easy partner page" },
                      { step: "3", action: "Submits info to 'Check Eligibility' -> lead captured" },
                      { step: "4", action: "Uses calculator -> sees affordability + assistance programs" },
                      { step: "5", action: "Connects with realtor via branded page" },
                    ].map((stage, index) => (
                      <div key={index} className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
                          {stage.step}
                        </div>
                        <p className="text-sm text-muted-foreground">{stage.action}</p>
                      </div>
                    ))}
                  </div>
                  <div className="h-2 w-full bg-secondary/20 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-full" />
                  </div>
                </div>
              </Card>

              {/* User Journey Map Image Placeholder */}
              <Card className="p-4 border-2 hover:border-secondary transition-all">
                <div className="aspect-[16/9] relative overflow-hidden rounded-lg">
                  <Image
                    src="/images/screenshot-202026-01-11-20033357.png"
                    alt="Home Buyer User Journey Map showing 5 stages from search to connection"
                    fill
                    className="object-contain bg-white"
                  />
                </div>
              </Card>
            </div>

            {/* Realtor Journey */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-secondary">Realtor Journey</h3>
              <Card className="p-8 border-2 overflow-x-auto">
                <div className="min-w-[800px] space-y-8">
                  <div className="grid grid-cols-5 gap-4">
                    {[
                      { step: "1", action: "Mortgage Easy App Landing page" },
                      { step: "2", action: "Become a Partner" },
                      { step: "3", action: "Creates co-branded partner page (SEO optimized)" },
                      { step: "4", action: "Shares link across socials & Google indexes it" },
                      { step: "5", action: "Leads flow into dashboard with contact info" },
                    ].map((stage, index) => (
                      <div key={index} className="space-y-4">
                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                          {stage.step}
                        </div>
                        <p className="text-sm text-muted-foreground">{stage.action}</p>
                      </div>
                    ))}
                  </div>
                  <div className="h-2 w-full bg-blue-500/20 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-full" />
                  </div>
                </div>
              </Card>

              {/* Realtor Journey Map Image Placeholder */}
              <Card className="p-4 border-2 hover:border-secondary transition-all">
                <div className="aspect-[16/9] relative overflow-hidden rounded-lg">
                  <Image
                    src="/images/screenshot-202026-01-11-20033357.png"
                    alt="Realtor User Journey Map showing 5 stages from awareness to lead capture"
                    fill
                    className="object-contain bg-white"
                  />
                </div>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Competitor Analysis section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <BarChart3 className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Competitor Analysis</h2>
            </div>

            <Card className="overflow-hidden border-2">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Competitor</th>
                      <th className="text-left p-4 font-semibold">Strengths</th>
                      <th className="text-left p-4 font-semibold">Weaknesses</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-4 font-medium">Zillow</td>
                      <td className="p-4 text-muted-foreground">High traffic, trusted brand</td>
                      <td className="p-4 text-muted-foreground">Generic, recycled leads, realtor invisible</td>
                    </tr>
                    <tr className="border-t bg-muted/20">
                      <td className="p-4 font-medium">Bankrate</td>
                      <td className="p-4 text-muted-foreground">Strong calculators</td>
                      <td className="p-4 text-muted-foreground">No local grants, no realtor branding</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-4 font-medium">DownPaymentResource</td>
                      <td className="p-4 text-muted-foreground">Good grant data</td>
                      <td className="p-4 text-muted-foreground">No lead capture, not realtor-focused</td>
                    </tr>
                    <tr className="border-t bg-secondary/10">
                      <td className="p-4 font-bold text-secondary">Mortgage Easy</td>
                      <td className="p-4 text-secondary font-medium">
                        Local SEO + assistance programs + branded lead capture
                      </td>
                      <td className="p-4 text-muted-foreground">New player, smaller market presence initially</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </section>
      

      {/* Prototyping & Testing section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Prototyping & Testing</h2>
            </div>

            {/* Realtor User Wireframes */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Realtor User Wireframes</h3>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ExternalLink className="h-4 w-4" />
                <a
                  href="https://www.figma.com/proto/ix8uZKGgJenkyJtLiEhkyC/Mortgage-Easy-App?node-id=0-1&t=9xlin8j23UUiGH1s-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  View Interactive Figma Prototype
                </a>
              </div>

              <p className="text-muted-foreground">
                Become Partner Form {"->"} Partner Page {"->"} Check Eligibility Form {"->"} Calculator
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { src: "/images/become-a-partner-wireframe.png", title: "Become Partner Form" },
                  { src: "/images/partner-page-wireframe.png", title: "Partner Page" },
                  { src: "/images/check-eligibility-wireframe.png", title: "Check Eligibility Form" },
                  { src: "/images/calculator-wireframe.png", title: "Calculator" },
                ].map((wireframe, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => handleMouseEnter(wireframe.src)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="relative aspect-[4/3] bg-muted">
                      <Image
                        src={wireframe.src || "/placeholder.svg"}
                        alt={wireframe.title}
                        fill
                        className="object-contain p-4"
                      />
                    </div>
                    <div className="p-4 bg-card">
                      <p className="text-sm font-medium text-center">{wireframe.title}</p>
                      <p className="text-xs text-muted-foreground text-center mt-1">Hover to zoom</p>
                    </div>
                  </Card>
                ))}
              </div>

              {hoveredWireframe && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8 pointer-events-none">
                  <div className="relative max-w-5xl max-h-[90vh] w-full h-full">
                    <Image
                      src={hoveredWireframe || "/placeholder.svg"}
                      alt="Zoomed wireframe"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* High Fidelity Prototypes */}
            <div className="space-y-4 mt-12">
              <h3 className="text-2xl font-semibold">High-Fidelity Prototypes</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    src: "/images/calculator-interface.png",
                    alt: "High-Fidelity Calculator Interface showing live market rates and comprehensive mortgage calculator",
                    title: "Comprehensive Mortgage Calculator",
                  },
                  {
                    src: "/images/partner-co-branding-page.png",
                    alt: "High-Fidelity Co-Branded Partner Page showing personalized realtor page with eligibility check",
                    title: "Co-Branded Realtor Partner Page",
                  },
                ].map((proto, index) => (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => handleHoverStart(`hifi-${index}`, proto.src)}
                    onMouseLeave={handleHoverEnd}
                  >
                    <Card className="p-4 border-2 hover:border-secondary transition-all hover:shadow-lg">
                      <div className="aspect-[16/10] relative overflow-hidden rounded-lg bg-white">
                        <Image src={proto.src || "/placeholder.svg"} alt={proto.alt} fill className="object-contain" />
                      </div>
                      <p className="text-center text-muted-foreground font-medium mt-4">{proto.title}</p>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Usability Testing */}
            <Card className="p-8 border-2 mt-8">
              <h3 className="text-2xl font-semibold mb-6">Usability Testing</h3>
              <p className="text-muted-foreground mb-6">10 beta testers (5 buyers, 5 realtors)</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    Buyer Feedback
                  </h4>
                  <p className="text-muted-foreground">Loved affordability + grant transparency</p>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    Realtor Feedback
                  </h4>
                  <p className="text-muted-foreground">Appreciated SEO ranking and exclusive leads</p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                <h4 className="font-semibold mb-3">Iterations Made</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                    Free trial replaced with 30-day money-back guarantee
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2" />
                    Added PDF export for buyers to share results
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </section>
      

      {/* Development & Shipping section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Code className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Development & Shipping</h2>
            </div>

            <Card className="p-8 border-2">
              <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {["Next.js 15", "Firebase", "Stripe", "Tailwind CSS", "Vercel"].map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-sm py-1 px-3">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-2 hover:border-secondary transition-all">
                <h3 className="text-lg font-semibold mb-4">Features Built</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Smart calculator (affordability + rent vs buy)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Partner pages /partners/[slug] with SEO
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Admin portal (leads, premium users, analytics, broadcast inbox)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Automated SEO article generation with DALL-E images
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Partner dashboard (CSV leads, subscription, referrals)
                  </li>
                </ul>
              </Card>

              <Card className="p-6 border-2 hover:border-secondary transition-all">
                <h3 className="text-lg font-semibold mb-4">Deployment</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Hosted on Vercel
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Weekly cron job for SEO content
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Secure Firestore rules
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-secondary mt-1 flex-shrink-0" />
                    Stripe webhooks for subscription + refunds
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Results section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Results</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Partner pages ranked for long-tail searches ('mortgage calculator Newark NJ')",
                "Realtors gained exclusive inbound leads within first 2 weeks",
                "50+ housing programs added across multiple states",
                "Increased partner conversions with referral rewards",
              ].map((result, index) => (
                <Card key={index} className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </div>
                    <p className="text-muted-foreground">{result}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      

      {/* Lessons Learned section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">Lessons Learned</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                "Realtors value lead ownership more than 'features.'",
                "Buyers need trust-building transparency (grants + true costs).",
                "SEO automation is a game changer for local visibility.",
              ].map((lesson, index) => (
                <Card key={index} className="p-6 border-2 hover:border-secondary transition-all">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Lightbulb className="h-4 w-4 text-secondary" />
                  </div>
                  <p className="text-muted-foreground">{lesson}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      

      {/* Next Steps section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Rocket className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Next Steps</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Expand assistance programs nationwide",
                "Launch mobile app version",
                "Integrate AI chat assistant for real-time buyer Q&A",
                "Scale realtor onboarding with referral + partnerships",
              ].map((step, index) => (
                <Card key={index} className="p-4 border-2 hover:border-secondary transition-all flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-secondary-foreground">{index + 1}</span>
                  </div>
                  <p className="text-muted-foreground">{step}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      

      {/* Key UX Decisions section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Lightbulb className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Key UX Decisions</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">Progressive Disclosure</h3>
                <p className="text-sm text-muted-foreground">
                  Reduced cognitive load by revealing complexity only when needed
                </p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">Plain-Language Explanations</h3>
                <p className="text-sm text-muted-foreground">Financial concepts explained in human terms</p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">Trust-First Design</h3>
                <p className="text-sm text-muted-foreground">No forced signup before value is delivered</p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">Mobile-First Layouts</h3>
                <p className="text-sm text-muted-foreground">Designed for real-world usage patterns</p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">System Consistency</h3>
                <p className="text-sm text-muted-foreground">Shared patterns across buyer and realtor experiences</p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <h3 className="font-semibold text-lg mb-3">Intentional Simplicity</h3>
                <p className="text-sm text-muted-foreground">Avoided features that added noise without clarity</p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Outcome & Execution section */}
      <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Rocket className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Outcome & Execution</h2>
            </div>

            <Card className="p-8 border-2 border-secondary/30 bg-secondary/5">
              <p className="text-lg leading-relaxed mb-6">
                Beyond design, I translated UX decisions directly into the live product using AI-assisted workflows in VS
                Code, ensuring:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Design intent matched real interaction behavior</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span>Edge cases were handled early</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <span>UX decisions were validated in production, not just in mockups</span>
                </li>
              </ul>
              <p className="text-lg leading-relaxed mt-6">This closed the gap between design and delivery.</p>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <TrendingUp className="h-8 w-8 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Fully Shipped Product</h3>
                <p className="text-sm text-muted-foreground">
                  A production-ready SaaS platform with clearer decision-making experience for homebuyers
                </p>
              </Card>
              <Card className="p-6 border-2 hover:border-secondary transition-all hover:shadow-lg">
                <TrendingUp className="h-8 w-8 text-secondary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Scalable Foundation</h3>
                <p className="text-sm text-muted-foreground">
                  System designed for realtor acquisition and lead capture without UX debt
                </p>
              </Card>
            </div>

            <Card className="p-6 border-2 bg-muted/50 mt-6">
              <p className="text-muted-foreground">
                While still early-stage, the product demonstrates strong alignment between user needs, business goals, and
                technical execution.
              </p>
            </Card>
          </div>
        </section>
      

      {/* Reflection section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Reflection</h2>
            </div>

            <Card className="p-8 border-2">
              <p className="text-lg leading-relaxed mb-6">
                This project reinforced the value of designing not just screens, but systems that help people make
                confident decisions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If continuing this work in a team environment, I would:
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">-</span>
                  <span>Expand user validation with a broader range of buyer profiles</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">-</span>
                  <span>Collaborate earlier with engineering on performance optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">-</span>
                  <span>Explore deeper personalization for returning users</span>
                </li>
              </ul>
            </Card>
          </div>
        </section>
      

      {/* Next Project CTA section */}
      <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-6">View More Projects</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/projects/why-failed-relationship">
                <Button size="lg" className="group">
                  Next Project
                  <ArrowLeft className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 rotate-180" />
                </Button>
              </Link>
              <Link href="/#projects">
                <Button size="lg" variant="outline">
                  All Projects
                </Button>
              </Link>
            </div>
          </div>
        </section>
      
    </main>
  )
}
