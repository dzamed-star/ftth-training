# Security policy

FTTH Training is a static web app (HTML, CSS, JavaScript). It has no server, no account, no analytics and no third-party script or font. Everything runs in the browser: imported OTDR files are read locally and never uploaded. Settings and progress stay in the device's local storage.

## Built-in protections
- Content Security Policy (meta tag): only same-origin scripts, styles, images and workers; no inline scripts, no eval, no plugins, no form posts.
- No use of `innerHTML`, `eval` or similar sinks: all text is inserted as plain text.
- Service worker limited to same-origin GET requests; third-party responses are never cached.
- Imported files are size-limited (30 MB), parsed defensively (bounds checks, point and event caps) and only handled as data.
- Values read back from local storage are validated before use.
- `referrer: no-referrer`.

## Reporting a vulnerability
Please do not open a public issue. Use GitHub's "Report a vulnerability" button (repository Security tab, Private vulnerability reporting) or contact the author directly. You will get an answer as soon as possible.

## Recommended repository settings
- Turn on two-factor authentication (authenticator app or passkey) for the GitHub account.
- Settings > Pages: tick "Enforce HTTPS".
- Settings > Code security: enable private vulnerability reporting, secret scanning and push protection.
- Protect the `main` branch (require a pull request) and review every outside contribution line by line before merging, since the code is open source.
- Never commit passwords, tokens or personal data.
