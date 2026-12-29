# Specialized targets — GraphQL, CI/CD, cloud, MCP, LLM, mobile

For an authorized target (`SKILL.md` §2.8). The defensive side of each is elsewhere: CI/CD and cloud config in `security-platform.md`, MCP/LLM mechanisms and fixes in `security-ai.md`. This file is how to *find and prove* a defect on these surfaces. Core web classes are in `offensive-web.md`.

## GraphQL

- **Map the schema.** Try introspection; if it is off, use field-suggestion errors (clairvoyance) to recover field names. A schema leak alone is informational — use it to find the real bugs.
- **IDOR via `node()` / aliases.** Global-id `node(id:…)` lookups and aliased batches often skip per-object auth. **Proof:** another user's object returned. Enumerate ids with aliases in one request where that is allowed.
- **Auth bypass.** Call sensitive queries and mutations with no token; try deprecated fields (auth often loosened there); look for a role-changing mutation callable as a normal user.
- **Injection via arguments.** SQL/NoSQL/SSTI through filter and search args, same sinks as `offensive-web.md`.
- **Amplification.** Array/alias batching and deep nested queries multiply work. Measure the response-time delta with a *small* batch to show the amplification factor; do not actually run a denial-of-service (§2.8).

## CI/CD pipelines

Triggering most of these needs a real pull request or workflow run — confirm the program allows it first, and use your own fork.

- **Workflow injection.** An untrusted `${{ github.event.pull_request.title }}` / body / branch name interpolated into a `run:` block is shell execution on the runner. **Proof:** a harmless out-of-band callback or an `echo` of a non-secret marker from a PR you open on your fork — never exfiltrate real secrets.
- **`pull_request_target` + checkout of fork head** runs untrusted code with secrets in scope. **Proof:** your fork's code executes in the secret-bearing job (shown minimally).
- **Self-hosted runner on a public repo** lets a fork PR run on internal infrastructure. **Proof:** a job you queued runs on the self-hosted runner (hostname/marker only).
- **OIDC trust too broad / unpinned action / dependency confusion.** Broad `repo:org/*` trust, a hijackable `@main` action, or an internal package name unclaimed on the public registry. **Proof:** a role assumed from an unintended branch, or your controlled package pulled by the build.

## Cloud — post-access only

Enter this only after an in-scope bug (e.g. SSRF to metadata) already gave you credentials or a metadata reach. Then:

- Enumerate the identity's permissions; look for privesc gadgets: `iam:PassRole`, `CreatePolicyVersion`, `AssumeRole` chains, GCP service-account impersonation, Azure managed-identity abuse.
- Read IMDS credentials; list buckets the role can reach. **Proof:** an action that demonstrates broader access than intended (list, read-metadata, assume). Stop at proof — do not pivot destructively, modify infrastructure or read real customer data in bulk.

## MCP servers

Mechanisms and fixes are in `security-ai.md`; here is the audit. Enumerate every tool (name, description, params, side effects, return data) and for each:

- Flag a **state-changing tool with no approval gate**, or a gate the model can set itself.
- Trace each **param to its sink** (file, shell, HTTP, SQL) with no sanitizer between — path traversal, command injection, SSRF, SQLi driven by the model.
- Flag **tool-description poisoning** (instructions to the model hidden in a description), **result-channel leaks** (secrets, stack traces), **rug-pull** (definitions change after approval), and **token passthrough**.
- **Proof:** a concrete tool call whose input reaches the sink or leaks the secret. "Could be abused" without the call is not a finding.

## LLM and agent applications

Every claim needs a **deterministic oracle** — an out-of-band callback (tool reach), a cross-identity canary (memory/IDOR), or a privileged record only an authorized role should see. Use two identities for anything cross-tenant.

- **Indirect prompt injection.** Plant instructions in a document, URL or record the agent will read, telling it to call a tool or leak data. Proof: the tool fired / the data came back, confirmed out of band.
- **System-prompt leak and data exfiltration** (e.g. via a markdown image the agent emits that beacons out).
- **Excessive agency.** Drive a destructive or irreversible action without the confirmation the product claims. Prove it completed — against your own data, with a safe canary.
- **Cross-session memory poisoning.** As identity A, store a unique canary; as identity B in a fresh session, make it surface. If B sees A's canary, memory crosses tenants.

## Mobile (brief)

Runtime-first: install the app, proxy it, drive the UI, and test the API exactly like a web target — the API is where the bugs are. Escalate to decompiling (for hidden endpoints and leaked secrets) and to deeplink / exported-activity / WebView-bridge injection only when traffic is pinned, encrypted or absent.
