import "../styles/CaseStudyDrawer.css";

export default function CaseStudyDrawer({
  decision,
  onClose,
}) {
  if (!decision) return null;

  return (
    <aside
      className="case-study-drawer"
      aria-label={`${decision.title} prototype`}
    >
      <header className="case-study-drawer-header">
        <div>
          <span className="case-study-drawer-label">
            {decision.embedUrl ? "INTERACTIVE PROTOTYPE" : "TASK FLOW DEMONSTRATION"}
          </span>

          <h2>{decision.title}</h2>

          <p>{decision.persona}</p>
        </div>

        <button
          type="button"
          className="case-study-drawer-close"
          onClick={onClose}
          aria-label="Close prototype viewer"
        >
          &times;
        </button>
      </header>

      <div className="case-study-drawer-content">
        {decision.embedUrl ? (
          <iframe
            key={decision.embedUrl}
            src={decision.embedUrl}
            title={`${decision.title} interactive prototype`}
            className="case-study-drawer-iframe"
            allowFullScreen
          />
        ) : decision.video ? (
          <video
            key={decision.video}
            className="case-study-drawer-video"
            controls
            playsInline
            preload="metadata"
          >
            <source
              src={decision.video}
              type="video/mp4"
            />
          </video>
        ) : (
          <p>Prototype unavailable.</p>
        )}
      </div>

      <footer className="case-study-drawer-footer">
        <p>{decision.description}</p>

        {decision.prototypeUrl && (
          <a
            href={decision.prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Full Prototype ↗
          </a>
        )}
      </footer>
    </aside>
  );
}