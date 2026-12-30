// Replaces legacy <header> / .project-subnav / legacy <footer> in a repo's docs HTML
// with the static Hubbard Labs header, mobile menu, breadcrumbs, and footer.
export const HL_STYLE = `<style id="hl-header-style">
  .hl-hdr {
    position: sticky;
    top: 0;
    z-index: 9999;
    border-bottom: 1px solid #262626;
    background: rgba(10, 10, 10, 0.88);
    backdrop-filter: blur(14px) saturate(140%);
    -webkit-backdrop-filter: blur(14px) saturate(140%);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: #ffffff;
    -webkit-font-smoothing: antialiased;
  }
  .hl-hdr *, .hl-hdr *::before, .hl-hdr *::after,
  .hl-crumbbar *, .hl-crumbbar *::before, .hl-crumbbar *::after,
  .hl-ft *, .hl-ft *::before, .hl-ft *::after {
    box-sizing: border-box;
  }
  .hl-hdr a, .hl-crumbbar a, .hl-ft a { color: inherit; text-decoration: none; }
  .hl-wrap {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 clamp(16px, 4vw, 48px);
  }
  .hl-row {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .hl-brand { display: inline-flex; align-items: center; gap: 12px; }
  .hl-mark {
    width: 32px;
    height: 32px;
    background: #ffffff;
    color: #0a0a0a;
    display: grid;
    place-items: center;
    font-weight: 800;
    font-size: 14px;
    letter-spacing: -0.04em;
    flex: none;
    transition: background-color 0.2s;
  }
  .hl-brand:hover .hl-mark { background: #60a5fa; }
  .hl-meta { display: flex; flex-direction: column; line-height: 1.2; }
  .hl-name { font-weight: 800; font-size: 13px; letter-spacing: -0.02em; color: #ffffff; }
  .hl-sub {
    font: 10px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #9ca3af;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .hl-desk { display: flex; align-items: center; gap: 4px; }
  .hl-nl {
    font: 500 12.5px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #9ca3af;
    padding: 8px 11px;
    letter-spacing: 0.02em;
    transition: color 0.2s;
    white-space: nowrap;
  }
  .hl-nl:hover { color: #ffffff; }
  .hl-mobile { display: none; position: relative; }
  .hl-mobile summary {
    list-style: none;
    cursor: pointer;
    font: 500 12px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #ffffff;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 8px 10px;
    border: 1px solid #262626;
  }
  .hl-mobile summary::-webkit-details-marker { display: none; }
  .hl-mpanel {
    position: absolute;
    right: 0;
    top: calc(100% + 8px);
    min-width: 210px;
    background: #0a0a0a;
    border: 1px solid #262626;
    padding: 8px;
    display: grid;
    gap: 2px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
    z-index: 10000;
  }
  .hl-mpanel a {
    display: block;
    padding: 9px 10px;
    font: 500 12.5px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #9ca3af;
  }
  .hl-mpanel a:hover { color: #ffffff; background: #121212; }
  .hl-crumbbar {
    background: #121212;
    border-bottom: 1px solid #262626;
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .hl-crumbrow {
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding-top: 6px;
    padding-bottom: 6px;
    font-size: 12px;
    color: #9ca3af;
  }
  .hl-crumbs { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .hl-crumbs a:hover { color: #ffffff; }
  .hl-sep { color: #52525b; }
  .hl-curr { color: #ffffff; font-weight: 600; }
  .hl-actions { display: flex; align-items: center; gap: 14px; }
  .hl-actions a:hover { color: #60a5fa; }
  .hl-ft {
    background: #0a0a0a;
    border-top: 1px solid #262626;
    color: #9ca3af;
    font: 12px/1.6 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    margin-top: 64px;
  }
  .hl-ft-row {
    padding-top: 24px;
    padding-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }
  .hl-ft strong { color: #ffffff; font-weight: 600; }
  .hl-ft-links { display: flex; gap: 18px; flex-wrap: wrap; }
  .hl-ft-links a:hover { color: #60a5fa; }
  @media (max-width: 820px) {
    .hl-desk { display: none; }
    .hl-mobile { display: block; }
  }
</style>`;

export function renderHeader(repo) {
  const repoUrl = `https://github.com/bhubbard/${repo}`;
  const projectUrl = `https://hubbardlabs.com/projects/${repo}/`;
  return `<header class="hl-hdr">
  <div class="hl-wrap hl-row">
    <a href="https://hubbardlabs.com/" class="hl-brand">
      <span class="hl-mark" aria-hidden="true">HL</span>
      <span class="hl-meta">
        <span class="hl-name">HUBBARD LABS</span>
        <span class="hl-sub">Docs &amp; Demos</span>
      </span>
    </a>
    <nav class="hl-desk" aria-label="Hubbard Labs">
      <a href="https://hubbardlabs.com/" class="hl-nl">Home</a>
      <a href="https://hubbardlabs.com/projects/" class="hl-nl">Projects</a>
      <a href="https://hubbardlabs.com/topics/" class="hl-nl">Topics</a>
      <a href="https://docs.hubbardlabs.com/" class="hl-nl">Docs</a>
      <a href="${repoUrl}" class="hl-nl" target="_blank" rel="noopener">GitHub ↗</a>
    </nav>
    <details class="hl-mobile">
      <summary>Menu</summary>
      <nav class="hl-mpanel" aria-label="Mobile">
        <a href="https://hubbardlabs.com/">Home</a>
        <a href="https://hubbardlabs.com/projects/">Projects</a>
        <a href="https://hubbardlabs.com/topics/">Topics</a>
        <a href="https://docs.hubbardlabs.com/">Docs &amp; Demos</a>
        <a href="${repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>
      </nav>
    </details>
  </div>
</header>
<div class="hl-crumbbar">
  <div class="hl-wrap hl-crumbrow">
    <nav class="hl-crumbs" aria-label="Breadcrumb">
      <a href="https://hubbardlabs.com/">Hubbard Labs</a>
      <span class="hl-sep">/</span>
      <a href="https://hubbardlabs.com/projects/">Projects</a>
      <span class="hl-sep">/</span>
      <a href="${projectUrl}">${repo}</a>
      <span class="hl-sep">/</span>
      <span class="hl-curr">Docs</span>
    </nav>
    <div class="hl-actions">
      <a href="${projectUrl}">Project Page</a>
      <a href="${repoUrl}" target="_blank" rel="noopener">Source ↗</a>
    </div>
  </div>
</div>`;
}

export function renderFooter() {
  const year = new Date().getFullYear();
  return `<footer class="hl-ft">
  <div class="hl-wrap hl-ft-row">
    <span><strong>HUBBARD LABS</strong> · © ${year} Brandon Hubbard · Los Angeles, CA</span>
    <nav class="hl-ft-links" aria-label="Footer">
      <a href="https://hubbardlabs.com/">Home</a>
      <a href="https://hubbardlabs.com/projects/">Projects</a>
      <a href="https://docs.hubbardlabs.com/">Docs</a>
      <a href="https://github.com/bhubbard" target="_blank" rel="noopener">GitHub</a>
      <a href="https://brandonhubbard.com/" target="_blank" rel="noopener">brandonhubbard.com</a>
    </nav>
  </div>
</footer>`;
}

function removeBalancedDivByClass(html, className) {
  const re = new RegExp(`<div\\b[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, 'i');
  const m = re.exec(html);
  if (!m) return html;
  let pos = m.index + m[0].length;
  let depth = 1;
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = pos;
  let t;
  while ((t = tagRe.exec(html)) !== null) {
    if (t[0].startsWith('</')) depth--;
    else depth++;
    if (depth === 0) {
      return html.slice(0, m.index) + html.slice(tagRe.lastIndex);
    }
  }
  return html;
}

export function applyHubbardLabsTemplate(html, repo) {
  // 1. Remove old external chrome script tag if present
  html = html.replace(/\s*<script[^>]*hubbardlabs-chrome\.js[^>]*><\/script>\s*/gi, '\n');

  // 2. Remove existing hl-header-style / hl-hdr / hl-crumbbar / hl-ft if re-running
  html = html.replace(/<style id="hl-header-style">[\s\S]*?<\/style>\s*/gi, '');
  html = html.replace(/<header class="hl-hdr">[\s\S]*?<\/header>\s*<div class="hl-crumbbar">[\s\S]*?<\/div>\s*<\/div>\s*/gi, '');
  html = html.replace(/<footer class="hl-ft">[\s\S]*?<\/footer>\s*/gi, '');

  // 3. Inject scoped CSS into <head>
  if (/<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, `${HL_STYLE}\n</head>`);
  } else {
    html = `${HL_STYLE}\n${html}`;
  }

  // 4. Replace the first <header ...>...</header> with the new Hubbard Labs header + breadcrumbs
  const hdrHtml = renderHeader(repo);
  if (/<header\b[^>]*>[\s\S]*?<\/header>/i.test(html)) {
    html = html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, hdrHtml);
  } else if (/<body\b[^>]*>/i.test(html)) {
    html = html.replace(/<body\b[^>]*>/i, (m) => `${m}\n${hdrHtml}`);
  }

  // 5. Remove legacy .project-subnav / .subnav-bar
  html = removeBalancedDivByClass(html, 'project-subnav');
  html = removeBalancedDivByClass(html, 'subnav-bar');

  // 6. Replace legacy Brandon Hubbard footers
  html = html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, (m) => {
    if (/BRANDON HUBBARD|brandonhubbard\.com|CODE\.BRANDONHUBBARD\.COM|Engineering Portal/i.test(m)) {
      return renderFooter();
    }
    return m;
  });

  return html;
}
