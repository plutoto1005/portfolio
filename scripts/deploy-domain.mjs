#!/usr/bin/env node
/**
 * One-shot deploy automation for the SUDARSHAN portfolio.
 *
 * Required env vars:
 *   VERCEL_TOKEN            Vercel access token (Account Settings -> Tokens)
 *   PROJECT_ID              optional, defaults to looking up by project name
 *   PROJECT_NAME            target project name (default: sudarshan)
 *   DOMAIN                  custom domain (default: sudarshan.portfolio)
 *
 * Optional (only for auto DNS):
 *   REGISTRAR               cloudflare | namecheap | godaddy | namesilo
 *   CF_API_TOKEN            Cloudflare API token (Zone:DNS:Edit + Zone:Read)
 *   NAMECHEAP_API_USER / NAMECHEAP_API_KEY
 *   GODADDY_KEY / GODADDY_SECRET
 *   NAMESILO_KEY
 *
 * Usage: node scripts/deploy-domain.mjs
 */

const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
const PROJECT_ID = process.env.PROJECT_ID;
const PROJECT_NAME = process.env.PROJECT_NAME || "sudarshan";
const DOMAIN = process.env.DOMAIN || "sudarshan.portfolio";
const API = "https://api.vercel.com";

if (!VERCEL_TOKEN) {
  console.error("Missing VERCEL_TOKEN");
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${VERCEL_TOKEN}`,
  "Content-Type": "application/json",
};

async function vercel(method, path, body) {
  const res = await fetch(`${API}${path}`, {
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
  if (!res.ok) {
    throw new Error(`Vercel ${method} ${path} -> ${res.status}: ${text.slice(0, 400)}`);
  }
  return data;
}

async function resolveProjectId() {
  if (PROJECT_ID) return PROJECT_ID;
  const { projects } = await vercel("GET", `/v9/projects?limit=100`);
  const match = projects.find(
    (p) => p.name === PROJECT_NAME || p.name.startsWith("rapid-lagoon"),
  );
  if (!match) throw new Error("Could not find project. Set PROJECT_ID explicitly.");
  return match.id;
}

async function dnsQuery(name, type) {
  const res = await fetch(
    `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`,
    { headers: { accept: "application/dns-json" } },
  );
  const data = await res.json();
  return (data.Answer || []).map((a) => a.data);
}

function detectRegistrar() {
  const map = {
    "ns1.vercel-dns.com": "vercel",
    "ns2.vercel-dns.com": "vercel",
    "ns1.cloudflare.com": "cloudflare",
    "ns2.cloudflare.com": "cloudflare",
    "ns1.dnsowl.com": "namecheap",
    "ns2.dnsowl.com": "namecheap",
    "dns1.registrar-servers.com": "namecheap",
    "ns1.namecheap.com": "namecheap",
    "ns1.godaddy.com": "godaddy",
    "ns2.godaddy.com": "godaddy",
    "ns1.namesilo.com": "namesilo",
    "ns2.namesilo.com": "namesilo",
  };
  const hits = Object.keys(map).filter((ns) =>
    registrarNS.some((x) => x.toLowerCase().endsWith(ns)),
  );
  return hits.length ? map[hits[0]] : "unknown";
}

async function applyDns(records) {
  const registrar = (process.env.REGISTRAR || detectRegistrar()).toLowerCase();
  console.log(`\nRegistrar detected: ${registrar}`);

  if (registrar === "cloudflare" && process.env.CF_API_TOKEN) {
    const token = process.env.CF_API_TOKEN;
    const zoneRes = await fetch(
      `https://api.cloudflare.com/client/v4/zones?name=${DOMAIN}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    const zoneJson = await zoneRes.json();
    const zoneId = zoneJson.result?.[0]?.id;
    if (!zoneId) throw new Error("Cloudflare zone not found for " + DOMAIN);

    for (const record of records) {
      const body = {
        type: record.type,
        name: record.name,
        content: record.value,
        ttl: 3600,
        proxied: false,
      };
      const existing = await fetch(
        `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records?type=${record.type}&name=${record.name}`,
        { headers: { Authorization: `Bearer ${token}` } },
      ).then((r) => r.json());

      const found = existing.result?.[0];
      const url = found
        ? `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records/${found.id}`
        : `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`;

      const res = await fetch(url, {
        method: found ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      console.log(`  ${record.type} ${record.name} -> ${record.value}: ${res.status}`);
    }
    return true;
  }

  if (registrar === "namecheap" && process.env.NAMECHEAP_API_KEY) {
    const { NAMECHEAP_API_USER: user, NAMECHEAP_API_KEY: key } = process.env;
    const clientIp = await fetch("https://api.ipify.org").then((r) => r.text());
    const ns = registrarNS.map((n) => n.replace(/\.$/, ""));
    const result = await fetch(
      `https://api.namecheap.com/xml.response?ApiUser=${user}&ApiKey=${key}&UserName=${user}&ClientIp=${clientIp}&Command=namecheap.domains.dns.setHosts&SLD=${DOMAIN.split(".")[0]}&TLD=${DOMAIN.split(".").slice(1).join(".")}&Host=${records
        .map((r) => `${r.name}|${r.type}|${r.value}`)
        .join("&Host=")}`,
    ).then((r) => r.text());
    console.log(result.slice(0, 500));
    return true;
  }

  if (registrar === "godaddy" && process.env.GODADDY_KEY) {
    const { GODADDY_KEY: key, GODADDY_SECRET: secret } = process.env;
    const auth = Buffer.from(`${key}:${secret}`).toString("base64");
    const res = await fetch(`https://api.godaddy.com/v1/domains/${DOMAIN}/records`, {
      headers: { Authorization: `Basic ${auth}` },
    });
    const current = (await res.json()).filter((r) => !records.some((x) => x.type === r.type && x.name === r.name));
    const merged = [...current, ...records.map((r) => ({ type: r.type, name: r.name, data: r.value, ttl: 3600 }))];
    const put = await fetch(`https://api.godaddy.com/v1/domains/${DOMAIN}/records`, {
      method: "PUT",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify(merged),
    });
    console.log(`  GoDaddy records updated: ${put.status}`);
    return true;
  }

  console.log("No API credentials for the registrar. Add these records manually:");
  for (const r of records) console.log(`  ${r.type}  ${r.name}  ->  ${r.value}`);
  return false;
}

const registrarNS = await dnsQuery(DOMAIN, "NS");

const projectId = await resolveProjectId();
console.log(`Project: ${projectId}`);

console.log(`\nRenaming project to "${PROJECT_NAME}"...`);
try {
  await vercel("PATCH", `/v9/projects/${projectId}`, { name: PROJECT_NAME });
  console.log("  renamed");
} catch (error) {
  console.log(`  rename skipped: ${error.message}`);
}

console.log(`\nAdding domain ${DOMAIN}...`);
try {
  await vercel("POST", `/v10/projects/${projectId}/domains`, { name: DOMAIN });
  console.log("  added");
} catch (error) {
  console.log(`  add skipped: ${error.message}`);
}

const domainInfo = await vercel("GET", `/v9/projects/${projectId}/domains`);
const info = (domainInfo.domains || []).find((d) => d.name === DOMAIN);
const records = (info?.verified?.[0]?.value ?? info?.verification?.[0]?.value ?? []) || [];
const recommended = info?.recommendedRecords || info?.apexRecords || [];

console.log("\nVercel recommended records:");
for (const r of recommended) console.log(`  ${r.type}  ${r.name}  ->  ${r.value}`);

const toApply = recommended.length
  ? recommended
  : [
      { type: "A", name: "@", value: "76.76.21.21" },
      { type: "CNAME", name: "www", value: "cname.vercel-dns.com" },
    ];

await applyDns(toApply);

console.log("\nRedeploying latest build to the project...");
const { spawnSync } = await import("node:child_process");
const deploy = spawnSync(
  "bun",
  ["x", "vercel@latest", "deploy", "--prod", "--yes"],
  {
    env: { ...process.env, VERCEL_TOKEN, VERCEL_ORG_ID: process.env.VERCEL_ORG_ID },
    stdio: "inherit",
  },
);
console.log(`  deploy exit code: ${deploy.status}`);

console.log("\nDone. Check https://" + DOMAIN + " in a minute.");
