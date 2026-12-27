import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) throw new Error("POSTS.json must list between 1 and 4 post URLs");
if (new Set(posts).size !== posts.length) throw new Error("POSTS.json must not contain duplicate post URLs");
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./POSTS.json", import.meta.url), "/output/POSTS.json");
for (const url of posts) if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) throw new Error(`bad post url: ${url}`);
console.log(`POSTS.json (${posts.length} posts) copied to /output`);
