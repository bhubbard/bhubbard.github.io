(() => {
  if (customElements.get('hubbardlabs-chrome')) return;

  const REPO_MATCH = window.location.pathname.match(/^\/([^/]+)(?:\/(.*))?$/);
  const RESERVED = new Set(['', 'assets', 'api', 'scripts', 'index.html']);
  const RAW_SLUG = REPO_MATCH && !RESERVED.has(REPO_MATCH[1]) ? REPO_MATCH[1] : '';

  const SITE_URL = 'https://hubbardlabs.com';
  const DOCS_URL = 'https://docs.hubbardlabs.com';
  const GH_OWNER = 'bhubbard';

  const ensureFonts = () => {
    if (document.querySelector('link[data-hl-fonts]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.hlFonts = '1';
    link.href =
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  };

  class HubbardLabsChrome extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      ensureFonts();

      const repo = this.getAttribute('repo') || RAW_SLUG;
      const isRoot = !repo;
      const repoUrl = repo ? `https://github.com/${GH_OWNER}/${repo}` : `https://github.com/${GH_OWNER}`;
      const projectUrl = repo ? `${SITE_URL}/projects/${repo}/` : `${SITE_URL}/projects/`;

      const shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          :host {
            --void: #0a0a0a;
            --charcoal: #121212;
            --concrete: #262626;
            --titanium: #ffffff;
            --steel: #9ca3af;
            --cobalt: #60a5fa;
            --display: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            --max: 1320px;
            --gutter: clamp(16px, 4vw, 48px);
            display: block;
            font-family: var(--display);
            color: var(--titanium);
            -webkit-font-smoothing: antialiased;
          }
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          a { color: inherit; text-decoration: none; }

          .hdr {
            position: sticky;
            top: 0;
            z-index: 9999;
            border-bottom: 1px solid var(--concrete);
            background: rgba(10, 10, 10, 0.86);
            backdrop-filter: blur(14px) saturate(140%);
            -webkit-backdrop-filter: blur(14px) saturate(140%);
          }
          .wrap {
            width: 100%;
            max-width: var(--max);
            margin: 0 auto;
            padding: 0 var(--gutter);
          }
          .row {
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }
          .brand {
            display: inline-flex;
            align-items: center;
            gap: 12px;
          }
          .mark {
            width: 32px;
            height: 32px;
            background: var(--titanium);
            color: var(--void);
            display: grid;
            place-items: center;
            font-weight: 800;
            font-size: 14px;
            letter-spacing: -0.04em;
            flex: none;
            transition: background-color 0.2s;
          }
          .brand:hover .mark { background: var(--cobalt); }
          .meta { display: flex; flex-direction: column; line-height: 1.2; }
          .name { font-weight: 800; font-size: 13px; letter-spacing: -0.02em; color: var(--titanium); }
          .sub { font: 10px var(--mono); color: var(--steel); letter-spacing: 0.08em; text-transform: uppercase; }

          .desk { display: flex; align-items: center; gap: 4px; }
          .nl {
            font: 500 12.5px var(--mono);
            color: var(--steel);
            padding: 8px 11px;
            letter-spacing: 0.02em;
            transition: color 0.2s;
            white-space: nowrap;
          }
          .nl:hover, .nl.on { color: var(--titanium); }
          .nl.on { box-shadow: inset 0 -2px 0 var(--cobalt); }

          .mbtn {
            display: none;
            align-items: center;
            gap: 10px;
            height: 40px;
            padding: 0 4px 0 12px;
            background: none;
            border: 0;
            color: var(--titanium);
            font: 500 12px var(--mono);
            letter-spacing: 0.1em;
            text-transform: uppercase;
            cursor: pointer;
          }
          .burger { position: relative; width: 20px; height: 12px; }
          .burger i {
            position: absolute; left: 0; right: 0; height: 1.5px; background: currentColor;
            transition: transform 0.3s, top 0.3s;
          }
          .burger i:first-child { top: 2px; }
          .burger i:last-child { top: 9px; }
          .mbtn[aria-expanded="true"] .burger i:first-child { top: 5px; transform: rotate(45deg); }
          .mbtn[aria-expanded="true"] .burger i:last-child { top: 5px; transform: rotate(-45deg); }

          .mnav {
            border-bottom: 1px solid var(--concrete);
            background: var(--void);
            padding: 16px var(--gutter) 20px;
          }
          .mnav[hidden] { display: none; }
          .mnav ol { list-style: none; display: grid; gap: 4px; }
          .mnav a {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 4px;
            font: 500 14px var(--mono);
            color: var(--steel);
            border-bottom: 1px solid rgba(38, 38, 38, 0.55);
          }
          .mnav a:hover { color: var(--titanium); }
          .mi { color: var(--cobalt); font-size: 11px; }

          .crumbbar {
            background: var(--charcoal);
            border-bottom: 1px solid var(--concrete);
          }
          .crumbrow {
            min-height: 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            flex-wrap: wrap;
            padding-top: 6px;
            padding-bottom: 6px;
            font: 12px var(--mono);
            color: var(--steel);
          }
          .crumbs {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
          }
          .crumbs a:hover { color: var(--titanium); }
          .sep { color: #52525b; }
          .curr { color: var(--titanium); font-weight: 600; }
          .actions {
            display: flex;
            align-items: center;
            gap: 14px;
          }
          .actions a {
            color: var(--steel);
            transition: color 0.15s;
          }
          .actions a:hover { color: var(--cobalt); }

          @media (max-width: 820px) {
            .desk { display: none; }
            .mbtn { display: inline-flex; }
          }
        </style>

        <header class="hdr">
          <div class="wrap row">
            <a href="${SITE_URL}/" class="brand">
              <span class="mark" aria-hidden="true">HL</span>
              <span class="meta">
                <span class="name">HUBBARD LABS</span>
                <span class="sub">Docs &amp; Demos</span>
              </span>
            </a>
            <nav class="desk" aria-label="Hubbard Labs">
              <a href="${SITE_URL}/" class="nl">Home</a>
              <a href="${SITE_URL}/projects/" class="nl">Projects</a>
              <a href="${SITE_URL}/topics/" class="nl">Topics</a>
              <a href="${DOCS_URL}/" class="nl${isRoot ? ' on' : ''}">Docs</a>
              <a href="${repoUrl}" class="nl" target="_blank" rel="noopener">GitHub ↗</a>
            </nav>
            <button class="mbtn" type="button" aria-expanded="false" aria-label="Toggle menu">
              <span>Menu</span>
              <span class="burger" aria-hidden="true"><i></i><i></i></span>
            </button>
          </div>
          <div class="mnav" hidden>
            <nav aria-label="Mobile">
              <ol>
                <li><a href="${SITE_URL}/"><span class="mi">01</span>Home</a></li>
                <li><a href="${SITE_URL}/projects/"><span class="mi">02</span>Projects</a></li>
                <li><a href="${SITE_URL}/topics/"><span class="mi">03</span>Topics</a></li>
                <li><a href="${DOCS_URL}/"><span class="mi">04</span>Docs &amp; Demos</a></li>
                <li><a href="${repoUrl}" target="_blank" rel="noopener"><span class="mi">05</span>GitHub ↗</a></li>
              </ol>
            </nav>
          </div>
        </header>

        <div class="crumbbar">
          <div class="wrap crumbrow">
            <nav class="crumbs" aria-label="Breadcrumb">
              <a href="${SITE_URL}/">Hubbard Labs</a>
              <span class="sep">/</span>
              ${
                repo
                  ? `<a href="${SITE_URL}/projects/">Projects</a>
                     <span class="sep">/</span>
                     <a href="${projectUrl}">${repo}</a>
                     <span class="sep">/</span>
                     <span class="curr">Docs</span>`
                  : `<span class="curr">Docs &amp; Demos</span>`
              }
            </nav>
            <div class="actions">
              ${repo ? `<a href="${projectUrl}">Project Page</a>` : `<a href="${SITE_URL}/projects/">All Projects</a>`}
              <a href="${repoUrl}" target="_blank" rel="noopener">Source ↗</a>
            </div>
          </div>
        </div>
      `;

      const btn = shadow.querySelector('.mbtn');
      const mnav = shadow.querySelector('.mnav');
      btn?.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if (mnav) mnav.hidden = open;
      });
    }
  }

  class HubbardLabsFooter extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const year = new Date().getFullYear();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          :host {
            --void: #0a0a0a;
            --concrete: #262626;
            --titanium: #ffffff;
            --steel: #9ca3af;
            --cobalt: #60a5fa;
            --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            --max: 1320px;
            --gutter: clamp(16px, 4vw, 48px);
            display: block;
            background: var(--void);
            border-top: 1px solid var(--concrete);
            color: var(--steel);
            font: 12px/1.6 var(--mono);
            margin-top: 64px;
          }
          .wrap {
            max-width: var(--max);
            margin: 0 auto;
            padding: 24px var(--gutter);
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            flex-wrap: wrap;
          }
          .links { display: flex; gap: 18px; flex-wrap: wrap; }
          a { color: var(--steel); text-decoration: none; transition: color 0.15s; }
          a:hover { color: var(--cobalt); }
          strong { color: var(--titanium); font-weight: 600; }
        </style>
        <footer>
          <div class="wrap">
            <span><strong>HUBBARD LABS</strong> · © ${year} Brandon Hubbard · Los Angeles, CA</span>
            <nav class="links" aria-label="Footer">
              <a href="${SITE_URL}/">Home</a>
              <a href="${SITE_URL}/projects/">Projects</a>
              <a href="${DOCS_URL}/">Docs</a>
              <a href="https://github.com/${GH_OWNER}" target="_blank" rel="noopener">GitHub</a>
              <a href="https://brandonhubbard.com/" target="_blank" rel="noopener">brandonhubbard.com</a>
            </nav>
          </div>
        </footer>
      `;
    }
  }

  customElements.define('hubbardlabs-chrome', HubbardLabsChrome);
  customElements.define('hubbardlabs-footer', HubbardLabsFooter);

  const stripLegacyChrome = () => {
    const legacySelectors = [
      'header.site-header',
      '#topHeader',
      '.mobile-nav',
      '#mobileNav',
      '.subnav-bar',
      '.subnav',
    ];
    for (const sel of legacySelectors) {
      document.querySelectorAll(sel).forEach((el) => el.remove());
    }

    // Remove any other header/nav/footer that is purely legacy brandonhubbard.com / code portal chrome
    document.querySelectorAll('body > header, body > nav, footer').forEach((el) => {
      if (el.closest('hubbardlabs-chrome, hubbardlabs-footer')) return;
      const html = el.innerHTML || '';
      const isLegacy =
        /bh-square-logo|brandonhubbard\.com|BRANDON HUBBARD|CODE PORTAL|CODE\.BRANDONHUBBARD\.COM|HUBBARDLABS\.COM<\/a>\s*<\/span>|Engineering Portal/i.test(
          html,
        );
      if (isLegacy) el.remove();
    });
  };

  const mount = () => {
    if (!document.body) return;
    stripLegacyChrome();
    if (!document.querySelector('hubbardlabs-chrome')) {
      document.body.prepend(document.createElement('hubbardlabs-chrome'));
    }
    if (!document.querySelector('hubbardlabs-footer') && !document.documentElement.hasAttribute('data-hl-no-footer')) {
      document.body.append(document.createElement('hubbardlabs-footer'));
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
