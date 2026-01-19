"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface ProjectCardProps {
  project: {
    title: string
    description: string
    tags: string[]
    image: string
    color: string
    slug: string
  }
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full">
      <Card
        className="group cursor-pointer overflow-hidden border-2 transition-all duration-500 hover:shadow-2xl hover:border-secondary hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-8 h-full flex flex-col"
        style={{
          animationDelay: `${index * 150}ms`,
          animationFillMode: "backwards",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted to-background">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50`} />
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div
            className={`absolute top-4 right-4 p-2 bg-background/90 backdrop-blur-sm rounded-full transition-all duration-300 ${
              isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            }`}
          >
            <ArrowUpRight className="h-5 w-5 text-foreground" />
          </div>
        </div>

        <div className="p-6 space-y-4 flex-1 flex flex-col">
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary transition-colors">{project.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag, tagIndex) => (
              <Badge
                key={tagIndex}
                variant="secondary"
                className="transition-all duration-300 hover:bg-secondary hover:text-secondary-foreground hover:scale-105"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  )
}
