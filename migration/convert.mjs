// One-time migration: WordPress (REST API dump in migration/wp/) -> Markdown posts + local images.
// Run: npm run migrate
import fs from "node:fs";
import path from "node:path";
import TurndownService from "turndown";

const WP = "migration/wp";
const POSTS = "src/content/posts";
const IMG = "public/images";
fs.mkdirSync(POSTS, { recursive: true });
fs.mkdirSync(IMG, { recursive: true });

const read = (f) => JSON.parse(fs.readFileSync(path.join(WP, f), "utf8"));
const posts = read("posts.json");
const media = Object.fromEntries(read("media.json").map((m) => [m.id, m]));
const tags = Object.fromEntries(read("tags.json").map((t) => [t.id, t.name]));
const comments = read("comments.json");

const decode = (s) =>
  s.replace(/&#8217;/g, "’").replace(/&#8216;/g, "‘").replace(/&#8220;/g, "“").replace(/&#8221;/g, "”")
   .replace(/&#8211;/g, "–").replace(/&#8212;/g, "—").replace(/&#8230;/g, "…").replace(/&amp;/g, "&")
   .replace(/&nbsp;/g, " ").replace(/&#038;/g, "&").replace(/&#8230;/g, "…");
const strip = (h) => decode(h.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
// first full sentence(s) up to ~170 characters
const summary = (t) => {
  const parts = t.match(/[^.!?]+[.!?]+["”’]?/g) || [t];
  let out = "";
  for (const s of parts) { if ((out + s).length > 170 && out) break; out += s; }
  return out.trim();
};
const yaml = (s) => JSON.stringify(s); // JSON strings are valid YAML

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", emDelimiter: "*" });

async function download(url) {
  const name = path.basename(new URL(url).pathname).toLowerCase();
  const out = path.join(IMG, name);
  if (!fs.existsSync(out)) {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  }
  return `/images/${name}`;
}

for (const p of posts) {
  let html = p.content.rendered;
  for (const m of html.matchAll(/https:\/\/hamdimohamud\.com\/wp-content\/uploads\/[^"' )]+/g)) {
    html = html.replace(m[0], await download(m[0]));
  }
  const body = decode(td.turndown(html)).replace(/\n{3,}/g, "\n\n").trim();
  const cover = p.featured_media && media[p.featured_media] ? await download(media[p.featured_media].source_url) : null;
  const old = comments
    .filter((c) => c.post === p.id)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((c) => ({ author: c.author_name, date: c.date.slice(0, 10), text: strip(c.content.rendered) }));
  const fm = [
    "---",
    `title: ${yaml(strip(p.title.rendered))}`,
    `date: ${p.date.slice(0, 10)}`,
    `description: ${yaml(summary(strip(p.excerpt.rendered).replace(/\s*\[…\]$/, "")))}`,
    cover ? `cover: ${yaml(cover)}` : null,
    `tags: [${p.tags.map((t) => yaml(tags[t])).join(", ")}]`,
    old.length ? `oldComments:\n${old.map((c) => `  - author: ${yaml(c.author)}\n    date: ${c.date}\n    text: ${yaml(c.text)}`).join("\n")}` : null,
    "---",
  ].filter(Boolean).join("\n");
  fs.writeFileSync(path.join(POSTS, `${p.slug}.md`), `${fm}\n\n${body}\n`);
  console.log("✓", p.slug, cover ? "(cover)" : "", old.length ? `(${old.length} comments)` : "");
}
// logo + favicon
for (const id of [10, 28]) if (media[id]) console.log("✓", await download(media[id].source_url));
