import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

function getDataDir() {
  return process.env.CLINIC_DATA_DIR || path.join(process.cwd(), ".data");
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

async function main() {
  const name = process.env.ADMIN_SEED_NAME?.trim();
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!name || !email || !password || password.length < 10) {
    console.error(
      "Missing or invalid admin seed env vars.\n" +
        "Set ADMIN_SEED_NAME, ADMIN_SEED_EMAIL, and ADMIN_SEED_PASSWORD (min 10 characters) before running seed:admin."
    );
    process.exit(1);
  }

  const dataDir = getDataDir();
  const dbPath = path.join(dataDir, "clinic-db.json");
  await fs.mkdir(dataDir, { recursive: true });

  let db = {
    admins: [],
    appointments: [],
    enquiries: [],
    gallery: [],
    clinicSettings: {
      mode: "follow_hours",
      hoursConfirmed: false,
      closureMessage: "",
      overrideExpiresAt: null,
      updatedAt: new Date().toISOString(),
    },
  };

  try {
    const raw = await fs.readFile(dbPath, "utf8");
    db = { ...db, ...JSON.parse(raw) };
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }

  const now = new Date().toISOString();
  const passwordHash = hashPassword(password);
  const existingIdx = db.admins.findIndex((a) => a.email === email);

  if (existingIdx >= 0) {
    db.admins[existingIdx] = {
      ...db.admins[existingIdx],
      name,
      passwordHash,
      role: "super_admin",
      isActive: true,
      updatedAt: now,
    };
  } else {
    db.admins.push({
      _id: crypto.randomUUID(),
      name,
      email,
      passwordHash,
      role: "super_admin",
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });
  }

  const tmpPath = `${dbPath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmpPath, dbPath);

  console.info(`[seed:admin] Super admin ready for ${email} in ${dbPath}`);
}

main().catch((err) => {
  console.error("[seed:admin] Failed:", err);
  process.exit(1);
});
