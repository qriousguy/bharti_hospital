# Security Rules for AI Coding Agent

Use this checklist for every feature, bug fix, API endpoint, authentication flow, file upload, and database change.  

---

## Core Instruction for the AI Coding Agent

You are required to follow secure-by-default coding practices.

Before producing final code, verify that the implementation does **not** introduce:
- weak authentication
- insecure token handling
- missing input validation
- SQL injection risk
- excessive PII exposure
- unsafe file upload behavior
- public debug information
- hardcoded secrets
- weak CORS or CSP policies
- unnecessary logging of sensitive data
- XSS, CSRF, SSRF, command injection, LDAP injection, or XML/XXE risk
- open redirects, unsafe deserialization, or prototype pollution
- broken access control, insecure mass assignment, or unsafe routing
- vulnerable, deprecated, outdated, or unsupported dependencies
- avoidable performance, maintainability, or code-quality risks

If a requirement conflicts with security best practices, pause and explain the risk before continuing.

---

## Severity Classification

Use the following default severity levels when reporting findings. Severity must consider exploitability, business impact, data sensitivity, affected users, and exposure. A finding may be raised or lowered when project context justifies it, but the reason must be documented.

### Critical

Use when exploitation can directly cause authentication bypass, remote code execution, unrestricted sensitive-data access, complete account takeover, secret compromise, destructive database access, or major infrastructure compromise.

Examples:
- SQL injection with data modification or extraction
- broken authorization exposing all users or tenants
- insecure password or refresh-token handling
- command injection or unsafe deserialization leading to code execution
- SSRF reaching internal services or cloud metadata
- exposed production credentials or private keys

### High

Use when exploitation can cause significant unauthorized access, sensitive-data exposure, stored or impactful XSS, CSRF on sensitive actions, malicious file upload, privilege escalation, or serious service abuse.

Examples:
- missing authorization on a protected operation
- unsafe file upload controls
- permissive authenticated CORS
- mass assignment of privileged fields
- vulnerable dependencies with a practical exploit path
- missing security headers on an exposed application

### Medium

Use when the issue increases attack likelihood, exposes limited internal details, enables restricted abuse, or weakens detection, resilience, performance, or maintainability without an immediate critical exploit path.

Examples:
- open redirects
- excessive production error details
- incomplete audit logging
- inefficient queries or unbounded endpoints
- unsupported packages without a known active exploit

### Low

Use for minor hardening, consistency, code-quality, documentation, naming, or maintainability issues with limited direct security impact.

Examples:
- minor duplicate code
- inconsistent naming
- non-sensitive missing comments
- low-risk refactoring recommendations

---

## 1. Password Rules

**Default Severity: Critical**

Implement strong password requirements where password-based authentication is used.

Minimum rules:
- Require a reasonable minimum length, preferably 8+ characters, must be one Uppercase,one lowercase and a number.
- Do not allow commonly used passwords.
- Do not store passwords in plain text.
- Store passwords only using a strong password hashing algorithm such as bcrypt, Argon2, or scrypt.
- Use per-password salts.
- Never log passwords.
- Never return passwords in API responses.

Do not invent insecure custom password hashing logic.

---

## 2. Rate Limiting

**Default Severity: High**

Apply rate limiting to sensitive endpoints.

Must protect:
- login
- signup
- password reset request
- OTP verification
- resend OTP
- email verification
- token refresh
- public contact forms
- expensive search or AI endpoints

Recommended behavior:
- Rate limit by IP address and account identifier where possible.
- Use stricter limits for authentication endpoints.
- Return generic error messages.
- Avoid revealing whether an email, username, or phone number exists.

---

## 3. Password Reset Token Expiration

**Default Severity: Critical**

Password reset tokens must expire.

Rules:
- Use cryptographically secure random tokens.
- Store only a hashed version of the reset token.
- Set a short expiration time.
- Invalidate the token after successful use.
- Invalidate older reset tokens when a new one is issued.
- Never log reset tokens.
- Never expose reset tokens in API responses.

A reset token must not remain valid forever.

---

## 4. Token Storage

**Default Severity: Critical**

Avoid storing sensitive authentication tokens in local storage.

Preferred approach:
- Store session or refresh tokens in `HttpOnly`, `Secure`, `SameSite` cookies.
- Keep short-lived access tokens in memory where possible.
- Never store long-lived secrets in local storage.
- Never store refresh tokens in local storage.

Reason:
- Local storage is accessible to JavaScript and can be stolen through XSS.

---

## 5. Logout Must Invalidate Tokens

**Default Severity: High**

Tokens should not remain usable after logout.

Implementation rules:
- Invalidate server-side sessions on logout.
- Revoke refresh tokens on logout.
- Clear authentication cookies.
- If using JWT access tokens, keep them short-lived.
- Maintain token revocation or session versioning where required.
- Ensure logged-out users cannot access protected endpoints using old tokens.

Logout should be a real security action, not only a frontend state reset.

---

## 6. SQL Injection Protection

**Default Severity: Critical**

Prevent SQL injection in every database operation.

Required rules:
- Use parameterized queries.
- Prefer a safe ORM or query builder.
- Never concatenate raw user input into SQL strings.
- Validate and allowlist sort fields, filter fields, and table/column names.
- Be careful with raw SQL even when using an ORM.
- Do not trust request body, query params, route params, headers, or cookies.

Unsafe example:

```sql
SELECT * FROM users WHERE email = '${email}'
```

Safe approach:
- Use ORM methods.
- Use prepared statements.
- Use query parameter binding.

---

## 7. Input Validation

**Default Severity: High**

Validate all input on the server side.

Apply validation to:
- request body
- query parameters
- route parameters
- headers
- cookies
- uploaded file metadata
- webhook payloads

Validation should include:
- required fields
- data type
- length limits
- format checks
- allowed values
- numeric ranges
- object shape
- unexpected field rejection where appropriate

Do not rely only on frontend validation.

---

## 8. File Upload Validation

**Default Severity: Critical**

File uploads require strict validation.

Rules:
- Validate MIME type.
- Validate file extension.
- Verify actual file content/signature where possible.
- Enforce maximum file size.
- Use an allowlist of accepted file types.
- Rename uploaded files using safe generated names.
- Do not trust original filenames.
- Store files outside the web root when possible.
- Scan files when required.
- Prevent path traversal.
- Do not allow executable files unless absolutely necessary.
- Do not expose uploaded files publicly unless explicitly intended.

Example allowed list:
- images: `.jpg`, `.jpeg`, `.png`, `.webp`
- documents: `.pdf`, `.docx`
- avoid allowing `.exe`, `.sh`, `.php`, `.js`, `.html`, `.svg` unless specifically reviewed

---

## 9. Cookie Security

**Default Severity: Critical**

Authentication cookies must be configured securely.

Required flags:
- `HttpOnly`
- `Secure`
- `SameSite=Lax` or `SameSite=Strict` depending on app flow

Additional rules:
- Do not store sensitive data directly inside cookies unless encrypted and integrity-protected.
- Use short expiration for sensitive cookies.
- Rotate session identifiers after login.
- Clear cookies on logout.
- Avoid overly broad cookie domains.

Example:

```http
Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax; Path=/
```

---

## 10. Strong CORS Policy

**Default Severity: High**

CORS must be restrictive.

Rules:
- Do not use `Access-Control-Allow-Origin: *` for authenticated APIs.
- Use an explicit allowlist of trusted origins.
- Do not dynamically reflect arbitrary origins.
- Allow credentials only for trusted origins.
- Restrict allowed methods.
- Restrict allowed headers.
- Keep production and development CORS settings separate.

Bad:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true
```

Good:
- Allow only the frontend production domain.
- Allow localhost only in development.

---

## 11. No Hardcoded Secrets

**Default Severity: Critical**

Do not hardcode secrets in source code.

Secrets include:
- API keys
- database passwords
- JWT secrets
- OAuth client secrets
- private keys
- encryption keys
- webhook secrets
- SMTP credentials
- cloud provider credentials

Rules:
- Use environment variables or a secrets manager.
- Never commit `.env` files.
- Add `.env` to `.gitignore`.
- Provide `.env.example` with placeholder values only.
- Rotate any secret that may have been exposed.

---

## 12. PII and Sensitive Data in Responses

**Default Severity: High**

Only return the minimum necessary personal or sensitive data.

PII includes:
- email
- phone number
- address
- government ID
- date of birth
- payment details
- access tokens
- refresh tokens
- private profile data
- internal user IDs where not needed

Rules:
- Do not return unnecessary PII in API responses.
- Never return passwords, password hashes, reset tokens, OTPs, or secret keys.
- Use response DTOs or serializers to control output.
- Mask sensitive fields where possible.
- Return only the fields required by the frontend or consumer.

Bad response:

```json
{
  "id": "123",
  "email": "user@example.com",
  "passwordHash": "...",
  "resetToken": "...",
  "refreshToken": "..."
}
```

Good response:

```json
{
  "id": "123",
  "email": "user@example.com",
  "name": "User Name"
}
```

---

## 13. Remove Unnecessary Logging

**Default Severity: High**

Do not log sensitive information.

Never log:
- passwords
- password hashes
- access tokens
- refresh tokens
- OTPs
- reset tokens
- session cookies
- API keys
- authorization headers
- payment data
- private user data
- full request bodies on sensitive endpoints

Rules:
- Use structured logs.
- Redact sensitive fields.
- Log only what is needed for debugging and auditing.
- Avoid verbose logs in production.
- Do not log stack traces to the client.

---

## 14. File Upload Size Check

**Default Severity: High**

Every file upload endpoint must enforce file size limits.

Rules:
- Set maximum file size at application level.
- Set maximum file size at reverse proxy/server level where applicable.
- Reject large files before processing when possible.
- Return a clear but generic error message.
- Avoid loading entire large files into memory.

Example:
- Avatar image: 2 MB max
- PDF document: 10 MB max
- Large media upload: must be explicitly designed and reviewed

---

## 15. Generic Error Messages Instead of Stack Traces

**Default Severity: High**

Never expose stack traces or internal errors to users.

Rules:
- Return generic error messages to clients.
- Log detailed errors only on the server.
- Do not expose file paths, framework details, database errors, SQL queries, or dependency versions.
- Use consistent error response format.

Bad:

```json
{
  "error": "SQLSTATE[23000]: Integrity constraint violation at /app/src/UserService.js:42"
}
```

Good:

```json
{
  "error": "Something went wrong. Please try again later."
}
```

For validation errors, it is acceptable to return safe field-level messages.

---

## 16. Strong Content Security Policy

**Default Severity: High**

Set a strong Content Security Policy where the application serves web pages.

Rules:
- Avoid allowing all sources with `*`.
- Avoid `unsafe-inline` and `unsafe-eval` unless absolutely necessary.
- Restrict script sources.
- Restrict style sources.
- Restrict image, font, frame, and connect sources.
- Use nonces or hashes for scripts where possible.
- Prevent clickjacking with `frame-ancestors`.
- Test CSP in report-only mode before enforcing if needed.

Example starting point:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self';
```

Adjust only when the app genuinely needs external services.

---

## 17. API Documentation Access

**Default Severity: Medium**

API documentation should not be publicly accessible in production unless intentionally approved.

Rules:
- Disable Swagger/OpenAPI UI in production by default.
- Protect API docs with authentication if needed.
- Do not expose internal endpoints.
- Do not expose example secrets, tokens, private URLs, or internal infrastructure details.
- Keep public API docs separate from internal API docs.

Development documentation is acceptable, but production exposure must be reviewed.

---

## 18. Short-Lived JWT Tokens

**Default Severity: Critical**

JWT access tokens should be short-lived.

Rules:
- Keep access tokens short-lived.
- Use refresh tokens securely if needed.
- Store refresh tokens securely.
- Rotate refresh tokens.
- Revoke refresh tokens on logout.
- Validate issuer, audience, expiry, signature, and algorithm.
- Do not accept unsigned tokens.
- Do not store sensitive PII inside JWT payloads.
- Do not rely on long-lived JWTs for user sessions.

JWT payloads are encoded, not encrypted, unless using JWE.

---

## 19. Use ORM Safely

**Default Severity: High**

Use an ORM or query builder to reduce database security risk.

Rules:
- Prefer ORM methods over raw SQL.
- Use parameterized queries when raw SQL is required.
- Validate dynamic filters, sorting, and pagination.
- Avoid exposing internal database fields directly in API responses.
- Use migrations for schema changes.
- Enforce database constraints where appropriate.
- Do not assume ORM automatically prevents all security issues.

ORM usage does not replace input validation or authorization checks.

---

## 20. Authorization Checks

**Default Severity: Critical**

Every protected operation must verify authorization.

Rules:
- Authentication confirms who the user is.
- Authorization confirms what the user is allowed to do.
- Check ownership before reading, updating, or deleting resources.
- Enforce role-based or permission-based access where needed.
- Do not rely only on frontend hiding of buttons or routes.
- Validate authorization on the server for every protected endpoint.

Example:
- A user should not access `/orders/:id` unless that order belongs to the user or the user has admin permission.

---

## 21. Secure Defaults for API Responses

**Default Severity: High**

API responses should be secure and minimal.

Rules:
- Return only required fields.
- Avoid exposing internal IDs when unnecessary.
- Avoid exposing implementation details.
- Do not expose environment variables.
- Do not expose server metadata.
- Do not expose hidden flags such as `isAdmin`, `role`, or `permissions` unless required and safe.
- Use pagination for list endpoints.
- Apply access control before returning data.

---

## 22. Environment-Specific Behavior

**Default Severity: Critical**

Separate development and production behavior.

Production must not have:
- debug mode enabled
- public stack traces
- open API documentation
- permissive CORS
- test credentials
- seed admin users with known passwords
- verbose request logging
- fake payment or email providers unless intentional

Development-only behavior must be guarded by environment checks.

---

## 23. Dependency Security

**Default Severity: High**

Use dependencies carefully.

Rules:
- Do not add unnecessary packages.
- Prefer well-maintained packages.
- Avoid abandoned libraries.
- Pin or lock dependency versions.
- Do not use packages with known severe vulnerabilities.
- Remove unused dependencies.
- Never copy random security code without understanding it.

---

## 24. Cross-Site Scripting Protection

**Default Severity: High**

Prevent reflected, stored, and DOM-based XSS.

Rules:
- Escape output according to its HTML, attribute, URL, JavaScript, or CSS context.
- Prefer framework auto-escaping and safe templating.
- Sanitize untrusted HTML using a maintained sanitizer with an explicit allowlist.
- Avoid unsafe DOM APIs such as `innerHTML`, `outerHTML`, `document.write`, and string-based script execution.
- In React, treat `dangerouslySetInnerHTML` as security-sensitive and use it only with reviewed sanitization.
- In Laravel Blade, prefer escaped output such as `{{ }}` and review every use of `{!! !!}`.
- Validate and normalize URLs before placing them in links, images, frames, or redirects.
- Do not treat CSP as a replacement for output encoding and sanitization.
- Review stored rich-text content because stored XSS can affect multiple users and administrators.

---

## 25. CSRF Protection

**Default Severity: High**

Protect every state-changing browser request from Cross-Site Request Forgery.

Rules:
- Enable framework CSRF middleware for cookie-authenticated web applications.
- Require valid CSRF tokens for state-changing requests.
- Use `SameSite=Lax` or `SameSite=Strict` cookies where compatible with the application flow.
- Validate `Origin` or `Referer` for sensitive operations when appropriate.
- Do not use `GET` requests for state-changing actions.
- Review and minimize CSRF middleware exclusions.
- Do not assume CORS alone prevents CSRF.
- For APIs using Authorization headers rather than cookies, verify that tokens cannot be automatically attached by a third-party site.

---

## 26. SSRF Protection

**Default Severity: Critical**

Prevent Server-Side Request Forgery wherever the server fetches user-controlled URLs or network locations.

Rules:
- Allowlist required schemes, hosts, ports, and destination services.
- Allow only `https` unless another protocol is explicitly required and reviewed.
- Resolve and validate the destination IP before connecting.
- Block loopback, link-local, private, multicast, reserved, and internal network ranges unless explicitly required.
- Block cloud metadata endpoints and internal administration services.
- Revalidate every redirect destination and limit redirect count.
- Protect against DNS rebinding by validating resolved addresses throughout the connection flow where possible.
- Set strict connection, read, response-size, and overall request timeouts.
- Do not return raw internal response bodies or headers to users.

---

## 27. Command Injection Protection

**Default Severity: Critical**

Do not allow untrusted data to become executable operating-system commands.

Rules:
- Avoid shell execution when a language-native API is available.
- Never build shell commands by concatenating request data.
- Use process APIs that pass arguments as an array without invoking a shell.
- Apply strict allowlists for commands, options, filenames, and paths.
- Reject shell metacharacters and unexpected encodings as defense in depth, not as the primary control.
- Run processes with the least required operating-system permissions.
- Set execution timeouts, output limits, and resource limits.
- Never expose command output, environment variables, or internal paths directly to clients.
- Review use of `exec`, `system`, `shell_exec`, backticks, `child_process`, `spawn` with shell mode, and similar APIs.

---

## 28. LDAP Injection Protection

**Default Severity: High**

Protect directory queries from LDAP injection.

Rules:
- Use safe LDAP libraries and parameterized query builders where supported.
- Escape LDAP filter values and distinguished-name components using the correct context-specific escaping.
- Do not concatenate raw user input into LDAP filters.
- Validate usernames, group names, search bases, and requested attributes.
- Apply least-privilege service accounts for directory access.
- Limit returned attributes and result counts.
- Do not expose directory errors or internal structure to clients.

---

## 29. XML and XXE Protection

**Default Severity: High**

Use secure XML parsing and prevent XML External Entity attacks.

Rules:
- Disable external entity resolution.
- Disable DTD processing unless explicitly required and securely reviewed.
- Disable network access from XML parsers.
- Use maintained parsers with secure defaults.
- Enforce XML size, nesting-depth, entity-expansion, and processing-time limits.
- Validate XML against an expected schema where appropriate.
- Do not parse untrusted XML using unsafe object-deserialization features.
- Treat SVG uploads as active content and reject or sanitize them unless specifically required.

---

## 30. Open Redirect Protection

**Default Severity: Medium**

Prevent attackers from redirecting users to untrusted destinations.

Rules:
- Prefer relative internal paths for post-login and post-action redirects.
- Use an explicit allowlist when external redirect domains are required.
- Parse and normalize redirect URLs before validation.
- Reject protocol-relative URLs, encoded bypasses, user-info segments, and malformed URLs.
- Do not trust `next`, `returnUrl`, `redirect`, or similar parameters without validation.
- Fall back to a safe internal route when validation fails.

---

## 31. Prototype Pollution Protection

**Default Severity: High**

Review JavaScript and Node.js code for prototype-pollution risks.

Rules:
- Reject unsafe object keys such as `__proto__`, `prototype`, and `constructor` from untrusted objects.
- Avoid unsafe deep-merge, clone, path-setter, and object-assignment functions.
- Use schema validation that strips or rejects unknown properties.
- Use objects without prototypes where appropriate for untrusted dictionaries.
- Keep affected packages updated and review advisories for merge and utility libraries.
- Do not merge request bodies directly into configuration, authorization, or model objects.

---

## 32. Mass Assignment Protection

**Default Severity: High**

Prevent users from setting fields they are not authorized to modify.

Rules:
- Explicitly allowlist writable fields.
- Do not pass complete request bodies directly to ORM create or update methods.
- Use request DTOs, validated input objects, or framework-specific safe field selection.
- Protect fields such as `role`, `isAdmin`, `status`, `owner_id`, `user_id`, approval flags, prices, and permissions.
- In Laravel, review `$fillable`, `$guarded`, `forceFill`, and direct model updates.
- Perform authorization checks separately from validation and mass-assignment controls.
- Add tests proving restricted fields cannot be modified by unauthorized users.

---

## 33. Queue and Background Job Security

**Default Severity: High**

Treat queued jobs and background workers as trusted execution boundaries.

Rules:
- Validate and minimize job payloads.
- Pass stable identifiers instead of complete sensitive objects where possible.
- Recheck authorization or current resource state before performing sensitive delayed actions.
- Encrypt sensitive queue payloads where supported and required.
- Protect queue dashboards and worker-management endpoints with strong authentication and authorization.
- Apply retry limits, backoff, idempotency, and dead-letter handling.
- Prevent duplicate processing of payments, emails, exports, or account actions.
- Do not log secrets, tokens, or complete sensitive payloads.
- Run workers with least privilege and separate high-risk queues where appropriate.

---

## 34. Storage Permissions and File Access

**Default Severity: High**

Configure application storage using least privilege.

Rules:
- Keep private files private by default.
- Store sensitive files outside the public web root.
- Use signed, expiring URLs for controlled downloads where appropriate.
- Validate authorization before issuing or serving a file.
- Prevent path traversal and arbitrary file reads.
- Apply restrictive filesystem and cloud-storage permissions.
- Separate public and private storage locations.
- Do not expose bucket listings or predictable internal paths.
- Review backup, temporary-file, cache, and export directories.
- Remove temporary files securely after processing.

---

## 35. Security Headers and Helmet Configuration

**Default Severity: High**

Set appropriate security headers for web applications and APIs.

Rules:
- Use Helmet or equivalent middleware with reviewed configuration for Node.js applications.
- Configure Content Security Policy according to application requirements.
- Enable HTTP Strict Transport Security in production after HTTPS is correctly configured.
- Set `X-Content-Type-Options: nosniff`.
- Set a restrictive `Referrer-Policy`.
- Set `Permissions-Policy` to disable unused browser capabilities.
- Prevent framing using CSP `frame-ancestors` and compatible legacy headers where needed.
- Remove technology-revealing headers such as `X-Powered-By`.
- Do not enable unsafe defaults merely to fix frontend integration problems.

---

## 36. Webhook Security

**Default Severity: High**

Authenticate and validate every incoming webhook.

Rules:
- Verify the provider signature using the exact raw request body when required.
- Use a secret stored in environment variables or a secrets manager.
- Validate timestamps and enforce a short replay window.
- Record and reject duplicate event identifiers.
- Enforce content type, schema, body-size, and field validation.
- Do not trust source IP allowlists as the only authentication control.
- Return generic responses and avoid exposing internal processing details.
- Process expensive work asynchronously after authentication and validation.
- Rotate webhook secrets according to provider capabilities.

---

## 37. Secure Deserialization

**Default Severity: Critical**

Do not deserialize untrusted data into executable or arbitrary object types.

Rules:
- Prefer simple formats such as JSON with strict schema validation.
- Do not use native object deserialization for untrusted input.
- Disable polymorphic type resolution unless explicitly required and allowlisted.
- Restrict accepted classes and object types where deserialization cannot be avoided.
- Do not use unsafe PHP `unserialize`, Java native serialization, Python pickle, or equivalent mechanisms with untrusted data.
- Sign and integrity-protect serialized server-controlled data when required.
- Apply payload-size, nesting-depth, and processing-time limits.

---

## 38. Cryptography and Key Management

**Default Severity: Critical**

Use established cryptographic libraries and secure key-management practices.

Rules:
- Never invent custom encryption, hashing, signature, or random-token algorithms.
- Use cryptographically secure random generators for tokens, OTP seeds, nonces, and keys.
- Use authenticated encryption modes such as AES-GCM or ChaCha20-Poly1305 where encryption is required.
- Do not use insecure hashes such as MD5 or SHA-1 for password storage or security signatures.
- Separate encryption keys by environment and purpose.
- Store keys in a secrets manager or protected environment configuration.
- Define key rotation, revocation, backup, and recovery procedures.
- Never reuse nonces or initialization vectors when the algorithm forbids it.
- Do not log plaintext secrets, keys, decrypted sensitive data, or cryptographic material.

---

## 39. Secure Routing

**Default Severity: High**

Protect routes consistently on both frontend and backend.

Rules:
- Apply authentication and authorization middleware to every protected backend route.
- Group routes by access level and use deny-by-default policies.
- Do not rely on hidden frontend buttons or route guards as the security boundary.
- Validate route parameters and resource ownership.
- Review route-order conflicts, wildcard routes, fallback handlers, and public prefixes.
- Ensure administrative, debug, health, queue, metrics, and documentation routes have appropriate access controls.
- In single-page applications, prevent sensitive data from loading before authorization is confirmed.

---

## 40. Security Audit Logging

**Default Severity: Medium**

Log security-relevant events without recording sensitive values.

Recommended events:
- successful and failed login attempts
- password, email, phone, MFA, and recovery changes
- role and permission changes
- token or session revocation
- administrative actions
- sensitive data exports
- security-setting changes
- repeated authorization failures
- webhook verification failures

Rules:
- Include timestamp, event type, actor, target, result, and correlation ID where appropriate.
- Redact credentials, tokens, session identifiers, OTPs, and sensitive request data.
- Protect audit logs from unauthorized modification and access.
- Define retention periods and monitoring alerts.
- Do not expose audit logs through public endpoints.

---

## 41. Node.js and Express Review Requirements

**Default Severity: High**

For Node.js projects, review:
- Express security configuration
- JWT and session handling
- Helmet and security headers
- authentication endpoint rate limiting
- centralized async error handling
- unhandled promise rejections and uncaught exceptions
- environment-variable and secrets handling
- prototype pollution
- request body, query, and parameter limits
- unsafe `eval`, dynamic code execution, and `child_process` usage
- `trust proxy`, forwarded headers, and secure cookie behavior
- request, connection, and response timeouts
- dependency vulnerabilities and `npm audit` findings
- production logging and error middleware

Recommended references:
- OWASP Node.js Security Cheat Sheet
- Express production security best practices

---

## 42. React Review Requirements

**Default Severity: High**

For React projects, review security, performance, and maintainability.

Security review:
- reflected, stored, and DOM-based XSS
- `dangerouslySetInnerHTML` and HTML sanitization
- secure API usage and error handling
- token storage and accidental token persistence
- CSP compatibility
- protected route behavior
- frontend environment variables and bundle secret exposure
- third-party scripts and components
- state management for unnecessary PII retention
- server-side validation for all submitted input

Quality and performance review:
- React hooks usage
- `useEffect` cleanup and unintended repeated calls
- missing or incorrect dependency arrays
- stale closures
- memoization where it provides measurable value
- unnecessary re-renders
- lazy loading and code splitting
- component size and separation of concerns
- rendering performance
- bundle size
- accessibility

Frontend controls do not replace backend authentication, authorization, validation, or data filtering.

---

## 43. Laravel Review Requirements

**Default Severity: High**

For Laravel projects, review:
- Eloquent and query-builder security
- SQL injection and raw-query bindings
- CSRF middleware and exclusions
- authorization policies and gates
- authentication and authorization middleware
- route model binding and ownership checks
- mass assignment using `$fillable`, `$guarded`, and validated inputs
- Form Request validation
- Sanctum or Passport token and cookie configuration
- queue security and worker access
- file upload validation
- storage-disk visibility and permissions
- signed and temporary URLs
- API Resources and response field control
- Blade escaping and raw output
- debug mode and Ignition exposure
- trusted proxies and trusted hosts
- scheduler, Horizon, Telescope, Pulse, and administrative dashboard access

Recommended references:
- Laravel security best practices
- Laravel authorization documentation
- Laravel Sanctum or Passport documentation

---

## 44. Code Quality Review

**Default Severity: Medium**

Review code quality because complexity and duplication make security defects harder to identify and safely fix.

Review for:
- long methods and large classes
- duplicate code
- dead or unreachable code
- excessive cyclomatic complexity
- unclear or inconsistent naming
- magic values and hidden side effects
- weak separation of concerns
- excessive coupling
- inappropriate design patterns
- violations of SOLID, DRY, and KISS principles
- inconsistent language or framework conventions

Severity guidance:
- Raise to High when complexity hides authorization, validation, payment, token, or data-access logic.
- Use Low for purely cosmetic naming or formatting concerns with no operational impact.

---

## 45. Performance and Availability Review

**Default Severity: Medium**

Review performance and resource usage for reliability and denial-of-service exposure.

Review for:
- inefficient or unindexed database queries
- N+1 query problems
- repeated database or external-service calls
- unbounded queries, searches, exports, or API responses
- missing pagination
- memory leaks
- blocking synchronous work
- incorrect asynchronous operations
- missing timeouts and cancellation
- excessive API latency
- large request or response payloads
- ineffective caching
- React rendering performance
- frontend bundle size
- expensive work that should run in a queue

Raise severity to High when an unauthenticated or low-privilege user can reliably exhaust CPU, memory, database connections, disk, or external-service quotas.

---

## 46. Expanded Dependency Security Review

**Default Severity: High**

In addition to the dependency rules above, every review must check:
- vulnerable direct and transitive packages
- outdated libraries and frameworks
- deprecated APIs
- unsupported runtimes and packages
- package source and integrity
- abandoned or unmaintained dependencies
- unused dependencies
- lockfile consistency
- known malicious or typosquatted packages
- license compatibility where organizational policy requires it

Use ecosystem-appropriate tools such as:
- `npm audit` or equivalent Node.js tooling
- `composer audit` for PHP and Laravel
- `pip-audit` or equivalent Python tooling
- platform-specific mobile dependency scanners

Rules:
- Do not automatically apply major dependency upgrades without compatibility review and testing.
- Document accepted dependency risks and remediation deadlines.
- Prioritize vulnerabilities that are reachable in the deployed application.

---

## Golden Rule

Never choose convenience over security for authentication, authorization, tokens, secrets, file uploads, user data, external requests, deserialization, or cryptography.

When unsure, use the safer approach and clearly explain the tradeoff.
