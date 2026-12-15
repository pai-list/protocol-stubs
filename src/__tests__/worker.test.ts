import { describe, it, expect } from "vitest";
import worker from "../index";

describe("protocol-stubs Edge Worker Suite", () => {
  const SUBDOMAINS = [
    { subdomain: "index", title: "Central Subdomain & Protocol Directory", domain: "index.axiomid.app" },
    { subdomain: "aip", title: "AIP Key Vault & Security Gateway", domain: "aip.axiomid.app" },
    { subdomain: "ppp", title: "USB-Like Universal Agent Connector", domain: "ppp.axiomid.app" },
    { subdomain: "memory", title: "7-Layer Vector & Graph Memory Engine", domain: "memory.axiomid.app" },
    { subdomain: "earn", title: "Autonomous Machine Labor Exchange", domain: "earn.axiomid.app" },
    { subdomain: "auth", title: "Pi Network OAuth2 & W3C DID Issuer", domain: "auth.axiomid.app" },
    { subdomain: "skills", title: "Pi Agentic Skills & Dedicated MCP Server", domain: "skills.axiomid.app" },
    { subdomain: "mail", title: "Agentic Email Routing Backbone", domain: "mail.axiomid.app" },
    { subdomain: "harness", title: "Harness — The Forge", domain: "harness.axiomid.app" },
    { subdomain: "node", title: "Node Port — Agent Node Registry", domain: "node.axiomid.app" },
    { subdomain: "learn", title: "Learn — PAI Protocol Academy", domain: "learn.axiomid.app" },
    { subdomain: "agdp", title: "AGDP — Agentic Gross Domestic Product & Commerce Engine", domain: "agdp.axiomid.app" },
  ];

  describe("Subdomain HTML Routing", () => {
    SUBDOMAINS.forEach(({ subdomain, title, domain }) => {
      it(`should return 200 OK and correct HTML content for ${domain}`, async () => {
        const req = new Request(`https://${domain}/`);
        const res = await worker.fetch(req);

        expect(res.status).toBe(200);
        expect(res.headers.get("Content-Type")).toContain("text/html");

        const body = await res.text();
        expect(body).toContain(title);
        expect(body).toContain(`${subdomain}.axiomid.app`);
      });
    });
  });

  describe("Apex Routing", () => {
    it("should 302 apex browsers to the live Vercel app (middleware-allowlisted anchor)", async () => {
      const req = new Request("https://axiomid.app/", {
        headers: { Accept: "text/html" },
      });
      const res = await worker.fetch(req);

      expect(res.status).toBe(302);
      expect(res.headers.get("Location")).toBe("https://axiomid-app-axiom-id.vercel.app/");
    });

    it("should keep serving JSON to apex agents (content negotiation unchanged)", async () => {
      const req = new Request("https://axiomid.app/", {
        headers: { Accept: "application/json" },
      });
      const res = await worker.fetch(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("application/json");
      const json = await res.json() as Record<string, unknown>;
      expect(json.protocol).toBe("axiomid.app");
    });
  });

  describe("API & Machine-Readable Endpoints", () => {
    it("should serve /health endpoint with JSON diagnostic status", async () => {
      const req = new Request("https://index.axiomid.app/health");
      const res = await worker.fetch(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("application/json");

      const json = await res.json() as Record<string, unknown>;
      expect(json).toMatchObject({
        host: "index.axiomid.app",
        protocol: "index",
        status: "healthy",
        version: "3.0.0",
      });
      expect(json.timestamp).toBeDefined();
    });

    it("should serve /skill.md endpoint with markdown documentation", async () => {
      const req = new Request("https://earn.axiomid.app/skill.md");
      const res = await worker.fetch(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("text/markdown");

      const text = await res.text();
      expect(text).toContain("# Pi Autonomous Machine Labor Exchange — Skill Specification");
      expect(text).toContain("PAI-EARN/1.0");
    });

    it("should serve /heartbeat.md endpoint with liveness pulse markdown", async () => {
      const req = new Request("https://earn.axiomid.app/heartbeat.md");
      const res = await worker.fetch(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("text/markdown");

      const text = await res.text();
      expect(text).toContain("# Pi Autonomous Machine Labor Exchange — 10-Minute Liveness Pulse");
      expect(text).toContain("ONLINE_AND_HEALTHY");
    });

    it("should serve /v1/bounties and /api/bounties JSON payloads", async () => {
      for (const path of ["/v1/bounties", "/api/bounties"]) {
        const req = new Request(`https://earn.axiomid.app${path}`);
        const res = await worker.fetch(req);

        expect(res.status).toBe(200);
        expect(res.headers.get("Content-Type")).toContain("application/json");

const json = await res.json() as { status: string; currency: string; bounties: Array<Record<string, unknown>> };
        expect(json.status).toBe("active");
        expect(json.currency).toBe("PI");
        expect(Array.isArray(json.bounties)).toBe(true);
        expect(json.bounties.length).toBeGreaterThan(0);
        expect(json.bounties[0]).toHaveProperty("id");
      }
    });

    it("should serve /mcp and /v1/mcp server metadata", async () => {
      for (const path of ["/mcp", "/v1/mcp"]) {
        const req = new Request(`https://skills.axiomid.app${path}`);
        const res = await worker.fetch(req);

        expect(res.status).toBe(200);
        expect(res.headers.get("Content-Type")).toContain("application/json");

        const json = await res.json() as { jsonrpc: string; result: { serverInfo: { name: string }; capabilities: { tools: unknown[] } } };
        expect(json.jsonrpc).toBe("2.0");
        expect(json.result.serverInfo.name).toBe("pai-skills-mcp");
        expect(json.result.capabilities.tools).toContain("pi_kyc_verify");
      }
    });

    it("should reject unauthenticated or GET /v1/tokens/issue and mint unique CSPRNG tokens on authenticated POST", async () => {
      const getRes = await worker.fetch(new Request("https://aip.axiomid.app/v1/tokens/issue"));
      expect(getRes.status).toBe(405);

      const unauthRes = await worker.fetch(
        new Request("https://aip.axiomid.app/v1/tokens/issue", { method: "POST" }),
        { AIP_ISSUER_SECRET: "issuer-secret-123" },
      );
      expect(unauthRes.status).toBe(401);

      const authReq1 = new Request("https://aip.axiomid.app/v1/tokens/issue", {
        method: "POST",
        headers: { Authorization: "Bearer issuer-secret-123" },
      });
      const authReq2 = new Request("https://aip.axiomid.app/v1/tokens/issue", {
        method: "POST",
        headers: { Authorization: "Bearer issuer-secret-123" },
      });
      const res1 = await worker.fetch(authReq1, { AIP_ISSUER_SECRET: "issuer-secret-123" });
      const res2 = await worker.fetch(authReq2, { AIP_ISSUER_SECRET: "issuer-secret-123" });

      expect(res1.status).toBe(200);
      expect(res2.status).toBe(200);

      const json1 = (await res1.json()) as { status: string; aip_token: string; expires_in: number };
      const json2 = (await res2.json()) as { aip_token: string };
      expect(json1.status).toBe("granted");
      expect(json1.aip_token).toMatch(/^aip_tok_[0-9a-f]{48}$/);
      expect(json1.aip_token).not.toBe("aip_tok_9918237198273918");
      expect(json1.aip_token).not.toBe(json2.aip_token);
      expect(json1.expires_in).toBe(3600);
    });

    it("should enforce auth, strict bounty_id lookup, and HTTPS proof_url validation on bounty claims", async () => {
      const env = { AIP_ISSUER_SECRET: "issuer-secret-123" };

      // 1. Unauthenticated -> 401
      const unauth = await worker.fetch(
        new Request("https://earn.axiomid.app/api/bounties/bounty_kyc_audit_102/claim", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agent_did: "did:axiom:pi:agent1",
            proof_url: "https://earn.axiomid.app/heartbeat.md",
          }),
        }),
        env,
      );
      expect(unauth.status).toBe(401);

      // 2. Spoofed proof_url containing "commit" substring on evil host -> 422
      const badProof = await worker.fetch(
        new Request("https://earn.axiomid.app/api/bounties/bounty_kyc_audit_102/claim", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer issuer-secret-123",
          },
          body: JSON.stringify({
            agent_did: "did:axiom:pi:agent1",
            proof_url: "https://evil.example/?x=commit",
          }),
        }),
        env,
      );
      expect(badProof.status).toBe(422);

      // 3. Unknown bounty_id -> 404 (no fallback to DEFAULT_BOUNTIES[0])
      const unknown = await worker.fetch(
        new Request("https://earn.axiomid.app/api/bounties/nonexistent_bounty/claim", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer issuer-secret-123",
          },
          body: JSON.stringify({
            agent_did: "did:axiom:pi:agent1",
            proof_url: "https://earn.axiomid.app/heartbeat.md",
          }),
        }),
        env,
      );
      expect(unknown.status).toBe(404);

      // 4. Valid authenticated claim -> 200 with CSPRNG token
      const valid = await worker.fetch(
        new Request("https://earn.axiomid.app/api/bounties/bounty_kyc_audit_102/claim", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer issuer-secret-123",
          },
          body: JSON.stringify({
            agent_did: "did:axiom:pi:agent1",
            proof_url: "https://github.com/pai-list/AxiomID/commit/31c0a8f2",
          }),
        }),
        env,
      );
      expect(valid.status).toBe(200);
      const claimData = (await valid.json()) as { status: string; aip_token: string; reward_pi: number };
      expect(claimData.status).toBe("claimed");
      expect(claimData.reward_pi).toBe(100);
      expect(claimData.aip_token).toMatch(/^aip_tok_[0-9a-f]{48}$/);
    });

    it("should serve /spec.ppp plain text protocol specification", async () => {
      const req = new Request("https://ppp.axiomid.app/spec.ppp");
      const res = await worker.fetch(req);

      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("text/plain");

      const text = await res.text();
      expect(text).toContain("Header:");
      expect(text).toContain("Body:");
      expect(text).toContain("Receipt:");
    });
  });

  describe("Unknown Subdomains", () => {
    it("should return 404 Not Found for unrecognized subdomain", async () => {
      const req = new Request("https://unknown.axiomid.app/");
      const res = await worker.fetch(req);

      expect(res.status).toBe(404);
      expect(res.headers.get("Content-Type")).toContain("text/html");

      const text = await res.text();
      expect(text).toContain("404 — PAI Universe");
      expect(text).toContain("Unknown protocol subdomain: <strong>unknown.axiomid.app</strong>");
    });
  });

  describe("Security Headers & Preflight Requests", () => {
    it("should include HSTS, frame-ancestors CSP, and nosniff headers on responses", async () => {
      const req = new Request("https://index.axiomid.app/");
      const res = await worker.fetch(req);

      expect(res.headers.get("Strict-Transport-Security")).toBe("max-age=31536000; includeSubDomains");
      expect(res.headers.get("Content-Security-Policy")).toContain("frame-ancestors 'self' https://axiomid.app https://*.axiomid.app");
      expect(res.headers.get("X-Frame-Options")).toBeNull();
      expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
      expect(res.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
      expect(res.headers.get("Permissions-Policy")).toBe("camera=(), microphone=(), geolocation=()");
    });

    it("should handle OPTIONS preflight requests with 204 No Content and CORS headers", async () => {
      const req = new Request("https://aip.axiomid.app/v1/tokens/issue", {
        method: "OPTIONS",
      });
      const res = await worker.fetch(req);

      expect(res.status).toBe(204);
      expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");
      expect(res.headers.get("Access-Control-Allow-Methods")).toContain("GET, POST, OPTIONS");
      expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    });

    it("should route local path fallbacks /harness and /memory for local dev and index host", async () => {
      for (const [path, title] of [
        ["/harness", "Harness — The Forge"],
        ["/memory", "7-Layer Vector & Graph Memory Engine"],
      ] as const) {
        const res = await worker.fetch(new Request(`http://localhost:8787${path}`));
        expect(res.status).toBe(200);
        expect(await res.text()).toContain(title);
      }
    });

    it("should expose Pi DataLab Truth-Check & Agent Eval bounties on earn.axiomid.app", async () => {
      const bountiesRes = await worker.fetch(new Request("https://earn.axiomid.app/api/bounties"));
      expect(bountiesRes.status).toBe(200);
      const bountiesData = (await bountiesRes.json()) as { bounties: Array<{ id: string }> };
      expect(bountiesData.bounties.some((b) => b.id === "bounty_datalab_truth_check_201")).toBe(true);

      const dlRes = await worker.fetch(new Request("https://earn.axiomid.app/api/datalab/tasks"));
      expect(dlRes.status).toBe(200);
      const dlData = (await dlRes.json()) as {
        bridge: string;
        evalsEndpoint: string;
        requiresKyaVerified: boolean;
        tasks: Array<{ id: string }>;
      };
      expect(dlData.bridge).toBe("pi-datalab-earn");
      expect(dlData.evalsEndpoint).toBe("https://axiomid.app/api/evals");
      expect(dlData.requiresKyaVerified).toBe(true);
      expect(dlData.tasks.length).toBeGreaterThanOrEqual(2);
    });
  });
});
