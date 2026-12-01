import { ArrowRight, Code2, Coffee, GraduationCap, Router, Sparkles, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge animate-on-scroll">
            <span className="badge-dot"></span>
            {" "}
            <span className="badge-text">
              Dibuat dibantu dengan &middot; AI
            </span>
          </div>
          <h1 className="hero-title animate-on-scroll">
            <span className="hero-greeting">
              Halo semua, aku
            </span>
            {" "}
            <span className="hero-name">
              <span className="hero-name-highlight">
                Mathey.
              </span>
            </span>
            {" "}
            <span className="hero-tagline">
              Pemula yang sedang mempelajari dunia digital.
            </span>
          </h1>
          <p className="hero-description animate-on-scroll">
            Mahasiswa informatika yang sedang mempelajari dunia IT seperti Linux, Python, Java, CSS3, dan HTML. Susah namun selagi ada usaha, pelan-pelan namun pasti. Suka akan hal-hal kecil yang tanpa disadari bagai bintang di langit.
          </p>
          <div className="hero-now animate-on-scroll">
            <span className="now-label">
              sekarang:
            </span>
            {" "}
            <span className="now-pill">
              <span className="now-typing" id="heroNowTyping">
                Lagi menjelajahi antariksa
              </span>
              {" "}
              <span className="now-cursor">
                |
              </span>
            </span>
          </div>
          <div className="hero-buttons animate-on-scroll">
            <a href="#contact" className="btn btn-primary">
              <span>
                Ngobrol yuk
              </span>
              {" "}
              <ArrowRight />
              {" "}
              <div className="btn-glow"></div>
            </a>
            {" "}
            <a href="#about" className="btn btn-secondary">
              <Sparkles />
              {" "}
              <span>
                Kenalan dulu
              </span>
            </a>
          </div>
          <div className="hero-tags animate-on-scroll">
            <span className="hero-tag-chip">
              <GraduationCap />
              {" "}Informatika
            </span>
            {" "}
            <span className="hero-tag-chip">
              <Terminal />
              {" "}Linux (dikit)
            </span>
            {" "}
            <span className="hero-tag-chip">
              <Code2 />
              {" "}Python (dikit)
            </span>
            {" "}
            <span className="hero-tag-chip">
              <Router />
              {" "}Jaringan (Dikit)
            </span>
            {" "}
            <span className="hero-tag-chip">
              <Coffee />
              {" "}Penikmat Kopi
            </span>
          </div>
        </div>
        <div className="hero-visual animate-on-scroll">
          <div className="astronaut-wrapper">
            <div className="orbit-ring orbit-ring-1">
              <div className="planet planet-1"></div>
            </div>
            <div className="orbit-ring orbit-ring-2">
              <div className="planet planet-2"></div>
            </div>
            <div className="orbit-ring orbit-ring-3">
              <div className="planet planet-3"></div>
            </div>
            <div className="hero-avatar">
              <div className="avatar-glow"></div>
              <div className="avatar-inner">
                <svg className="aries-emblem" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rasi Bintang Aries">
                  <defs>
                    <linearGradient id="ariesCosmicFill" x1="25" y1="20" x2="195" y2="198" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#04213e"></stop>
                      <stop offset="45%" stopColor="#0b4f6c"></stop>
                      <stop offset="80%" stopColor="#0d9488"></stop>
                      <stop offset="100%" stopColor="#062844"></stop>
                    </linearGradient>
                    <radialGradient id="ariesGlowCore" cx="50%" cy="42%" r="48%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55"></stop>
                      <stop offset="55%" stopColor="#14b8a6" stopOpacity="0.22"></stop>
                      <stop offset="100%" stopColor="#020b18" stopOpacity="0"></stop>
                    </radialGradient>
                    <linearGradient id="ariesStroke" x1="20" y1="25" x2="200" y2="195" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#67e8f9"></stop>
                      <stop offset="50%" stopColor="#a7f3d0"></stop>
                      <stop offset="100%" stopColor="#fde68a"></stop>
                    </linearGradient>
                    <path id="ariesBodyPath" d="M110 64 C103 44 82 28 58 30 C32 32 18 56 22 86 C25 108 38 124 56 128 C62 129 66 124 62 118 C52 108 46 94 49 78 C52 62 66 54 80 58 C88 60 94 67 96 75 C84 74 70 76 58 83 C52 87 54 96 63 98 C70 100 78 99 84 96 C82 106 84 117 88 126 C81 142 78 158 82 171 C86 179 91 182 95 186 C100 191 105 196 110 202 C115 196 120 191 125 186 C129 182 134 179 138 171 C142 158 139 142 132 126 C136 117 138 106 136 96 C142 99 150 100 157 98 C166 96 168 87 162 83 C150 76 136 74 124 75 C126 67 132 60 140 58 C154 54 168 62 171 78 C174 94 168 108 158 118 C154 124 158 129 164 128 C182 124 195 108 198 86 C202 56 188 32 162 30 C138 28 117 44 110 64 Z"></path>
                    <clipPath id="ariesClip">
                      <use href="#ariesBodyPath"></use>
                    </clipPath>
                  </defs>
                  <g className="aries-constellation-web" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1">
                    <path d="M74 30 L92 17 L110 26 L128 17 L146 30 M92 17 L110 11 L128 17"></path>
                    <path d="M32 102 L16 118 L34 134 L20 152 L44 150 L62 174 L46 186 M34 134 L54 142 L78 158 M62 174 L84 182"></path>
                    <path d="M188 102 L204 118 L186 134 L200 152 L176 150 L158 174 L174 186 M186 134 L166 142 L142 158 M158 174 L136 182"></path>
                    <g fill="#67e8f9" stroke="none">
                      <circle cx="92" cy="17" r="2.1"></circle>
                      <circle cx="110" cy="11" r="1.7"></circle>
                      <circle cx="128" cy="17" r="2.1"></circle>
                      <circle cx="16" cy="118" r="2"></circle>
                      <circle cx="34" cy="134" r="2.3"></circle>
                      <circle cx="20" cy="152" r="1.6"></circle>
                      <circle cx="44" cy="150" r="1.9"></circle>
                      <circle cx="62" cy="174" r="2.2"></circle>
                      <circle cx="46" cy="186" r="1.5"></circle>
                      <circle cx="204" cy="118" r="2"></circle>
                      <circle cx="186" cy="134" r="2.3"></circle>
                      <circle cx="200" cy="152" r="1.6"></circle>
                      <circle cx="176" cy="150" r="1.9"></circle>
                      <circle cx="158" cy="174" r="2.2"></circle>
                      <circle cx="174" cy="186" r="1.5"></circle>
                    </g>
                  </g>
                  <use href="#ariesBodyPath" fill="url(#ariesCosmicFill)"></use>
                  <use href="#ariesBodyPath" fill="url(#ariesGlowCore)"></use>
                  <g clipPath="url(#ariesClip)">
                    <circle cx="62" cy="44" r="18" fill="#22d3ee" fillOpacity="0.22"></circle>
                    <circle cx="158" cy="44" r="18" fill="#34d399" fillOpacity="0.20"></circle>
                    <circle cx="110" cy="96" r="22" fill="#22d3ee" fillOpacity="0.26"></circle>
                    <path d="M36 62 L66 42 L98 66 L110 92 L122 66 L154 42 L184 62 M98 66 L122 66 M110 92 L95 126 L110 156 L125 126 L110 92 M110 156 L110 190" stroke="#bae6fd" strokeOpacity="0.42" strokeWidth="0.85"></path>
                    <g fill="#ffffff">
                      <circle cx="42" cy="54" r="1.2" opacity="0.85"></circle>
                      <circle cx="66" cy="42" r="1.8" opacity="0.95"></circle>
                      <circle cx="154" cy="42" r="1.8" opacity="0.95"></circle>
                      <circle cx="178" cy="54" r="1.2" opacity="0.85"></circle>
                      <circle cx="110" cy="92" r="2" fill="#a7f3d0"></circle>
                      <circle cx="110" cy="156" r="1.6" fill="#fde68a"></circle>
                      <circle cx="96" cy="168" r="1.1" opacity="0.75"></circle>
                      <circle cx="124" cy="168" r="1.1" opacity="0.75"></circle>
                      <circle cx="32" cy="94" r="1.3" opacity="0.8"></circle>
                      <circle cx="188" cy="94" r="1.3" opacity="0.8"></circle>
                    </g>
                  </g>
                  <use href="#ariesBodyPath" stroke="url(#ariesStroke)" strokeWidth="1.65" strokeLinejoin="round"></use>
                  <g stroke="#a5f3fc" strokeOpacity="0.82" strokeWidth="1.15" strokeLinecap="round">
                    <path d="M90 42 C82 47 78 52 78 58"></path>
                    <path d="M72 32 C66 40 65 48 67 55"></path>
                    <path d="M51 31 C49 41 51 49 56 56"></path>
                    <path d="M31 44 C35 52 41 58 49 62"></path>
                    <path d="M22 66 C30 70 38 73 47 74"></path>
                    <path d="M23 90 C32 90 40 90 48 88"></path>
                    <path d="M33 111 C40 107 46 104 51 99"></path>
                    <path d="M130 42 C138 47 142 52 142 58"></path>
                    <path d="M148 32 C154 40 155 48 153 55"></path>
                    <path d="M169 31 C171 41 169 49 164 56"></path>
                    <path d="M189 44 C185 52 179 58 171 62"></path>
                    <path d="M198 66 C190 70 182 73 173 74"></path>
                    <path d="M197 90 C188 90 180 90 172 88"></path>
                    <path d="M187 111 C180 107 174 104 169 99"></path>
                    <path d="M62 86 C69 83 76 83 82 86"></path>
                    <path d="M158 86 C151 83 144 83 138 86"></path>
                    <path d="M88 91 L99 95 L90 98 Z" fill="#cffafe" fillOpacity="0.75"></path>
                    <path d="M132 91 L121 95 L130 98 Z" fill="#cffafe" fillOpacity="0.75"></path>
                    <path d="M101 102 C102 113 102 122 97 130"></path>
                    <path d="M119 102 C118 113 118 122 123 130"></path>
                    <path d="M95 134 C99 141 106 144 110 144 C114 144 121 141 125 134"></path>
                    <path d="M103 136 C106 138 109 138 110 135 C111 138 114 138 117 136"></path>
                  </g>
                  <g className="aries-star-flares" fill="#ffffff">
                    <path className="aries-flare" d="M66 36 L67.6 40.4 L72 42 L67.6 43.6 L66 48 L64.4 43.6 L60 42 L64.4 40.4 Z"></path>
                    <path className="aries-flare" d="M154 36 L155.6 40.4 L160 42 L155.6 43.6 L154 48 L152.4 43.6 L148 42 L152.4 40.4 Z"></path>
                    <path className="aries-flare" d="M110 71 L111.4 74.6 L115 76 L111.4 77.4 L110 81 L108.6 77.4 L105 76 L108.6 74.6 Z" fill="#a7f3d0"></path>
                    <path className="aries-flare" d="M110 151 L111.2 154.8 L115 156 L111.2 157.2 L110 161 L108.8 157.2 L105 156 L108.8 154.8 Z" fill="#fde68a"></path>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        {" "}
        <span>
          Scroll untuk menjelajahi rasi bintang
        </span>
      </div>
      <div className="cosmic-ribbons" aria-hidden="true">
        <div className="ribbon ribbon-dark">
          <div className="ribbon-track ribbon-track-left">
            <div className="ribbon-group">
              <span className="ribbon-item">
                PYTHON
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 17L18 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="7" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                HTML &amp; CSS
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L33 17L49 11L21 5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="12" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="11" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                LINUX
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M4 6L17 16L29 8L41 18L52 7" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="4" cy="6" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="17" cy="16" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="29" cy="8" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="41" cy="18" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="52" cy="7" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KOPI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M8 18L20 11L35 6L48 14L35 19L20 11" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="8" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="11" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="6" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="48" cy="14" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                JAVASCRIPT
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 14L19 6L31 12L46 5L51 17" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="14" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="6" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="31" cy="12" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="46" cy="5" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="17" r="1.8" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                CLOUD
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 16L18 8L33 17L47 8" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="8" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="8" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KEAHLIAN
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 9L22 18L36 6L50 15" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="7" cy="9" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="22" cy="18" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="36" cy="6" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="15" r="2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PYTHON
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 17L18 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="7" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                HTML &amp; CSS
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L33 17L49 11L21 5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="12" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="11" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                LINUX
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M4 6L17 16L29 8L41 18L52 7" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="4" cy="6" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="17" cy="16" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="29" cy="8" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="41" cy="18" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="52" cy="7" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KOPI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M8 18L20 11L35 6L48 14L35 19L20 11" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="8" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="11" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="6" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="48" cy="14" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                JAVASCRIPT
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 14L19 6L31 12L46 5L51 17" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="14" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="6" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="31" cy="12" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="46" cy="5" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="17" r="1.8" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                CLOUD
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 16L18 8L33 17L47 8" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="8" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="8" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KEAHLIAN
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 9L22 18L36 6L50 15" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="7" cy="9" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="22" cy="18" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="36" cy="6" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="15" r="2" fill="currentColor" className="star-node"></circle>
              </svg>
            </div>
            <div className="ribbon-group">
              <span className="ribbon-item">
                PYTHON
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 17L18 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="7" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                HTML &amp; CSS
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L33 17L49 11L21 5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="12" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="11" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                LINUX
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M4 6L17 16L29 8L41 18L52 7" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="4" cy="6" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="17" cy="16" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="29" cy="8" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="41" cy="18" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="52" cy="7" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KOPI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M8 18L20 11L35 6L48 14L35 19L20 11" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="8" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="11" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="6" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="48" cy="14" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                JAVASCRIPT
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 14L19 6L31 12L46 5L51 17" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="14" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="6" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="31" cy="12" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="46" cy="5" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="17" r="1.8" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                CLOUD
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 16L18 8L33 17L47 8" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="8" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="8" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KEAHLIAN
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 9L22 18L36 6L50 15" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="7" cy="9" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="22" cy="18" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="36" cy="6" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="15" r="2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PYTHON
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 17L18 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="7" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                HTML &amp; CSS
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L33 17L49 11L21 5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="12" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="11" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                LINUX
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M4 6L17 16L29 8L41 18L52 7" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="4" cy="6" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="17" cy="16" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="29" cy="8" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="41" cy="18" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="52" cy="7" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KOPI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M8 18L20 11L35 6L48 14L35 19L20 11" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="8" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="11" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="6" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="48" cy="14" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                JAVASCRIPT
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 14L19 6L31 12L46 5L51 17" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="5" cy="14" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="6" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="31" cy="12" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="46" cy="5" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="17" r="1.8" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                CLOUD
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 16L18 8L33 17L47 8" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="6" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="18" cy="8" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="33" cy="17" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="8" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                KEAHLIAN
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 9L22 18L36 6L50 15" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.1"></path>
                <circle cx="7" cy="9" r="2.2" fill="currentColor" className="star-node"></circle>
                <circle cx="22" cy="18" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="36" cy="6" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="15" r="2" fill="currentColor" className="star-node"></circle>
              </svg>
            </div>
          </div>
        </div>
        <div className="ribbon ribbon-aurora">
          <div className="ribbon-track ribbon-track-right">
            <div className="ribbon-group">
              <span className="ribbon-item">
                ERRORHOLIC
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 16L19 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="5" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="7" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                MASIH BELAJAR
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 8L20 17L32 7L43 16L51 9" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="8" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="17" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="32" cy="7" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="43" cy="16" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="9" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PELAN TAPI PASTI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 18L19 10L34 5L47 13L34 19L19 10" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="7" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="10" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="5" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="13" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                BELUM FASIH
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L35 17L49 8" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="12" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="17" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="8" r="2.3" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                ERRORHOLIC
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 16L19 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="5" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="7" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                MASIH BELAJAR
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 8L20 17L32 7L43 16L51 9" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="8" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="17" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="32" cy="7" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="43" cy="16" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="9" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PELAN TAPI PASTI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 18L19 10L34 5L47 13L34 19L19 10" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="7" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="10" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="5" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="13" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                BELUM FASIH
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L35 17L49 8" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="12" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="17" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="8" r="2.3" fill="currentColor" className="star-node"></circle>
              </svg>
            </div>
            <div className="ribbon-group">
              <span className="ribbon-item">
                ERRORHOLIC
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 16L19 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="5" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="7" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                MASIH BELAJAR
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 8L20 17L32 7L43 16L51 9" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="8" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="17" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="32" cy="7" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="43" cy="16" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="9" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PELAN TAPI PASTI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 18L19 10L34 5L47 13L34 19L19 10" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="7" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="10" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="5" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="13" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                BELUM FASIH
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L35 17L49 8" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="12" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="17" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="8" r="2.3" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                ERRORHOLIC
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M5 16L19 7L34 15L50 6" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="5" cy="16" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="7" r="2.5" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="15" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="50" cy="6" r="2.2" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                MASIH BELAJAR
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 8L20 17L32 7L43 16L51 9" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="8" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="20" cy="17" r="2.3" fill="currentColor" className="star-node"></circle>
                <circle cx="32" cy="7" r="1.8" fill="currentColor" className="star-node"></circle>
                <circle cx="43" cy="16" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="51" cy="9" r="1.9" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                PELAN TAPI PASTI
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M7 18L19 10L34 5L47 13L34 19L19 10" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="7" cy="18" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="19" cy="10" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="5" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="47" cy="13" r="2" fill="currentColor" className="star-node"></circle>
                <circle cx="34" cy="19" r="1.7" fill="currentColor" className="star-node"></circle>
              </svg>
              {" "}
              <span className="ribbon-item">
                BELUM FASIH
              </span>
              {" "}
              <svg className="ribbon-constellation" viewBox="0 0 56 24" fill="none">
                <path d="M6 12L21 5L35 17L49 8" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2"></path>
                <circle cx="6" cy="12" r="2.1" fill="currentColor" className="star-node"></circle>
                <circle cx="21" cy="5" r="2.4" fill="currentColor" className="star-node"></circle>
                <circle cx="35" cy="17" r="1.9" fill="currentColor" className="star-node"></circle>
                <circle cx="49" cy="8" r="2.3" fill="currentColor" className="star-node"></circle>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
