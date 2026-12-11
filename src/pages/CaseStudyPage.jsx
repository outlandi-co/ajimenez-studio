import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import CaseStudyViewer from "../components/CaseStudyViewer";
import ProjectExperiences from "../components/ProjectExperiences";

const projects = {
  venex: {
    title: "VENEX",
  },

  "yosemite-go": {
    title: "Yosemite Go",
  },

  "garden-creamery": {
    title: "The Garden Creamery",
  },
};

export default function CaseStudyPage() {
  const { slug } = useParams();

  const project = Object.hasOwn(projects, slug)
    ? projects[slug]
    : null;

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

      {/* DIRECT INTERACTIVE EXPERIENCES */}

      {(slug === "venex" || slug === "yosemite-go") && (
        <section
          className="case-study-interactive-experiences"
          aria-label={`${project.title} interactive experiences`}
        >

          <h2>{project.title}</h2>

          <p className="case-study-experience-intro">
            Experience the design firsthand by exploring
            an interactive user task flow, or continue
            below to review the complete design process.
          </p>

          <ProjectExperiences
            projectSlug={slug}
            projectTitle={project.title}
          />

        </section>
      )}

      {/* EXISTING CASE STUDY VIEWER */}

      <CaseStudyViewer
        projectSlug={slug}
        title={project.title}
      />

    </main>
  );
}
