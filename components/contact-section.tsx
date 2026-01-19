"use client"

import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Dribbble, ExternalLink, Phone } from "lucide-react"
import { useScrollFade } from "@/hooks/use-scroll-fade"
import { useTitleScrollFade } from "@/hooks/use-title-scroll-fade"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "artxcogitate@gmail.com",
    href: "mailto:artxcogitate@gmail.com",
    description: "Drop me an email anytime",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/emmanuel-b",
    href: "https://www.linkedin.com/in/emmanuel-b-42541913a/",
    description: "Let's connect professionally",
  },
  {
    icon: Dribbble,
    label: "Dribbble",
    value: "dribbble.com/xcogitate",
    href: "https://dribbble.com/xcogitate/shots",
    description: "Check out my design work",
  },
]

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const { opacity, translateY } = useScrollFade(sectionRef)
  const { opacity: titleOpacity, translateY: titleTranslateY } = useTitleScrollFade(titleRef)

  return (
    <section
      id="contact"
      className="py-24 px-6"
      ref={sectionRef}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: "transform 0.1s ease-out",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div
          ref={titleRef}
          className="space-y-4 mb-16 text-center"
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
            transition: "opacity 0.3s ease-out, transform 0.3s ease-out",
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Available for work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            I'm currently seeking a full-time Interaction Designer role. If you'd like to connect or learn more about my
            work, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <a key={index} href={method.href} target="_blank" rel="noopener noreferrer" className="block">
              <Card
                className="p-6 h-full transition-all duration-500 hover:shadow-xl hover:border-secondary hover:-translate-y-2 cursor-pointer group animate-in fade-in slide-in-from-bottom-8"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationFillMode: "backwards",
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                      <method.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 group-hover:text-secondary transition-colors">{method.label}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{method.description}</p>
                    <p className="text-sm font-mono break-all">{method.value}</p>
                  </div>
                </div>
              </Card>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" className="group transition-all hover:scale-105 active:scale-95" asChild>
            <a href="tel:9732049735">
              <Phone className="mr-2 h-4 w-4" />
              Call Me
            </a>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-12 border-t border-border text-center text-sm text-muted-foreground">
        <p>(c) 2025 Interaction Designer Portfolio. Designed with care and attention to detail.</p>
      </footer>
    </section>
  )
}
