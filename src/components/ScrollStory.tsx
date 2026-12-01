import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { GraduationCap, Sparkles, Palette, Network, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ====== EDIT KONTEN DI SINI ====== */
const STORY = {
  title: "Selangkah demi selangkah.",
  before: "Mahasiswa informatika yang sedang mempelajari dunia IT contohnya seperti. ",
  highlight: "Linux, Python, HTML&CSS3, Jaringan",
  after: ". Susah, namun selagi ada usaha dan keinginan untuk terus mencoba, suatu saat pasti akan bisa.",
  bigWord: "MADE",
  bigSub:
    "Aku suka akan hal-hal kecil yang diberikan seseorang tanpa sadar selain itu aku juga suka mengamati seperti para astronom yang suka mengamati rasi bintang yang berubah-ubah",
  avatar: "/assets/profile.jpg",
  topics: 4, // angka di tengah ring
  ringMax: 6,
  ringLabel: "TOPIK",
  skills: [
    { name: "HTML & CSS", note: "Sedang dipelajari · 55%", Icon: Palette },
    { name: "MikroTik", note: "Sedang dipelajari · 40%", Icon: Network },
    { name: "Linux", note: "Sedang dipelajari · 35%", Icon: Terminal },
  ],
  floatA: { title: "Informatika", sub: " Universitas Nusa Mandiri" },
  floatB: { title: "Menjelajahi Jaringan", sub: "Selalu penasaran, walau terkadang bikin pusing wkwk" },
};

const CIRC = 2 * Math.PI * 42;

/* Posisi "istirahat" kartu sebelum melebar (diukur dari video referensi) */
const REST = {
  desktop: { top: "6.3vh", bottom: "8.3vh", left: "7vw", right: "7vw", radius: "clamp(24px,3vw,56px)" },
  mobile: { top: "5vh", bottom: "9vh", left: "4vw", right: "4vw", radius: "28px" },
};
/* Gerakan HP masuk halus tanpa jeda: datang dari bawah dengan perspektif 3D
   lalu tegak dan menyatu langsung dengan tampilan UI di dalamnya */
const PHONE_START = {
  yPercent: 72,
  z: -320,
  rotateX: 46,
  rotateY: -18,
  rotateZ: -6,
  scale: 0.68,
  opacity: 0,
};
const PHONE_END = {
  yPercent: 0,
  z: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  scale: 1,
  opacity: 1,
};

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<SVGCircleElement>(null);
  const count = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (bar.current) gsap.set(bar.current, { strokeDasharray: CIRC, strokeDashoffset: CIRC });

      if (reduce) {
        root.current?.classList.add("is-static");
        if (count.current) count.current.textContent = String(STORY.topics);
        if (bar.current) bar.current.style.strokeDashoffset = String(CIRC * (1 - STORY.topics / STORY.ringMax));
        return;
      }

      // Smooth scroll (Lenis) disambungkan ke ScrollTrigger + GSAP ticker
      const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // matchMedia: animasi dibangun ulang otomatis saat layar berpindah desktop <-> mobile
      const mm = gsap.matchMedia();
      mm.add({ mobile: "(max-width: 820px)", desktop: "(min-width: 821px)" }, (ctx) => {
        const mobile = !!(ctx.conditions as { mobile?: boolean }).mobile;

        // 1) Hero memudar + blur saat di-scroll keluar (hero ada di luar scope komponen ini)
        const hero = document.getElementById("home");
        const heroInner = hero?.querySelector<HTMLElement>(".hero-container");
        if (hero && heroInner) {
          gsap.to(heroInner, {
            opacity: 0, filter: "blur(14px)", scale: 0.95, y: -30, ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom 30%", scrub: true },
          });
        }

        // 2) Satu stage di-pin; semua animasi berurutan tanpa jeda kosong
        const counter = { v: 0 };
        const rest = mobile ? REST.mobile : REST.desktop;
        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            trigger: ".story-stage",
            start: "top top",
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            end: () => "+=" + window.innerHeight * 8.5,
          },
        });

        gsap.set(".story-card", { y: "100vh" });
        gsap.set(".story-phone", {
          transformPerspective: 1400,
          transformOrigin: "50% 65%",
          ...PHONE_START,
        });

        tl
          // A. Kartu naik dari bawah layar langsung melebar penuh tanpa jeda diam
          .to(".story-card", { y: 0, duration: 1.5, ease: "power2.out" }, 0)
          .to(
            ".story-card",
            { top: 0, bottom: 0, left: 0, right: 0, borderRadius: 0, duration: 1.0, ease: "power2.inOut" },
            1.4
          )

          // B. HP langsung meluncur naik dengan perspektif 3D (overlap sebelum kartu selesai melebar, 0 jeda)
          .fromTo(
            ".story-phone",
            PHONE_START,
            { ...PHONE_END, duration: 2.1, ease: "power3.out" },
            1.65
          )

          // C. Isi layar HP menyala bertahap selagi HP menapak tegak
          .fromTo(
            ".story-top, .story-ring",
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            2.6
          )
          .fromTo(
            ".story-row",
            { opacity: 0, y: 18, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, stagger: 0.22, duration: 0.65, ease: "power2.out" },
            3.0
          )
          .to(
            counter,
            {
              v: STORY.topics,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                if (count.current) count.current.textContent = String(Math.round(counter.v));
                if (bar.current) bar.current.style.strokeDashoffset = String(CIRC * (1 - counter.v / STORY.ringMax));
              },
            },
            2.9
          )

          // D. Kartu melayang, teks kiri, dan kata besar kanan masuk beruntun tanpa jeda
          .from(
            ".story-float",
            { opacity: 0, scale: 0.82, y: 30, stagger: 0.28, duration: 0.85, ease: "back.out(1.4)" },
            3.5
          )
          .from(
            ".story-copy",
            mobile
              ? { opacity: 0, y: 40, duration: 0.9, ease: "power3.out" }
              : { opacity: 0, x: -60, duration: 0.9, ease: "power3.out" },
            4.0
          )
          .from(
            ".story-right",
            mobile
              ? { opacity: 0, y: -40, scale: 0.92, duration: 0.95, ease: "power3.out" }
              : { opacity: 0, x: 120, scale: 0.92, duration: 0.95, ease: "power3.out" },
            4.1
          )
          .to({}, { duration: 1.0 }) // jeda singkat agar nyaman dibaca

          // E. Keluar mulus: isi + HP menyusut mundur bersamaan dengan kartu mengecil lalu keluar ke atas
          .to(
            ".story-content",
            { opacity: 0, y: -28, scale: 0.94, duration: 0.85, ease: "power2.in" },
            "exitStart"
          )
          .to(
            ".story-card",
            {
              top: rest.top,
              bottom: rest.bottom,
              left: rest.left,
              right: rest.right,
              borderRadius: rest.radius,
              duration: 0.95,
              ease: "power2.inOut",
            },
            "exitStart+=0.1"
          )
          .to(".story-card", { y: "-108vh", duration: 1.25, ease: "power2.in" }, ">-0.1");

        // 3) Kartu melayang pelan
        gsap.utils.toArray<HTMLElement>(".story-float-in").forEach((el, i) => {
          gsap.to(el, { y: i === 0 ? -6 : 6, duration: 2.2 + i * 0.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
        });
      });

      return () => {
        mm.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        delete (window as unknown as { lenis?: Lenis }).lenis;
      };
    },
    { scope: root }
  );

  return (
    <section className="story" id="story" ref={root} aria-label="Perjalanan belajar">
      <div className="story-stage">
        <div className="story-card">
          <div className="story-content">
            <div className="story-copy">
              <h2>{STORY.title}</h2>
              <p>
                {STORY.before}
                <b>{STORY.highlight}</b>
                {STORY.after}
              </p>
            </div>

            <div className="story-phone">
              <div className="story-notch" />
              <div className="story-screen">
                <div className="story-top">
                  <div>
                    <small>PORTOFOLIO</small>
                    <h3>Perjalananku</h3>
                  </div>
                  <img className="story-av" src={STORY.avatar} alt="Foto profil Mathey" />
                </div>

                <div className="story-ring">
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="story-disk" cx="50" cy="50" r="36" />
                    <circle className="story-tr" cx="50" cy="50" r="42" />
                    <circle className="story-br" ref={bar} cx="50" cy="50" r="42" />
                  </svg>
                  <div className="story-n">
                    <b ref={count}>0</b>
                    <small>{STORY.ringLabel}</small>
                  </div>
                </div>

                <div className="story-rows">
                  {STORY.skills.map((s, i) => (
                    <div className="story-row" key={s.name}>
                      <span className={`story-ic story-ic-${i + 1}`}><s.Icon /></span>
                      <div className="story-row-text">
                        <b>{s.name}</b>
                        <small>{s.note}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="story-home" />

              <div className="story-float story-f1">
                <div className="story-float-in">
                  <span className="story-fic"><GraduationCap /></span>
                  <div><b>{STORY.floatA.title}</b><small>{STORY.floatA.sub}</small></div>
                </div>
              </div>
              <div className="story-float story-f2">
                <div className="story-float-in">
                  <span className="story-fic"><Sparkles /></span>
                  <div><b>{STORY.floatB.title}</b><small>{STORY.floatB.sub}</small></div>
                </div>
              </div>
            </div>

            <div className="story-right">
              <div className="story-big" aria-hidden="true">{STORY.bigWord}</div>
              <p className="story-right-text">{STORY.bigSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
