# Test results and audit evidence

Audit date is December 1, 2026. Working directory is `C:/Users/Devamsh/Desktop/Coding/Website`. This report contains command outcomes and compact log excerpts from this audit. Historical QA Markdown was not counted as a fresh test. No dependency installation, live inquiry, account change or public deployment occurred.

Actual runtime was Node 22.16.0, npm 10.9.2 and installed Chrome 158.0.8127.38. The declared runtime is Node 24.x, pinned to 24.22.3. No supported-runtime retest or clean install was performed. Standard type generation and builds write ignored generated artifacts. All browser screenshot writes were disabled to preserve existing evidence.

## Fresh command results

| ID | Command or procedure | Result | Passed / failed | Evidence and limits |
| --- | --- | --- | --- | --- |
| T1 | `npm.cmd run typecheck` in default sandbox | FAIL, environment restriction | 0 completed / 1 command failure | EPERM mkdir .react-router/types/app/routes. This is a sandbox permission failure, not a reported TypeScript error. |
| T2 | Same typecheck with generated-file permission | PASS with runtime warning | 1 command / 0 failures | TYPECHECK_EXIT=0. Router types and tsc --noEmit completed. React Router warned about unsupported Node 22.16.0. |
| T3 | `npm.cmd run lint` | PASS | 1 command / 0 failures | ESLint completed with exit 0, no diagnostics. Covers app, docs/qa/*.mjs and config files through the package script. |
| T4 | `npm.cmd test` | FAIL on installed runtime | 0 tests / 1 test-file failure | ERR_UNKNOWN_FILE_EXTENSION importing estimate-validation.ts. Node 22.16.0 does not enable TypeScript stripping by default. |
| T5 | `node --experimental-strip-types --disable-warning=ExperimentalWarning --test app/features/inquiry/estimate-validation.test.mjs` | PASS | 3 / 0 | Complete estimate with optional blanks, required/unknown-type rejection, malformed email rejection. This is a fallback runtime invocation, not a pass for npm test. |
| T6 | `npm.cmd run build` with loopback permission | PASS with runtime warning | 1 command / 0 failures | Client/server asset compilation and prerender of /, /contact and SPA fallback succeeded. BUILD_EXIT=0. |
| T7 | `node docs/qa/check-home.mjs http://127.0.0.1:4197/ --no-screenshots` | PASS | 24 / 0 | Fresh production homepage Chrome suite. Includes no-JavaScript navigation. |
| T8 | `node docs/qa/check-estimate.mjs http://127.0.0.1:4197/ --no-screenshots` | PASS | 8 / 0 | Production Contact with existing default map fixture. Synthetic entries were checked locally and submission requests intercepted. |
| T9 | `node docs/qa/check-home-correction.mjs http://127.0.0.1:5197/ --no-screenshots` | PASS | 12 / 0 | Fresh development demo, three viewports, slideshow wrap/play/pause/manual/hover/reduced-motion and navigation checks. |
| T10 | `check-visual-refinement.mjs` evaluated in memory with screenshot calls suppressed | PASS | 18 / 0 | Eight widths for both routes plus shared navigation checks at 390/1440. Application assertions unchanged. Uses live map dependency and is consequently network-sensitive. |
| T11 | In-memory Playwright direct route inspection, eight URLs | Diagnostic | 2 expected pages, 6 missing-route observations | / and /contact return 200 with correct headings. Five planned page URLs and an unknown URL return HTTP 200 with a default 404 view and empty title. |
| T12 | In-memory Playwright short-viewport keyboard check | FAIL acceptance behavior | 0 / 1 | At 700 × 390, Menu + Enter + six Tabs focuses the hero estimate link under the still-open menu. Hit test at its center returns About. |
| T13 | In-memory Playwright Contact computed grid check | FAIL design handoff | 0 / 1 | At 700 px computed fieldset grid is two columns. Handoff requires one through 800 px. |
| T14 | `git diff --check` | PASS | 1 command / 0 failures | No whitespace errors. Git prints existing CRLF conversion warnings on some files. |
| T15 | `npm.cmd audit --json --ignore-scripts` | FAIL security threshold | 10 affected entries | 1 critical, 9 moderate. Exit 1. See security evidence below. No fixes applied. |
| T16 | `npm.cmd audit --omit=dev --json --ignore-scripts` | PASS registry scan | 0 advisories | Production dependency scan reported zero. This is not a penetration test or a complete supply-chain review. |
| T17 | TOML parser probe through system Python | NOT RUN successfully | 0 parsed / unavailable runner | python.exe resolves to an inaccessible WindowsApps alias. No installed smol-toml or @iarna/toml parser found. Definitions manually inspected, no loader re-registration claim. |
| T18 | Cross-browser, screen reader, full automated accessibility scanner, field Core Web Vitals, live inquiry receipt, deployed HTTP checks | NOT RUN | Unmeasured | No packages or browsers installed for this audit. Delivery and hosted checks also need approved services and accounts. |

Fresh existing browser suites total **62 checks passed, zero suite-check failures**. That total does not include the two additional acceptance failures above. Three unit checks pass through the fallback command. The standard unit-test command remains failing on the actual installed runtime. Script “checks” can contain multiple assertions and are not a coverage percentage.

## Reproducing the local checks

The audit started two processes with no public exposure.

```powershell
npm.cmd run preview -- --host 127.0.0.1 --port 4197 --strictPort
npm.cmd run dev -- --host 127.0.0.1 --port 5197 --strictPort
```

The production build used no VITE_HOME_DEMO override. The development route shows temporary photographs. Process lifetime is tied to the local session, so restart if unavailable. For a release verification, first select the pinned Node runtime and run the commands in package.json. This audit did not install or replace Node.

The visual runner has no no-screenshots option. To avoid overwriting historical files, T10 read the script, removed only page.screenshot statements in memory, substituted a harmless output variable, resolved its package import to a file URL and evaluated the result. The source file was not edited. The initial data-URL wrapper failed package resolution before browser checks started, then the corrected wrapper completed all 18 checks. That wrapper failure is an audit harness issue, not an application defect.

The in-memory execution used this shape.

```javascript
import fs from "node:fs";
let source = fs.readFileSync("docs/qa/check-visual-refinement.mjs", "utf8");
source = source.replace(
  'const output = fileURLToPath(new URL("./", import.meta.url));',
  'const output = "";',
);
source = source.replace(/^.*await page\.screenshot\(.*$/gm, "");
source = source.replace('"@playwright/test"', JSON.stringify(import.meta.resolve("@playwright/test")));
process.argv[2] = "http://127.0.0.1:5197/";
await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
```

## Compact fresh logs

### Type checking, lint and unit tests

```text
Initial typecheck
Error EPERM operation not permitted mkdir .react-router/types/app/routes

Permission-adjusted typecheck
TYPECHECK_EXIT=0

React Router warning
Node v22.16.0 detected. react-router requires a Node version greater than 22.22.0.

Default npm test
TypeError ERR_UNKNOWN_FILE_EXTENSION Unknown file extension .ts
tests 1, pass 0, fail 1

Fallback validation tests
accepts a complete estimate with optional fields omitted                 PASS
rejects blank required values and an unrecognized project type           PASS
rejects malformed email addresses                                       PASS
tests 3, pass 3, fail 0

Lint exit 0
```

### Production build

```text
114 client modules transformed
21 server modules transformed
entry.client JS                 223.05 KB / 69.74 KB gzip
jsx-runtime JS                  123.32 KB / 40.39 KB gzip
root CSS                         35.59 KB /  7.66 KB gzip
home CSS                          7.42 KB /  2.05 KB gzip
contact CSS                       3.16 KB /  1.05 KB gzip
DM Sans font assets              18.22 KB + 36.93 KB
Prerender /                      build/client/index.html
Prerender /contact               build/client/contact/index.html
SPA fallback                     build/client/__spa-fallback.html
BUILD_EXIT=0
```

### Homepage suite

```text
11 width checks passed
320, 375, 376, 390, 640, 641, 768, 800, 801, 1024, 1440
390 and 1440 semantic shell, metadata, skip link and estimate navigation passed
Mobile menu keyboard open, Escape focus return, pointer estimate and section selection passed
Desktop navigation/footer routing passed
DM Sans load passed
Sampled text contrast passed
JavaScript-disabled heading, estimate navigation and noindex passed
24 checks passed, exit 0
```

### Estimate suite

```text
320 direct load, landmarks, labels, reflow                              PASS
390 direct load, landmarks, labels, reflow                              PASS
390 invalid input, correction and local status                          PASS
390 reload clears local state and homepage link works                   PASS
1440 direct load, landmarks, labels, reflow                             PASS
1440 invalid input, correction and local status                         PASS
1440 reload clears local state and homepage link works                  PASS
JavaScript disabled remains readable and cannot submit                  PASS
8 checks passed, exit 0
```

These tests use the default iframe fixture. They prove local form behavior and embed integration, not actual map tile rendering. Form tests assert no submission request, URL change, cookies/localStorage/sessionStorage change. They do not assert production receipt because no delivery handler exists.

### Demo slideshow suite

```text
1440 × 900 hero 1440 × 900, header 84 px, no broken images
768 × 1024 hero 768 × 942, header 68 px, no broken images
390 × 844 hero 390 × 776, header 68 px, no broken images
First slide layout and semantics checks passed at all three widths
Scroll header hide/show and mobile navigation passed
Three distinct slides autoplay, wrap, explicit pause and restart         PASS
Keyboard previous/next, wrapping and manual pause                       PASS
Hover pause and leave-to-resume                                         PASS
Reduced motion starts paused and manual changes work                    PASS
12 checks passed, exit 0
```

The Play regression test leaves the pointer over Play before advancing the clock. This verifies the earlier Play/hover bug is fixed in current source. No actual approved-photo slideshow exists for release.

### Shared visual checks

```text
Home and Contact layout/landmarks/assets/links at
320, 390, 640, 768, 800, 801, 1024 and 1440 px                            PASS
Shared header/footer navigate between pages and section targets
at 390 and 1440                                                        PASS
18 checks passed, exit 0
```

No console/page/network error assertions fired in these completed suite runs. This applies to the exercised routes, contexts and map availability only. It does not contradict the independent keyboard failure, which those suites do not cover.

### Additional diagnostics

```text
MENU_FOCUS, 700 × 390
focused       Request an estimate
menu open     true
hit at center About
obscured      true
focused rect  y 171, height 48

CONTACT_700
grid-template-columns repeat(2, minmax(0px, 1fr))

FORM DOM
action null, method null, namedControls 0, labels 9, required 6

ROUTE PROBES
/ and /contact return 200 with expected H1/title
/services, /projects, /projects/example, /about, /our-process, /not-a-page
return 200 with default 404 Not Found H1 and empty title after hydration
All eight samples have noindex and zero canonical links
```

Local-only performance sample was taken from a single unthrottled development navigation. Navigation duration was about 295 ms, DOMContentLoaded about 120 ms, resource transfer about 6.94 MB, and eight images were present. Development imports/cache/network conditions prevent use as production performance evidence. No reliable LCP, INP or CLS figure was collected.

## Security scan evidence

The full audit returned 10 affected package entries, with one critical and nine moderate. These include propagated dependency findings and do not represent ten independent exploits.

| Finding | Reported chain | Exposure established |
| --- | --- | --- |
| Critical cross-spawn Windows batch command injection, cross-spawn 7.0.6 | npm explain places cross-spawn under eslint 10.14.0, dev dependency | Build/developer tooling. No demonstrated public browser exploit. [Registry advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) |
| Moderate minimatch globparts amplification | eslint, @eslint/config-array and typescript-eslint dependency graph | Development lint tooling. [Registry advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249) |

```text
Full scan
info 0, low 0, moderate 9, high 0, critical 1, total 10, exit 1

Production-only scan
vulnerabilities {}, total 0, exit 0
```

No audit fix or package update was run. Scan data reflects the registry response on the audit date. A full secrets scan, plugin supply-chain review and malicious input exploit testing were outside this run.

## Coverage limits and evidence location

Fresh outputs are summarized and quoted in this report because only the four requested Markdown files were permitted. Terminal outputs were inspected directly. No extra raw log files were authored. Existing images under docs/qa and docs/hallmark-exploration remain historical and unchanged. Some are older than current source.

Not run includes clean installation, supported Node 24 verification, Firefox/WebKit, NVDA/VoiceOver, exhaustive accessibility scanning, touch hardware, 200% zoom, production photo contrast, populated portfolio tests, true network form pending/failure/retry/spam checks, live notification receipt, hosting/HTTPS/domain checks, public 404 status verification and field Core Web Vitals. Their absence is not a passing result.

Five TOML agent files are present and specialist role names are exposed by the session tools. A new native spawn/loader smoke test was not performed during this audit. Only the lead was active when the agent inventory was inspected. Prior session completions and worktree commits are historical evidence with the limits described in PROJECT-STATUS-REPORT.md.
