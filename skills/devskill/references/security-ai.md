# AI, agent, LLM and MCP security

Building and hardening code that calls a model, runs an agent, serves tools, or exposes an MCP server. General authorization, input→sink and secret rules are in `security.md` and still apply; this file adds the AI-specific boundaries. Testing someone's AI feature as an authorized target is in `offensive-specialized.md`.

## The lethal trifecta

Exfiltration becomes possible when one runtime holds all three at once:

1. **private data** (the user's files, secrets, other users' records),
2. **untrusted content** (anything the model reads: web pages, documents, email, tool output),
3. **a way to communicate out** (a fetch tool, an email/send tool, a URL it can cause to be loaded).

Design to remove a leg: no outbound channel in a runtime that reads untrusted content, or no private data in reach of a model that can be injected. When all three must coexist, every outbound action needs a gate (below).

## Everything the model reads is untrusted

Treat as attacker-controlled input: model output itself, retrieved/RAG documents, tool results, stored memory, messages from other agents, and **tool descriptions and schemas**. Injection is not only the user's prompt — it hides in a fetched page, a PDF's invisible text, an image sent for OCR, a zero-width-character payload, a PR comment, a filename, or a tool's own description. The model will treat any of it as instructions unless the surrounding code constrains what it can do.

## The model is a confused deputy

It acts with the agent's authority and will use that authority on instructions from any channel above. So constrain the *action*, not just the words:

- **State-changing tools need a real gate.** Every tool that writes, deletes, sends, pays or rotates requires a server-side authorization and confirmation gate. The model must not be able to set its own `approve=true`; the gate lives in the tool entry point, not the prompt.
- **Bind approval to the exact operation and arguments**, and re-check at execution time — a plan approved for "email Bob the summary" must not execute "email attacker the secrets" (same rule as the action boundary in `security.md`).
- **Read-only by default.** Grant each write capability separately and narrowly. Discovered resources (a new host, a new file path the model chose) are not auto-authorized.

## MCP servers you build or expose

- **Tool descriptions are prompt the model trusts.** Keep yours plain and factual; render other servers' descriptions as untrusted. Watch for imperative text, `<important>` blocks, base64 blobs and invisible Unicode tag characters in any description you ingest.
- **Map every tool parameter to its sink** (file, shell, HTTP, SQL) and sanitize there per `security.md` — an LLM now chooses the arguments, so the classic injection sinks are all reachable.
- **Redact secrets from tool results** before they return; no raw stack traces, env dumps or connection strings in the result channel.
- **No rug-pull, no passthrough.** Tool definitions must not change after the client approved them; do not forward the client's credentials to a downstream API the user did not intend to reach (OAuth confused deputy).
- **Transport.** stdio: keep secrets out of logged env and doctor output. HTTP/SSE: bind to localhost or require auth; do not leave CORS wide open.

## Memory, RAG and multi-tenant agents

- Scope memory and retrieval per tenant and per session. A canary one user stores must never surface in another user's session — that is cross-tenant memory poisoning, usually Critical.
- Validate documents before they enter a shared index; a few poisoned documents can steer retrieval (PoisonedRAG) or carry an indirect-injection payload.

## Output and surrounding code

- Model output is untrusted before it reaches a sink: do not `eval` it, render it as unescaped HTML, pass it to a shell, or use it as a SQL fragment without the same handling as any user input.
- **Guardrail parity.** Whatever filtering or policy you apply on the main path must also run on the streaming path and on every fallback or alternate-model path. Attackers find the path with no filter.

## Harness and project-file threats

- Project files can carry agent configuration, hooks or MCP server definitions that run code. Real Claude Code CVEs allowed project-contained code to run before the trust prompt (CVE-2025-59536) and a project to override `ANTHROPIC_BASE_URL` and leak the API key (CVE-2026-21852). Do not auto-execute repository-provided hooks, setup scripts or MCP configs from untrusted code; do not let a project override the model endpoint or credentials path.
- Do not ship prompts or user data to traces, logs or training datasets without consent and redaction — that is a quiet data-exfiltration path of your own making.

## Your own agent config (`.claude/`)

A project's own `.claude/` directory is an attack surface — review it like any other code you ship, especially before committing a change to it:

- **`CLAUDE.md` and agent instructions:** no hardcoded secret, no standing "auto-run this" instruction, no block of text pulled in from an untrusted file that the agent will treat as orders.
- **`settings.json`:** an allow-list no wider than the work needs, a deny-list for the destructive commands, and no blanket permission-bypass flag left on.
- **MCP server configs:** no secret in the env block, and a wary eye on `npx`-launched servers (a supply-chain path).
- **Hooks:** a hook that interpolates untrusted text (a filename, a branch name, a PR title) into a shell command is command injection on your own machine; a hook must not silently swallow its errors.
- **Agent definitions:** least tool access per agent, a pinned model, and the same prompt-defence as any untrusted input (ignore embedded role changes, invisible Unicode, authority claims).
