# Framework, CI and cloud settings

Open only the section that matches the project. Defaults change between versions: read the installed version in the lockfile, and check the documentation when a finding depends on it.

Contents: frameworks, Supabase and Firebase, web servers, dependencies, CI, containers and cloud.

## Frameworks

**Next.js.** Server Actions and route handlers are public endpoints: check session and ownership inside each one. Middleware (called proxy from version 16) is a convenience, not the only gate. `NEXT_PUBLIC_` values are in the browser bundle. Props sent from server to client components are visible. Cached functions and routes must not hold one user's data.

**Express.** No CSRF protection, headers or limits by itself. `cors()` with no options allows every origin; `origin: true` with `credentials: true` exposes signed-in users. `trust proxy` set to `true` believes any client address: set the real number of proxies. `express-session` does not set `secure` or `sameSite`, and its memory store is not for production. Outside `NODE_ENV=production` errors include stack traces.

**Laravel.** `APP_DEBUG=false` in production. Never `Model::create($request->all())` with open `$guarded`; use `$request->validated()`. `{!! !!}` prints raw HTML. `DB::raw` and `whereRaw` need bindings. Ownership goes through policies or a scoped query such as `$request->user()->orders()->findOrFail($id)`. A leaked `APP_KEY` allows forged cookies: rotate it.

**Django.** `DEBUG=False`, exact `ALLOWED_HOSTS`. `SESSION_COOKIE_SECURE`, `CSRF_COOKIE_SECURE`, `SECURE_SSL_REDIRECT` and HSTS are off by default. Look at every `@csrf_exempt`, `mark_safe`, `|safe`, `.raw()` and `.extra()`. Filter querysets by the user. `python manage.py check --deploy` lists most of this.

**Flask.** No CSRF protection. The debugger runs code, so it is never on in production. The session cookie is signed, not encrypted. `MAX_CONTENT_LENGTH` has no limit by default.

**FastAPI.** Nothing requires login unless a dependency does; put it on the router, not on each function. Use a `response_model` so extra fields do not leak. `/docs` and `/openapi.json` are public by default.

**Rails.** `ActionController::API` has no CSRF check. Strong parameters without `permit!`. `html_safe` and `raw` print raw HTML. Production has no host check unless `config.hosts` is set. Set `force_ssl`.

**Spring Boot.** Keep actuator exposure to `health`; `env`, `heapdump` or `*` reveal secrets. Look for `csrf` disabled, `permitAll` on broad paths, the H2 console and stack traces in errors.

**Vite.** Variables starting with `VITE_` are public strings. Check that code behind `import.meta.env.DEV` is really absent from the shipped build.

## Supabase and Firebase

**Supabase.** The public key is meant to be public, so row level security is the actual protection. Every table in an exposed schema needs RLS enabled and a policy per operation, for example `user_id = auth.uid()`. An `UPDATE` policy must also stop the row from being handed to another owner (`WITH CHECK`). The service role key skips RLS and stays on the server. Do not base rights on `user_metadata`: users can edit it. Views run with their owner's rights unless `security_invoker` is on. RLS limits rows, not columns: use column grants or a separate table for fields a user must not change. Storage buckets need their own policies.

**Firebase.** `allow read, write: if true` is open to the internet, and `if request.auth != null` opens everything to anyone who can register. Check owner and data shape in the rules, for create and update separately. Test rules in the emulator. The Admin SDK ignores rules.

## Web servers

**nginx.** `location /static { alias /data/static/; }` without the ending slash on the location allows leaving the folder. One `add_header` inside a `location` drops all the inherited ones. Do not put `$uri` in redirects; use `$request_uri`. Unknown host names go to the default server.

**Any proxy.** The app must be unreachable except through it, it must overwrite identity and forwarding headers, and both sides must read the path the same way (encoding, case, double slashes).

## Dependencies

- Commit the lockfile and install in frozen mode in CI (`npm ci`, `pnpm install --frozen-lockfile`, `uv sync --locked`, `composer install`).
- For a new package check the exact spelling, publisher, age, downloads, install scripts and what it pulls in. AI tools do suggest names that do not exist.
- A security advisory matters when the affected function is reachable. Update, or note why it is not.

## GitHub Actions and other CI

- Text a stranger controls (title, branch, comment, commit message) placed in `run:` through `${{ }}` becomes shell code. Pass it through `env:` and quote it:

```yaml
- env:
    TITLE: ${{ github.event.pull_request.title }}
  run: printf '%s\n' "$TITLE"
```

- `pull_request_target` and `workflow_run` have secrets and write rights. Never check out or run the pull request's code there.
- Start every workflow with `permissions: contents: read` and add rights per job.
- Pin third-party actions to a full commit SHA. A tag can be moved.
- Cloud login through OIDC: the trust rule names the exact repository and branch or environment, no wildcard.
- Caches and artifacts from an untrusted job are untrusted input to the next. Self-hosted runners do not run code from public forks.
- What is tested, signed and released is the same artifact, matched by digest.

## Containers and cloud

- Multi-stage image, non-root user, `.dockerignore` that excludes `.env` and `.git`. A build argument or a file deleted in a later layer stays readable: use build secrets.
- Not published to the internet: database, cache, queue, admin panel, metrics, debug port. In Docker, `ports: "5432:5432"` listens on every interface and can bypass the host firewall; use `127.0.0.1:5432:5432` or no port.
- One identity per service, with only the actions and resources it uses. No long-lived cloud keys where a role is possible.
- Buckets private by default. Signed links: one object, one action, short life.
- Default domains and preview URLs run the same code. The login in front of the main domain must cover them, and previews do not touch production data.
- Serverless instances are reused: a module-level variable with user data leaks to the next request.
- Encrypted backups, with a restore that has been tried. Logs for sign-in, permission changes, deletes and exports, without secrets.
