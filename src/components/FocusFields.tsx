import { useRef } from "react";
import { Code2, Monitor, Network, Rocket, Sparkles, Terminal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FocusItem {
  title: string;
  desc: string;
  icon: typeof Monitor;
}

const FOCUS_ITEMS: FocusItem[] = [
  {
    title: "Desain Web Responsif",
    desc: "Website yang tampil dan berfungsi baik di semua layar, dari ponsel sampai desktop.",
    icon: Monitor,
  },
  {
    title: "Landing Page",
    desc: "Landing page yang fokus dan menarik untuk produk, portfolio, maupun acara.",
    icon: Rocket,
  },
  {
    title: "Pengembangan Front-End",
    desc: "HTML, CSS, dan JavaScript yang bersih dan mudah dirawat, dengan praktik terbaik masa kini.",
    icon: Code2,
  },
  {
    title: "Jaringan & MikroTik",
    desc: "Konfigurasi dasar jaringan lokal, routing, hotspot, serta perakitan kabel LAN & UTP.",
    icon: Network,
  },
  {
    title: "Dasar Linux & Python",
    desc: "Eksplorasi perintah terminal Linux, manajemen file, dan logika skrip Python pemula.",
    icon: Terminal,
  },
  {
    title: "AI Prompt Engineering",
    desc: "Menyusun prompt yang efektif agar alat AI memberi hasil yang andal dan berguna.",
    icon: Sparkles,
  },
];

export default function FocusFields() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = sectionRef.current;
      if (!container) return;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduce) return;

      // 1. Heading word-by-word slide up (matching Azis split-heading)
      const splitWords = gsap.utils.toArray<HTMLElement>(".svc-sw", container);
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
              trigger: container.querySelector(".svc-header"),
              start: "top 92%",
              end: "top 55%",
              scrub: true,
            },
          }
        );
      }

      const headerMeta = container.querySelectorAll(".svc-header-fade");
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
              trigger: container.querySelector(".svc-header"),
              start: "top 92%",
              end: "top 60%",
              scrub: 1,
            },
          }
        );
      }

      // 2. Cards 3D flip-up entrance, spinning icon pop, and parallax float (exact Azis GSAP logic)
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card", container);
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            y: 160,
            rotateX: 55,
            rotateZ: idx % 2 ? 6 : -6,
            scale: 0.85,
            autoAlpha: 0,
          },
          {
            y: 0,
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              end: "top 62%",
              scrub: 1,
            },
          }
        );

        const iconBox = card.querySelector<HTMLElement>(".svc-icon");
        if (iconBox) {
          gsap.fromTo(
            iconBox,
            { rotate: -180, scale: 0 },
            {
              rotate: 0,
              scale: 1,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "top 60%",
                scrub: 1,
              },
            }
          );
        }

        gsap.to(card, {
          yPercent: idx % 3 === 1 ? -8 : 4,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 60%",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const headingWords = ["Bidang", "yang", "sedang", "saya", "dalami"];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section svc-section"
    >
      <div className="section-container">
        <div className="svc-header">
          <h2
            className="svc-split-heading"
            aria-label="Bidang yang sedang saya dalami"
          >
            {headingWords.map((word, idx) => (
              <span key={word} className="svc-sw-mask" aria-hidden="true">
                <span
                  className={`svc-sw ${idx >= 3 ? "gradient-text" : ""}`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="svc-subtitle svc-header-fade">
            Sebagai mahasiswa semester awal informatika, inilah keahlian yang sedang saya kembangkan, dan saya terbuka untuk kolaborasi kecil sambil belajar.
          </p>
        </div>

        <div className="svc-grid">
          {FOCUS_ITEMS.map(({ title, desc, icon: Icon }) => (
            <article key={title} className="svc-card">
              <div className="svc-icon" aria-hidden="true">
                <Icon />
              </div>
              <h3 className="svc-card-title">{title}</h3>
              <p className="svc-card-desc">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
