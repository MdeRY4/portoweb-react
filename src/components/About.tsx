import { Download } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-container">
        <div className="section-header animate-on-scroll">
          <span className="section-tag">
            01 Tentang
          </span>
          {" "}
          <h2 className="section-title">
            Mengenal{" "}
            <span className="gradient-text">
              Lebih Dekat
            </span>
          </h2>
          <div className="section-line"></div>
        </div>
        <div className="about-grid">
          <div className="about-sticky-col">
            <div className="about-photo-stack">
              <div className="about-photo-main">
                <img src="/assets/profile.jpg" alt="Foto Profil Mathey (I Made Arya Dharma)" className="about-photo-img" />
              </div>
              <div className="about-photo-inset">
                <img src="/assets/profile-inset.jpg" alt="Mathey" className="about-photo-img" />
              </div>
            </div>
          </div>
          <div className="about-story-col">
            <div className="about-mini-profile about-reveal-block">
              <div className="mini-avatar">
                <img src="/assets/profile.jpg" alt="Mathey" className="mini-avatar-img" />
              </div>
              <div className="mini-profile-text">
                <span className="mini-name">
                  I Made Arya Dharma{" "}
                  <span className="mini-alias">
                    (Mathey)
                  </span>
                </span>
                {" "}
                <span className="mini-role">
                  Mahasiswa Sarjana Informatika &bull; Universitas Nusa Mandiri
                </span>
              </div>
            </div>
            <div className="about-scroll-story">
              <p className="scroll-reveal-text">
                Halo semuanya! Aku Made, di dunia digital aku biasa dipanggil Mathey. Saat ini aku menempuh S1 Informatika di Universitas Nusa Mandiri sambil terus mengulik dunia IT seperti Linux, Python, dan MikroTik.
              </p>
              <p className="scroll-reveal-text">
                Susah, namun selagi ada usaha, pelan-pelan namun pasti. Aku suka mengamati hal-hal kecil yang tanpa disadari bagai bintang di langit—detail kecil yang bikin proses belajar terasa hidup.
              </p>
              <p className="scroll-reveal-text">
                Fokus utamaku adalah benar-benar paham dan menguasai dasar-dasar IT, bukan sekadar mengandalkan AI. Masih di tengah perjalanan untuk terus bertumbuh, layaknya rasi bintang yang tak ada habisnya untuk diobservasi.
              </p>
            </div>
            <div className="about-meta-grid about-reveal-block">
              <div className="about-meta-item">
                <span className="meta-label">
                  Nama
                </span>
                {" "}
                <span className="meta-value">
                  I Made Arya Dharma W.
                </span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">
                  Pendidikan
                </span>
                {" "}
                <span className="meta-value">
                  S1 Informatika, Univ. Nusa Mandiri
                </span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">
                  Email
                </span>
                {" "}
                <span className="meta-value">
                  imadearyadharmawidhiantara@gmail.com
                </span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">
                  Lokasi
                </span>
                {" "}
                <span className="meta-value">
                  Depok, Jawa Barat
                </span>
              </div>
            </div>
            <div className="about-journey">
              <div className="journey-item about-reveal-block">
                <span className="journey-dot" aria-hidden="true"></span>
                {" "}
                <span className="journey-date">
                  2025 – Sekarang
                </span>
                {" "}
                <h3 className="journey-title">
                  Sarjana Informatika, Universitas Nusa Mandiri
                </h3>
                <p className="journey-desc">
                  Penerima Beasiswa 100% (IPK Kumulatif 3 Semester: 4.00/4.00). Belajar tentang dasar ilmu komputer, Linux, Python, dan jaringan MikroTik.
                </p>
              </div>
              <div className="journey-item about-reveal-block">
                <span className="journey-dot" aria-hidden="true"></span>
                {" "}
                <span className="journey-date">
                  Juli – September 2025
                </span>
                {" "}
                <h3 className="journey-title">
                  Office Helper — Ditsamapta Korsabhara Baharkam Polri
                </h3>
                <p className="journey-desc">
                  Pengalaman magang administrasi &amp; pelayanan: input data absen harian ±38 provinsi, pengelolaan surat masuk/keluar, dan inventaris ATK.
                </p>
              </div>
              <div className="journey-item about-reveal-block">
                <span className="journey-dot" aria-hidden="true"></span>
                {" "}
                <span className="journey-date">
                  2022 – 2025
                </span>
                {" "}
                <h3 className="journey-title">
                  SMK Harapan Bangsa — Teknik Komputer &amp; Jaringan
                </h3>
                <p className="journey-desc">
                  Lulus dengan nilai rata-rata 87,95. Tersertifikasi Uji Kompetensi Keahlian PT Bonet Utama &amp; Huawei ICT Academy.
                </p>
              </div>
            </div>
            <div className="about-resume-wrap about-reveal-block">
              <a href="/assets/CV-Mathey.pdf" download="CV-I-Made-Arya-Dharma.pdf" className="btn-resume">
                <Download />
                {" "}
                <span>
                  Download Resume / CV
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
