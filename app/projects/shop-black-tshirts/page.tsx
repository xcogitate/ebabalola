"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Target, Users, Lightbulb, Layers, Zap, CheckCircle2, MessageSquare } from "lucide-react"
import Link from "next/link"
import Image from "next/image"


export default function ShopBlackTShirtsPage() {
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
              <Badge variant="secondary">E-commerce</Badge>
              <Badge variant="secondary">Brand Experience</Badge>
              <Badge variant="secondary">Consumer Product</Badge>
            </div>

            <p className="text-sm font-medium text-secondary uppercase tracking-wider">
              Product Designer (End-to-End Ownership)
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-balance">Shop Black TShirts</h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
              An e-commerce brand focused on Black-owned streetwear that emphasizes identity, storytelling, and purpose,
              not just products. Creating an online shopping experience that feels intentional, trustworthy, and
              culturally grounded - while still driving conversion.
            </p>

            <div className="pt-4">
              <a
                href="https://shopblacktshirts.com"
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
            <div className="relative aspect-[16/10] bg-gradient-to-br from-amber-500/10 to-yellow-500/10">
              <Image
                src="/images/shopblacktshirts.png"
                alt="Shop Black TShirts preview"
                fill
                className="object-cover"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* Problem Section */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold">01. Problem</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Many e-commerce streetwear sites struggle with one of two extremes:
            </p>
            <ul className="space-y-3 ml-6">
              <li className="text-muted-foreground">
                <strong className="text-foreground">Heavy storytelling</strong> that hurts clarity and conversion
              </li>
              <li className="text-muted-foreground">
                <strong className="text-foreground">Over-optimized sales flows</strong> that strip away brand identity
              </li>
            </ul>
            <p className="text-lg text-muted-foreground leading-relaxed pt-4">
              For this product, the challenge was specific:
            </p>
            <ul className="space-y-3 ml-6">
              <li className="text-muted-foreground">
                How do you communicate purpose and authenticity without overwhelming users?
              </li>
              <li className="text-muted-foreground">
                How do you encourage purchase without feeling transactional?
              </li>
              <li className="text-muted-foreground">
                How do you design for trust when the brand is still early-stage?
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Goal Section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Lightbulb className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">02. Goal</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Design and ship an e-commerce experience that:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <Card className="p-6 border-l-4 border-l-secondary">
                  <p className="text-foreground">Balances storytelling and usability</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <p className="text-foreground">Builds trust with first-time visitors</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <p className="text-foreground">Makes purchasing feel intentional, not pressured</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <p className="text-foreground">Works cleanly across mobile and desktop</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      

      {/* Role & Scope Section */}
      <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">03. My Role & Scope</h2>
              </div>
              <p className="text-lg font-semibold">I was the sole product designer, responsible for:</p>
              <ul className="space-y-3 ml-6">
                <li className="text-muted-foreground flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <span>UX strategy and information architecture</span>
                </li>
                <li className="text-muted-foreground flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <span>Interaction design and page-level flows</span>
                </li>
                <li className="text-muted-foreground flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <span>Visual hierarchy and content prioritization</span>
                </li>
                <li className="text-muted-foreground flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <span>Responsive design across devices</span>
                </li>
                <li className="text-muted-foreground flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                  <span>
                    Translating UX decisions into a shipped, live product using AI-assisted workflows in VS Code
                  </span>
                </li>
              </ul>
              <Card className="p-6 bg-secondary/5 border-secondary/20 mt-6">
                <p className="text-foreground font-medium">
                  This was treated as a real production commerce product, not a concept.
                </p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Constraints & Considerations Section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Layers className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">04. Key Constraints & Considerations</h2>
              </div>
              <div className="grid gap-4">
                <Card className="p-6">
                  <p className="text-muted-foreground">Brand identity needed to remain central, not secondary</p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground">Users needed clarity on product value quickly</p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground">Checkout flow had to be simple and frictionless</p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground">
                    The experience needed to feel premium without excess visual noise
                  </p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground">Mobile browsing was a primary use case</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      

      {/* Process Section */}
      <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-3xl font-bold">05. Process</h2>

            {/* Stage 1 */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-secondary">1. Understanding Buyer Intent</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Rather than assuming users were ready to buy immediately, I designed for exploration first.
              </p>
              <p className="text-lg font-medium">Key assumptions validated through research and observation:</p>
              <ul className="space-y-3 ml-6">
                <li className="text-muted-foreground">Users want to understand why the brand exists</li>
                <li className="text-muted-foreground">Visual clarity increases trust more than aggressive CTAs</li>
                <li className="text-muted-foreground">Over-designed pages reduce credibility for early brands</li>
              </ul>
            </div>

            {/* Stage 2 */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-secondary">2. Structuring the Product Pages</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Product pages were designed to answer questions in order:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <p className="font-medium text-lg mb-2">1. What is this?</p>
                </Card>
                <Card className="p-6">
                  <p className="font-medium text-lg mb-2">2. Why does it matter?</p>
                </Card>
                <Card className="p-6">
                  <p className="font-medium text-lg mb-2">3. What does it represent?</p>
                </Card>
                <Card className="p-6">
                  <p className="font-medium text-lg mb-2">4. How do I buy it?</p>
                </Card>
              </div>
              <p className="text-lg font-medium pt-4">Design choices included:</p>
              <ul className="space-y-3 ml-6">
                <li className="text-muted-foreground">Clear product imagery hierarchy</li>
                <li className="text-muted-foreground">Short, intentional copy blocks</li>
                <li className="text-muted-foreground">Visual separation between story and action</li>
                <li className="text-muted-foreground">Calm, focused calls to action</li>
              </ul>
            </div>

            {/* Stage 3 */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-secondary">3. Designing the Purchase Flow</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">To reduce friction:</p>
              <ul className="space-y-3 ml-6">
                <li className="text-muted-foreground">Checkout steps were kept minimal</li>
                <li className="text-muted-foreground">Distractions were removed at decision points</li>
                <li className="text-muted-foreground">Users could review details without losing context</li>
              </ul>
              <Card className="p-6 bg-secondary/5 border-secondary/20 mt-6">
                <p className="text-foreground font-medium">The flow supported confidence, not urgency.</p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Key UX Decisions Section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Zap className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">06. Key UX Decisions</h2>
              </div>
              <div className="grid gap-4">
                <Card className="p-6 border-l-4 border-l-secondary">
                  <h3 className="font-semibold text-lg mb-2">Narrative-first layout</h3>
                  <p className="text-muted-foreground">Story precedes sales pressure</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <h3 className="font-semibold text-lg mb-2">Visual restraint</h3>
                  <p className="text-muted-foreground">Design stays out of the way of the product</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <h3 className="font-semibold text-lg mb-2">Trust through clarity</h3>
                  <p className="text-muted-foreground">Simple structure over decorative complexity</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <h3 className="font-semibold text-lg mb-2">Mobile-first decisions</h3>
                  <p className="text-muted-foreground">Designed for scrolling, not clicking</p>
                </Card>
                <Card className="p-6 border-l-4 border-l-secondary">
                  <h3 className="font-semibold text-lg mb-2">Consistency</h3>
                  <p className="text-muted-foreground">Brand tone and layout patterns reused across pages</p>
                </Card>
              </div>
              <p className="text-muted-foreground italic pt-4">
                Features that didn't directly support clarity or trust were intentionally excluded.
              </p>
            </div>
          </div>
        </section>
      

      {/* Execution & Shipping Section */}
      <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">07. Execution & Shipping</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I translated UX decisions directly into the live e-commerce product using AI-assisted workflows in VS
                Code, ensuring:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <p className="text-foreground">Layouts behaved correctly across devices</p>
                </Card>
                <Card className="p-6">
                  <p className="text-foreground">Interaction decisions held up in real usage</p>
                </Card>
                <Card className="p-6">
                  <p className="text-foreground">Design intent remained intact through production</p>
                </Card>
                <Card className="p-6">
                  <p className="text-foreground">Fast iteration while maintaining quality</p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      

      {/* Outcome Section */}
      <section className="px-6 py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">08. Outcome</h2>
              </div>
              <div className="grid gap-4">
                <Card className="p-6 bg-secondary/5">
                  <p className="text-foreground flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <span>A shipped, functional e-commerce experience</span>
                  </p>
                </Card>
                <Card className="p-6 bg-secondary/5">
                  <p className="text-foreground flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <span>A brand-forward shopping flow that doesn't sacrifice usability</span>
                  </p>
                </Card>
                <Card className="p-6 bg-secondary/5">
                  <p className="text-foreground flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <span>A scalable foundation for adding new products and collections</span>
                  </p>
                </Card>
                <Card className="p-6 bg-secondary/5">
                  <p className="text-foreground flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                    <span>Clear alignment between brand story and conversion flow</span>
                  </p>
                </Card>
              </div>
              <Card className="p-6 bg-secondary/10 border-secondary/30 mt-6">
                <p className="text-foreground font-medium text-center">
                  While early-stage, the product successfully balances identity and commerce.
                </p>
              </Card>
            </div>
          </div>
        </section>
      

      {/* Reflection Section */}
      <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold">09. Reflection</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                If continuing this work with a larger team, I would:
              </p>
              <ul className="space-y-3 ml-6">
                <li className="text-muted-foreground">Test variations of storytelling depth across product types</li>
                <li className="text-muted-foreground">Explore richer content modules for returning customers</li>
                <li className="text-muted-foreground">
                  Collaborate with marketing on lifecycle touchpoints beyond checkout
                </li>
              </ul>
              <Card className="p-8 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30 mt-8">
                <p className="text-lg font-medium text-center">
                  This project reinforced the importance of designing commerce experiences that respect both people and
                  purpose.
                </p>
              </Card>
            </div>
          </div>
        </section>
      
    </main>
  )
}
