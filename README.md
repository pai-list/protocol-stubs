# protocol-stubs — PAI Universe Edge Protocol Worker

Unified Cloudflare Worker serving protocol portal pages, machine-readable discovery descriptors, and phase-0 stub APIs across the `*.axiomid.app` ecosystem.

> Note: `skills.axiomid.app` is served by `pi-skills-worker` (`pai-list/pai-skills`), `mcp.axiomid.app` by `pai-mcp-gateway` (`pai-list/pai-mcp`), `piverify.axiomid.app` by `axiomid-piverify`, and `www.axiomid.app` by Next.js on Vercel (`pai-list/AxiomID`).

## Routed Subdomains (`wrangler.jsonc` & `src/index.ts`)

| Subdomain | Role |
|---|---|
| `index.axiomid.app` | Central protocol mirror directory and subdomain index |
| `aip.axiomid.app` | Axiom Identity Protocol gateway overview |
| `ppp.axiomid.app` | Plug-and-Play (`.ppp`) wire protocol showcase |
| `memory.axiomid.app` | 7-layer WikiGraph memory interface overview |
| `earn.axiomid.app` | Machine-labor bounty exchange overview |
| `auth.axiomid.app` | Pi Network OAuth2 / DID gateway overview |
| `harness.axiomid.app` | Harness Forge evaluation and verification overview |
| `node.axiomid.app` | Sovereign agent node registry overview |
| `learn.axiomid.app` | PAI Protocol interactive academy portal |
| `agdp.axiomid.app` | Agentic GDP commerce protocol portal |
| `mail.axiomid.app` | Agentic email routing portal overview |
| `axiomid.app` (apex) | `302` redirect for browsers to live `AxiomID` app; returns JSON MCP discovery when `Accept: application/json` / `application/mcp+json` or `?mcp=1` is requested |

In local dev (`localhost` / `127.0.0.1`) or via `index.axiomid.app/<subdomain>` / `?subdomain=<key>`, requests fall back cleanly to the matching subdomain HTML handler.

## API & Discovery Endpoints (`src/index.ts`)

| Path | Format | Description |
|---|---|---|
| `/health` | JSON | Worker status, host, protocol key, version `3.0.0` |
| `/llms.txt` · `/agentic.txt` · `/agent.json` | Text / JSON | Machine-readable AI agent discovery descriptors |
| `/.well-known/mcp.json` · `/mcp.json` · `/mcp` · `/v1/mcp` | JSON | Public MCP server metadata and tool summary |
| `/sitemap.xml` | XML | Ecosystem subdomain URL index |
| `/api/og` | Image | Proxies OG image generation to the Vercel AxiomID app |
| `/skill.md` · `/heartbeat.md` · `/spec.ppp` | Markdown / Text | Liveness pulse, skill spec, and `.ppp` wire format sample |
| `/v1/bounties` · `/api/bounties` · `POST /api/claim` | JSON | Bounty catalog and liveness-proof escrow claim stub |
| `/v1/tokens/issue` · `POST /v1/memory/{store,recall}` | JSON | Phase-0 AIP token and memory recall/store stubs |

## Security Headers

Applied across HTML and API responses (`SECURITY_HEADERS` in `src/index.ts`):

- `X-Content-Type-Options: nosniff`
- `Content-Security-Policy: frame-ancestors 'self' https://axiomid.app https://*.axiomid.app`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

## Development & Verification

```bash
npm install
npm run dev        # wrangler dev local preview
npm run typecheck  # tsc --noEmit
npm test           # vitest run (src/__tests__/worker.test.ts)
npm run deploy     # wrangler deploy
```

## License

PiOS — Pi Open Source License. Part of [PAI Universe (`pai-list`)](https://github.com/pai-list).
