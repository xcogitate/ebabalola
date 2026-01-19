"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Heart,
  Target,
  Users,
  Lightbulb,
  CheckCircle2,
  Search,
  BookOpen,
  ShieldCheck,
  Layers,
  TrendingUp,
  AlertTriangle,
  Rocket,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"


export default function WhyFailedRelationshipProject() {
  const [hoveredWireframe, setHoveredWireframe] = useState<string | null>(null)
  const [hoverTimer, setHoverTimer] = useState<NodeJS.Timeout | null>(null)
  const [closeTimer, setCloseTimer] = useState<NodeJS.Timeout | null>(null)

  const handleWireframeMouseEnter = (imageSrc: string) => {
    if (closeTimer) {
      clearTimeout(closeTimer)
      setCloseTimer(null)
    }

    const timer = setTimeout(() => {
      setHoveredWireframe(imageSrc)
    }, 500)
    setHoverTimer(timer)
  }

  const handleWireframeMouseLeave = () => {
    if (hoverTimer) {
      clearTimeout(hoverTimer)
      setHoverTimer(null)
    }

    const timer = setTimeout(() => {
      setHoveredWireframe(null)
    }, 2000)
    setCloseTimer(timer)
  }

  return (
    <div className="min-h-screen bg-background">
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
              <Badge variant="secondary">Wellness</Badge>
              <Badge variant="secondary">Mental Health</Badge>
              <Badge variant="secondary">Self-Discovery</Badge>
              <Badge variant="secondary">Community</Badge>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-balance">WhyFailedRelationship</h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              A relationship intelligence and emotional-healing platform designed to help users understand relationship
              patterns, avoid repeating trauma cycles, and build healthier connections.
            </p>

            <div className="pt-4">
              <a
                href="https://whyfailedrelationship.com"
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
            <div className="relative aspect-[16/10] bg-gradient-to-br from-rose-500/10 to-pink-500/10">
              <Image
                src="/images/whyfailedrelationship-20mockup.png"
                alt="Why Failed Relationship app preview"
                fill
                className="object-cover"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* 01. Overview */}
      <section className="px-6 py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm font-mono text-secondary">01</span>
            <h2 className="text-3xl md:text-4xl font-bold">Overview</h2>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            WhyFailedRelationship is a relationship intelligence and emotional-healing platform designed to help people
            understand why their past relationships failed, recognize recurring emotional patterns, and avoid repeating
            the same cycles in future relationships.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Rather than offering generic advice, the product focuses on{" "}
            <strong className="text-foreground">self-awareness, reflection, and pattern recognition</strong> - helping
            users move from confusion to clarity.
          </p>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
            {[
              "Deep long-form articles",
              "Playbooks & guides",
              "Community forums",
              "Podcast episodes",
              "Premium content",
              "Store for merch",
            ].map((item, index) => (
              <Card
                key={index}
                className="p-4 border-2 hover:border-secondary transition-all hover:shadow-lg text-center"
              >
                <p className="text-sm font-medium">{item}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Problem Statement */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">02</span>
              <div className="p-3 bg-destructive/10 rounded-xl">
                <Target className="h-6 w-6 text-destructive" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Problem</h2>
            </div>

            <Card className="p-8 border-2 border-destructive/30 bg-destructive/5">
              <h3 className="text-2xl font-bold mb-6 text-destructive">
                People leave failed relationships with unanswered questions
              </h3>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p className="flex items-start gap-3">
                  <span className="text-destructive font-semibold">-</span>
                  <span>What went wrong?</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-destructive font-semibold">-</span>
                  <span>Why does this keep happening to me?</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-destructive font-semibold">-</span>
                  <span>Was it them, me, or the dynamic?</span>
                </p>
              </div>
            </Card>

            <div>
              <h3 className="text-xl font-semibold mb-6">Existing Solutions Fall Short</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Offer surface-level advice",
                  "Shame users or oversimplify emotional pain",
                  "Overwhelm users with content without guidance",
                  "Lack structure for meaningful self-reflection",
                ].map((problem, index) => (
                  <Card
                    key={index}
                    className="p-4 border-2 hover:border-secondary transition-all hover:shadow-lg flex items-start gap-3"
                  >
                    <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{problem}</p>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-secondary/10 border-secondary/30 border-2">
              <p className="text-foreground leading-relaxed">
                As a result, users struggle to turn emotional experiences into <strong>understanding and growth</strong>.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 03. Goal */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">03</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Goal</h2>
            </div>

            <Card className="p-8 border-2 border-secondary/30 bg-secondary/5">
              <h3 className="text-xl font-semibold mb-6">Design a product that:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Helps users reflect without feeling judged",
                  "Turns emotional experiences into clear insights",
                  "Encourages awareness of recurring patterns",
                  "Feels safe, private, and emotionally respectful",
                  "Can scale beyond a single session or insight",
                ].map((goal, index) => (
                  <Card key={index} className="p-4 border-2 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="text-foreground">{goal}</p>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </section>
      

      {/* 04. My Role & Scope */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">04</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">My Role & Scope</h2>
            </div>

            <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
              <p className="text-lg mb-6 text-muted-foreground">
                I was the <strong className="text-foreground">sole product designer</strong>, responsible for:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Problem framing and UX strategy",
                  "Information architecture and interaction design",
                  "Emotional tone, content flow, and user guidance",
                  "Research through competitive and behavioral analysis",
                  "Translating UX decisions directly into a shipped product using AI-assisted workflows",
                ].map((responsibility, index) => (
                  <Card key={index} className="p-4 bg-muted/30 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <p>{responsibility}</p>
                  </Card>
                ))}
              </div>
              <p className="text-foreground font-semibold mt-6">
                I treated this as a real, production consumer product - not a concept or experiment.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 05. Constraints & Considerations */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">05</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Key Constraints & Considerations</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "Emotional Vulnerability",
                  description: "Required careful tone and pacing throughout the experience",
                },
                {
                  title: "Clarity Without Overwhelm",
                  description: "Users needed structure without feeling drowned in information",
                },
                {
                  title: "Trust & Privacy",
                  description: "Essential to engagement - users won't share without feeling safe",
                },
                {
                  title: "Supportive, Not Clinical",
                  description: "The experience had to feel empathetic, not transactional",
                },
                {
                  title: "Structure Without Rigidity",
                  description: "Product needed guidance while allowing personal exploration",
                },
              ].map((constraint, index) => (
                <Card
                  key={index}
                  className="p-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg"
                >
                  <h3 className="font-semibold text-lg mb-2">{constraint.title}</h3>
                  <p className="text-muted-foreground">{constraint.description}</p>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-secondary/10 border-secondary/30 border-2">
              <p className="text-foreground font-medium">
                These constraints shaped every design decision throughout the product development.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 06. Market Research & Competitor Analysis */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">06</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Search className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Market Research & Competitor Analysis</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Target Market</h3>
                <ul className="space-y-3">
                  {[
                    "Men & women aged 18-45",
                    "Recently out of a relationship",
                    "Self-improvement seekers",
                    "People dealing with attachment trauma",
                    "Social media audience interested in healing, psychology, and personal growth",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Key Market Insights</h3>
                <ul className="space-y-3">
                  {[
                    "Relationship content is exploding on TikTok & Instagram (300% YoY growth)",
                    "Users want practical healing steps, not vague motivational quotes",
                    "80% of people experience at least one painful breakup that affects future relationships",
                    "Rising demand for anonymous questions, playbooks, and digital courses",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card className="p-8 border-2 border-secondary/30 bg-secondary/5">
              <h3 className="text-xl font-semibold mb-4">Opportunity Gap</h3>
              <p className="text-muted-foreground mb-4">No platform currently combines:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  "Emotional education",
                  "Practical frameworks",
                  "Story-based healing",
                  "AI conversational support",
                  "Anonymous discussion",
                  "Premium resources",
                ].map((item, index) => (
                  <Badge key={index} variant="outline" className="justify-center py-2">
                    {item}
                  </Badge>
                ))}
              </div>
              <p className="text-foreground font-semibold mt-6 text-center">WhyFailedRelationship fills this gap.</p>
            </Card>
          </div>
        </section>
      

      {/* 07. User Personas */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">07</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">User Personas</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Persona 1 */}
              <Card className="p-6 border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Persona 1</p>
                    <h3 className="font-bold">"The Recovering Heart"</h3>
                  </div>
                </div>
                <p className="text-lg font-semibold mb-4">Sarah, 27</p>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      Recently ended a toxic relationship. Feels lost, confused, emotionally drained. Googles "Why did my
                      relationship fail?" Wants practical tools to heal. Prefers reading + journaling.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary mb-1">Goals</p>
                    <p className="text-muted-foreground">
                      Understand what happened, heal emotionally, avoid repeating mistakes
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-destructive mb-1">Pain Points</p>
                    <p className="text-muted-foreground">Overwhelming noise online, no structure</p>
                  </div>
                </div>
              </Card>

              {/* Persona 2 */}
              <Card className="p-6 border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Search className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Persona 2</p>
                    <h3 className="font-bold">"The Self-Awareness Seeker"</h3>
                  </div>
                </div>
                <p className="text-lg font-semibold mb-4">Marcus, 34</p>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      Wants to understand his patterns. Has repeated the same breakup cycle. Follows psychology pages
                      online. Wants a roadmap.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary mb-1">Goals</p>
                    <p className="text-muted-foreground">Identify blindspots, break patterns, grow emotionally</p>
                  </div>
                  <div>
                    <p className="font-semibold text-destructive mb-1">Pain Points</p>
                    <p className="text-muted-foreground">Content is scattered, no personalized guidance</p>
                  </div>
                </div>
              </Card>

              {/* Persona 3 */}
              <Card className="p-6 border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Persona 3</p>
                    <h3 className="font-bold">"The Anonymous Sharer"</h3>
                  </div>
                </div>
                <p className="text-lg font-semibold mb-4">Timi, 21</p>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">
                      Has questions but doesn't want friends/family to know. Needs a safe space. Wants step-by-step
                      answers.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-secondary mb-1">Goals</p>
                    <p className="text-muted-foreground">Confident, confidential guidance</p>
                  </div>
                  <div>
                    <p className="font-semibold text-destructive mb-1">Pain Points</p>
                    <p className="text-muted-foreground">Fear of judgment</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* 4-Quadrant Empathy Map */}
            <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
              <h3 className="text-xl font-semibold mb-6 text-center">4-Quadrant Empathy Map</h3>
              <div className="relative w-full aspect-[4/3] bg-white rounded-lg overflow-hidden">
                <Image
                  src="/images/empathy-20map.png"
                  alt="WhyFailedRelationship User Empathy Map showing what users say, think, do, and feel"
                  fill
                  className="object-contain p-4"
                />
              </div>
            </Card>
          </div>
        </section>
      

      {/* 08. User Journey Map */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">08</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">User Journey Map</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              This journey map visualizes how users move from awareness to long-term engagement, identifying key
              touchpoints, emotional states, and opportunities for product intervention at each stage.
            </p>

            <Card className="overflow-hidden border-2 bg-white">
              <div className="relative w-full">
                <Image
                  src="/images/user-20journey-20map.png"
                  alt="WhyFailedRelationship User Journey Table showing 7 stages from Problem Awareness to Community & Retention"
                  width={1200}
                  height={600}
                  className="w-full h-auto object-contain"
                />
              </div>
            </Card>
          </div>
        </section>
      

      {/* 09. Process */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">09</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Lightbulb className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Process</h2>
            </div>

            <div className="space-y-8">
              {/* Stage 1 */}
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary font-bold text-lg">1</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Understanding Emotional User Behavior</h3>
                    <p className="text-muted-foreground mb-4">
                      Rather than starting with features, I focused on how people emotionally process failed
                      relationships.
                    </p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 ml-16">
                  {[
                    "Users want understanding, not blame",
                    "Reflection works best when guided gently",
                    "Long content without structure increases disengagement",
                    "Emotional safety is a prerequisite for honesty",
                  ].map((insight, index) => (
                    <Card key={index} className="p-3 bg-muted/30 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                      <p className="text-sm">{insight}</p>
                    </Card>
                  ))}
                </div>
              </Card>

              {/* Stage 2 */}
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary font-bold text-lg">2</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Designing Guided Reflection, Not Advice</h3>
                    <p className="text-muted-foreground mb-4">
                      I intentionally avoided "tips" and "solutions." Instead, the experience was designed as:
                    </p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 ml-16">
                  {[
                    "A sequence of guided prompts",
                    "Clear emotional checkpoints",
                    "Simple language that encourages honesty",
                    "Progression from experience -> insight",
                  ].map((approach, index) => (
                    <Card key={index} className="p-3 bg-muted/30 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                      <p className="text-sm">{approach}</p>
                    </Card>
                  ))}
                </div>
                <p className="text-foreground font-medium mt-4 ml-16">
                  This helped users feel accompanied, not instructed.
                </p>
              </Card>

              {/* Stage 3 */}
              <Card className="p-8 border-2 hover:border-secondary transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary font-bold text-lg">3</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">Structuring Insight Without Overwhelm</h3>
                    <p className="text-muted-foreground mb-4">To prevent emotional fatigue:</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 ml-16">
                  {[
                    "Content was broken into short, focused sections",
                    "Reflections built on each other progressively",
                    "Users could pause without losing context",
                    "Insights were summarized clearly at the end",
                  ].map((method, index) => (
                    <Card key={index} className="p-3 bg-muted/30 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                      <p className="text-sm">{method}</p>
                    </Card>
                  ))}
                </div>
                <p className="text-foreground font-medium mt-4 ml-16">
                  This transformed emotional complexity into something digestible.
                </p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* 10. Key UX Decisions */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">10</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <CheckCircle2 className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Key UX Decisions</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "Empathetic Tone",
                  description: "Language chosen to feel neutral, supportive, and non-judgmental",
                },
                {
                  title: "Progressive Disclosure",
                  description: "Emotional depth introduced gradually",
                },
                {
                  title: "Guided Flow",
                  description: "Users never face a blank screen or open-ended task",
                },
                {
                  title: "Privacy-First Design",
                  description: "No unnecessary exposure or social pressure",
                },
                {
                  title: "Clarity Over Cleverness",
                  description: "Simple UI to keep focus on reflection",
                },
              ].map((decision, index) => (
                <Card
                  key={index}
                  className="p-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg"
                >
                  <h3 className="font-semibold text-lg mb-2 text-secondary">{decision.title}</h3>
                  <p className="text-muted-foreground">{decision.description}</p>
                </Card>
              ))}
            </div>

            <Card className="p-6 bg-secondary/10 border-secondary/30 border-2">
              <p className="text-foreground font-medium">
                I intentionally avoided features that would distract from emotional presence.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 11. Wireframes & Prototyping */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">11</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Layers className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Wireframes & Prototyping</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Low-fidelity sketches were created for Homepage, Article layout, Playbook pages, Store, and forum.
            </p>

            {/* Low-Fidelity Wireframes */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Low-Fidelity Wireframes</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { name: "Homepage", image: "/images/homepage.png" },
                  { name: "Article Layout", image: "/images/article-20page.png" },
                  { name: "Playbook Pages", image: "/images/playbook-20page.png" },
                  { name: "Store", image: "/images/store.png" },
                  { name: "Forum", image: "/images/forum-20community.png" },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="p-4 border-2 hover:border-secondary transition-all duration-300"
                    onMouseEnter={() => handleWireframeMouseEnter(item.image)}
                    onMouseLeave={handleWireframeMouseLeave}
                  >
                    <div className="aspect-[4/3] bg-background rounded-lg mb-3 overflow-hidden relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={`${item.name} wireframe`}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p className="text-sm font-medium text-center">{item.name}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* High-Fidelity Prototypes */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-4">High-Fidelity Prototypes</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Final Homepage Design", src: "/images/homepage.jpeg" },
                  { title: "Article Reading Experience", src: "/images/article-page.jpeg" },
                  { title: "Premium Videos", src: "/images/premium-video.png" },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl cursor-pointer group"
                    onMouseEnter={() => handleWireframeMouseEnter(item.src)}
                    onMouseLeave={handleWireframeMouseLeave}
                  >
                    <div className="relative aspect-[4/3] bg-white">
                      <Image
                        src={item.src || "/placeholder.svg"}
                        alt={item.title}
                        fill
                        className="object-contain transition-all duration-500"
                      />
                    </div>
                    <div className="p-4 bg-background">
                      <h4 className="font-medium text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">High-fidelity prototype</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-secondary/10 border-secondary/30 border-2 mt-8">
              <p className="text-muted-foreground">
                <strong className="text-foreground">Tested with sample users</strong> representing personas to validate
                the design approach and gather feedback before development.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 12. High-Fidelity Prototypes */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">12</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <BookOpen className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">High-Fidelity Prototypes</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              These high-fidelity prototypes showcase the final look and feel, demonstrating a clear, empathetic, and
              well-structured user experience.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Final Homepage Design", src: "/images/homepage.jpeg" },
                { title: "Article Reading Experience", src: "/images/article-page.jpeg" },
                { title: "Premium Videos", src: "/images/premium-video.png" },
              ].map((item, index) => (
                <Card
                  key={index}
                  className="overflow-hidden border-2 hover:border-secondary transition-all duration-500 hover:shadow-xl cursor-pointer group"
                  onMouseEnter={() => handleWireframeMouseEnter(item.src)}
                  onMouseLeave={handleWireframeMouseLeave}
                >
                  <div className="relative aspect-[4/3] bg-white">
                    <Image
                      src={item.src || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-contain transition-all duration-500"
                    />
                  </div>
                  <div className="p-4 bg-background">
                    <h4 className="font-medium text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">High-fidelity prototype</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      

      {/* 13. Execution & Shipping */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">13</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Rocket className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Execution & Shipping</h2>
            </div>

            <Card className="p-8 border-2 border-secondary/30">
              <p className="text-lg text-muted-foreground mb-6">
                I translated UX decisions directly into the live product using{" "}
                <strong className="text-foreground">AI-assisted workflows in VS Code</strong>, ensuring:
              </p>
              <div className="space-y-3">
                {[
                  "Design intent matched real interaction behavior",
                  "Emotional pacing felt right in practice, not just in design",
                  "Edge cases (drop-offs, pauses, restarts) were handled thoughtfully",
                ].map((outcome, index) => (
                  <Card key={index} className="p-4 bg-muted/30 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <p>{outcome}</p>
                  </Card>
                ))}
              </div>
              <p className="text-foreground font-semibold mt-6">
                This allowed fast iteration while maintaining emotional integrity.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 14. Outcome */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">14</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Outcome</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Rocket className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Shipped Product</h3>
                <p className="text-muted-foreground">A shipped, usable product focused on emotional clarity</p>
              </Card>

              <Card className="p-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Guided Experience</h3>
                <p className="text-muted-foreground">Helps users articulate patterns they couldn't previously name</p>
              </Card>

              <Card className="p-6 border-2 hover:border-secondary transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Layers className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Scalable Foundation</h3>
                <p className="text-muted-foreground">
                  Foundation for deeper insight, personalization, and future content
                </p>
              </Card>
            </div>

            <Card className="p-6 bg-secondary/10 border-secondary/30 border-2">
              <p className="text-foreground leading-relaxed">
                While qualitative by nature, early feedback validated the need for{" "}
                <strong>structured, judgment-free reflection</strong>.
              </p>
            </Card>
          </div>
        </section>
      

      {/* 15. Reflection */}
      <section className="px-6 py-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono text-secondary">15</span>
              <div className="p-3 bg-secondary/10 rounded-xl">
                <Lightbulb className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Reflection</h2>
            </div>

            <Card className="p-8 border-2 border-secondary/30">
              <p className="text-lg text-muted-foreground mb-6">
                If continuing this product within a team environment, I would:
              </p>
              <div className="space-y-3">
                {[
                  "Validate flows with a wider range of relationship experiences",
                  "Collaborate with mental health professionals for deeper content alignment",
                  "Explore adaptive paths based on user responses",
                ].map((reflection, index) => (
                  <Card key={index} className="p-4 bg-muted/30 flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    <p>{reflection}</p>
                  </Card>
                ))}
              </div>
              <Card className="p-6 bg-secondary/5 border-secondary/20 border-2 mt-6">
                <p className="text-foreground font-semibold text-center">
                  This project reinforced that good UX is not about visuals - it's about emotional responsibility.
                </p>
              </Card>
            </Card>
          </div>
        </section>
      
    </div>
  )
}
