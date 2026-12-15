import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const base = new URL(process.env.URL);
if (base.protocol !== "https:" || base.pathname !== "/") {
  throw new Error("Expected Netlify's HTTPS site URL");
}

mkdirSync("dist", { recursive: true });
for (const dir of ["assets", "src"]) {
  cpSync(dir, "dist/" + dir, { recursive: true });
}

for (const file of ["index.html", "404.html", "privacy.html", "accessibility.html", "sitemap.xml"]) {
  const page = readFileSync(file, "utf8")
    .replaceAll("https://dolevmishali.github.io/euca_design/", base.href)
    .replaceAll("/euca_design/", "/")
    .replaceAll("GitHub Pages", "Netlify");
  writeFileSync("dist/" + file, page);
}
