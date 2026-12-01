import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ExternalLink,
  IdCard,
  Layers,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  stack?: [string, string][];
  href?: string;
  ctaLabel?: string;
  type: "image" | "icon";
  imageSrc?: string;
  isLive?: boolean;
  icon: typeof Activity;
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "nebula",
    title: "Upcoming Mission",
    desc: "Dashboard ini akan aku gunakan nantinya juga sudah membuat proyek lainnya hehe ( stay tune yahhh).",
    tags: [],
    type: "icon",
    icon: Activity,
  },
  {
    id: "portfolio",
    title: "Website Portfolio Pribadi",
    desc: "Situs ini sendiri: situs portofolio yang aku buat dengan tema aurora yang dipadukan dengan rasi bintang pada halaman utama, situs ini dibuat menggunakan GSAP,REACT,HTML & CSS3, situs ini akan terus dikembangkan seiring kemampuan saya bertambah.",
    tags: ["React", "TypeScript", "GSAP", "Lenis"],
    href: "#home",
    ctaLabel: "Lihat dari Awal",
    type: "image",
    imageSrc: "/assets/portfolio-preview.jpg",
    isLive: true,
    icon: IdCard,
  },
  {
    id: "latihan",
    title: "Latihan Web & Jaringan",
    desc: "Kumpulan eksperimen sederhana yang dibuat sambil belajar untuk memahami dari tata letak halaman web, konfigurasi dasar pada MikroTik, serta catatan perintah dasar yang terdapat pada terminal Linux.",
    tags: ["HTML5", "GSAP", "Linux", "MikroTik", "JavaScript"],
    type: "icon",
    icon: Layers,
  },
];

function wrapIndex(index: number, len: number): number {
  return len <= 0 ? 0 : ((index % len) + len) % len;
}

function getCircularOffset(
  index: number,
  active: number,
  len: number,
  loop: boolean
): number {
  const diff = index - active;
  if (!loop || len <= 1) return diff;
  const wrapped = diff > 0 ? diff - len : diff + len;
  return Math.abs(wrapped) < Math.abs(diff) ? wrapped : diff;
}

function useWindowWidth() {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return width;
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const detailInnerRef = useRef<HTMLDivElement>(null);
  const hasInitializedCards = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dragState = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    moved: false,
  });

  const winWidth = useWindowWidth();
  const isMobile = winWidth < 640;

  const total = PROJECTS_DATA.length;
  const maxVisible = 7;
  const maxOffset = Math.max(0, Math.floor(maxVisible / 2));

  const cardWidth = Math.min(540, Math.round(winWidth * 0.78));
  const cardHeight = Math.round(cardWidth * 0.6);
  const overlap = isMobile ? 0.6 : 0.48;
  const spreadDeg = isMobile ? 30 : 44;
  const depthPx = isMobile ? 80 : 140;
  const tiltXDeg = 12;
  const activeLiftPx = 22;
  const activeScale = 1.03;
  const inactiveScale = 0.94;

  const stepX = Math.max(10, Math.round(cardWidth * (1 - overlap)));
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;

  const activeProject = PROJECTS_DATA[activeIndex] ?? PROJECTS_DATA[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev - 1, total));
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => wrapIndex(prev + 1, total));
  }, [total]);

  // 1. ScrollTrigger entrance & exit animations (matching Azis's exact GSAP scrub: 1 setup)
  useGSAP(
    () => {
      const container = sectionRef.current;
      if (!container) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduce) return;

      // Split heading word-by-word slide up
      const splitWords = gsap.utils.toArray<HTMLElement>(".proj-sw", container);
      if (splitWords.length) {
        gsap.fromTo(
          splitWords,
          { yPercent: 115, rotate: 5 },
          {
            yPercent: 0,
            rotate: 0,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: container.querySelector(".proj-header"),
              start: "top 92%",
              end: "top 55%",
              scrub: true,
            },
          }
        );
      }

      const headerMeta = container.querySelectorAll(".proj-header-fade");
      if (headerMeta.length) {
        gsap.fromTo(
          headerMeta,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: container.querySelector(".proj-header"),
              start: "top 92%",
              end: "top 60%",
              scrub: 1,
            },
          }
        );
      }

      // 3D card deck container tilt-rise
      const stackWrap = container.querySelector<HTMLElement>(".stack-wrap");
      if (stackWrap) {
        gsap.fromTo(
          stackWrap,
          { y: 140, scale: 0.8, rotateX: 22, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stackWrap,
              start: "top 98%",
              end: "top 55%",
              scrub: 1,
            },
          }
        );
      }

      // Active project detail block rise
      const detailWrap = container.querySelector<HTMLElement>(".proj-detail");
      if (detailWrap) {
        gsap.fromTo(
          detailWrap,
          { y: 60, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: detailWrap,
              start: "top 98%",
              end: "top 75%",
              scrub: 1,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  // 2. Smooth GSAP spring-like positioning whenever active card or viewport changes
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    PROJECTS_DATA.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      const offset = getCircularOffset(idx, activeIndex, total, true);
      const abs = Math.abs(offset);
      const isActive = offset === 0;

      const targetVars: gsap.TweenVars = {
        x: offset * stepX,
        y: abs * 10 + (isActive ? -activeLiftPx : 0),
        z: -abs * depthPx,
        rotateZ: offset * stepDeg,
        rotateX: isActive ? 0 : tiltXDeg,
        scale: isActive ? activeScale : inactiveScale,
        opacity: abs > maxOffset ? 0 : 1,
        zIndex: 100 - abs,
      };

      if (!hasInitializedCards.current || reduce) {
        gsap.set(el, targetVars);
      } else {
        gsap.to(el, {
          ...targetVars,
          duration: 0.62,
          ease: "back.out(0.85)",
          overwrite: "auto",
        });
      }
    });

    hasInitializedCards.current = true;
  }, [
    activeIndex,
    total,
    stepX,
    stepDeg,
    depthPx,
    maxOffset,
    activeLiftPx,
    activeScale,
    inactiveScale,
    tiltXDeg,
  ]);

  // 3. Smooth fade-up when switching active project details
  useEffect(() => {
    const el = detailInnerRef.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    gsap.fromTo(
      el,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" }
    );
  }, [activeIndex]);

  // 4. Auto-advance every 4200ms (pauses on hover/drag)
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce || isPaused || total <= 1) return;

    const timer = window.setInterval(() => {
      if (!dragState.current.active) {
        goNext();
      }
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, total, goNext]);

  // Pointer drag handlers for active front card
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    isActive: boolean
  ) => {
    if (!isActive) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;

    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);

    dragState.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      moved: false,
    };
    setIsPaused(true);
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>,
    isActive: boolean
  ) => {
    if (!isActive || !dragState.current.active) return;

    const now = performance.now();
    const dt = Math.max(8, now - dragState.current.lastTime);
    const vx = (e.clientX - dragState.current.lastX) / dt; // px/ms

    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;
    dragState.current.velocityX = vx;

    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) {
      dragState.current.moved = true;
    }

    const dampedX = dx * 0.68;
    const tiltZ = Math.max(-14, Math.min(14, dx * 0.032));

    gsap.set(e.currentTarget, {
      x: dampedX,
      y: -activeLiftPx - Math.min(14, Math.abs(dx) * 0.04),
      rotateZ: tiltZ,
    });
  };

  const finishDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    isActive: boolean
  ) => {
    if (!isActive || !dragState.current.active) return;

    const el = e.currentTarget;
    if (el.hasPointerCapture(dragState.current.pointerId)) {
      el.releasePointerCapture(dragState.current.pointerId);
    }

    const dx = e.clientX - dragState.current.startX;
    const vx = dragState.current.velocityX * 1000; // px/s
    const threshold = Math.min(160, cardWidth * 0.22);

    dragState.current.active = false;
    setIsPaused(false);

    if (dx > threshold || vx > 650) {
      goPrev();
    } else if (dx < -threshold || vx < -650) {
      goNext();
    } else {
      gsap.to(el, {
        x: 0,
        y: -activeLiftPx,
        rotateZ: 0,
        duration: 0.48,
        ease: "back.out(1.2)",
        overwrite: "auto",
      });
    }

    // Reset moved flag after click frame
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 60);
  };

  const handleCardClick = (idx: number) => {
    if (dragState.current.moved) return;
    setActiveIndex(idx);
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href?: string
  ) => {
    if (!href || !href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    const w = window as unknown as {
      lenis?: { scrollTo: (t: Element | number, o?: object) => void };
    };
    if (w.lenis) {
      w.lenis.scrollTo(target, { offset: -88, duration: 1.5 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const headingWords = ["Proyek", "pilihan"];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section projects-section proj-showcase-section"
    >
      <div className="section-container">
        <div className="proj-header">
          <span className="section-tag proj-header-fade">03 Proyek</span>
          <h2
            className="proj-split-heading"
            aria-label="Proyek pilihan"
          >
            {headingWords.map((word, idx) => (
              <span key={word} className="proj-sw-mask" aria-hidden="true">
                <span
                  className={`proj-sw ${idx === 1 ? "gradient-text" : ""}`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="proj-subtitle proj-header-fade">
            Saya masih di awal perjalanan dan masih terus belajar setiap harinya (memang sulit, tetapi bukan berarti tidak bisa). Semua proyek di sini dibuat dengan bantuan ai sambil mengasah kemampuan. Geser atau klik kartu untuk melihat proyek lain yang sudah aku buat sebelumnya.
          </p>
        </div>

        <div
          className="stack-wrap"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="proj-deck-stage"
            style={{ height: Math.max(290, cardHeight + 78) }}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Kartu proyek, gunakan tombol panah kiri dan kanan atau geser kartu"
          >
            <div className="proj-glow-top" aria-hidden="true" />
            <div className="proj-glow-bottom" aria-hidden="true" />

            <div className="proj-deck-perspective">
              {PROJECTS_DATA.map((item, idx) => {
                const offset = getCircularOffset(idx, activeIndex, total, true);
                const isActive = offset === 0;
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`proj-deck-card ${isActive ? "is-active" : "is-side"
                      }`}
                    style={{
                      width: cardWidth,
                      height: cardHeight,
                    }}
                    onClick={() => handleCardClick(idx)}
                    onPointerDown={(e) => handlePointerDown(e, isActive)}
                    onPointerMove={(e) => handlePointerMove(e, isActive)}
                    onPointerUp={(e) => finishDrag(e, isActive)}
                    onPointerCancel={(e) => finishDrag(e, isActive)}
                  >
                    <div className="proj-deck-card-inner">
                      {item.type === "image" && item.imageSrc ? (
                        <img
                          src={item.imageSrc}
                          alt={`Tampilan ${item.title}`}
                          className="proj-card-img"
                          draggable={false}
                        />
                      ) : (
                        <div className="proj-icon-cover">
                          <Icon aria-hidden="true" />
                        </div>
                      )}
                      {item.isLive && (
                        <span className="proj-live-badge">
                          <span className="proj-live-dot" aria-hidden="true" />
                          Live
                        </span>
                      )}
                      <div
                        className="proj-card-scrim"
                        aria-hidden="true"
                      />
                      <p className="proj-card-title-overlay">{item.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="proj-dots-bar">
            <div className="proj-dots-list">
              {PROJECTS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`proj-dot-btn ${idx === activeIndex ? "is-active" : ""
                    }`}
                  aria-label={`Lihat ${item.title}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
            {activeProject.href && (
              <a
                href={activeProject.href}
                onClick={(e) => handleAnchorClick(e, activeProject.href)}
                className="proj-dot-ext"
                aria-label={`Buka ${activeProject.title}`}
              >
                <ExternalLink />
              </a>
            )}
          </div>
        </div>

        <div className="proj-detail">
          <div key={activeProject.id} ref={detailInnerRef} className="proj-detail-inner">
            <h3 className="proj-detail-title">{activeProject.title}</h3>
            <p className="proj-detail-desc">{activeProject.desc}</p>

            {activeProject.tags.length > 0 && (
              <div className="proj-detail-tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag} className="proj-detail-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {activeProject.stack && (
              <dl className="proj-spec-grid">
                {activeProject.stack.map(([label, value]) => (
                  <div key={label} className="proj-spec-cell">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {activeProject.href && activeProject.ctaLabel && (
              <a
                href={activeProject.href}
                onClick={(e) => handleAnchorClick(e, activeProject.href)}
                className="proj-cta-btn"
              >
                <span>{activeProject.ctaLabel}</span>
                <ArrowRight />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
