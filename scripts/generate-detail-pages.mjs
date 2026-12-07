import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false, watch: null },
});

const content = await (async () => {
  try {
    return await server.ssrLoadModule("/src/content.js");
  } finally {
    await server.close();
  }
})();

const { portfolioContent, resumeProjectDetails, resumeExperienceDetails } = content;
const template = await readFile("dist/index.html", "utf8");
const routes = [
  ...resumeProjectDetails.map(({ id, title, objective }) => ({
    path: `project-details/${id}`,
    title,
    description: objective,
  })),
  ...resumeExperienceDetails.map(({ number, role, company, summary }) => ({
    path: `experience-details/${number}`,
    title: `${role} - ${company}`,
    description: summary,
  })),
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

await Promise.all(routes.map(async ({ path, title, description }) => {
  const pageTitle = escapeHtml(`${title} — ${portfolioContent.pageTitle}`);
  const pageDescription = escapeHtml(description || portfolioContent.description);
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${pageTitle}</title>`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*/g, (_, prefix) => prefix + pageTitle)
    .replace(/(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*/g,
      (_, prefix) => prefix + pageDescription);

  await mkdir(`dist/${path.split("/")[0]}`, { recursive: true });
  await writeFile(`dist/${path}.html`, html);
}));

console.log(`Generated metadata for ${routes.length} detail pages.`);
