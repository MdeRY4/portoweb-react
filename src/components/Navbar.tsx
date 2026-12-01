import { Cpu, FolderGit2, Moon, Rocket, Send, Sun, UserCircle, X } from "lucide-react";

export default function Navbar() {
  return (
    <>
      <header className="navbar" id="navbar">
        <div className="nav-container">
          {" "}
          <button type="button" className="nav-logo-icon" aria-label="Buka atau tutup menu navigasi">
            <svg className="nav-aries-svg" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="navAriesStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee"></stop>
                  <stop offset="50%" stopColor="#34d399"></stop>
                  <stop offset="100%" stopColor="#0ea5e9"></stop>
                </linearGradient>
                <filter id="navAriesGlow">
                  <feGaussianBlur stdDeviation="2.5" result="blur"></feGaussianBlur>
                  <feMerge>
                    <feMergeNode in="blur"></feMergeNode>
                    <feMergeNode in="SourceGraphic"></feMergeNode>
                  </feMerge>
                </filter>
              </defs>
              <circle cx="68" cy="82" r="3.5" fill="#22d3ee" opacity="0.9"></circle>
              <circle cx="100" cy="58" r="3" fill="#34d399" opacity="0.85"></circle>
              <circle cx="140" cy="66" r="3.5" fill="#22d3ee" opacity="0.9"></circle>
              <circle cx="152" cy="82" r="3" fill="#0ea5e9" opacity="0.85"></circle>
              <circle cx="110" cy="96" r="3" fill="#34d399" opacity="0.8"></circle>
              <circle cx="80" cy="120" r="2.5" fill="#22d3ee" opacity="0.7"></circle>
              <circle cx="140" cy="118" r="2.5" fill="#22d3ee" opacity="0.7"></circle>
              <g filter="url(#navAriesGlow)" stroke="url(#navAriesStroke)" strokeWidth="1.5" strokeLinecap="round" opacity="0.75">
                <line x1="68" y1="82" x2="100" y2="58"></line>
                <line x1="100" y1="58" x2="140" y2="66"></line>
                <line x1="140" y1="66" x2="152" y2="82"></line>
                <line x1="68" y1="82" x2="110" y2="96"></line>
                <line x1="110" y1="96" x2="152" y2="82"></line>
                <line x1="80" y1="120" x2="110" y2="96"></line>
                <line x1="110" y1="96" x2="140" y2="118"></line>
              </g>
              <g filter="url(#navAriesGlow)" stroke="url(#navAriesStroke)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9">
                <path d="M100 110 C85 95, 60 90, 55 108 C50 126, 68 138, 88 128 C98 123, 105 118, 110 128"></path>
                <path d="M120 110 C135 95, 160 90, 165 108 C170 126, 152 138, 132 128 C122 123, 115 118, 110 128"></path>
                <ellipse cx="110" cy="148" rx="20" ry="14"></ellipse>
              </g>
            </svg>
          </button>
          {" "}
          <span className="nav-divider" aria-hidden="true"></span>
          {" "}
          <nav className="nav-links" id="navLinks">
            <a href="#home" className="nav-link active" data-section="home">
              <span className="nav-icon">
                <Rocket />
              </span>
              {" "}
              <span>
                Home
              </span>
            </a>
            {" "}
            <a href="#about" className="nav-link" data-section="about">
              <span className="nav-icon">
                <UserCircle />
              </span>
              {" "}
              <span>
                Tentang
              </span>
            </a>
            {" "}
            <a href="#skills" className="nav-link" data-section="skills">
              <span className="nav-icon">
                <Cpu />
              </span>
              {" "}
              <span>
                Keahlian
              </span>
            </a>
            {" "}
            <a href="#projects" className="nav-link" data-section="projects">
              <span className="nav-icon">
                <FolderGit2 />
              </span>
              {" "}
              <span>
                Proyek
              </span>
            </a>
            {" "}
            <a href="#contact" className="nav-link nav-cta" data-section="contact">
              <span className="nav-icon">
                <Send />
              </span>
              {" "}
              <span>
                Kontak
              </span>
            </a>
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle" id="themeToggle" type="button" aria-label="Ganti Mode Tampilan" title="Ganti Mode (Gelap / Terang)">
              <Sun className="theme-icon theme-icon-sun" />
              {" "}
              <Moon className="theme-icon theme-icon-moon" />
            </button>
            {" "}
            <button className="mobile-toggle" id="mobileToggle" type="button" aria-label="Toggle Menu">
              <span className="hamburger-box">
                <span className="hamburger-line"></span>
                {" "}
                <span className="hamburger-line"></span>
                {" "}
                <span className="hamburger-line"></span>
              </span>
            </button>
          </div>
        </div>
      </header>
      <div className="mobile-menu-overlay" id="mobileMenu">
        <div className="mobile-menu-header">
          <a href="#home" className="mobile-menu-prompt" onClick={() => window.closeMobileMenu?.()}>
            <span>
              ~/mathey
            </span>
            <span className="mobile-prompt-cursor" aria-hidden="true"></span>
          </a>
          {" "}
          <div className="mobile-menu-actions">
            <button className="theme-toggle mobile-theme-toggle" id="mobileThemeToggle" type="button" aria-label="Ganti Mode Tampilan" title="Ganti Mode (Gelap / Terang)">
              <Sun className="theme-icon theme-icon-sun" />
              {" "}
              <Moon className="theme-icon theme-icon-moon" />
            </button>
            {" "}
            <button className="mobile-menu-close" id="mobileMenuClose" type="button" aria-label="Tutup Menu">
              <X />
            </button>
          </div>
        </div>
        <div className="mobile-menu-content">
          <nav className="mobile-menu-nav">
            <a href="#home" className="mobile-link active" onClick={() => window.closeMobileMenu?.()}>
              <span className="mobile-link-num">
                01
              </span>
              {" "}
              <span className="mobile-link-body">
                <span className="mobile-link-title">
                  Home
                </span>
                {" "}
                <span className="mobile-link-sub">
                  halaman utama, titik awal
                </span>
              </span>
            </a>
            {" "}
            <a href="#about" className="mobile-link" onClick={() => window.closeMobileMenu?.()}>
              <span className="mobile-link-num">
                02
              </span>
              {" "}
              <span className="mobile-link-body">
                <span className="mobile-link-title">
                  Tentang
                </span>
                {" "}
                <span className="mobile-link-sub">
                  kenalan dulu, biar gak canggung
                </span>
              </span>
            </a>
            {" "}
            <a href="#skills" className="mobile-link" onClick={() => window.closeMobileMenu?.()}>
              <span className="mobile-link-num">
                03
              </span>
              {" "}
              <span className="mobile-link-body">
                <span className="mobile-link-title">
                  Keahlian
                </span>
                {" "}
                <span className="mobile-link-sub">
                  versi jujur, pelan-pelan belajar
                </span>
              </span>
            </a>
            {" "}
            <a href="#projects" className="mobile-link" onClick={() => window.closeMobileMenu?.()}>
              <span className="mobile-link-num">
                04
              </span>
              {" "}
              <span className="mobile-link-body">
                <span className="mobile-link-title">
                  Proyek
                </span>
                {" "}
                <span className="mobile-link-sub">
                  karya &amp; eksperimen kecil
                </span>
              </span>
            </a>
            {" "}
            <a href="#contact" className="mobile-link" onClick={() => window.closeMobileMenu?.()}>
              <span className="mobile-link-num">
                05
              </span>
              {" "}
              <span className="mobile-link-body">
                <span className="mobile-link-title">
                  Kontak
                </span>
                {" "}
                <span className="mobile-link-sub">
                  diskusi, nanya, atau ngobrol
                </span>
              </span>
            </a>
          </nav>
        </div>
      </div>
      <div className="scroll-progress" id="scrollProgress"></div>
    </>
  );
}
