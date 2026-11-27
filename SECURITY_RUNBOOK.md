# Security Runbook

## Security headers (INFRA-001) — deployment required

`vercel.json` now defines the missing security headers (`X-Content-Type-Options: nosniff`,
`Referrer-Policy`, `X-Frame-Options: DENY`, and a `Content-Security-Policy` with
`frame-ancestors 'none'` that allows images/connections to `self` and `https://fakestoreapi.com`).

**Not yet verified on the live host.** Header changes take effect only after the next
Vercel deployment. Console-only step to run before claiming INFRA-001 closed:

1. Deploy the current `main` branch to Vercel (dashboard or `vercel --prod`).
2. Confirm on the live URL:
   - `curl -sI https://<host>/ | grep -i -E 'x-content-type-options|referrer-policy|frame|content-security-policy'`
   - Expected: `nosniff`, `strict-origin-when-cross-origin`, `DENY` / `frame-ancestors 'none'`, and a CSP allowing `fakestoreapi.com` images.
3. Smoke-test the app after deploy (product grid renders, images load) to confirm the CSP does not block legitimate resources.

## Dependencies (SEC-001 / SEC-002)

`axios`, `follow-redirects`, and `vite` were refreshed to patched versions
(axios ≥ 1.20.0, follow-redirects ≥ 1.16.2, vite ≥ 8.3.x) and `npm audit` reports
0 vulnerabilities as of this change. Re-run `npm audit` periodically and on every
dependency bump.
