# Inquiry implementation and activation

December 1, 2026. Forms and Integration owns `app/features/inquiry/` and this document. Lead owns release configuration, Contact composition, static build finalization and approval records. This round implements local code and synthetic tests; it does not activate an inbox, connect an account, deploy, or submit a live inquiry.

## Agreed field and transport contract

The named export remains `EstimateForm`. The nine existing keys, labels, layout and required status are preserved. Name, company, email, projectName, projectType and details are required; homeowners can enter Homeowner for company. Phone, municipality and timeline are optional. All values are strings. `projectType` must match one of the existing six choices.

| Payload key | Maximum characters | Required |
| --- | ---: | --- |
| name | 120 | Yes |
| company | 200 | Yes |
| email | 254 | Yes |
| phone | 60 | No |
| projectName | 200 | Yes |
| municipality | 120 | No |
| projectType | 80 | Yes |
| timeline | 120 | No |
| details | 4000 | Yes |

The payload adds `form-name=springwood-estimate` and empty honeypot `bot-field`. `encodeInquiry` uses an explicit field allowlist and trims values for transport without mutating visitor input. No attachments, marketing consent, analytics metadata or additional fields are collected. Component state is transient: the feature uses no browser storage, cookies or inquiry logging. Visitors should provide municipality-level location and omit sensitive information. Approved privacy wording, retention, access and recipient decisions remain owner dependencies.

`release.inquiryMode` determines the default mode. Lead keeps this `local` unless an explicitly configured staging/production environment also enables `VITE_ENABLE_INQUIRIES=true`. No URL query activates real transport. Local mode waits asynchronously and reports simulation progress/success without invoking fetch or saving input. `EstimateForm` supports optional `mode` and `submitInquiry` props for isolated QA fixtures; the public Contact route does not set these props. A test fixture can reject a submission then resolve a retry without external calls.

In staging/production, the transport sends an URL-encoded same-origin `POST /`, with `Content-Type: application/x-www-form-urlencoded` and same-origin credentials. It uses standard fetch redirect handling, matching Netlify's documented AJAX approach rather than rejecting hosting success redirects. A 10-second timeout aborts the request; HTTP failure, network failure and timeout produce generic feedback, never response bodies or input values. There is no automatic retry. A final 2xx response establishes endpoint acceptance only, not downstream notification or email receipt. Actual hosting detection, redirect/status behavior and receipt require the separately authorized staging test.

The synchronous component ref prevents two event handlers from starting concurrent submissions. The transport also rejects concurrent calls. Pending status disables the fieldset, including the honeypot and submit button. Failed submissions preserve all values and focus an alert; the visitor can choose Try again. The timeout notice explains that an uncertain request might already have been accepted. Completed submissions retain values and keep fields editable, but disable the submit button and guard repeated form events until a visitor field changes. A subsequent edit clears that accepted lock and success state. This browser guard is not a server guarantee of exactly-once delivery. Validation focuses the first invalid field and exposes per-field descriptions plus an alert. Progress and success use a polite atomic status region outside the busy fieldset.

All visitor controls remain disabled in prerendered HTML until JavaScript is ready, including in staging/production. In local mode the hidden form-name field stays disabled. Native no-JavaScript collection is intentionally unavailable; the page explains JavaScript is required. The hidden static detection form has no submit control and is not an alternative visitor flow. Client validation and the honeypot do not establish server-side security guarantees.

## Static integration

Lead copies `app/features/inquiry/static-form.html` into generated static HTML within `build/client`, preserving its hidden form, `name`, `method`, Netlify detection attribute, honeypot attribute and exact input names. Do not copy it into `public/` as a visible visitor form. Lead's finalizer should validate the names against the transport allowlist and confirm its chosen build output path. The template is build input, not account activation evidence. Netlify detection and spam configuration require separate authorized hosting verification.

The project architecture already identifies the official references: [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/), [spam filters](https://docs.netlify.com/manage/forms/spam-filters/), and [notifications](https://docs.netlify.com/manage/forms/notifications/). Lead reviewed the official setup documentation on December 1, 2026: its AJAX examples use URL-encoded POST requests to `/` with fetch's default redirect behavior and separate JavaScript success handling. The transport follows that pattern. No account or live submission endpoint was accessed in this task. Recheck these official references at authorized staging activation, particularly static detection, AJAX encoding, spam handling and notification configuration.

## Activation stages and approval dependencies

1. **Local review:** keep inquiry mode local; review the nine fields, copy, failure behavior and privacy wording. Lead integrates static HTML and release gating; QA exercises the production build with synthetic information and mocked responses. No account or live endpoint is needed.
2. **Owner decisions:** record the approved recipient and backup, dashboard access, retention/deletion rules, privacy wording, public fallback contact, notification destination, and permission to connect the specific Netlify account. Obtain explicit staging deployment and one labelled synthetic submission authorization before any external test.
3. **Authorized staging only:** verify Netlify discovers `springwood-estimate` with all nine fields and `bot-field`; inspect spam configuration and approved notification settings. With separate explicit authorization, send one clearly labelled synthetic inquiry. Confirm expected values in the dashboard and actual receipt at the agreed destination. A browser success message alone is insufficient. Record timestamp and evidence without personal data or credentials; remove the test submission according to the approved rules. Test failure UI with intercepted responses rather than sending more live inquiries.
4. **Production approval:** obtain public-content, privacy, public contact and launch approval. Set the production origin and explicit inquiry opt-in only after staging evidence is accepted. Verify the deployed static form and endpoint behavior under the authorized release procedure. Confirm production receipt and notification operation only when actually evidenced and authorized. Keep a rollback plan to restore local mode/redeploy if delivery fails.

## Local evidence and remaining checks

Run from the workspace using the verified Node runtime:

```powershell
& 'C:\Users\Devamsh\AppData\Local\Temp\springwood-phase3-node\node-v24.22.3-win-x64\node.exe' --test app/features/inquiry/*.test.mjs
& 'C:\Users\Devamsh\AppData\Local\Temp\springwood-phase3-node\node-v24.22.3-win-x64\node.exe' node_modules/eslint/bin/eslint.js app/features/inquiry
```

Focused results: **12/12 unit tests passed**, feature lint exit 0, integrated `tsc --noEmit` exit 0 after the lead's release configuration became available, and scoped `git diff --check` passed (Git's existing LF/CRLF conversion warnings only). Four validation tests cover optional/required values, malformed emails and all length limits. Eight transport tests cover allowlisted encoding and static field parity, asynchronous local behavior with zero request calls, invalid values/honeypot rejection, separate staging and production request contracts, HTTP/network failures and manual retry, duplicate locking, timeout abort and lock release. Every request dependency is synthetic; no staging or production request was executed.

Lead/QA owns final package checks, full build/static-output assertions and browser evidence. Browser acceptance should verify local no-POST/no-storage behavior, all nine labels, invalid focus/descriptions, pending lock and disabled controls, preserved values on failure, retry, success and edit reset, and safe JavaScript-disabled rendering. Use an isolated component fixture with deferred/rejected/resolved `submitInquiry` promises for deterministic UI states. Check desktop/mobile reflow, keyboard feedback and browser accessibility trees; native screen-reader announcements remain a separate manual check. Neither these unit tests nor a simulated browser response verifies Netlify detection, spam processing, dashboard receipt, notification delivery or retention.
