# Global Project Standards: Hostinger Deployment & GitHub Integration

This document defines the deployment, git configuration, and unlinking standards for client websites hosted on Hostinger. Any agent or developer working in this workspace must strictly follow these procedures.

```
+--------------------------------------------------------------------------------+
|                        DEVELOPMENT & DEPLOYMENT LIFECYCLE                      |
+--------------------------------------------------------------------------------+
|  1. Local Next.js (output: standalone) -> npm run build (16/16 routes verified)|
|  2. Git Commit -> Remote: git@github-ptnova:consulenzacreativateam-maker/<repo>|
|  3. Prep Directory -> rm -rf .next (keep archive lean)                         |
|  4. Deploy to Hostinger via MCP (hosting_deploy: nodeVersion: 22, appType: next)|
|  5. Monitor Build via MCP (hosting_get-deployment -> build.state: completed)   |
|  6. Clear Global Edge Cache via MCP (hosting_cache_clear: scope: all)          |
|  7. Verify SSL & Public Responses (HTTP/2 200, active Let's Encrypt lifetime)  |
+--------------------------------------------------------------------------------+
```

---

## 1. Zero Developer Footprint & Unlinking Rule

**CRITICAL REQUIREMENT:** The deployed client websites must NEVER be linked to our personal identity, developer names, or private redirect domains.

- **No Personal Redirect Domains:** Never include `go.sahil.dedyn.io`, `dedyn.io`, or personal shortlinks in public HTML, buttons, or metadata.
- **Direct Mailto Links:** All email contact points must use direct corporate links:
  ```html
  href="mailto:info@<domain>"
  ```
- **Clean Metadata & JSON-LD:** Organization, WebSite schema, and author tags must strictly reference the client entity and domain (e.g. TeleSign Mobile Ltd, Hong Kong registered office).
- **Verification Before Deploy:**
  ```bash
  grep -rni "dedyn" src/ app/ components/
  grep -rni "sahil" src/ app/ components/
  grep -rni "sawhill" src/ app/ components/
  ```
  *Ensure all return zero results before triggering any deployment.*

---

## 2. GitHub Configuration & Standards

- **SSH Host Alias:** `github-ptnova`
- **Identity Key:** `~/.ssh/id_ed25519_ptnova`
- **GitHub Organization:** `consulenzacreativateam-maker`
- **Remote URL Template:**
  ```bash
  git remote add origin git@github-ptnova:consulenzacreativateam-maker/<repo-name>.git
  ```
- **Connection Test:**
  ```bash
  ssh -T -o StrictHostKeyChecking=accept-new git@github-ptnova
  # Expected: Hi consulenzacreativateam-maker! You've successfully authenticated...
  ```
- **Branch Standard:** `main`

---

## 3. Next.js Architecture & Build Parameters

For seamless compatibility with Hostinger's Node.js application server:

1. **`next.config.mjs` Standalone Output:**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     reactStrictMode: true,
     output: 'standalone',
   };
   export default nextConfig;
   ```
2. **Package Manager & Lockfile:** Always maintain `package-lock.json` with `npm` for deterministic dependency resolution during Hostinger server builds.
3. **Build Command:** `npm run build`
4. **Pre-Deploy Cleanup:** Always run `rm -rf .next` before deploying via local path. Hostinger packages the directory automatically; omitting `.next` keeps the upload archive under 5MB.

---

## 4. Hostinger Hosting MCP Deployment Standard

Deployments are managed natively through the `hostinger-hosting` MCP server tools.

### Hostinger Account Details
- **Hosting Username:** `u657711673`
- **Client ID:** `1007587525`
- **Order ID:** `1005365556`

### Step-by-Step MCP Operations

#### A. Trigger Deployment (`hosting_deploy`)
```json
{
  "operation": "hosting_deploy",
  "params": {
    "domain": "<target-domain>",
    "path": "<repo-path>",
    "type": "nodejs",
    "appType": "next",
    "nodeVersion": 22,
    "outputDirectory": ".next",
    "buildScript": "build",
    "packageManager": "npm",
    "message": "Production release: <summary of changes>"
  }
}
```

#### B. Monitor Build Progress (`hosting_get-deployment`)
Poll `hosting_get-deployment` with `fromLine` until `build.state` transitions from `running` to `completed`:
```json
{
  "operation": "hosting_get-deployment",
  "params": {
    "domain": "<target-domain>",
    "fromLine": 0
  }
}
```

#### C. Purge Global Server & Edge Cache (`hosting_cache_clear`)
Immediately after deployment completes, purge all edge caches to serve fresh content:
```json
{
  "operation": "hosting_cache_clear",
  "params": {
    "domain": "<target-domain>",
    "scope": "all"
  }
}
```

---

## 5. SSL & DNS Configuration Reference

### SSL Certificate Management
- **Request Lifetime SSL:** `hosting_ssl_install` with `username: "u657711673"` and `domain: "<target-domain>"`.
- **Verify SSL Status:** `hosting_websites_get-settings` (confirm `ssl.status: "active"` and `is_lifetime: true`).
- **Enforce HTTPS Redirect:** `hosting_websites_update-settings` with `{"httpsRedirect": true}`.

### DNS Records (Hostinger CDN Setup)
- `@` (Root): `ALIAS` -> `<domain>.cdn.hstgr.net.` (TTL: 300)
- `www`: `CNAME` -> `www.<domain>.cdn.hstgr.net.` (TTL: 300)
- Email MX: `10 mx2.hostinger.com.`, `5 mx1.hostinger.com.`
- SPF TXT: `"v=spf1 include:_spf.mail.hostinger.com ~all"`
- DMARC TXT: `"v=DMARC1; p=none"`

---

## 6. Active Websites & Repositories Quick Reference

| Project / Directory | Domain | Corporate Entity | Contact Email |
| :--- | :--- | :--- | :--- |
| `telesing` | `telesignmobileltd.com` | TeleSign Mobile Ltd (Hong Kong) | `info@telesignmobileltd.com` |
| `ring_central` | `ringcentraluklimited.com` | RingCentral UK Limited (Hong Kong) | `info@ringcentraluklimited.com` |
| `fragile` | `fragileanimation.com` | Fragile Animation Studio | `info@fragileanimation.com` |
| `vexora` | `vexoradigitalsolutions.com` | Vexora Digital Solutions (Global / Remote-First) | `info@vexoradigitalsolutions.com` |
