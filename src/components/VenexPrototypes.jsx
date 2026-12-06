import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import "../styles/VenexPrototypes.css"

const prototypes = [
  {
    id: "01",
    title: "Sofia Martinez",
    role: "Elementary School Teacher",
    description:
      "Discover vendors, filter search results, review vendor details, and successfully send a message to the right vendor for an upcoming event.",
    video: "/videos/venex/Sofia_Martinez_Task_Flow.mp4"
  },
  {
    id: "02",
    title: "Naomi Brooks",
    role: "Professional Photographer",
    description:
      "Discover event opportunities, filter results, review opportunity details, and successfully submit an application that matches the vendor's services.",
    video: "/videos/venex/Naomi_Brooks_Task_Flow.mp4"
  },
  {
    id: "03",
    title: "Daniel Carter",
    role: "Marketing Coordinator",
    description:
      "Access the event dashboard, review vendors needing attention, evaluate vendor details, and approve a vendor for an upcoming event.",
    video: "/videos/venex/Daniel_Carter_Task_Flow.mp4"
  }
]

export default function VenexPrototypes() {

  const [activePrototype, setActivePrototype] = useState(null)
  const dialogRef = useRef(null)
  const videoRef = useRef(null)

useEffect(() => {
  const dialog = dialogRef.current

  if (!activePrototype || !dialog) return

  dialog.showModal()

  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = "hidden"

  // Wait 250 milliseconds before playing
  const playbackTimer = setTimeout(() => {
    videoRef.current?.play().catch(() => {
      // Manual playback remains available
    })
  }, 250)

  return () => {
    clearTimeout(playbackTimer)
    videoRef.current?.pause()
    dialog.close()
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

        <h1>VENEX</h1>

        <h2>Connecting Events, Vendors & People</h2>

        <p>
          A centralized platform for discovering,
          connecting, and coordinating event services.
          Explore three prototype task flow demonstrations
          designed around the needs of customers,
          vendors, and event coordinators.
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

            <p>{prototype.description}</p>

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