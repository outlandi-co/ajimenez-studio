import { useState, useEffect, useRef, useId } from "react"
import { createPortal } from "react-dom"
import "../styles/ProjectExperiences.css"

const FIGMA_FILES = {
  venex: "qbL5NnBJSWcXzFgDKmLmng",
  "yosemite-go": "01fRmQnV5vuUSAqx5OVxin"
}

const experiences = {
  venex: [
    {
      id: "sofia",
      title: "Find a Vendor",
      persona: "Sofia Martinez",
      role: "Customer",
      nodeId: "1-2",
      startNode: "1:2"
    },
    {
      id: "naomi",
      title: "Discover an Event",
      persona: "Naomi Brooks",
      role: "Vendor",
      nodeId: "29-469",
      startNode: "29:469"
    },
    {
      id: "daniel",
      title: "Approve a Vendor",
      persona: "Daniel Carter",
      role: "Event Coordinator",
      nodeId: "37-947",
      startNode: "37:947"
    }
  ],

  "yosemite-go": [
    {
      id: "shirley",
      title: "Beginner Experience",
      persona: "Shirley Baker",
      role: "Beginner Explorer",
      nodeId: "1-3",
      startNode: "1:3"
    },
    {
      id: "tam",
      title: "Scientist Experience",
      persona: "Dr. Tam Nguyen",
      role: "Scientist",
      nodeId: "22-364",
      startNode: "22:364"
    },
    {
      id: "rod",
      title: "Experienced Explorer",
      persona: "Rod Chambers",
      role: "Experienced Hiker",
      nodeId: "23-9",
      startNode: "23:9"
    }
  ]
}

function getPrototypeUrl(projectSlug, experience, embed = true) {
  const params = new URLSearchParams({
    "node-id": experience.nodeId,
    "starting-point-node-id": experience.startNode,
    "page-id": "0:1",
    scaling: "scale-down",
    "content-scaling": "fixed"
  })

  if (embed) {
    params.set("embed-host", "ajimenez-studio")
    params.set("footer", "false")
  }

  const domain = embed
    ? "embed.figma.com"
    : "www.figma.com"

  return `https://${domain}/proto/${FIGMA_FILES[projectSlug]}?${params.toString()}`
}

export default function ProjectExperiences({
  projectSlug,
  projectTitle
}) {
  const [activeExperience, setActiveExperience] = useState(null)

  const dialogRef = useRef(null)
  const titleId = useId()

  const projectExperiences = experiences[projectSlug] || []

  useEffect(() => {
    const dialog = dialogRef.current

    if (!activeExperience || !dialog) return

    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = "hidden"

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousOverflow
    }
  }, [activeExperience])

  const closeExperience = () => {
    setActiveExperience(null)
  }

  if (!projectExperiences.length) return null

  return (
    <div className="project-experiences">

      <h4 className="project-experiences-heading">
        Interactive Experiences
      </h4>

      <div className="project-experiences-list">

        {projectExperiences.map((experience) => (
          <button
            key={experience.id}
            type="button"
            className="project-experience-button"
            onClick={() => setActiveExperience(experience)}
          >
            <span className="project-experience-information">

              <span className="project-experience-title">
                {experience.title}
              </span>

              <span className="project-experience-persona">
                {experience.persona}
              </span>

            </span>

            <span
              className="project-experience-arrow"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </button>
        ))}

      </div>

      {createPortal(
        <dialog
          ref={dialogRef}
          className="project-experience-modal"
          aria-labelledby={titleId}
          onCancel={(event) => {
            event.preventDefault()
            closeExperience()
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeExperience()
            }
          }}
        >

          {activeExperience && (
            <div className="project-experience-modal-content">

              <header className="project-experience-modal-header">

                <div>
                  <span className="project-experience-eyebrow">
                    {projectTitle} / INTERACTIVE EXPERIENCE
                  </span>

                  <h2 id={titleId}>
                    {activeExperience.title}
                  </h2>

                  <p>
                    {activeExperience.persona}
                    {" - "}
                    {activeExperience.role}
                  </p>
                </div>

                <button
                  type="button"
                  className="project-experience-close"
                  onClick={closeExperience}
                  aria-label="Close interactive prototype"
                  autoFocus
                >
                  &times;
                </button>

              </header>

              <div className="project-experience-viewport">

                <iframe
                  key={activeExperience.id}
                  src={getPrototypeUrl(
                    projectSlug,
                    activeExperience
                  )}
                  title={`${projectTitle} - ${activeExperience.title}`}
                  className="project-experience-iframe"
                  allowFullScreen
                />

              </div>

              <footer className="project-experience-modal-footer">

                <span>
                  Interact directly with the prototype.
                </span>

                <a
                  href={getPrototypeUrl(
                    projectSlug,
                    activeExperience,
                    false
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Figma &rarr;
                </a>

              </footer>

            </div>
          )}

        </dialog>,
        document.body
      )}

    </div>
  )
}
