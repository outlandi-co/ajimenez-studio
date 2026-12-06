import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import CaseStudyViewer from "../components/CaseStudyViewer";

const projects = {
  venex: {
    title: "VENEX",
    category: "UX/UI Design / Mobile Application",
    description:
      "A centralized platform connecting customers, vendors, and event coordinators through streamlined vendor discovery, event opportunities, and event management.",
    prototypeLink: "/work/venex/prototypes",
  },

  "yosemite-go": {
    title: "Yosemite Go",
    category: "UX/UI Design / Gamified Mobile Experience",
    description:
      "A gamified mobile app that helps Yosemite visitors discover trails, complete nature-based challenges, and explore with greater confidence.",
    prototypeLink: "/work/yosemite-go/prototypes",
  },

  "garden-creamery": {
    title: "The Garden Creamery",
    category: "Responsive Web Design / Front-End Development",
    description:
      "A responsive website designed to help customers discover ice cream flavors, explore the brand, and find shop locations through a cohesive digital experience.",
    liveLink: "https://gardencreamery.netlify.app/",
  },
};

const projectKeys = Object.keys(projects);

export default function CaseStudyPage() {
  const { slug } = useParams();

  const project = Object.hasOwn(projects, slug)
    ? projects[slug]
    : null;

  const currentIndex = projectKeys.indexOf(slug);

  useEffect(() => {
    window.scrollTo(0, 0);

    const previousTitle = document.title;

    document.title = project
      ? `${project.title} | Adam Jimenez Studio`
      : "Case Study Not Found | Adam Jimenez Studio";

    return () => {
      document.title = previousTitle;
    };
  }, [slug, project]);

  if (!project) {
    return (
      <main className="case-study-page">
        <div className="case-study-empty">
          <h1>Case Study Not Found</h1>

          <p>The requested project could not be located.</p>

          <Link
            to="/#projects"
            className="case-study-page-link"
          >
            Return to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  const previousProject =
    projectKeys[
      (currentIndex - 1 + projectKeys.length) %
        projectKeys.length
    ];

  const nextProject =
    projectKeys[
      (currentIndex + 1) % projectKeys.length
    ];

  return (
    <main className="case-study-page">

      <nav className="case-study-page-nav">
        <Link
          to="/#projects"
          className="case-study-page-link"
        >
          &larr; Back to Selected Work
        </Link>

        <span className="case-study-page-brand">
          ADAM JIMENEZ STUDIO
        </span>
      </nav>

      <CaseStudyViewer
        projectSlug={slug}
        title={project.title}
      />

      <section className="case-study-details">

        <span className="case-study-label">
          ABOUT THE PROJECT
        </span>

        <h2>{project.title}</h2>

        <p className="case-study-category">
          {project.category}
        </p>

        <p className="case-study-description">
          {project.description}
        </p>

        <div className="case-study-actions">

          {project.prototypeLink && (
            <Link
              to={project.prototypeLink}
              className="case-study-action-button"
            >
              View Interactive Prototypes &rarr;
            </Link>
          )}

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-action-button"
            >
              View Live Website &#8599;
            </a>
          )}

        </div>

      </section>

      <nav
        className="case-study-project-navigation"
        aria-label="Case study navigation"
      >
        <Link
          to={`/case-study/${previousProject}`}
          className="case-study-project-link"
        >
          <span>&larr; PREVIOUS PROJECT</span>

          <strong>
            {projects[previousProject].title}
          </strong>
        </Link>

        <Link
          to={`/case-study/${nextProject}`}
          className="case-study-project-link next"
        >
          <span>NEXT PROJECT &rarr;</span>

          <strong>
            {projects[nextProject].title}
          </strong>
        </Link>
      </nav>

    </main>
  );
}
