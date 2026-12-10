import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'vite';
import { type ContentsLink, type Crumb, escapeHtml, headerHtml, pageHtml } from './site/layout.ts';
import { REPOSITORY_URL, relativeRoot, sitePathOf } from './site/links.ts';
import { createRenderer, firstHeading, firstParagraph, renderMarkdown } from './site/markdown.ts';

const OUTPUT = 'dist';
const PROJECTS = 'projects';
const SITE_SCRIPT = 'site/site.ts';
const THEME_BOOT = 'site/theme-boot.ts';
const EMPTY_HEADER = '<header class="site-header"></header>';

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

function crumbsFor(sitePath: string, trail: Crumb[]): Crumb[] {
  return [{ label: 'Math', href: `${relativeRoot(sitePath)}index.html` }, ...trail];
}

function writePage(
  sitePath: string,
  title: string,
  trail: Crumb[],
  body: string,
  contents: ContentsLink[] = [],
): void {
  const outputPath = join(OUTPUT, sitePath);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(
    outputPath,
    pageHtml({
      title,
      root: relativeRoot(sitePath),
      crumbs: crumbsFor(sitePath, trail),
      body,
      contents,
      version,
    }),
  );
}

function buildTheoryPages(name: string, projectTitle: string): ProjectEntry['theoryPages'] {
  const folder = `${PROJECTS}/${name}/theory`;
  if (!existsSync(folder)) return [];
  return readdirSync(folder)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const sourcePath = `${folder}/${file}`;
      const page = renderMarkdown(readFileSync(sourcePath, 'utf8'), sourcePath);
      const sitePath = sitePathOf(sourcePath);
      writePage(
        sitePath,
        `${page.title} · Math`,
        [{ label: projectTitle }, { label: page.title }],
        page.html,
        page.contents,
      );
      return { title: page.title, sitePath };
    });
}

function projectEntry(name: string): ProjectEntry {
  const readmePath = `${PROJECTS}/${name}/README.md`;
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : `# ${name}`;
  const title = firstHeading(readme) || name;
  return {
    name,
    title,
    pitchHtml: createRenderer(readmePath).render(firstParagraph(readme)),
    theoryPages: buildTheoryPages(name, title),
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
  return `<section class="card">
  <h2>${escapeHtml(project.title)}</h2>
  ${project.pitchHtml}
  <ul class="card-links">${links.join('')}</ul>
</section>`;
}

function injectHeader(project: ProjectEntry): void {
  const path = join(OUTPUT, PROJECTS, project.name, 'viz', 'index.html');
  const sitePath = `${PROJECTS}/${project.name}/viz/index.html`;
  const header = headerHtml(
    crumbsFor(sitePath, [{ label: project.title }, { label: 'Interactive page' }]),
  );
  const html = readFileSync(path, 'utf8');
  if (!html.includes(EMPTY_HEADER)) throw new Error(`${path} has no empty site header to fill`);
  writeFileSync(path, html.replace(EMPTY_HEADER, header));
}

async function buildScripts(entries: string[]): Promise<void> {
  await build({
    logLevel: 'warn',
    build: {
      outDir: OUTPUT,
      emptyOutDir: true,
      rollupOptions: {
        input: [SITE_SCRIPT, ...entries],
        output: {
          entryFileNames: (chunk) =>
            chunk.name === 'site' ? 'site.js' : 'assets/[name]-[hash].js',
        },
      },
    },
  });
  await build({
    configFile: false,
    logLevel: 'warn',
    build: {
      outDir: OUTPUT,
      emptyOutDir: false,
      lib: { entry: THEME_BOOT, formats: ['iife'], name: 'mathTheme', fileName: () => 'theme.js' },
    },
  });
}

async function main(): Promise<void> {
  const entries = vizEntries();
  await buildScripts(entries);
  cpSync('site/style.css', join(OUTPUT, 'site.css'));
  cpSync('node_modules/katex/dist/katex.min.css', join(OUTPUT, 'katex/katex.min.css'));
  cpSync('node_modules/katex/dist/fonts', join(OUTPUT, 'katex/fonts'), { recursive: true });
  const projects = projectNames().map(projectEntry);
  for (const project of projects.filter((entry) => entry.hasViz)) injectHeader(project);
  const home = `<h1>Math</h1>
<p class="lead">Mathematical projects, each one exploring a theorem with its proofs, computations and generalizations.</p>
${projects.map(projectCard).join('\n')}`;
  writePage('index.html', 'Math', [], home);
  console.log(
    `Site built in ${OUTPUT}/: ${projects.length} project(s), ${entries.length} interactive page(s)`,
  );
}

await main();
