"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export function Hero() {
  const [showHeading, setShowHeading] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const [startTyping, setStartTyping] = useState(false)
  const [imageVisible, setImageVisible] = useState(true)
  const [typingComplete, setTypingComplete] = useState(false)
  const [scrollOpacity, setScrollOpacity] = useState(1)

  const fullText =
    "I'm a UX designer focused on interaction design. I design and ship user-ready products - thinking through flows, behaviors, and real-world use from concept to launch."

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      // Calculate opacity based on scroll position (fade out over first 60% of viewport height)
      const opacity = Math.max(0, 1 - scrollY / (windowHeight * 0.6))
      setScrollOpacity(opacity)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const headingTimer = setTimeout(() => {
      setShowHeading(true)
    }, 300)

    const typingStartTimer = setTimeout(() => {
      setStartTyping(true)
    }, 1500)

    return () => {
      clearTimeout(headingTimer)
      clearTimeout(typingStartTimer)
    }
  }, [])

  useEffect(() => {
    if (!startTyping) return

    if (displayedText.length < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1))
      }, 60)
      return () => clearTimeout(timer)
    } else {
      setTypingComplete(true)
    }
  }, [startTyping, displayedText, fullText])

  useEffect(() => {
    if (typingComplete) {
      const fadeTimer = setTimeout(() => {
        setImageVisible(false)
      }, 500)

      return () => clearTimeout(fadeTimer)
    }
  }, [typingComplete])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out`}
        style={{
          backgroundImage: `url('/images/my-20image.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          opacity: (imageVisible ? 0.6 : 0.08) * scrollOpacity,
        }}
      />
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
          imageVisible ? "opacity-50" : "opacity-100"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, hsl(var(--background) / 0.5), hsl(var(--background) / 0.8), hsl(var(--background)))",
        }}
      />

      <div
        className="relative z-10 max-w-4xl mx-auto text-center space-y-8"
        style={{
          opacity: scrollOpacity,
          transform: `translateY(${(1 - scrollOpacity) * -30}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-wider text-muted-foreground font-medium animate-in fade-in duration-700">
            Interaction Designer
          </p>

          <h1
            className={`text-5xl md:text-7xl font-bold text-balance leading-tight transition-all duration-1000 ease-out ${
              showHeading ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-50 blur-sm"
            }`}
            style={{
              transformOrigin: "center center",
            }}
          >
            Emmanuel Babalola
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance h-[84px] md:h-[56px]">
            {displayedText}
            <span
              className={`inline-block w-0.5 h-5 bg-primary ml-1 ${
                displayedText.length < fullText.length ? "animate-pulse" : "opacity-0"
              }`}
            />
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mt-16 transition-all duration-700 ${
            displayedText.length > 50 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link href="#projects">
            <Button size="lg" className="group transition-all hover:scale-105 active:scale-95">
              View My Work
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="#contact">
            <Button
              size="lg"
              variant="outline"
              className="group transition-all hover:scale-105 active:scale-95 bg-transparent"
            >
              Get In Touch
              <Download className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
            </Button>
          </Link>
        </div>

        <div
          className={`pt-16 transition-opacity duration-700 ${
            displayedText.length === fullText.length ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            onClick={() => {
              const projectsSection = document.getElementById("projects")
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            }}
            className="animate-bounce cursor-pointer hover:scale-110 transition-transform duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full p-2"
            aria-label="Scroll to projects"
          >
            <svg
              className="w-6 h-6 mx-auto text-muted-foreground hover:text-foreground transition-colors duration-300"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
