import { useEffect, useState, type FocusEvent, type ReactNode } from "react";

const slides = [
  { image: "kitchen", label: "Kitchen cabinetry", height: 2400 },
  { image: "built-ins", label: "Built-in cabinetry", height: 1067 },
  { image: "reception", label: "Reception millwork", height: 900 },
];

const displayNumber = (index: number) => String(index + 1).padStart(2, "0");

export function HomeSlideshow({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);

  const wantsRotation = playing ?? !prefersReducedMotion;
  const rotating = wantsRotation && !hovered && !focusPaused;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [rotating]);

  function move(offset: number) {
    setPlaying(false);
    setActive((index) => (index + offset + slides.length) % slides.length);
  }

  function pauseOnFocus(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(true);
  }

  function resumeOnBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false);
  }

  return (
    <section
      className="home-hero home-hero--demo"
      aria-labelledby="home-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={pauseOnFocus}
      onBlur={resumeOnBlur}
    >
      <div className="home-hero-media" aria-hidden="true">
        {slides.map(({ image, height }, index) => (
          <img
            key={image}
            className={index === active ? "is-active" : undefined}
            data-scene={image}
            src={`/__demo/${image}-1600.webp`}
            srcSet={`/__demo/${image}-800.webp 800w, /__demo/${image}-1600.webp 1600w`}
            sizes="100vw"
            width={1600}
            height={height}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "low"}
          />
        ))}
      </div>
      {children}
      <div className="home-hero-controls">
        <p className="home-demo-label">Illustrative photography</p>
        <div className="home-carousel-tools" aria-label="Slideshow controls" role="group">
          <button
            type="button"
            aria-label={wantsRotation ? "Pause slideshow" : "Play slideshow"}
            onClick={() => {
              setPlaying(!wantsRotation);
              if (!wantsRotation) {
                setHovered(false);
                setFocusPaused(false);
              }
            }}
          >
            <span aria-hidden="true">{wantsRotation ? "Ⅱ" : "▶"}</span>
          </button>
          <button type="button" aria-label="Previous slide" onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <span className="home-slide-count" aria-live={rotating ? "off" : "polite"}>
            <span aria-hidden="true">{displayNumber(active)} / {displayNumber(slides.length - 1)}</span>
            <span className="sr-only">Slide {active + 1} of {slides.length}, {slides[active].label}</span>
          </span>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
