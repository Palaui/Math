export interface PageFrame {
  title: string;
  root: string;
  body: string;
  version: string;
}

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
    <link rel="stylesheet" href="${frame.root}site.css" />
  </head>
  <body class="reading">
    <header><a href="${frame.root}index.html">Math</a></header>
    <main>
${frame.body}
    </main>
    <div class="version">${escapeHtml(frame.version)}</div>
  </body>
</html>
`;
}
