export interface PageFrame {
  title: string;
  root: string;
  body: string;
  version: string;
}

const STYLE = `
  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; color: #1d1d1f; background: #fbfbfd; }
  header, main, footer { max-width: 46rem; margin: 0 auto; padding: 0 1.25rem; }
  header { padding-top: 1rem; font-size: 0.95rem; }
  header a { color: #555; text-decoration: none; }
  main { padding-bottom: 3rem; }
  a { color: #0b5cad; }
  table { border-collapse: collapse; margin: 1rem 0; }
  th, td { border: 1px solid #d8d8de; padding: 0.35rem 0.6rem; text-align: left; vertical-align: top; }
  code { background: #eef0f4; padding: 0.1rem 0.3rem; border-radius: 4px; font-size: 0.9em; }
  pre code { display: block; padding: 0.75rem; overflow-x: auto; }
  .katex-display { overflow-x: auto; overflow-y: hidden; }
  .project { margin: 1.5rem 0; padding: 1rem 1.25rem; background: #fff; border: 1px solid #e3e3e8; border-radius: 10px; }
  .version { position: fixed; left: 6px; bottom: 2px; font-size: 9px; opacity: 0.5; }
`;

export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function pageHtml(frame: PageFrame): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(frame.title)}</title>
    <link rel="stylesheet" href="${frame.root}katex/katex.min.css" />
    <style>${STYLE}</style>
  </head>
  <body>
    <header><a href="${frame.root}index.html">Math</a></header>
    <main>
${frame.body}
    </main>
    <div class="version">${escapeHtml(frame.version)}</div>
  </body>
</html>
`;
}
