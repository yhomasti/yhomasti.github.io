import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'public';

// Matches from the desktop nav through the end of the hamburger nav.
const NAV_BLOCK = /<nav id="desktop-nav">[\s\S]*?<nav id="hamburger-nav">[\s\S]*?<\/nav>/;

const LINKS = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['code', 'Technical Direction'],
  ['art', 'Animation'],
  ['contact', 'Contact'],
];

function buildNav(backTarget) {
  const desktopLinks = LINKS
    .map(([id, label]) => `        <li><a href="../#${id}">${label}</a></li>`)
    .join('\n');
  const mobileLinks = LINKS
    .map(([id, label]) => `        <li><a href="../#${id}" onclick="toggleMenu()">${label}</a></li>`)
    .join('\n');
  const backLabel = backTarget === 'art' ? '← Back to Gallery' : '← Back to Projects';
  const backButton = backTarget
    ? `\n      <button class="back-button logo-back" onclick="location.href='../#${backTarget}'">${backLabel}</button>`
    : '';

  return `<nav id="desktop-nav">
    <div class="logo-section">
      <a href="../" class="logo">Thomas Yi</a>
    </div>
    <div>
      <ul class="nav-links">
${desktopLinks}
      </ul>
    </div>
  </nav>

  <nav id="hamburger-nav">
    <div class="logo-container">
      <div class="logo">Thomas Yi</div>${backButton}
    </div>
    <div class="hamburger-menu">
      <div class="hamburger-icon" onclick="toggleMenu()">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="menu-links">
${mobileLinks}
      </div>
    </div>
  </nav>`;
}

function findHtml(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return findHtml(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

let updated = 0;
for (const file of findHtml(ROOT)) {
  const html = readFileSync(file, 'utf8');
  const match = html.match(NAV_BLOCK);
  if (!match) {
    console.log(`skipped (no nav found): ${file}`);
    continue;
  }

  // Keep whatever section the page's back button already pointed to.
  const back = match[0].match(/location\.href='\.\.\/#(\w+)'/);
  const backTarget = back ? back[1] : null;

  writeFileSync(file, html.replace(NAV_BLOCK, buildNav(backTarget)));
  console.log(`updated: ${file}${backTarget ? `  (back → #${backTarget})` : ''}`);
  updated++;
}
console.log(`\n${updated} file(s) updated.`);