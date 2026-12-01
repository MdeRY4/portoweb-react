import { Braces, Clock, Code2, Eye, FileCode, FileSpreadsheet, GitBranch, Laptop, MessageSquare, Network, Palette, Puzzle, Router, ShieldCheck, Smile, Terminal, Users, Zap } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Skills() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const container = root.current;
      if (!container) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const stackCard = container.querySelector<HTMLElement>(".bento-stack");
      const softCard = container.querySelector<HTMLElement>(".bento-soft");

      /* ===== 1) BENTO CARDS 3D TILT ON SCROLL (Azis style with scrub: 1) ===== */
      const cardsToAnimate = [stackCard, softCard].filter(Boolean) as HTMLElement[];
      cardsToAnimate.forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            y: 120,
            scale: 0.9,
            rotateX: 18,
            rotateZ: idx % 2 ? 2 : -2,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateZ: 0,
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
      });

      /* ===== 2) TECH STACK & TEKNIS — Row slide-in & progress fill with scrub: 1 ===== */
      if (stackCard) {
        const rows = gsap.utils.toArray<HTMLElement>(".skill-row", stackCard);
        rows.forEach((row, idx) => {
          const target = Number(row.getAttribute("data-percent") || "0");
          const triggerOpts = {
            trigger: row,
            start: "top 94%",
            end: "top 66%",
            scrub: 1,
          };

          // Slide in alternately from left (-50px) or right (+50px)
          gsap.fromTo(
            row,
            { x: idx % 2 ? 50 : -50, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, ease: "none", scrollTrigger: triggerOpts }
          );

          // Animate bar fill scaleX from 0 to target / 100
          const barFill = row.querySelector<HTMLElement>(".bar-fill");
          if (barFill) {
            gsap.fromTo(
              barFill,
              { scaleX: 0, transformOrigin: "0% 50%" },
              { scaleX: target / 100, ease: "none", scrollTrigger: triggerOpts }
            );
          }

          // Smoothly counter-roll percentage on scroll
          const pctEl = row.querySelector<HTMLElement>(".stack-pct");
          if (pctEl) {
            const counter = { val: 0 };
            gsap.fromTo(
              counter,
              { val: 0 },
              {
                val: target,
                ease: "none",
                scrollTrigger: triggerOpts,
                onUpdate: () => {
                  pctEl.textContent = `${Math.round(counter.val)}%`;
                },
              }
            );
          }
        });

        // Disclaimer subtle entrance
        const disclaimer = stackCard.querySelector<HTMLElement>(".skills-disclaimer");
        if (disclaimer) {
          gsap.fromTo(
            disclaimer,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: disclaimer,
                start: "top 96%",
                end: "top 78%",
                scrub: 1,
              },
            }
          );
        }
      }

      /* ===== 3) SOFT SKILL — Pop-in rotating chips with scrub: 1 ===== */
      if (softCard) {
        const softWrap = softCard.querySelector<HTMLElement>(".soft-wrap");
        const softChips = gsap.utils.toArray<HTMLElement>(".soft-chip", softCard);

        if (softWrap && softChips.length) {
          gsap.fromTo(
            softChips,
            {
              scale: 0,
              rotate: () => gsap.utils.random(-25, 25),
              autoAlpha: 0,
            },
            {
              scale: 1,
              rotate: 0,
              autoAlpha: 1,
              stagger: 0.1,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: softWrap,
                start: "top 92%",
                end: "top 55%",
                scrub: 1,
              },
            }
          );
        }
      }
    },
    { scope: root }
  );

  return (
    <section id="skills" className="section skills-section" ref={root}>
      <div className="section-container">
        <div className="section-header animate-on-scroll" id="skillsHeader">
          <span className="section-tag skills-tag">
            02 Keahlian
          </span>
          {" "}
          <h2 className="section-title skills-wave-title">
            <span className="wave-word">
              <span className="wave-char" style={{ "--i": "0" } as CSSProperties}>
                S
              </span>
              <span className="wave-char" style={{ "--i": "1" } as CSSProperties}>
                k
              </span>
              <span className="wave-char" style={{ "--i": "2" } as CSSProperties}>
                i
              </span>
              <span className="wave-char" style={{ "--i": "3" } as CSSProperties}>
                l
              </span>
              <span className="wave-char" style={{ "--i": "4" } as CSSProperties}>
                l
              </span>
            </span>
            <span className="wave-char wave-space" style={{ "--i": "5" } as CSSProperties}>
              &nbsp;
            </span>
            <span className="wave-word">
              <span className="wave-char" style={{ "--i": "6" } as CSSProperties}>
                d
              </span>
              <span className="wave-char" style={{ "--i": "7" } as CSSProperties}>
                a
              </span>
              <span className="wave-char" style={{ "--i": "8" } as CSSProperties}>
                n
              </span>
            </span>
            <span className="wave-char wave-space" style={{ "--i": "9" } as CSSProperties}>
              &nbsp;
            </span>
            <span className="wave-word">
              <span className="wave-char gradient-text" style={{ "--i": "10" } as CSSProperties}>
                t
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "11" } as CSSProperties}>
                e
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "12" } as CSSProperties}>
                k
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "13" } as CSSProperties}>
                n
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "14" } as CSSProperties}>
                o
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "15" } as CSSProperties}>
                l
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "16" } as CSSProperties}>
                o
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "17" } as CSSProperties}>
                g
              </span>
              <span className="wave-char gradient-text" style={{ "--i": "18" } as CSSProperties}>
                i
              </span>
            </span>
          </h2>
          <div className="section-line skills-line"></div>
          <p className="section-subtitle skills-subtitle">
            Alat dan teknologi yang saya pakai untuk mewujudkan ide.
          </p>
        </div>
        <div className="skills-bento">
          <div className="bento-row-top">
            <div className="bento-card bento-focus">
              <span className="bento-kicker">
                YANG LAGI DIPELAJARI SAAT INI
              </span>
              {" "}
              <h3 className="bento-heading">
                Progres, bukan kesempurnaan.
              </h3>
              <div className="focus-bars">
                <div className="focus-bar-item" data-percent="55">
                  <div className="focus-bar-head">
                    <span className="focus-bar-name">
                      HTML &amp; CSS
                    </span>
                    {" "}
                    <span className="focus-bar-pct">
                      55%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ "--fill": "55%" } as CSSProperties}></div>
                  </div>
                </div>
                <div className="focus-bar-item" data-percent="40">
                  <div className="focus-bar-head">
                    <span className="focus-bar-name">
                      MikroTik
                    </span>
                    {" "}
                    <span className="focus-bar-pct">
                      40%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ "--fill": "40%" } as CSSProperties}></div>
                  </div>
                </div>
                <div className="focus-bar-item" data-percent="35">
                  <div className="focus-bar-head">
                    <span className="focus-bar-name">
                      Linux
                    </span>
                    {" "}
                    <span className="focus-bar-pct">
                      35%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ "--fill": "35%" } as CSSProperties}></div>
                  </div>
                </div>
                <div className="focus-bar-item" data-percent="30">
                  <div className="focus-bar-head">
                    <span className="focus-bar-name">
                      Python
                    </span>
                    {" "}
                    <span className="focus-bar-pct">
                      30%
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ "--fill": "30%" } as CSSProperties}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bento-card bento-terminal">
              <span className="bento-kicker">
                SEKILAS AJA
              </span>
              {" "}
              <div className="bento-term-body">
                <p className="term-cmd">
                  mathey ~ %{" "}
                  <span className="term-highlight">
                    whoami
                  </span>
                </p>
                <p className="term-res">
                  mahasiswa informatika
                </p>
                <p className="term-res">
                  belajar it pelan-pelan
                </p>
                <br />
                <p className="term-meta">
                  status:{" "}
                  <span className="term-ok">
                    lagi belajar
                  </span>
                </p>
                <p className="term-meta">
                  fokus:{" "}
                  <span className="term-accent">
                    linux, python, mikrotik
                  </span>
                </p>
                <p className="term-cmd">
                  <span className="terminal-cursor">
                    _
                  </span>
                </p>
              </div>
            </div>
            <div className="bento-card bento-rings">
              <span className="bento-kicker">
                PROGRES BELAJAR
              </span>
              {" "}
              <div className="rings-stat">
                <span className="rings-big-num">
                  7+
                </span>
                {" "}
                <span className="rings-big-label">
                  alat &amp; teknologi
                </span>
              </div>
              <div className="rings-grid">
                <div className="ring-item" data-percent="55">
                  <svg className="ring-svg" viewBox="0 0 64 64">
                    <circle className="ring-track" cx="32" cy="32" r="26"></circle>
                    <circle className="ring-progress" cx="32" cy="32" r="26"></circle>
                  </svg>
                  {" "}
                  <span className="ring-pct">
                    55%
                  </span>
                  {" "}
                  <span className="ring-label">
                    Web
                  </span>
                </div>
                <div className="ring-item" data-percent="40">
                  <svg className="ring-svg" viewBox="0 0 64 64">
                    <circle className="ring-track" cx="32" cy="32" r="26"></circle>
                    <circle className="ring-progress" cx="32" cy="32" r="26"></circle>
                  </svg>
                  {" "}
                  <span className="ring-pct">
                    40%
                  </span>
                  {" "}
                  <span className="ring-label">
                    MikroTik
                  </span>
                </div>
                <div className="ring-item" data-percent="35">
                  <svg className="ring-svg" viewBox="0 0 64 64">
                    <circle className="ring-track" cx="32" cy="32" r="26"></circle>
                    <circle className="ring-progress" cx="32" cy="32" r="26"></circle>
                  </svg>
                  {" "}
                  <span className="ring-pct">
                    35%
                  </span>
                  {" "}
                  <span className="ring-label">
                    Linux
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="bento-card bento-tech-card">
            <span className="bento-kicker">
              TEKNOLOGI YANG SAYA PAKAI
            </span>
            {" "}
            <div className="tech-tiles-grid">
              <button type="button" className="tech-tile" data-tech="Linux" data-note="Lagi belajar perintah dasar terminal, manajemen file, &amp; sistem operasi.">
                <span className="tech-tile-icon">
                  <Terminal />
                </span>
                {" "}
                <span className="tech-tile-name">
                  Linux
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="Python" data-note="Masih tahap awal belajar logika pemrograman &amp; skrip sederhana kaya if - else - for.">
                <span className="tech-tile-icon">
                  <Code2 />
                </span>
                {" "}
                <span className="tech-tile-name">
                  Python
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="MikroTik" data-note="Belajar routing dasar, hotspot, dan konfigurasi jaringan lokal. Sekarang udah lupa banget sama ini jir wkwk">
                <span className="tech-tile-icon">
                  <Router />
                </span>
                {" "}
                <span className="tech-tile-name">
                  MikroTik
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="HTML5" data-note="Masih mencoba memahami kadang bingung kadang ngerti sama kaya css.">
                <span className="tech-tile-icon">
                  <FileCode />
                </span>
                {" "}
                <span className="tech-tile-name">
                  HTML5
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="CSS3" data-note="Masih nyoba ngulik tipis2 biar lebih responsive, tapi malah bikin bingung hehe.">
                <span className="tech-tile-icon">
                  <Palette />
                </span>
                {" "}
                <span className="tech-tile-name">
                  CSS3
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="JavaScript" data-note="Masih belajar dasar-dasar bangett.">
                <span className="tech-tile-icon">
                  <Braces />
                </span>
                {" "}
                <span className="tech-tile-name">
                  JavaScript
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="Word &amp; Excel" data-note="Terbiasa mengolah data, lagi ngulik shortcutnya juga biar fashand kaya orang-orang.">
                <span className="tech-tile-icon">
                  <FileSpreadsheet />
                </span>
                {" "}
                <span className="tech-tile-name">
                  Word &amp; Excel
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="Jaringan LAN" data-note="Crimping kabel UTP(kadang work kadang aduhai).">
                <span className="tech-tile-icon">
                  <Network />
                </span>
                {" "}
                <span className="tech-tile-name">
                  LAN &amp; UTP
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="Git &amp; GitHub" data-note="Menyimpan progres belajar aku.">
                <span className="tech-tile-icon">
                  <GitBranch />
                </span>
                {" "}
                <span className="tech-tile-name">
                  Git
                </span>
              </button>
              {" "}
              <button type="button" className="tech-tile" data-tech="VS Code" data-note="Editor andalan sehari-hari buat ngoding, selain antigravity.">
                <span className="tech-tile-icon">
                  <Laptop />
                </span>
                {" "}
                <span className="tech-tile-name">
                  VS Code
                </span>
              </button>
            </div>
            <p className="tech-tile-caption" id="techTileCaption"></p>
          </div>
          <div className="bento-row-bottom">
            <div className="bento-card bento-stack">
              <span className="bento-kicker">
                TECH STACK &amp; TEKNIS
              </span>
              {" "}
              <div className="stack-pills-grid">
                <div className="stack-pill skill-row" data-percent="20">
                  <div className="stack-pill-top">
                    <FileCode />
                    <span>
                      HTML5
                    </span>
                    <small className="stack-pct">
                      20%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="20">
                  <div className="stack-pill-top">
                    <Palette />
                    <span>
                      CSS3
                    </span>
                    <small className="stack-pct">
                      20%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="5">
                  <div className="stack-pill-top">
                    <Braces />
                    <span>
                      JavaScript
                    </span>
                    <small className="stack-pct">
                      5%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="50">
                  <div className="stack-pill-top">
                    <Code2 />
                    <span>
                      Python
                    </span>
                    <small className="stack-pct">
                      50%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="35">
                  <div className="stack-pill-top">
                    <Terminal />
                    <span>
                      Linux
                    </span>
                    <small className="stack-pct">
                      35%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="40">
                  <div className="stack-pill-top">
                    <Router />
                    <span>
                      MikroTik
                    </span>
                    <small className="stack-pct">
                      40%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="30">
                  <div className="stack-pill-top">
                    <GitBranch />
                    <span>
                      Git &amp; GitHub
                    </span>
                    <small className="stack-pct">
                      30%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="50">
                  <div className="stack-pill-top">
                    <FileSpreadsheet />
                    <span>
                      Word &amp; Excel
                    </span>
                    <small className="stack-pct">
                      50%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
                <div className="stack-pill skill-row" data-percent="55">
                  <div className="stack-pill-top">
                    <Network />
                    <span>
                      PC &amp; LAN
                    </span>
                    <small className="stack-pct">
                      55%
                    </small>
                  </div>
                  <div className="stack-bar">
                    <div className="stack-fill bar-fill"></div>
                  </div>
                </div>
              </div>
              <p className="skills-disclaimer">
                Persentase menggambarkan progres belajar saat ini, bukan penguasaan profesional. Saya mahasiswa semester awal yang membangun kemampuan ini satu per satu.
              </p>
            </div>
            <div className="bento-card bento-soft">
              <span className="bento-kicker">
                SOFT SKILL
              </span>
              {" "}
              <div className="soft-pills-wrap soft-wrap">
                <span className="soft-pill soft-chip">
                  <Clock />
                  {" "}Manajemen Waktu
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <Eye />
                  {" "}Teliti (Detail-Oriented)
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <Zap />
                  {" "}Cepat Belajar
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <Users />
                  {" "}Kerja Sama Tim
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <MessageSquare />
                  {" "}Komunikasi Efektif
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <Puzzle />
                  {" "}Problem Solving
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <Smile />
                  {" "}Customer Handling
                </span>
                {" "}
                <span className="soft-pill soft-chip">
                  <ShieldCheck />
                  {" "}Disiplin
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
