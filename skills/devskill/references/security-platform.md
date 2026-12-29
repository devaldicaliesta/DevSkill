# Platform and config defaults

Framework, server, CI, dependency and cloud settings whose defaults decide security. The general rules (authorization, input→sink, secrets, tenancy) are in `security.md` and are not repeated here; this file is the configuration layer. The *attacker's* view of CI/CD and cloud is in `offensive-specialized.md`; this is how to set them so that view finds nothing.

## Framework defaults that bite

| Stack | Check |
| --- | --- |
| **Next.js / React** | Secrets only in server code; `NEXT_PUBLIC_*` ships to the browser. Every API route, Route Handler and Server Action is a public endpoint and needs its own authorization — they are not protected by the page that calls them. Production source maps off. No secret in a client component or a hydration payload. |
| **Express / Node** | Set `NODE_ENV=production` (unset gives insecure, verbose defaults). `app.set('trust proxy', …)` correctly behind a proxy, or rate limits and IP checks are fooled. Security headers (helmet). JSON/body size limit. Remove `x-powered-by`. |
| **Django** | `DEBUG=False` in prod; set `ALLOWED_HOSTS`; keep `SECRET_KEY` out of the repo; CSRF middleware on; object-level permission checks, not just `@login_required`; `SECURE_SSL_REDIRECT`, `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE`, `SECURE_HSTS_*`. |
| **Rails** | Strong parameters on every model-bound action (mass assignment); CSRF protection on; `config.force_ssl = true`; credentials encrypted, not in the repo; be wary of `html_safe` / `raw` on user data. |
| **Flask** | Strong random `SECRET_KEY`; `debug=False` in prod; keep Jinja autoescape on; session cookie `Secure`, `HttpOnly`, `SameSite`. |
| **Spring** | Method-level security on; Actuator endpoints disabled or secured; CSRF on for browser clients; no sensitive data in `/actuator/*` or error pages. |

## Headers and cookies

- Send `Strict-Transport-Security`, a real `Content-Security-Policy` (not `unsafe-inline` everywhere), `X-Content-Type-Options: nosniff`, a frame/`frame-ancestors` policy, and a sane `Referrer-Policy`.
- Cookies that carry sessions or tokens: `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`.
- CORS: never reflect an arbitrary `Origin` together with `Access-Control-Allow-Credentials: true`. Allowlist exact origins.

## CI/CD

- Pin actions to a full commit SHA, not a moving tag (`@v3`, `@main`).
- Give `GITHUB_TOKEN` the least `permissions:` the job needs; default read-only.
- Never interpolate `${{ github.event.* }}` (PR title, body, branch name, issue/comment body) directly into a `run:` block — pass it through an `env:` var and reference `"$VAR"`. Direct interpolation is shell injection on the runner.
- `pull_request_target` runs with secrets; it must never check out **and run** untrusted PR code. Keep secret-bearing jobs off fork PRs.
- Self-hosted runners must not serve public-repo fork PRs.
- Scope OIDC cloud trust to a specific repo *and* branch, not `repo:org/*`.
- No secret echoed into logs; mask them.

## Dependencies and supply chain

- Commit lockfiles; run `npm audit` / `pip-audit` / equivalent and act on high/critical.
- Internal package names must be claimed on the public registry or scoped, or an attacker publishes a higher version and the build pulls theirs (dependency confusion).
- Pin container base images by digest; build from a minimal base; run as a non-root user; keep secrets out of image layers and build args.

## Cloud and backend-as-a-service

- **Supabase**: Row Level Security enabled on every table that holds user data, with policies that actually scope to the owner — RLS off means the anon key reads everything.
- **Firebase**: rules deny by default; no `allow read, write: if true`; validate ownership in the rule, not only in the app.
- **S3 / GCS / Azure Blob**: buckets private; no public listing; signed URLs scoped and short-lived.
- **IAM**: least privilege; no wildcard `*` actions or resources on roles that untrusted code can assume.
- **Instance metadata**: require IMDSv2 (token-based); it is the first thing an SSRF reaches.
- Secrets live in a secrets manager, not in an env file baked into the image or committed `.env`.
