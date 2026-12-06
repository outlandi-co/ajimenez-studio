import { useEffect, useRef, useState } from "react"

const viewports = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px"
}

export default function LiveWebsiteModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const [device, setDevice] = useState("desktop")
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === dialog)
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    )

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      )

      if (document.fullscreenElement === dialog) {
        document.exitFullscreen().catch(() => {})
      }

      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousOverflow
    }
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await dialogRef.current.requestFullscreen()
      }
    } catch (error) {
      console.warn("Fullscreen unavailable:", error)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="live-website-modal"
      aria-labelledby="live-website-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="live-website-content">

        <header className="live-website-header">

          <div>
            <span className="live-website-eyebrow">
              LIVE WEBSITE / RESPONSIVE DESIGN
            </span>

            <h2 id="live-website-title">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            className="live-website-close"
            aria-label="Close website preview"
            onClick={onClose}
            autoFocus
          >
            &times;
          </button>

        </header>

        <div className="live-website-toolbar">

          <div
            className="live-website-devices"
            role="group"
            aria-label="Website viewport"
          >
            {Object.keys(viewports).map((mode) => (
              <button
                key={mode}
                type="button"
                className={device === mode ? "active" : ""}
                aria-pressed={device === mode}
                onClick={() => setDevice(mode)}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>

          <div className="live-website-actions">

            {document.fullscreenEnabled && (
              <button
                type="button"
                onClick={toggleFullscreen}
              >
                {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              </button>
            )}

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in New Tab ↗
            </a>

          </div>

        </div>

        <div className="live-website-stage">

          <iframe
            className="live-website-frame"
            src={project.link}
            title={`${project.title} live website preview`}
            style={{ width: viewports[device] }}
            allowFullScreen
          />

        </div>

        <footer className="live-website-footer">
          <span>{new URL(project.link).hostname}</span>
          <span>
            {device === "desktop"
              ? "Desktop viewport"
              : `Up to ${viewports[device]} viewport`}
          </span>
        </footer>

      </div>
    </dialog>
  )
}