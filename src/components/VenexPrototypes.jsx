import { Link } from "react-router-dom"
import "../styles/VenexPrototypes.css"

const prototypes = [
  {
    id: "01",
    title: "Sofia Martinez",
    role: "Elementary School Teacher",
    description:
      "Discover vendors, filter search results, review vendor details, and successfully send a message to the right vendor for an upcoming event.",
    url: "https://www.figma.com/proto/qbL5NnBJSWcXzFgDKmLmng/VENEX?node-id=1-2&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1"
  },
  {
    id: "02",
    title: "Naomi Brooks",
    role: "Professional Photographer",
    description:
      "Discover event opportunities, filter results, review opportunity details, and successfully submit an application that matches the vendor's services.",
    url: "https://www.figma.com/proto/qbL5NnBJSWcXzFgDKmLmng/VENEX?node-id=29-469&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=29%3A469&show-proto-sidebar=1"
  },
  {
    id: "03",
    title: "Daniel Carter",
    role: "Marketing Coordinator",
    description:
      "Access the event dashboard, review vendors needing attention, evaluate vendor details, and approve a vendor for an upcoming event.",
    url: "https://www.figma.com/proto/qbL5NnBJSWcXzFgDKmLmng/VENEX?node-id=37-947&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A947&show-proto-sidebar=1"
  }
]

export default function VenexPrototypes() {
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
          Explore three interactive Figma prototypes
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

