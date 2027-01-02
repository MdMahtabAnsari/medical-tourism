# NestJS API examples (not a complete server)
Move these into your existing NestJS app. Install NestJS core/common, Express adapter, reflect-metadata, rxjs, better-auth and workspace packages.
Use one Better Auth instance in NestJS, mounted at /api/auth via the documented integration with its raw-body settings.
Next.js should reverse-proxy /api/auth and /api/v1 to NestJS on the same origin; avoid two independent auth instances. Explicitly configure secure cookies, CSRF/origin validation, trusted proxies and CORS.
Import LeadsModule in AppModule. For /api/v1 use the existing controller prefix (do not duplicate a global prefix). 
Every controller endpoint must declare permission, Zod/class-validator DTO, scope predicate, response serializer, rate limit and audit requirements. Public and webhook controllers need distinct validation. 
The lead controller and lead conversion transaction illustrate the pattern; all remaining routes are design contracts in docs/openapi.json, not implemented handlers.
