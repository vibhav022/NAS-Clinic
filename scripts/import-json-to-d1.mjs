#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

function parseArgs(argv) {
  let databaseId = "";
  let remote = true;
  let jsonPath = path.join(process.cwd(), ".data", "clinic-db.json");
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--database-id" && argv[i + 1]) {
      databaseId = argv[++i];
    } else if (argv[i] === "--file" && argv[i + 1]) {
      jsonPath = path.resolve(argv[++i]);
    } else if (argv[i] === "--local") {
      remote = false;
    }
  }
  return { databaseId, remote, jsonPath };
}

function esc(v) {
  if (v === null || v === undefined) return "NULL";
  return `'${String(v).replace(/'/g, "''")}'`;
}

function main() {
  const { databaseId, remote, jsonPath } = parseArgs(process.argv.slice(2));
  if (!databaseId) {
    console.error(
      "Usage: npm run import:json -- --database-id <D1_DATABASE_ID> [--local] [--file path/to/clinic-db.json]"
    );
    process.exit(1);
  }
  if (!fs.existsSync(jsonPath)) {
    console.error(`No JSON database found at ${jsonPath}`);
    process.exit(1);
  }

  const db = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const lines = [];

  for (const a of db.admins ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO admins (id, name, email, password_hash, role, is_active, created_at, updated_at) VALUES (${esc(a._id)}, ${esc(a.name)}, ${esc(a.email)}, ${esc(a.passwordHash)}, ${esc(a.role || "clinic_admin")}, ${a.isActive ? 1 : 0}, ${esc(a.createdAt)}, ${esc(a.updatedAt)});`
    );
  }
  for (const a of db.appointments ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO appointments (id, booking_reference, service, mode, patient_name, phone, email, preferred_date, preferred_time, reminder_opt_in, notes, status, created_at, updated_at) VALUES (${esc(a._id)}, ${esc(a.bookingReference)}, ${esc(a.service)}, ${esc(a.mode)}, ${esc(a.patientName)}, ${esc(a.phone)}, ${esc(a.email ?? "")}, ${esc(a.preferredDate)}, ${esc(a.preferredTime)}, ${a.reminderOptIn ? 1 : 0}, ${esc(a.notes ?? "")}, ${esc(a.status)}, ${esc(a.createdAt)}, ${esc(a.updatedAt)});`
    );
  }
  for (const e of db.enquiries ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO enquiries (id, name, phone, email, subject, message, source, status, created_at, updated_at) VALUES (${esc(e._id)}, ${esc(e.name)}, ${esc(e.phone)}, ${esc(e.email ?? "")}, ${esc(e.subject ?? "general")}, ${esc(e.message)}, ${esc(e.source ?? "website")}, ${esc(e.status ?? "new")}, ${esc(e.createdAt)}, ${esc(e.updatedAt)});`
    );
  }
  for (const g of db.gallery ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO gallery (id, title, alt_text, label, image_url, filename, imagekit_file_id, sort_order, is_published, created_at, updated_at) VALUES (${esc(g._id)}, ${esc(g.title)}, ${esc(g.altText)}, ${esc(g.label ?? "Clinic")}, ${esc(g.imageUrl)}, ${esc(g.filename ?? "")}, ${esc(g.imagekitFileId ?? "")}, ${Number(g.order ?? 0)}, ${g.isPublished ? 1 : 0}, ${esc(g.createdAt)}, ${esc(g.updatedAt)});`
    );
  }
  for (const s of db.servicesAndInfo ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO services_and_info (id, slug, entry_type, title, short_description, full_details, destination, image_url, image_filename, imagekit_file_id, image_alt, price_type, price_amount, sort_order, status, created_at, updated_at) VALUES (${esc(s._id)}, ${esc(s.slug ?? "")}, ${esc(s.entryType)}, ${esc(s.title)}, ${esc(s.shortDescription)}, ${esc(s.fullDetails ?? "")}, ${esc(s.destination)}, ${esc(s.imageUrl ?? "")}, ${esc(s.imageFilename ?? "")}, ${esc(s.imagekitFileId ?? "")}, ${esc(s.imageAlt ?? "")}, ${esc(s.priceType ?? "none")}, ${s.priceAmount ?? "NULL"}, ${Number(s.order ?? 0)}, ${esc(s.status ?? "published")}, ${esc(s.createdAt)}, ${esc(s.updatedAt)});`
    );
  }
  for (const p of db.products ?? []) {
    lines.push(
      `INSERT OR IGNORE INTO products (id, slug, name, category, collection, badge, size_label, description, full_description, usage_text, key_focus_json, price_amount, image_url, image_filename, imagekit_file_id, image_alt, secondary_image_url, secondary_image_alt, featured_on_home, sort_order, status, created_at, updated_at) VALUES (${esc(p._id)}, ${esc(p.slug)}, ${esc(p.name)}, ${esc(p.category)}, ${esc(p.collection)}, ${esc(p.badge ?? "")}, ${esc(p.sizeLabel ?? "")}, ${esc(p.description)}, ${esc(p.fullDescription ?? "")}, ${esc(p.usage ?? "")}, ${esc(JSON.stringify(p.keyFocus ?? []))}, ${p.priceAmount ?? "NULL"}, ${esc(p.imageUrl ?? "")}, ${esc(p.imageFilename ?? "")}, ${esc(p.imagekitFileId ?? "")}, ${esc(p.imageAlt ?? "")}, ${esc(p.secondaryImageUrl ?? "")}, ${esc(p.secondaryImageAlt ?? "")}, ${p.featuredOnHome ? 1 : 0}, ${Number(p.order ?? 0)}, ${esc(p.status ?? "published")}, ${esc(p.createdAt)}, ${esc(p.updatedAt)});`
    );
  }

  const tmpSql = path.join(process.cwd(), ".data", "import-d1.sql");
  fs.mkdirSync(path.dirname(tmpSql), { recursive: true });
  fs.writeFileSync(tmpSql, lines.join("\n"), "utf8");

  execFileSync(
    process.platform === "win32" ? "npx.cmd" : "npx",
    [
      "wrangler",
      "d1",
      "execute",
      databaseId,
      remote ? "--remote" : "--local",
      "--file",
      tmpSql,
    ],
    { stdio: "inherit" }
  );
  fs.unlinkSync(tmpSql);
  console.log(`Imported ${lines.length} records into D1 (${databaseId}).`);
}

main();

