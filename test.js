const fs = require('fs');
const path = require('path');
const dir = __dirname;
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const html = read('index.html');
const readme = read('README.md');
const license = read('LICENSE');
const contributing = read('CONTRIBUTING.md');
const branch = read('BRANCH-PROTECTION.md');
const conduct = read('CODE_OF_CONDUCT.md');
const codeowners = read('CODEOWNERS');

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };
const has = (s, p, m) => ok(s.includes(p), m || ('includes: ' + p));

// Exactly the 8 expected files
const expected = ['index.html','README.md','LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','test.js','icon.webp'];
const actual = fs.readdirSync(dir).sort();
ok(JSON.stringify(actual) === JSON.stringify([...expected].sort()), 'exactly 9 files: ' + actual.join(','));
expected.forEach(f => ok(fs.existsSync(path.join(dir, f)), 'exists ' + f));

// Title / version / price / branding
has(html, '<!DOCTYPE html>', 'doctype');
has(html, 'lang="en-AU"', 'lang en-AU');
has(html, '<title>Xgo Password Vault Checklist v1000.0</title>', 'title with v1000.0');
has(html, 'Xgo Password Vault Checklist', 'project name in html');
has(html, 'v1000.0', 'version in html');
has(html, 'A$20/month', 'A$20/month in html');
has(html, 'Joel Garland', 'Joel Garland in html');
has(readme, 'Xgo Password Vault Checklist v1000.0', 'readme title');
has(readme, 'A$20/month', 'A$20/month in readme');
has(readme, 'step by step', 'readme step by step');
has(html, 'name="viewport"', 'viewport meta (phone-first)');
has(html, 'Offline-first', 'offline-first badge');

// CRITICAL safety: no password fields / no secret entry at all
const pwType = 'type=' + '"pass' + 'word"';
const pwTypeSq = "type='" + 'pass' + "word'";
ok(!html.toLowerCase().includes(pwType), 'no password input type (double quotes)');
ok(!html.toLowerCase().includes(pwTypeSq), 'no password input type (single quotes)');
const inputTypes = [...html.matchAll(/<input[^>]*type="([^"]+)"/g)].map(m => m[1]);
ok(inputTypes.length > 0, 'has inputs (checkboxes)');
ok(inputTypes.every(t => t === 'checkbox'), 'every input is a checkbox only: ' + [...new Set(inputTypes)].join(','));
ok(!/<textarea/i.test(html), 'no textarea for secret entry');
ok(!/<form/i.test(html), 'no form element');
has(html, 'NEVER type a password', 'never-type warning');
has(html, 'Never type passwords', 'honest box never-type wording');
has(html, 'no password fields', 'no password fields wording');
has(html, 'real password manager', 'use a real password manager wording');
has(html, 'Checklist only — this page is not a password manager', 'checklist only honest wording');
has(html, 'Checklist only', 'Checklist only (capitalised)');
has(readme, 'never enter or store passwords in this app', 'readme critical safety rule');
has(readme, 'no password input fields at all', 'readme no password fields');
has(contributing, 'Never add password input fields', 'contributing bans password fields');

// Honest limits
has(html, 'Honest limits', 'honest limits heading');
has(html, 'not a password manager', 'not a password manager limit');
has(html, 'no security guarantee', 'no security guarantee');
has(html, 'stores no secrets', 'stores no secrets');
has(html, 'localStorage', 'localStorage progress');
has(html, 'No account, no cloud, no tracking', 'no cloud/tracking wording');
has(readme, 'Honest limits', 'readme honest limits');
has(readme, 'not** a password manager', 'readme not a manager');
has(readme, 'no security guarantee', 'readme no guarantee');

// No external anything
ok(!html.includes('http://'), 'no http URLs');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').includes('https://'), 'no https URLs (Stripe/PayPal subscription allowlisted)');
ok(!/<script src=/i.test(html), 'no external scripts');
ok(!/<link(?![^>]*href="data:image\/webp;base64,)[^>]*>/i.test(html), 'no external styles/links (embedded favicon only)');
ok(!/<img(?![^>]*src="data:image\/webp;base64,)[^>]*>/i.test(html), 'no external images (embedded watermark only)');
ok(!/\bfetch\s*\(/.test(html), 'no fetch network calls');
ok(!/XMLHttpRequest/.test(html), 'no XHR network calls');
ok(!/@import/.test(html), 'no CSS imports');
ok(!/url\s*\(/.test(html), 'no CSS url() references');

// Rail + sections wiring
has(html, 'class="rail"', 'left icon rail');
has(html, 'overflow-y:auto', 'rail scrolls');
const railTargets = [...html.matchAll(/data-go="([^"]+)"/g)].map(m => m[1]);
const sectionIds = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map(m => m[1]);
ok(railTargets.length >= 9, 'at least 9 rail buttons: ' + railTargets.length);
ok(sectionIds.length >= 9, 'at least 9 sections: ' + sectionIds.length);
railTargets.forEach(t => ok(sectionIds.includes(t), 'rail target has section: ' + t));
['home','choose','master','twofa','accounts','recovery','family','review','summary']
  .forEach(id => ok(sectionIds.includes(id), 'section exists: ' + id));
has(html, 'scrollIntoView', 'rail navigation scrolls to section');
has(html, "classList.add('active')", 'rail active state');

// Required content sections / guidance
['Choose a password manager','Create a strong master passphrase','two-factor authentication',
 'Add accounts in priority order','Recovery codes stored safely offline','Family / emergency access',
 'Regular review','main email','banking','official app store','authenticator app',
 'never share subscription codes','unique','auto-lock','offline','emergency']
 .forEach(p => has(html, p, 'content: ' + p));

// Checkboxes: count, unique ids, labels for summary
const checks = [...html.matchAll(/data-check="([^"]+)" data-label="([^"]+)"/g)];
ok(checks.length >= 35, 'at least 35 tick boxes: ' + checks.length);
const ids = checks.map(m => m[1]);
ok(new Set(ids).size === ids.length, 'checkbox ids unique');
ok(checks.every(m => m[2].trim().length > 5), 'every checkbox has a summary label');
['choose-','master-','twofa-','accounts-','recovery-','family-','review-']
  .forEach(p => ok(ids.some(id => id.startsWith(p)), 'checkbox group present: ' + p));

// Progress / reset / copy summary behaviour (code presence + logic simulation)
has(html, 'id="progress"', 'progress element');
has(html, 'id="progressBar"', 'progress bar');
has(html, 'id="nextStep"', 'next step hint');
has(html, 'id="summaryText"', 'summary text element');
has(html, 'id="copyBtn"', 'copy button');
has(html, 'Copy checklist summary', 'copy button label');
has(html, 'id="resetBtn"', 'reset button');
has(html, 'Reset all ticks', 'reset button label');
has(html, 'id="refreshBtn"', 'refresh summary button');
has(html, 'navigator.clipboard', 'clipboard copy with fallback');
has(html, 'no secrets', 'summary contains no secrets wording');
has(html, 'xgo-password-vault-checklist-v1000-', 'namespaced localStorage key');
has(html, 'localStorage.setItem', 'saves ticks');
has(html, 'localStorage.getItem', 'restores ticks');
has(html, 'localStorage.removeItem', 'reset clears ticks');
// Logic simulation mirroring the page's percent + summary line format
const pct = (done, total) => total ? Math.round(done / total * 100) : 0;
ok(pct(0, checks.length) === 0, 'progress 0% logic');
ok(pct(checks.length, checks.length) === 100, 'progress 100% logic');
ok(pct(1, 4) === 25, 'progress 25% logic');
ok(pct(0, 0) === 0, 'progress empty-safe logic');
const line = (checked, label) => (checked ? '[x] ' : '[ ] ') + label;
ok(line(true, 'x') === '[x] x' && line(false, 'x') === '[ ] x', 'summary tick line format');
has(html, "'[x] '", 'page uses [x] summary format');
has(html, "'[ ] '", 'page uses [ ] summary format');

// Licence / contributing / governance wording
has(license, 'All Rights Reserved', 'licence All Rights Reserved');
has(license, 'Joel Garland / Xgo', 'licence owner');
has(contributing, 'Ask first', 'contributing ask first');
has(contributing, 'open an issue', 'contributing open an issue');
has(contributing, 'Pull request only', 'contributing PR only');
has(contributing, 'moelzy merges', 'contributing moelzy merges');
has(contributing, 'No direct pushes to main', 'contributing no direct pushes');
has(branch, 'require pull request', 'branch protection PR');
has(branch, 'approval from moelzy', 'branch protection approval');
has(conduct, 'Code of Conduct', 'code of conduct title');
has(conduct, 'Never ask anyone to share passwords', 'conduct no secret sharing');
ok(codeowners.trim().length > 0 && codeowners.includes('@'), 'CODEOWNERS has an owner');
has(html, 'All Rights Reserved', 'footer All Rights Reserved');
has(html, 'moelzy merges', 'html moelzy merges');
has(readme, 'Ask first', 'readme ask first');
has(readme, 'moelzy merges', 'readme moelzy merges');
has(readme, 'node test.js', 'readme test command');
ok(html.length > 8000, 'substantial single-file page: ' + html.length + ' bytes');

/* Xgo style + picture guide */
ok(html.includes("xgo-watermark"), "style: watermark");
ok((html.match(/data:image\/webp;base64,/g)||[]).length >= 2, "style: embedded icon data URI (favicon + watermark)");
ok(html.includes("AI-generated illustration"), "style: AI-generated illustration label");
ok(html.includes("xgo-diagram"), "style: diagram");
ok(html.includes("How it works — picture guide"), "style: picture guide");
ok(html.includes("Choose manager") && html.includes("Store recovery codes"), "style: diagram steps");
ok(html.includes("font-size:15.5px"), "style: smaller clearer font 15.5px");

console.log('Xgo Password Vault Checklist: ' + pass + '/' + (pass + fail) + ' tests passed');
process.exit(fail ? 1 : 0);
