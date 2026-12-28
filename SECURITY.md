# Security and privacy

Folio Trace is a static exercise. It requests no personal information, credentials, location, cookies, identity, backend service or AI tool. Its search field is intended solely for fictional catalogue terms and the query is processed in browser memory. Do not enter private information. The only dynamic data request is the fixed local catalogue.json. External reference links require visitor activation and are not prefetched by this application. Ordinary hosting or browser logs may exist outside the application's control.

The model validates imported source structure and graph integrity before evaluation; identifiers are restricted, and unknown references and cycles fail. Output is rendered through created DOM nodes and textContent, never raw HTML insertion. A restrictive CSP limits script, styles, images and connection sources to self, disallows object elements, base URL changes and form actions. This does not establish complete protection from a compromised origin or browser.

Report a reproducible security concern through a verified private reporting interface when available. Include affected path, observed behavior, environment and fictional reproduction. Never share tokens, real cultural records, private sources or exploit details in a public issue. No bounty, service-level guarantee or external reporting authorization is implied.
