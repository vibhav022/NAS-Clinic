#!/usr/bin/env node
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

function parseArgs(argv) {
  let databaseId = "";
  let remote = true;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--database-id" && argv[i + 1]) {
      databaseId = argv[++i];
    } else if (argv[i] === "--local") {
      remote = false;
    } else if (argv[i] === "--remote") {
      remote = true;
    }
  }
  return { databaseId, remote };
}

function promptLine(question, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    if (!hidden) {
      rl.question(question, (answer) => {
        rl.close();
        resolve(answer.trim());
      });
      return;
    }

    process.stdout.write(question);
    const stdin = process.stdin;
    const onData = (char) => {
      const str = char.toString("utf8");
      if (str === "\n" || str === "\r" || str === "\u0004") {
        stdin.setRawMode?.(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        rl.close();
        resolve(buffer.trim());
      } else if (str === "\u0003") {
        process.exit(1);
      } else if (str === "\u007f" || str === "\b") {
        buffer = buffer.slice(0, -1);
      } else {
        buffer += str;
      }
    };
    let buffer = "";
    stdin.resume();
    stdin.setRawMode?.(true);
    stdin.on("data", onData);
  });
}

function escapeSql(val) {
  return `'${String(val).replace(/'/g, "''")}'`;
}

async function main() {
  const { databaseId, remote } = parseArgs(process.argv.slice(2));
  if (!databaseId) {
    console.error(
      "Usage: npm run seed:admin -- --database-id <YOUR_D1_DATABASE_ID> [--local]"
    );
    process.exit(1);
  }

  const name =
    (await promptLine("Admin name (default: Dr. Alfia N): ")) || "Dr. Alfia N";
  const email = (await promptLine("Admin email: ")).toLowerCase();
  const password = await promptLine("Admin password (min 8 chars): ", true);

  if (!email || !email.includes("@")) {
    console.error("Valid admin email is required.");
    process.exit(1);
  }
  if (!password || password.length < 8) {
    console.error("Password must be at least 8 characters.");
    process.exit(1);
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  const passwordHash = `scrypt:${salt}:${derived}`;
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  const sql = `INSERT INTO admins (id, name, email, password_hash, role, is_active, created_at, updated_at)
VALUES (${escapeSql(id)}, ${escapeSql(name)}, ${escapeSql(email)}, ${escapeSql(passwordHash)}, 'super_admin', 1, ${escapeSql(now)}, ${escapeSql(now)})
ON CONFLICT(email) DO UPDATE SET
  name = excluded.name,
  password_hash = excluded.password_hash,
  is_active = 1,
  updated_at = excluded.updated_at;`;

  const args = [
    "wrangler",
    "d1",
    "execute",
    databaseId,
    remote ? "--remote" : "--local",
    "--command",
    sql,
  ];

const wranglerPath = fileURLToPath(
    new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url)
  );

  execFileSync(process.execPath, [wranglerPath, ...args.slice(1)], {
    stdio: "inherit",
  });

  console.log(`Admin user "${email}" seeded in D1.`);
}

main().catch((err) => {
  console.error(`Admin setup failed (${err.code ?? err.status ?? "unknown error"}).`);
  process.exitCode = 1;
});
