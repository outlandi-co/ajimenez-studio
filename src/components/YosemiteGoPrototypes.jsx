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
    url: "https://www.figma.com/proto/01fRmQnV5vuUSAqx5OVxin/Yosemite-Go-%E2%80%94-Mobile-App?node-id=1-3&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3"
  },
  {
    id: "02",
    title: "Dr. Tam Nguyen",
    role: "Plant Scientist / Beginner Mountain Hiker",
    task: "Plant Discovery Quest",
    description:
      "Discover native plants, select a guided plant quest, follow an observation route, and document plant findings.",
    outcome: "Unlock the Field Explorer badge.",
    url: "https://www.figma.com/proto/01fRmQnV5vuUSAqx5OVxin/Yosemite-Go-%E2%80%94-Mobile-App?node-id=22-364&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=22%3A364"
  },
  {
    id: "03",
    title: "Rod Chambers",
    role: "Military Veteran / Advanced Hiker",
    task: "Trail Safety & Preparation",
    description:
      "Evaluate trail conditions, review weather and elevation, identify potential hazards, and prepare for a safe hiking adventure.",
    outcome: "Complete the hiker safety checklist.",
    url: "https://www.figma.com/proto/01fRmQnV5vuUSAqx5OVxin/Yosemite-Go-%E2%80%94-Mobile-App?node-id=23-9&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=23%3A9"
  }
]

export default function YosemiteGoPrototypes() {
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

            <a
              href={prototype.url}
              target="_blank"
              rel="noopener noreferrer"
              className="venex-prototype-link"
            >
              Launch Figma Prototype
            </a>

          </article>
        ))}

      </div>

    </main>
  )
}