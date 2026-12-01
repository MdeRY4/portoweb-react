import { useState, type FormEvent } from "react";
import {
  AtSign,
  CheckCircle2,
  Github,
  Hash,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Twitter,
  User,
  AlertCircle,
} from "lucide-react";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface TransmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

async function saveTransmission(payload: TransmissionPayload): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
  const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL?.trim();

  // 1) Supabase PostgreSQL (Gratis, untuk produksi & lokal jika env diisi)
  if (supabaseUrl && supabaseKey) {
    const endpoint = `${supabaseUrl.replace(/\/+$/, "")}/rest/v1/transmissions`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(errText || "Gagal menyimpan pesan ke Supabase.");
    }
    return;
  }

  // 2) Webhook gratis (Google Apps Script / Formspree / Web3Forms)
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error("Gagal mengirim pesan ke endpoint webhook.");
    }
    return;
  }

  // 3) Database lokal otomatis saat berjalan di Vite dev server (data/transmissions.json)
  if (import.meta.env.DEV) {
    const res = await fetch("/api/transmissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
    };
    if (!res.ok || !json.ok) {
      throw new Error(json.error || "Gagal menyimpan pesan ke database lokal.");
    }
    return;
  }

  throw new Error(
    "Database cloud belum dikonfigurasi. Isi VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY di .env atau hosting."
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setFeedback("");

    try {
      await saveTransmission({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setStatus("success");
      setFeedback("Transmisi berhasil tersimpan di database!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      window.setTimeout(() => {
        setStatus((prev) => (prev === "success" ? "idle" : prev));
      }, 4500);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat menyimpan pesan."
      );
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-container">
        <div className="section-header animate-on-scroll">
          <span className="section-tag">
            06 Kontak
          </span>
          {" "}
          <h2 className="section-title">
            Kirim{" "}
            <span className="gradient-text">
              Transmisi
            </span>
          </h2>
          <div className="section-line"></div>
          <p className="section-subtitle">
            Punya proyek yang menarik? Mau tukar pikiran? Atau sekedar say hello? koling koling aku yak
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info animate-on-scroll">
            <div className="contact-card">
              <div className="contact-card-icon">
                <Mail />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">
                  Email
                </span>
                {" "}
                <a
                  href="mailto:imadearyadharmawidhiantara@gmail.com"
                  className="contact-value"
                >
                  imadearyadharmawidhiantara@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon">
                <Phone />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">
                  WhatsApp
                </span>
                {" "}
                <a href="https://wa.me/6285715185003" className="contact-value">
                  +62 857-151-85003
                </a>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon">
                <MapPin />
              </div>
              <div className="contact-card-info">
                <span className="contact-label">
                  Lokasi
                </span>
                {" "}
                <span className="contact-value">
                  Indonesia (🇮🇩)
                </span>
              </div>
            </div>
            <div className="social-links">
              <a href="#" className="social-link" title="GitHub">
                <Github />
              </a>
              {" "}
              <a href="#" className="social-link" title="LinkedIn">
                <Linkedin />
              </a>
              {" "}
              <a href="#" className="social-link" title="Instagram">
                <Instagram />
              </a>
              {" "}
              <a href="#" className="social-link" title="Twitter/X">
                <Twitter />
              </a>
            </div>
          </div>
          <div className="contact-form-wrapper animate-on-scroll">
            <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">
                  <User />
                  {" "}Nama
                </label>
                {" "}
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Nama lengkap kamu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">
                  <AtSign />
                  {" "}Email
                </label>
                {" "}
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">
                  <Hash />
                  {" "}Subjek
                </label>
                {" "}
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Subjek pesan"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">
                  <MessageSquare />
                  {" "}Pesan
                </label>
                {" "}
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tulis pesan kamu di sini..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              {" "}
              <button
                type="submit"
                className={`btn btn-primary btn-submit ${
                  status === "success" ? "is-success" : ""
                }`}
                disabled={status === "submitting"}
              >
                {status === "success" ? <CheckCircle2 /> : <Send />}
                {" "}
                <span>
                  {status === "submitting"
                    ? "Menyimpan Transmisi..."
                    : status === "success"
                    ? "Transmisi Tersimpan!"
                    : "Kirim Transmisi"}
                </span>
                {" "}
                <div className="btn-glow"></div>
              </button>

              {feedback && (
                <p
                  className={`contact-feedback ${
                    status === "error" ? "is-error" : "is-success"
                  }`}
                  role="status"
                >
                  {status === "error" ? <AlertCircle /> : <CheckCircle2 />}
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
