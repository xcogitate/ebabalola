"use client"

import { useRef } from "react"
import { ProjectCard } from "@/components/project-card"
import { useScrollFade } from "@/hooks/use-scroll-fade"
import { useTitleScrollFade } from "@/hooks/use-title-scroll-fade"

const projects = [
  {
    title: "Mortgage Easy App",
    description:
      "A SaaS platform helping homebuyers make smarter mortgage decisions and enabling realtors to gain visibility, capture leads, and close deals faster through personalized SEO co-branded pages.",
    tags: ["SaaS", "FinTech", "Lead Generation"],
    image: "/images/product-20mockup.png",
    color: "from-blue-500/20 to-indigo-500/20",
    slug: "mortgage-easy-app",
  },
  {
    title: "Why Failed Relationship",
    description:
      "A relationship intelligence and emotional-healing platform designed to help users understand relationship patterns, avoid repeating trauma cycles, and build healthier connections.",
    tags: ["Wellness", "Mental Health", "Self-Discovery"],
    image: "/images/whyfailedrelationship-20mockup.png",
    color: "from-rose-500/20 to-pink-500/20",
    slug: "why-failed-relationship",
  },
  {
    title: "Shop Black TShirts",
    description:
      "A streetwear brand built to merge luxury aesthetics with raw urban identity, designed for customers who want meaning behind the clothes they wear.",
    tags: ["E-commerce", "Streetwear", "Brand Identity"],
    image: "/images/shopblacktshirts.png",
    color: "from-amber-500/20 to-yellow-500/20",
    slug: "shop-black-tshirts",
  },
]

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const { opacity, translateY } = useScrollFade(sectionRef)
  const { opacity: titleOpacity, translateY: titleTranslateY } = useTitleScrollFade(titleRef)

  return (
    <section
      id="projects"
      className="py-24 px-6"
      ref={sectionRef}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          ref={titleRef}
          className="space-y-4 mb-16 text-center"
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
            transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A selection of my recent work showcasing my design process and problem-solving approach
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
