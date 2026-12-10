import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { build } from 'vite';
import { type ContentsLink, type Crumb, escapeHtml, headerHtml, pageHtml } from './site/layout.ts';
import { highlightLean } from './site/lean.ts';
import { RELEASE_BRANCH, REPOSITORY_URL, relativeRoot, sitePathOf } from './site/links.ts';
import { createRenderer, firstHeading, firstParagraph, renderMarkdown } from './site/markdown.ts';
import { inReadingOrder, pagerHtml } from './site/pager.ts';

const OUTPUT = 'dist';
const PROJECTS = 'projects';
const SITE_SCRIPT = 'site/site.ts';
const THEME_BOOT = 'site/theme-boot.ts';
const EMPTY_HEADER = '<header class="site-header"></header>';

interface PackageInfo {
  version: string;
  phase: string;
}

interface SiteLink {
  title: string;
  sitePath: string;
}

interface ProjectEntry {
  name: string;
  title: string;
  pitchHtml: string;
  sitePath: string;
  theoryPages: SiteLink[];
  leanPages: SiteLink[];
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

function filesUnder(folder: string, extension: string): string[] {
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => posix.join(entry.parentPath.replaceAll('\\', '/'), entry.name))
    .sort();
}

function linkFrom(fromSitePath: string, toSitePath: string): string {
  return posix.relative(posix.dirname(fromSitePath), toSitePath);
}

function projectCrumb(sitePath: string, name: string, title: string): Crumb {
  return { label: title, href: linkFrom(sitePath, `${PROJECTS}/${name}/index.html`) };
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

function buildTheoryPages(name: string, projectTitle: string, readme: string): SiteLink[] {
  const folder = `${PROJECTS}/${name}`;
  const pages = inReadingOrder(filesUnder(`${folder}/theory`, '.md'), readme, folder).map(
    (sourcePath) => ({
      sitePath: sitePathOf(sourcePath),
      ...renderMarkdown(readFileSync(sourcePath, 'utf8'), sourcePath),
    }),
  );
  pages.forEach((page, index) => {
    const neighbour = (other: (typeof pages)[number] | undefined) =>
      other && { title: other.title, href: linkFrom(page.sitePath, other.sitePath) };
    writePage(
      page.sitePath,
      `${page.title} · Math`,
      [projectCrumb(page.sitePath, name, projectTitle), { label: page.title }],
      `${page.html}${pagerHtml(neighbour(pages[index - 1]), neighbour(pages[index + 1]))}`,
      page.contents,
    );
  });
  return pages.map((page) => ({ title: page.title, sitePath: page.sitePath }));
}

async function buildLeanPages(name: string, projectTitle: string): Promise<SiteLink[]> {
  const folder = `${PROJECTS}/${name}/lean`;
  const pages: SiteLink[] = [];
  for (const sourcePath of filesUnder(folder, '.lean')) {
    const title = posix.relative(folder, sourcePath);
    const sitePath = sitePathOf(sourcePath);
    const projectHref = linkFrom(sitePath, `${PROJECTS}/${name}/index.html`);
    const body = `<h1><code>${escapeHtml(title)}</code></h1>
<p class="lead">Lean 4 source of <a href="${projectHref}">${escapeHtml(projectTitle)}</a>, checked by <code>lake build</code>. <a href="${REPOSITORY_URL}/blob/${RELEASE_BRANCH}/${sourcePath}">View on GitHub</a></p>
<div class="code">${await highlightLean(readFileSync(sourcePath, 'utf8'))}</div>`;
    writePage(
      sitePath,
      `${title} · ${projectTitle} · Math`,
      [projectCrumb(sitePath, name, projectTitle), { label: title }],
      body,
    );
    pages.push({ title, sitePath });
  }
  return pages;
}

function linkList(fromSitePath: string, links: SiteLink[], asCode = false): string {
  return links
    .map((link) => {
      const label = asCode ? `<code>${escapeHtml(link.title)}</code>` : escapeHtml(link.title);
      return `<li><a href="${linkFrom(fromSitePath, link.sitePath)}">${label}</a></li>`;
    })
    .join('');
}

function projectLinksHtml(project: ProjectEntry): string {
  const groups = [
    project.theoryPages.length > 0
      ? `<div><h3>Theory</h3><ul>${linkList(project.sitePath, project.theoryPages)}</ul></div>`
      : '',
    project.hasViz
      ? `<div><h3>Interactive</h3><ul><li><a href="viz/">Interactive page</a></li></ul></div>`
      : '',
    project.leanPages.length > 0
      ? `<div id="lean"><h3>Lean</h3><ul>${linkList(project.sitePath, project.leanPages, true)}</ul></div>`
      : '',
    `<div><h3>Code</h3><ul><li><a href="${REPOSITORY_URL}/tree/${RELEASE_BRANCH}/${PROJECTS}/${project.name}">Source on GitHub</a></li></ul></div>`,
  ];
  return `<nav class="project-links" aria-label="Project pages">${groups.join('')}</nav>`;
}

function buildProjectPage(project: ProjectEntry, readmePath: string): void {
  const page = renderMarkdown(readFileSync(readmePath, 'utf8'), readmePath);
  const firstSection = page.html.indexOf('<h2');
  const links = projectLinksHtml(project);
  const html =
    firstSection === -1
      ? `${page.html}${links}`
      : `${page.html.slice(0, firstSection)}${links}${page.html.slice(firstSection)}`;
  writePage(
    project.sitePath,
    `${project.title} · Math`,
    [{ label: project.title }],
    html,
    page.contents,
  );
}

async function projectEntry(name: string): Promise<ProjectEntry> {
  const readmePath = `${PROJECTS}/${name}/README.md`;
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : `# ${name}`;
  const title = firstHeading(readme) || name;
  const project: ProjectEntry = {
    name,
    title,
    pitchHtml: createRenderer(readmePath).render(firstParagraph(readme)),
    sitePath: `${PROJECTS}/${name}/index.html`,
    theoryPages: buildTheoryPages(name, title, readme),
    leanPages: await buildLeanPages(name, title),
    hasViz: existsSync(`${PROJECTS}/${name}/viz/index.html`),
  };
  if (existsSync(readmePath)) buildProjectPage(project, readmePath);
  return project;
}

function projectCard(project: ProjectEntry): string {
  const links = [
    ...project.theoryPages.map(
      (page) => `<li><a href="${page.sitePath}">${escapeHtml(page.title)}</a></li>`,
    ),
    ...(project.hasViz
      ? [`<li><a href="${PROJECTS}/${project.name}/viz/">Interactive page</a></li>`]
      : []),
    ...(project.leanPages.length > 0
      ? [`<li><a href="${project.sitePath}#lean">Lean</a></li>`]
      : []),
  ];
  return `<section class="card">
  <h2><a href="${project.sitePath}">${escapeHtml(project.title)}</a></h2>
  ${project.pitchHtml}
  <ul class="card-links">${links.join('')}</ul>
</section>`;
}

function injectHeader(project: ProjectEntry): void {
  const path = join(OUTPUT, PROJECTS, project.name, 'viz', 'index.html');
  const sitePath = `${PROJECTS}/${project.name}/viz/index.html`;
  const header = headerHtml(
    crumbsFor(sitePath, [
      projectCrumb(sitePath, project.name, project.title),
      { label: 'Interactive page' },
    ]),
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
  const projects: ProjectEntry[] = [];
  for (const name of projectNames()) projects.push(await projectEntry(name));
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
