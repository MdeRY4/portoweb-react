import fs from "node:fs";
import path from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const DATA_DIR = path.resolve(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "transmissions.json");

interface TransmissionRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

function readTransmissions(): TransmissionRecord[] {
  try {
    if (!fs.existsSync(DB_FILE)) return [];
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeTransmissions(items: TransmissionRecord[]): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(items, null, 2), "utf-8");
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk: Buffer) => {
      raw += chunk.toString("utf-8");
      if (raw.length > 64 * 1024) {
        reject(new Error("Payload terlalu besar"));
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error("Format JSON tidak valid"));
      }
    });
    req.on("error", reject);
  });
}

function localTransmissionsDbPlugin(): Plugin {
  return {
    name: "local-transmissions-db",
    configureServer(server) {
      server.middlewares.use("/api/transmissions", async (req, res) => {
        if (req.method === "GET") {
          const items = readTransmissions();
          sendJson(res, 200, { ok: true, count: items.length, data: items });
          return;
        }

        if (req.method === "POST") {
          try {
            const body = await readJsonBody(req);
            const name = String(body.name ?? "").trim();
            const email = String(body.email ?? "").trim();
            const subject = String(body.subject ?? "").trim();
            const message = String(body.message ?? "").trim();

            if (!name || !email || !subject || !message) {
              sendJson(res, 400, {
                ok: false,
                error: "Semua kolom (Nama, Email, Subjek, Pesan) wajib diisi.",
              });
              return;
            }

            const entry: TransmissionRecord = {
              id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              name,
              email,
              subject,
              message,
              createdAt: new Date().toISOString(),
            };

            const current = readTransmissions();
            current.unshift(entry);
            writeTransmissions(current);

            sendJson(res, 201, { ok: true, data: entry });
          } catch (err) {
            const msg =
              err instanceof Error ? err.message : "Gagal menyimpan pesan.";
            sendJson(res, 500, { ok: false, error: msg });
          }
          return;
        }

        sendJson(res, 405, { ok: false, error: "Method not allowed" });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localTransmissionsDbPlugin()],
});
