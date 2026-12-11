
import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import "../styles/VenexPrototypes.css"

// ==========================================
// VENEX INTERACTIVE EXPERIENCES
// ==========================================

const prototypes = [
  {
    id: "01",
    task: "Find a Vendor",
    title: "Sofia Martinez",
    role: "Elementary School Teacher",
    description:
      "Discover vendors, filter search results, review vendor details, and successfully send a message to the right vendor for an upcoming event.",
    prototypeUrl: "https://tinyurl.com/sofiataskflow",
    video: "/videos/venex/Sofia_Martinez_Task_Flow.mp4"
  },
  {
    id: "02",
    task: "Discover an Event",
    title: "Naomi Brooks",
    role: "Professional Photographer",
    description:
      "Discover event opportunities, filter results, review opportunity details, and successfully submit an application that matches the vendor's services.",
    prototypeUrl: "https://tinyurl.com/naomistaskflow",
    video: "/videos/venex/Naomi_Brooks_Task_Flow.mp4"
  },
  {
    id: "03",
    task: "Approve a Vendor",
    title: "Daniel Carter",
    role: "Marketing Coordinator",
    description:
      "Access the event dashboard, review vendors needing attention, evaluate vendor details, and approve a vendor for an upcoming event.",
    prototypeUrl: "https://tinyurl.com/danieltaskflow",
    video: "/videos/venex/Daniel_Carter_Task_Flow.mp4"
  }
]

export default function VenexPrototypes() {

  const [activePrototype, setActivePrototype] = useState(null)
  const dialogRef = useRef(null)
  const videoRef = useRef(null)

  // ==========================================
  // PAGE INITIALIZATION
  // ==========================================

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // ==========================================
  // CINEMATIC VIDEO MODAL
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current
    const video = videoRef.current

    if (!activePrototype || !dialog) return

    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const playbackTimer = setTimeout(() => {
      video?.play().catch(() => {
        // Manual playback remains available
      })
    }, 250)

    return () => {
      clearTimeout(playbackTimer)
      video?.pause()

      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousOverflow
    }
  }, [activePrototype])

  const closeVideo = () => {
    setActivePrototype(null)
  }

  return (
    <main className="venex-prototypes">

      <Link to="/#projects" className="venex-back">
        BACK TO SELECTED WORK
      </Link>

      {/* PROJECT INTRODUCTION */}

      <header className="venex-header">

        <span className="venex-eyebrow">
          SELECTED WORK / UX/UI DESIGN
        </span>

        <h1>VENEX</h1>

        <h2>Connecting Events, Vendors & People</h2>

        <p>
          A centralized platform for discovering,
          connecting, and coordinating event services.
          Experience VENEX from three different user
          perspectives through interactive prototypes
          and recorded task-flow demonstrations.
        </p>

        <Link
          to="/case-study/venex"
          className="venex-case-study-link"
        >
          View Full Case Study &rarr;
        </Link>

      </header>

      {/* INTERACTIVE EXPERIENCES */}

      <section
        className="venex-experience-section"
        aria-labelledby="venex-experience-heading"
      >

        <h2
          id="venex-experience-heading"
          className="venex-experience-heading"
        >
          Explore the Experience
        </h2>

        <p className="venex-experience-intro">
          Choose a task and experience how VENEX
          solves the needs of each user.
        </p>

        <div className="venex-prototype-grid">

          {prototypes.map((prototype) => (
            <article
              className="venex-prototype-card"
              key={prototype.id}
            >

              <span className="venex-prototype-number">
                {prototype.id} / INTERACTIVE EXPERIENCE
              </span>

              <h3>{prototype.task}</h3>

              <div className="venex-persona-name">
                {prototype.title}
              </div>

              <p className="venex-persona-role">
                {prototype.role}
              </p>

              <p className="venex-task-description">
                {prototype.description}
              </p>

              {/* PROTOTYPE ACTIONS */}

              <div className="venex-experience-actions">

                <a
                  href={prototype.prototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venex-launch-button"
                  aria-label={`Launch ${prototype.task} interactive prototype (opens in a new tab)`}
                >
                  Launch Interactive Prototype
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  className="venex-watch-button"
                  onClick={() => setActivePrototype(prototype)}
                >
                  <span aria-hidden="true">▶</span>
                  Watch Task Flow
                </button>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* FULL CASE STUDY */}

      <div className="venex-case-study-footer">

        <span className="venex-eyebrow">
          BEHIND THE EXPERIENCE
        </span>

        <h2>Explore the Design Process</h2>

        <p>
          Discover the research, personas, design decisions,
          and interface development behind VENEX.
        </p>

        <Link
          to="/case-study/venex"
          className="venex-case-study-link"
        >
          View Full Case Study &rarr;
        </Link>

      </div>

      {/* CINEMATIC VIDEO MODAL */}

      <dialog
        ref={dialogRef}
        className="venex-video-modal"
        aria-labelledby="venex-video-title"
        onCancel={(event) => {
          event.preventDefault()
          closeVideo()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeVideo()
          }
        }}
      >

        {activePrototype && (
          <div className="venex-modal-content">

            <div className="venex-modal-header">

              <div>

                <span className="venex-modal-eyebrow">
                  VENEX / USER TASK FLOW
                </span>

                <h2 id="venex-video-title">
                  {activePrototype.task}
                  {" — "}
                  {activePrototype.title}
                </h2>

              </div>

              <button
                type="button"
                className="venex-modal-close"
                onClick={closeVideo}
                aria-label="Close video"
                autoFocus
              >
                &times;
              </button>

            </div>

            <video
              ref={videoRef}
              key={activePrototype.video}
              className="venex-modal-video"
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={`${activePrototype.title} task flow`}
            >

              <source
                src={activePrototype.video}
                type="video/mp4"
              />

              Your browser does not support video playback.

            </video>

          </div>
        )}

      </dialog>

    </main>
  )
}
