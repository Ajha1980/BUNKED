# BUNKED V4
V4 is isolated in its own directory; V1–V3 remain untouched.

Features: email/password + email verification, Google OpenID Connect, PostgreSQL-backed accounts, per-user data ownership checks, responsive mobile UI, interactive class calendar log, 52-week heatmap, monthly chart, bunk budget, XP/streak achievements, PWA static shell.

Configure these Vercel environment variables before production use:
- DATABASE_URL: managed PostgreSQL connection string with TLS.
- SESSION_SECRET: at least 32 random bytes.
- GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET: Google OAuth web client. Callback URL: https://YOUR_DOMAIN/auth/google/callback.
- SMTP_HOST, SMTP_PORT=587, SMTP_USER, SMTP_PASSWORD, MAIL_FROM: transactional email sender.

Set Vercel Root Directory to v4 and Framework Preset to Flask. Never commit secrets. Google OAuth consent screen and authorized domain must be configured in Google Cloud Console. The service worker caches only public static assets and never caches private API data. Missing database/session settings fail closed; there is no browser-local fallback.

Security implemented: PBKDF2-HMAC-SHA256 password hashing with per-user salt; Secure/HttpOnly/SameSite=Lax cookies; parameterized SQL; user-scoped queries and subject ownership validation; no-store API responses; CSP and security headers. Absolute security cannot be guaranteed. Before public launch add distributed rate limiting, account recovery, MFA, managed DB backups and a professional security review.