import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import CaseStudyViewer from "../components/CaseStudyViewer";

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

      <CaseStudyViewer
        projectSlug={slug}
        title={project.title}
      />

    </main>
  );
}