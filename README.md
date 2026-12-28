# Xgo Password Vault Checklist v1000.0

Step-by-step checklist to set up a real password manager properly. Ticks saved locally.

**Critical safety rule: never enter or store passwords in this app.** It has no password input fields at all — checklist only. Use a real password manager, and never type passwords, passphrases, recovery codes or one-time codes into this page.

## How to use — step by step
1. Open `index.html` in your browser (works offline, phone-first).
2. Use the left scrolling icon rail to move between sections.
3. Work through: Choose a password manager → Create a strong master passphrase (guidance only, no entry here) → Turn on 2FA → Add accounts in priority order (email, banking, government, shopping, social) → Recovery codes stored safely offline → Family / emergency access → Regular review.
4. Tick each step only after doing it inside your real password manager or on the official account site.
5. Watch the progress % on Home, then copy the checklist summary from Summary (tick status only, no secrets). Reset all ticks any time.

## Honest limits
- Checklist only — this is **not** a password manager. It cannot create, store, fill, check or recover any password.
- No password fields, and it never asks for, stores or transmits passwords, passphrases, recovery codes or one-time codes.
- It cannot tell whether your vault is set up correctly and gives no security guarantee. Follow your password manager's official guidance and go to official sites directly.
- Single-file app, offline-first, local/offline only: no external scripts, links, CDN or network calls.
- Progress saves in localStorage in this browser on this device only. No cloud, no account, no tracking in this page. Clearing browser data clears the ticks.

## Price
Suggested US$19. By Joel Garland / Xgo.

## Permission to code
Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests
Run `node test.js`.

## Icon and picture guide

- Realistic icon: `icon.webp` (AI-generated illustration), embedded in
  `index.html` as the favicon and a large transparent 3D watermark behind
  the header writing — no external image requests.
- A labelled "How it works — picture guide" diagram in the app shows the
  4 main steps with numbered boxes and arrows.
- SpaceX-Watch style pass: spacey nebula 3D rail buttons and a smaller,
  clearer font (15.5px / 15px on small screens), with reduced-motion support.
