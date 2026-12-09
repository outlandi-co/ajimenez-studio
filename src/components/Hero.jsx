import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        [
          "h1",
          "h2",
          ".tagline",
          ".hero-description",
          ".button"
        ],
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.18,
          ease: "power3.out",
          clearProps: "transform"
        }
      )
    }, heroRef)

    return () => context.revert()
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <h1>Adam Jimenez</h1>

      <h2>Creative Technologist</h2>

      <p className="tagline">
        From Ideation to Creation
      </p>

      <p className="hero-description">
        I combine interaction design, visual storytelling,
        and front-end development to simplify complex workflows,
        improve information discovery, and create intuitive,
        responsive digital experiences that help people make
        informed decisions.
      </p>

      <a href="#projects" className="button">
        View Work
      </a>
    </section>
  )
}