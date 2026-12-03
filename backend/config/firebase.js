import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cert, initializeApp } from "firebase-admin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let serviceAccount = null;

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim()) {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
} else {
  const localKeyPath = path.join(__dirname, "../serviceAccountKey.json");
  if (fs.existsSync(localKeyPath)) {
    const raw = fs.readFileSync(localKeyPath, "utf8").trim();
    if (raw) {
      serviceAccount = JSON.parse(raw);
    }
  }
}

export const app = serviceAccount
  ? initializeApp({ credential: cert(serviceAccount) })
  : null;

if (!app) {
  console.warn(
    "Firebase Admin not initialized: set FIREBASE_SERVICE_ACCOUNT_JSON or provide a non-empty serviceAccountKey.json."
  );
}