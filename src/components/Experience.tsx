

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-container">
        <div className="section-header animate-on-scroll">
          <span className="section-tag">
            04 Perjalanan
          </span>
          {" "}
          <h2 className="section-title">
            Log{" "}
            <span className="gradient-text">
              Perjalanan
            </span>
          </h2>
          <div className="section-line"></div>
        </div>
        <div className="timeline animate-on-scroll">
          <div className="timeline-line"></div>
          <div className="timeline-item">
            <div className="timeline-marker">
              <div className="marker-pulse"></div>
            </div>
            <div className="timeline-content">
              <span className="timeline-date">
                2024 - Sekarang
              </span>
              {" "}
              <h3 className="timeline-title">
                Freelance Web Developer
              </h3>
              <p className="timeline-desc">
                Mengerjakan berbagai proyek web development untuk klien lokal dan internasional.
              </p>
              <div className="timeline-tags">
                <span>
                  React
                </span>
                {" "}
                <span>
                  Node.js
                </span>
                {" "}
                <span>
                  Freelance
                </span>
              </div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">
              <div className="marker-pulse"></div>
            </div>
            <div className="timeline-content">
              <span className="timeline-date">
                2023 - 2024
              </span>
              {" "}
              <h3 className="timeline-title">
                Junior Web Developer
              </h3>
              <p className="timeline-desc">
                Membangun dan maintain web applications di startup teknologi.
              </p>
              <div className="timeline-tags">
                <span>
                  Laravel
                </span>
                {" "}
                <span>
                  Vue.js
                </span>
                {" "}
                <span>
                  MySQL
                </span>
              </div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">
              <div className="marker-pulse"></div>
            </div>
            <div className="timeline-content">
              <span className="timeline-date">
                2021 - 2023
              </span>
              {" "}
              <h3 className="timeline-title">
                Mahasiswa Teknik Informatika
              </h3>
              <p className="timeline-desc">
                Belajar fundamental programming, algoritma, dan mulai tertarik web development.
              </p>
              <div className="timeline-tags">
                <span>
                  Python
                </span>
                {" "}
                <span>
                  Java
                </span>
                {" "}
                <span>
                  Kuliah
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
