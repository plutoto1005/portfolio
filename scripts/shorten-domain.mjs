#!/usr/bin/env node
/**
 * Shortens the Vercel URL by renaming the team slug.
 *
 * Vercel derives project aliases as <project>-<team-slug>.vercel.app, so
 * changing the team slug removes the old word (e.g. "mywebsite") from the URL.
 *
 * Usage:
 *   VERCEL_TOKEN=xxx node scripts/shorten-domain.mjs
 *
 * Note: Vercel rate-limits slug changes (1 attempt / 7 days) and team creation
 * (1 / 24 hours). Re-run this script later if it reports a rate limit.
 */
import { readFileSync } from "node:fs";

const AUTH_FILE = "/home/user/.local/share/com.vercel.cli/auth.json";
const TOKEN =
  process.env.VERCEL_TOKEN ||
  JSON.parse(readFileSync(AUTH_FILE, "utf8")).token;

const TEAM_ID = process.env.TEAM_ID || "team_ZMAhpSsZpGrwmsvcFAwwNeGZ";
const PROJECT_TO_MOVE = process.env.PROJECT_TO_MOVE || "sudarshan";
const CANDIDATES = (
  process.env.SLUG_CANDIDATES ||
  "portfolio,sdportfolio,sudarshanportfolio,sdportfolioweb,portfolio-sudarshan,spweb"
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  "Content-Type": "application/json",
};

async function call(method, path, body) {
  const res = await fetch(`https://api.vercel.com${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  return { ok: res.ok, status: res.status, data };
}

for (const slug of CANDIDATES) {
  const res = await call("PATCH", `/v2/teams/${TEAM_ID}`, { slug });
  if (res.ok) {
    console.log(`Team slug changed to "${slug}"`);
    const { data: team } = await call("GET", `/v2/teams/${TEAM_ID}`);
    console.log(`slug: ${team.slug}`);
    const { data: projects } = await call(
      "GET",
      `/v9/projects?teamId=${TEAM_ID}&limit=25`,
    );
    for (const p of projects.projects || []) {
      console.log(
        `  ${p.name} -> ${(p.targets?.production?.alias || []).join(", ")}`,
      );
    }
    process.exit(0);
  }

  const msg = res.data?.error?.message || res.data?.message || res.data.raw;
  console.log(`  slug ${slug}: ${res.status} - ${msg}`);
  if (String(msg).includes("rate_limited")) {
    console.log(
      "\nSlug rename rate limited (1 per 7 days). Falling back to: create a new team + transfer the project.",
    );
    break;
  }
}

// Fallback: create a new team with a short slug and move the project into it.
for (const slug of CANDIDATES) {
  const res = await call("POST", "/v2/teams", { name: slug, slug });
  if (!res.ok) {
    const msg = res.data?.error?.message || res.data.raw;
    console.log(`  create team ${slug}: ${res.status} - ${msg}`);
    if (String(msg).includes("rate_limited")) {
      console.log("\nTeam creation quota exhausted. Re-run this script after the reset.");
      process.exit(2);
    }
    continue;
  }

  const teamId = res.data.id;
  console.log(`Created team "${slug}" (${teamId})`);

  const transfer = await call(
    "POST",
    `/v9/projects/${PROJECT_TO_MOVE}/transfer`,
    { teamId },
  );
  console.log(`  transfer ${PROJECT_TO_MOVE}: ${transfer.status}`);

  const { data: projects } = await call(
    "GET",
    `/v9/projects?teamId=${teamId}&limit=25`,
  );
  for (const p of projects.projects || []) {
    console.log(
      `  ${p.name} -> ${(p.targets?.production?.alias || []).join(", ")}`,
    );
  }
  process.exit(0);
}

console.log("\nNo candidate slug accepted.");
