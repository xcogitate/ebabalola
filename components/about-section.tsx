"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Brain, Target, Sparkles } from "lucide-react"
import { useScrollFade } from "@/hooks/use-scroll-fade"
import { useTitleScrollFade } from "@/hooks/use-title-scroll-fade"

const highlights = [
  {
    icon: Brain,
    title: "End-to-End Product Thinking",
    description:
      "I design experiences from problem definition through interaction design and launch, focusing on clear flows, usability, and real-world behavior.",
  },
  {
    icon: Target,
    title: "Purpose-Driven UX",
    description:
      "I'm interested in building digital products that solve meaningful problems and consider how technology affects people's decisions and experiences.",
  },
  {
    icon: Sparkles,
    title: "Interaction & Motion (Growing Skillset)",
    description:
      "I'm actively developing my interaction and motion design skills using tools like Rive and After Effects to add clarity and feedback to user experiences.",
  },
]

function InteractivePhrase({
  children,
  tooltip,
}: {
  children: React.ReactNode
  tooltip: string
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <span className="relative inline-block">
      <span
        className="cursor-pointer text-secondary font-medium underline decoration-secondary/30 decoration-2 underline-offset-4 transition-all hover:decoration-secondary hover:decoration-wavy"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {children}
      </span>
      {isHovered && (
        <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-3 py-2 rounded-lg whitespace-nowrap z-10 animate-in fade-in slide-in-from-bottom-2 duration-200">
          {tooltip}
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45" />
        </span>
      )}
    </span>
  )
}

function AnimatedCounter() {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const counterRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let current = 0
          const interval = setInterval(() => {
            current++
            setCount(current)
            if (current >= 3) {
              clearInterval(interval)
            }
          }, 150)
        }
      },
      { threshold: 0.5 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <span
      ref={counterRef}
      className="inline-block font-bold text-secondary transition-all duration-300"
      style={{
        transform: count > 0 ? "scale(1.1)" : "scale(1)",
      }}
    >
      {count}
    </span>
  )
}

export function AboutSection() {
  const [introStage, setIntroStage] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { opacity, translateY } = useScrollFade(sectionRef)
  const { opacity: titleOpacity, translateY: titleTranslateY } = useTitleScrollFade(titleRef)

  useEffect(() => {
    const timers = [
      setTimeout(() => setIntroStage(1), 100),
      setTimeout(() => setIntroStage(2), 400),
      setTimeout(() => setIntroStage(3), 800),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section
      id="about"
      className="py-24 px-6 bg-muted/30"
      ref={sectionRef}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2
                ref={titleRef}
                className="text-4xl md:text-5xl font-bold text-balance"
                style={{
                  opacity: titleOpacity,
                  transform: `translateY(${titleTranslateY}px)`,
                  transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
                }}
              >
                About Me
              </h2>

              <p className="text-xl text-foreground font-medium leading-relaxed">
                <span
                  className="inline-block transition-all duration-500"
                  style={{
                    opacity: introStage >= 1 ? 1 : 0,
                    transform: introStage >= 1 ? "translateY(0)" : "translateY(10px)",
                  }}
                >
                  Hi, I'm{" "}
                </span>
                <span
                  className="inline-block transition-all duration-700 font-bold"
                  style={{
                    opacity: introStage >= 2 ? 1 : 0,
                    transform: introStage >= 2 ? "scale(1)" : "scale(0.9)",
                    filter: introStage >= 2 ? "blur(0px)" : "blur(2px)",
                  }}
                >
                  Emmanuel Babalola
                </span>
                <span
                  className="inline-block transition-all duration-500"
                  style={{
                    opacity: introStage >= 3 ? 1 : 0,
                    transform: introStage >= 3 ? "translateY(0)" : "translateY(10px)",
                  }}
                >
                  , a UX/Product Designer based in New Jersey.
                </span>
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                My journey into design didn't begin in a classroom. It started when I tried to build my first product - a
                dating app. I was told that design and development would cost $15K. When I asked, "What if I design it
                myself?" the answer was still $10K.
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                At the time, I thought design was simply drawing screens. But as I started researching, I discovered
                that behind every screen is an entire discipline - one focused on understanding people, behavior, systems,
                and decision-making. That discovery introduced me to{" "}
                <span className="relative inline-block font-semibold text-foreground">
                  UX design
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary origin-left animate-in slide-in-from-left duration-1000 delay-1000" />
                </span>
                .
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                That curiosity led me to take the Google UX Design certification when it first launched. Very quickly, I
                realized UX wasn't just a skill - it aligned with how I naturally think: approaching problems like a{" "}
                <InteractivePhrase tooltip="Strategy, metrics, and execution">founder</InteractivePhrase>, questioning
                assumptions, and caring deeply about{" "}
                <InteractivePhrase tooltip="Ethical design, accessibility, and societal impact">
                  how technology impacts people and society
                </InteractivePhrase>
                .
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                Today, I've independently designed and shipped <AnimatedCounter /> functioning products, owning the work
                end to end - from problem definition and UX strategy to interaction design and production execution using
                AI-assisted development. I focus not only on{" "}
                <span className="text-muted-foreground/80">how products look</span>, but on{" "}
                <span className="font-medium text-foreground animate-pulse-subtle">how they behave</span> and{" "}
                <span className="font-semibold text-secondary">how people feel</span> while using them.
              </p>

              <div className="relative p-4 border-l-4 border-secondary rounded-r-lg overflow-hidden">
                <div className="absolute inset-0 bg-secondary/5 origin-left animate-in slide-in-from-left duration-1000 delay-500" />
                <p className="relative text-base text-foreground font-medium italic leading-relaxed">
                  I'm driven by a simple belief: to build digital products that solve real problems, carry purpose, and
                  leave a positive mark.
                </p>
              </div>

              <p className="text-sm text-muted-foreground font-medium tracking-wide">
                Always learning. Always designing. Always building.
              </p>
            </div>

            <Button size="lg" className="group transition-all hover:scale-105 active:scale-95" asChild>
              <a href="/Emmanuel_Babalola.pdf" download="Emmanuel_Babalola.pdf">
                <Download className="mr-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="space-y-4">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-6 transition-all duration-500 hover:shadow-lg hover:border-secondary hover:-translate-x-2 animate-in fade-in slide-in-from-right-8"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: "backwards",
                }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-secondary/10 rounded-lg">
                      <highlight.icon className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
