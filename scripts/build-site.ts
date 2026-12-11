import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { build } from 'vite';
import { type ContentsLink, type Crumb, escapeHtml, headerHtml, pageHtml } from './site/layout.ts';
import {
  type BackLink,
  highlightLean,
  identifierResolver,
  type LeanDeclaration,
  leanDeclarations,
  ROOT_MARK,
} from './site/lean.ts';
import { leanReferences, type ResultReference } from './site/leanReferences.ts';
import { RELEASE_BRANCH, REPOSITORY_URL, relativeRoot, sitePathOf } from './site/links.ts';
import { createRenderer, firstHeading, firstParagraph, renderMarkdown } from './site/markdown.ts';
import { type Action, actionsHtml, contentsAsCards } from './site/navigation.ts';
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

interface LeanIndex {
  snippets: Map<string, string>;
  linkFor: (identifier: string) => string | undefined;
  backLinks: Map<string, BackLink[]>;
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
const previewLabel = process.env.VITE_SITE_PREVIEW ? ' · Preview' : '';
const version = `${packageInfo.phase} ${packageInfo.version}${previewLabel}`;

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
      body: body.replaceAll(ROOT_MARK, relativeRoot(sitePath)),
      contents,
      version,
    }),
  );
}

function leanHref(declaration: LeanDeclaration): string {
  return `${ROOT_MARK}${sitePathOf(declaration.sourcePath)}#${declaration.name}`;
}

function referenceHref(reference: ResultReference): string {
  return `${ROOT_MARK}${reference.sitePath}#${reference.id}`;
}

async function buildLeanIndex(name: string, theorySources: string[]): Promise<LeanIndex> {
  const declarations = filesUnder(`${PROJECTS}/${name}/lean`, '.lean').flatMap((sourcePath) =>
    leanDeclarations(readFileSync(sourcePath, 'utf8'), sourcePath),
  );
  const byName = new Map(declarations.map((declaration) => [declaration.name, declaration]));
  const references = theorySources.flatMap((sourcePath) =>
    leanReferences(readFileSync(sourcePath, 'utf8'), sitePathOf(sourcePath)),
  );
  const resolve = identifierResolver(declarations.map((declaration) => declaration.name));
  const backLinks = new Map<string, BackLink[]>();
  for (const reference of references) {
    const links = backLinks.get(reference.name) ?? [];
    links.push({ label: reference.label, href: referenceHref(reference) });
    backLinks.set(reference.name, links);
  }
  const linkFor = (identifier: string): string | undefined => {
    const declaration = byName.get(resolve(identifier) ?? '');
    return declaration && leanHref(declaration);
  };
  const snippets = new Map<string, string>();
  for (const reference of references) {
    if (snippets.has(reference.name)) continue;
    const declaration = byName.get(reference.name);
    if (!declaration)
      throw new Error(`${reference.sitePath}: no Lean declaration ${reference.name}`);
    const pageLinkFor = (identifier: string): string | undefined => {
      const target = resolve(identifier);
      if (target === undefined) return undefined;
      const result = references.find((other) => other.name === target);
      return target !== declaration.name && result ? referenceHref(result) : linkFor(identifier);
    };
    const location = `${posix.relative(`${PROJECTS}/${name}/lean`, declaration.sourcePath)}, line ${declaration.startLine}`;
    const code = await highlightLean(declaration.code, {
      anchors: false,
      startLine: declaration.startLine,
      linkFor: pageLinkFor,
    });
    snippets.set(
      reference.name,
      `<div class="lean-snippet">\n<p class="lean-source"><code>${escapeHtml(declaration.name)}</code> <a href="${leanHref(declaration)}">${escapeHtml(location)}</a></p>\n<div class="code">${code}</div>\n</div>\n`,
    );
  }
  return { snippets, linkFor, backLinks };
}

function buildTheoryPages(
  name: string,
  projectTitle: string,
  sources: string[],
  lean: LeanIndex,
): SiteLink[] {
  const pages = sources.map((sourcePath) => ({
    sitePath: sitePathOf(sourcePath),
    ...renderMarkdown(readFileSync(sourcePath, 'utf8'), sourcePath, lean.snippets),
  }));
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

async function buildLeanPages(
  name: string,
  projectTitle: string,
  lean: LeanIndex,
): Promise<SiteLink[]> {
  const folder = `${PROJECTS}/${name}/lean`;
  const pages: SiteLink[] = [];
  for (const sourcePath of filesUnder(folder, '.lean')) {
    const title = posix.relative(folder, sourcePath);
    const sitePath = sitePathOf(sourcePath);
    const projectHref = linkFrom(sitePath, `${PROJECTS}/${name}/index.html`);
    const body = `<h1><code>${escapeHtml(title)}</code></h1>
<p class="lead">Lean 4 source of <a href="${projectHref}">${escapeHtml(projectTitle)}</a>, checked by <code>lake build</code>. <a href="${REPOSITORY_URL}/blob/${RELEASE_BRANCH}/${sourcePath}">View on GitHub</a></p>
<div class="code">${await highlightLean(readFileSync(sourcePath, 'utf8'), { linkFor: lean.linkFor, backLinks: lean.backLinks })}</div>`;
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

function mainLeanPage(project: ProjectEntry): SiteLink | undefined {
  const length = (link: SiteLink) =>
    readFileSync(link.sitePath.replace(/\.html$/, '.lean'), 'utf8').length;
  return [...project.leanPages].sort((first, second) => length(second) - length(first))[0];
}

function projectActions(project: ProjectEntry, fromSitePath: string, overview: boolean): Action[] {
  const firstPage = project.theoryPages[0];
  const leanPage = mainLeanPage(project);
  const actions: Action[] = [];
  if (overview) {
    actions.push({
      label: 'Read the project',
      href: linkFrom(fromSitePath, project.sitePath),
      primary: true,
    });
  } else if (firstPage) {
    actions.push({
      label: 'Start reading',
      href: linkFrom(fromSitePath, firstPage.sitePath),
      primary: true,
    });
  }
  if (project.hasViz) {
    actions.push({
      label: 'Interactive page',
      href: linkFrom(fromSitePath, `${PROJECTS}/${project.name}/viz/index.html`).replace(
        /index\.html$/,
        '',
      ),
    });
  }
  if (!overview && leanPage) {
    actions.push({ label: 'Lean formalization', href: linkFrom(fromSitePath, leanPage.sitePath) });
  }
  if (!overview) {
    actions.push({
      label: 'Source on GitHub',
      href: `${REPOSITORY_URL}/tree/${RELEASE_BRANCH}/${PROJECTS}/${project.name}`,
      external: true,
    });
  }
  return actions;
}

function buildProjectPage(project: ProjectEntry, readmePath: string): void {
  const page = renderMarkdown(readFileSync(readmePath, 'utf8'), readmePath);
  const body = contentsAsCards(page.html);
  const firstSection = body.indexOf('<h2');
  const actions = actionsHtml(projectActions(project, project.sitePath, false));
  const html =
    firstSection === -1
      ? `${body}${actions}`
      : `${body.slice(0, firstSection)}${actions}${body.slice(firstSection)}`;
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
  const folder = `${PROJECTS}/${name}`;
  const theorySources = inReadingOrder(filesUnder(`${folder}/theory`, '.md'), readme, folder);
  const lean = await buildLeanIndex(name, theorySources);
  const project: ProjectEntry = {
    name,
    title,
    pitchHtml: createRenderer(readmePath).render(firstParagraph(readme)),
    sitePath: `${PROJECTS}/${name}/index.html`,
    theoryPages: buildTheoryPages(name, title, theorySources, lean),
    leanPages: await buildLeanPages(name, title, lean),
    hasViz: existsSync(`${PROJECTS}/${name}/viz/index.html`),
  };
  if (existsSync(readmePath)) buildProjectPage(project, readmePath);
  return project;
}

function projectCard(project: ProjectEntry): string {
  return `<section class="card">
  <h2><a href="${project.sitePath}">${escapeHtml(project.title)}</a></h2>
  ${project.pitchHtml}
  ${actionsHtml(projectActions(project, 'index.html', true))}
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
