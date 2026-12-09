
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

import gsap from "gsap";
import { loadSlides } from "../utils/loadSlides";

import "../styles/CaseStudyViewer.css";
import CaseStudyDrawer from "./CaseStudyDrawer";

const VENEX_DECISIONS = [
  {
    id: "sofia",
    index: 9,
    role: "Customer",
    persona: "Sofia Martinez",
    title: "Vendor Search & Filters",
    description: "Find the right vendor, filter results, and successfully make contact.",
    video: "/videos/venex/Sofia_Martinez_Task_Flow.mp4",
  },
  {
    id: "naomi",
    index: 10,
    role: "Vendor",
    persona: "Naomi Brooks",
    title: "Event Discovery & Application",
    description: "Discover event opportunities and successfully submit an application.",
    video: "/videos/venex/Naomi_Brooks_Task_Flow.mp4",
  },
  {
    id: "daniel",
    index: 11,
    role: "Coordinator",
    persona: "Daniel Carter",
    title: "Vendor Approval & Confirmation",
    description: "Review vendors needing attention and confirm a vendor approval.",
    video: "/videos/venex/Daniel_Carter_Task_Flow.mp4",
  },
];

function CoverFlow({ slides, title, projectSlug }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const viewerRef = useRef(null);
  const slideRefs = useRef([]);
  const touchStart = useRef(null);

  const totalSlides = slides.length;

  const [drawerOpen, setDrawerOpen] = useState(false);

  const decisions = projectSlug === "venex"
    ? VENEX_DECISIONS.filter(
        (decision) => decision.index < totalSlides
      )
    : [];

  const activeDecision = decisions.find(
    (decision) => decision.index === activeIndex
  );

  const showDrawer = drawerOpen && Boolean(activeDecision);

  const openDecision = (decision) => {
    setActiveIndex(decision.index);
    setDrawerOpen(true);
  };

  // Navigate between slides.
  const nextSlide = () => {
    setActiveIndex((previous) =>
      Math.min(previous + 1, totalSlides - 1)
    );
  };

  const previousSlide = () => {
    setActiveIndex((previous) =>
      Math.max(previous - 1, 0)
    );
  };

  // Keyboard navigation.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable], .case-study-drawer, video")
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActiveIndex((previous) =>
          Math.min(previous + 1, totalSlides - 1)
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActiveIndex((previous) =>
          Math.max(previous - 1, 0)
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [totalSlides]);

  // GSAP 3D Cover Flow animation.
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      slideRefs.current.forEach((element, index) => {
        if (!element) return;

        const offset = index - activeIndex;
        const distance = Math.abs(offset);
        const isActive = offset === 0;

        gsap.to(element, {
          x: 0,
y: 0,

xPercent: -50 + offset * 55,
yPercent: -50,

          rotationY: isActive
            ? 0
            : offset < 0
              ? 45
              : -45,

          scale: isActive
            ? 1
            : Math.max(0.5, 1 - distance * 0.18),

          autoAlpha:
            distance > 2
              ? 0
              : isActive
                ? 1
                : 0.45,

          zIndex: Math.max(0, 100 - distance),

          pointerEvents:
            distance <= 2 ? "auto" : "none",

          duration: reducedMotion ? 0 : 0.65,
          ease: "power3.out",
          force3D: true,
          overwrite: "auto",
        });
      });
    }, viewerRef);

    return () => context.kill();
  }, [activeIndex, totalSlides]);

  // Track fullscreen state.
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement === viewerRef.current
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  // Fullscreen mode.
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (viewerRef.current?.requestFullscreen) {
        await viewerRef.current.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen unavailable:", error);
    }
  };

  // Mobile swipe navigation.
  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;

    const touchEnd = event.changedTouches[0].clientX;
    const distance = touchStart.current - touchEnd;

    if (distance > 50) nextSlide();
    if (distance < -50) previousSlide();

    touchStart.current = null;
  };

  return (
    <section
      className="case-study-viewer"
      ref={viewerRef}
      aria-label={`${title} case study presentation`}
    >
      {/* Presentation header */}

      <header className="case-study-header">
        <div>
          <span className="case-study-label">
            DESIGN CASE STUDY
          </span>

          <h1>{title}</h1>
        </div>

        <button
          type="button"
          className="case-study-button"
          onClick={toggleFullscreen}
        >
          {isFullscreen
            ? "Exit Fullscreen"
            : "Fullscreen"}
        </button>
      </header>

      {decisions.length > 0 && (
        <section
          className="case-study-decisions"
          aria-label="Key design decisions"
        >
          <h2>Explore Key Design Decisions</h2>

          <div className="case-study-decision-grid">
            {decisions.map((decision) => (
              <button
                key={decision.id}
                type="button"
                className={`case-study-decision-button ${
                  activeIndex === decision.index
                    ? "selected"
                    : ""
                }`}
                aria-pressed={activeIndex === decision.index}
                onClick={() => openDecision(decision)}
              >
                <span>{decision.role}</span>
                <strong>{decision.title}</strong>
                <small>
                  Slide {decision.index + 1}
                  {" \u2192"}
                </small>
              </button>
            ))}
          </div>

          {activeDecision && !showDrawer && (
            <button
              type="button"
              className="case-study-button"
              onClick={() => setDrawerOpen(true)}
            >
              Watch {activeDecision.persona} Task Flow
            </button>
          )}
        </section>
      )}

      <div
        className={`case-study-presentation-grid ${
          showDrawer
            ? "case-study-presentation-grid--open"
            : ""
        }`}
      >

      <div className="case-study-slides-column">

      {/* Animated 3D slide area */}

      <div
        className="coverflow-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide.id}
            ref={(element) => {
              slideRefs.current[index] = element;
            }}
            className={`coverflow-slide ${
              index === activeIndex ? "active" : ""
            }`}
            onClick={() => setActiveIndex(index)}
            tabIndex={index === activeIndex ? 0 : -1}
            aria-label={`Show slide ${index + 1}`}
            aria-hidden={
              Math.abs(index - activeIndex) > 2
            }
          >
            <img
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              loading={
                Math.abs(index - activeIndex) <= 2
                  ? "eager"
                  : "lazy"
              }
            />
          </button>
        ))}
      </div>

        {/* Navigation controls */}

      <div className="case-study-controls">
        <button
          type="button"
          className="case-study-button"
          onClick={previousSlide}
          disabled={activeIndex === 0}
        >
          ← Previous
        </button>

        <div
          className="case-study-counter"
          aria-live="polite"
        >
          {String(activeIndex + 1).padStart(2, "0")}

          <span> / </span>

          {String(totalSlides).padStart(2, "0")}
        </div>

        <button
          type="button"
          className="case-study-button"
          onClick={nextSlide}
          disabled={activeIndex === totalSlides - 1}
        >
          Next →
        </button>
      </div>

      {/* Presentation progress bar */}

      <div
        className="case-study-progress"
        role="progressbar"
        aria-label="Presentation progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(
          ((activeIndex + 1) / totalSlides) * 100
        )}
      >
        <div
          className="case-study-progress-fill"
          style={{
            width: `${
              ((activeIndex + 1) / totalSlides) * 100
            }%`,
          }}
        />
      </div>

      {/* Dynamic thumbnails */}

      <div className="case-study-thumbnails">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide.id}
            className={`case-study-thumbnail ${
              index === activeIndex ? "selected" : ""
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={
              index === activeIndex ? "true" : undefined
            }
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading="lazy"
            />

            <span>
              {String(index + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      <p className="case-study-instructions">
        Use arrow keys, swipe, or select a thumbnail
        to navigate.
      </p>

        </div>

        {showDrawer && (
          <CaseStudyDrawer
            decision={activeDecision}
            onClose={() => setDrawerOpen(false)}
          />
        )}

      </div>

    </section>
  );
}

export default function CaseStudyViewer({
  projectSlug,
  title,
}) {
  const slides = loadSlides(projectSlug);

  if (!slides.length) {
    return (
      <section className="case-study-empty">
        <h2>{title}</h2>
        <p>No case study slides are available yet.</p>
      </section>
    );
  }

  return (
    <CoverFlow
      key={projectSlug}
      projectSlug={projectSlug}
      slides={slides}
      title={title}
    />
  );
}
