import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import "../styles/VenexPrototypes.css"

const prototypes = [
  {
    id: "01",
    title: "Shirley Baker",
    role: "Fitness Instructor / Intermediate Hiker",
    task: "Fitness Quest",
    description:
      "Discover hiking trails, review trail details, begin a fitness challenge, and track hiking progress.",
    outcome: "Unlock the Fitness Explorer badge.",
    video: "/videos/yosemite-go/Shirley_Baker_Task_Flow.mp4"
  },
  {
    id: "02",
    title: "Dr. Tam Nguyen",
    role: "Plant Scientist / Beginner Mountain Hiker",
    task: "Plant Discovery Quest",
    description:
      "Discover native plants, select a guided plant quest, follow an observation route, and document plant findings.",
    outcome: "Unlock the Field Explorer badge.",
    video: "/videos/yosemite-go/Tam_Nguyen_Task_Flow.mp4"
  },
  {
    id: "03",
    title: "Rod Chambers",
    role: "Military Veteran / Advanced Hiker",
    task: "Trail Safety & Preparation",
    description:
      "Evaluate trail conditions, review weather and elevation, identify potential hazards, and prepare for a safe hiking adventure.",
    outcome: "Complete the hiker safety checklist.",
    video: "/videos/yosemite-go/Rod_Chambers_Task_Flow.mp4"
  }
]

export default function YosemiteGoPrototypes() {

  const [activePrototype, setActivePrototype] = useState(null)

  const dialogRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const video = videoRef.current

    if (!activePrototype || !dialog || !video) return

    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    // Quarter-second playback delay
    const playbackTimer = setTimeout(() => {
      video.play().catch(() => {
        // Manual playback remains available
      })
    }, 250)

    return () => {
      clearTimeout(playbackTimer)
      video.pause()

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

      <header className="venex-header">

        <span className="venex-eyebrow">
          SELECTED WORK / UX/UI DESIGN
        </span>

        <h1>Yosemite Go</h1>

        <h2>Explore. Discover. Achieve.</h2>

        <p>
          A gamified mobile app that helps Yosemite
          visitors discover trails, complete nature-based
          challenges, and explore with greater confidence.
        </p>

      </header>

      <div className="venex-prototype-grid">

        {prototypes.map((prototype) => (
          <article
            className="venex-prototype-card"
            key={prototype.id}
          >

            <span className="venex-prototype-number">
              {prototype.id} / USER TASK FLOW
            </span>

            <h3>{prototype.title}</h3>

            <h4 className="venex-prototype-role">
              {prototype.role}
            </h4>

            <p style={{ fontWeight: 600, color: "#fff" }}>
              {prototype.task}
            </p>

            <p>{prototype.description}</p>

            <p style={{ color: "#69dfe9" }}>
              <strong>Outcome:</strong> {prototype.outcome}
            </p>

            <button
              type="button"
              className="venex-watch-button"
              onClick={() => setActivePrototype(prototype)}
            >
              <span aria-hidden="true">▶</span>
              Watch Task Flow
            </button>

          </article>
        ))}

      </div>

      {/* CINEMATIC VIDEO MODAL */}

      <dialog
        ref={dialogRef}
        className="venex-video-modal"
        aria-labelledby="yosemite-video-title"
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
                  YOSEMITE GO / USER TASK FLOW
                </span>

                <h2 id="yosemite-video-title">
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