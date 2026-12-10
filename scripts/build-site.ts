import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'vite';
import { escapeHtml, pageHtml } from './site/layout.ts';
import { REPOSITORY_URL, relativeRoot, sitePathOf } from './site/links.ts';
import { createRenderer, firstHeading, firstParagraph, renderMarkdown } from './site/markdown.ts';

const OUTPUT = 'dist';
const PROJECTS = 'projects';

interface PackageInfo {
  version: string;
  phase: string;
}

interface ProjectEntry {
  name: string;
  title: string;
  pitchHtml: string;
  theoryPages: { title: string; sitePath: string }[];
  hasViz: boolean;
}

const packageInfo = JSON.parse(readFileSync('package.json', 'utf8')) as PackageInfo;
const version = `${packageInfo.phase} ${packageInfo.version}`;

function projectNames(): string[] {
  return readdirSync(PROJECTS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function vizEntries(): string[] {
  return projectNames()
    .map((name) => `${PROJECTS}/${name}/viz/index.html`)
    .filter((path) => existsSync(path));
}

function writePage(sitePath: string, title: string, body: string): void {
  const outputPath = join(OUTPUT, sitePath);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, pageHtml({ title, root: relativeRoot(sitePath), body, version }));
}

function buildTheoryPages(name: string): ProjectEntry['theoryPages'] {
  const folder = `${PROJECTS}/${name}/theory`;
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const sourcePath = `${folder}/${file}`;
      const page = renderMarkdown(readFileSync(sourcePath, 'utf8'), sourcePath);
      const sitePath = sitePathOf(sourcePath);
      writePage(sitePath, `${page.title} · Math`, page.html);
      return { title: page.title, sitePath };
    });
}

function projectEntry(name: string): ProjectEntry {
  const readmePath = `${PROJECTS}/${name}/README.md`;
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : `# ${name}`;
  return {
    name,
    title: firstHeading(readme) || name,
    pitchHtml: createRenderer(readmePath).render(firstParagraph(readme)),
    theoryPages: buildTheoryPages(name),
    hasViz: existsSync(`${PROJECTS}/${name}/viz/index.html`),
  };
}

function projectCard(project: ProjectEntry): string {
  const links = [
    ...project.theoryPages.map(
      (page) => `<li><a href="${page.sitePath}">${escapeHtml(page.title)}</a></li>`,
    ),
    ...(project.hasViz
      ? [`<li><a href="${PROJECTS}/${project.name}/viz/">Interactive page</a></li>`]
      : []),
    `<li><a href="${REPOSITORY_URL}/tree/main/${PROJECTS}/${project.name}">Source on GitHub</a></li>`,
  ];
  return `<section class="project">
  <h2>${escapeHtml(project.title)}</h2>
  ${project.pitchHtml}
  <ul>${links.join('')}</ul>
</section>`;
}

async function main(): Promise<void> {
  const entries = vizEntries();
  if (entries.length > 0) {
    await build({
      build: { outDir: OUTPUT, emptyOutDir: true, rollupOptions: { input: entries } },
    });
  } else {
    mkdirSync(OUTPUT, { recursive: true });
  }
  cpSync('site/style.css', join(OUTPUT, 'site.css'));
  cpSync('node_modules/katex/dist/katex.min.css', join(OUTPUT, 'katex/katex.min.css'));
  cpSync('node_modules/katex/dist/fonts', join(OUTPUT, 'katex/fonts'), { recursive: true });
  const projects = projectNames().map(projectEntry);
  const home = `<h1>Math</h1>
<p>Mathematical projects, each one exploring a theorem with its proofs, computations and generalizations. Source: <a href="${REPOSITORY_URL}">${REPOSITORY_URL}</a>.</p>
${projects.map(projectCard).join('\n')}`;
  writePage('index.html', 'Math', home);
  console.log(
    `Site built in ${OUTPUT}/: ${projects.length} project(s), ${entries.length} interactive page(s)`,
  );
}

await main();
