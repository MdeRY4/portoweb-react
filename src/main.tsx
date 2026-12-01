import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/style.css";
import "./styles/animations.css";
import "./styles/scroll-story.css";
import "./styles/responsive.css";

// Catatan: tanpa <StrictMode> karena logika lama (legacy/*.ts) memasang event listener
// langsung ke DOM dan tidak boleh dijalankan dua kali saat development.
createRoot(document.getElementById("root")!).render(<App />);
