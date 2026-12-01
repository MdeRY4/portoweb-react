import { ChevronUp } from "lucide-react";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <a href="#home" className="footer-brand footer-aries-brand" aria-label="Kembali ke atas">
              <div className="footer-aries-orb">
                <svg className="footer-aries-svg" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rasi Bintang Aries">
                  <defs>
                    <linearGradient id="footerAriesCosmicFill" x1="25" y1="20" x2="195" y2="198" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#04213e"></stop>
                      <stop offset="45%" stopColor="#0b4f6c"></stop>
                      <stop offset="80%" stopColor="#0d9488"></stop>
                      <stop offset="100%" stopColor="#062844"></stop>
                    </linearGradient>
                    <radialGradient id="footerAriesGlowCore" cx="50%" cy="42%" r="48%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55"></stop>
                      <stop offset="55%" stopColor="#14b8a6" stopOpacity="0.22"></stop>
                      <stop offset="100%" stopColor="#020b18" stopOpacity="0"></stop>
                    </radialGradient>
                    <linearGradient id="footerAriesStroke" x1="20" y1="25" x2="200" y2="195" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#67e8f9"></stop>
                      <stop offset="50%" stopColor="#a7f3d0"></stop>
                      <stop offset="100%" stopColor="#fde68a"></stop>
                    </linearGradient>
                    <path id="footerAriesBodyPath" d="M110 64 C103 44 82 28 58 30 C32 32 18 56 22 86 C25 108 38 124 56 128 C62 129 66 124 62 118 C52 108 46 94 49 78 C52 62 66 54 80 58 C88 60 94 67 96 75 C84 74 70 76 58 83 C52 87 54 96 63 98 C70 100 78 99 84 96 C82 106 84 117 88 126 C81 142 78 158 82 171 C86 179 91 182 95 186 C100 191 105 196 110 202 C115 196 120 191 125 186 C129 182 134 179 138 171 C142 158 139 142 132 126 C136 117 138 106 136 96 C142 99 150 100 157 98 C166 96 168 87 162 83 C150 76 136 74 124 75 C126 67 132 60 140 58 C154 54 168 62 171 78 C174 94 168 108 158 118 C154 124 158 129 164 128 C182 124 195 108 198 86 C202 56 188 32 162 30 C138 28 117 44 110 64 Z"></path>
                    <clipPath id="footerAriesClip">
                      <use href="#footerAriesBodyPath"></use>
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
                  <use href="#footerAriesBodyPath" fill="url(#footerAriesCosmicFill)"></use>
                  <use href="#footerAriesBodyPath" fill="url(#footerAriesGlowCore)"></use>
                  <g clipPath="url(#footerAriesClip)">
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
                  <use href="#footerAriesBodyPath" stroke="url(#footerAriesStroke)" strokeWidth="1.65" strokeLinejoin="round"></use>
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
            </a>
            {" "}
            <p className="footer-tagline">
              Terimakasih sudah menjelajahi rasi bintang ku sampai bawah.
            </p>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-bottom">
            <p>
              &copy; 2026 Mathey
            </p>
          </div>
        </div>
      </footer>
      <button className="back-to-top" id="backToTop" aria-label="Back to Top">
        <ChevronUp />
      </button>
    </>
  );
}
