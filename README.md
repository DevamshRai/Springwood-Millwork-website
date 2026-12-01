# Springwood Millwork

This workspace contains the local homepage and estimate form prototype. See the [implementation plan](docs/implementation-plan.md) and the [reference audit](docs/reference-audit.md).

## Preview on this computer

From this folder in PowerShell, use Node 24 (see `.nvmrc`), then run:

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Press Ctrl+C in PowerShell when finished.

The development homepage shows licensed illustrative photos for local review. See the [photo sources](docs/demo-images/README.md).

For this review, the verified Node 24 runtime was downloaded into a temporary folder. If Windows still reports Node 22 and the temporary download is present, use this line in the same PowerShell window before the commands above:

```powershell
$env:Path = (Join-Path $env:TEMP 'springwood-phase3-node/node-v24.22.3-win-x64') + ';' + $env:Path
```

To inspect the production output locally:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --strictPort
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The deployable directory is `build/client`. The prototype carries a noindex directive for review.

Choose **Request an estimate** on the homepage or open [the local estimate form](http://127.0.0.1:4173/contact). Use sample information. The prototype neither sends nor saves entries.

To review the slideshow using the production preview on this computer, build with the local demo flag and then start preview:

```powershell
$env:VITE_HOME_DEMO = '1'
npm.cmd run build
Remove-Item Env:VITE_HOME_DEMO
npm.cmd run preview -- --strictPort
```

A regular build uses the dark hero without demo photos until Springwood images are approved.

Service descriptions live in `app/content/home.ts`. Homepage copy and sections live in `app/routes/home.tsx`, and navigation labels and the temporary wordmark live in `app/components/home-header.tsx`.

## Phase 3 local structure

Home, Services, Projects, About, Our Process and Contact are available. The project detail template reads only approved records; the portfolio is currently empty. Unknown URLs return the branded static 404 in production preview. The local form checks sample entries only.

After building, run `node docs/qa/check-phase3.mjs http://127.0.0.1:4198/` against the preview on port 4198. See docs/phase3-completion.md and docs/qa/phase3-results.md for the verified commands and page captures.

## Phase 4 release preparation

The earlier local-only description records Phase 3. The current form also supports an explicitly gated Netlify-compatible transport; the default build still simulates without sending or saving. See docs/phase4/FORM-ACTIVATION.md before any hosting or collection activation. VITE_RELEASE_ENV defaults to local. Staging and production transport additionally require VITE_ENABLE_INQUIRIES=true. Indexing requires production, VITE_INDEXING_APPROVED=true and a confirmed HTTPS VITE_SITE_ORIGIN. Staging remains noindex. Do not enable these flags without the corresponding owner authorization.

The current local production preview is http://127.0.0.1:4200/; the illustrative local development preview is http://127.0.0.1:5200/. To start your own preview, use Node 24, run npm run build, then npm run preview -- --host 127.0.0.1 --port 4200 --strictPort. An existing server must be stopped before reusing its port. Preserve default flags for a safe simulation build.

On this machine the temporary verified Node 24 directory contains node.exe only. Avoid the system npm shim running Node 22: invoke the installed npm CLI explicitly with Node 24, with that runtime directory prepended to PATH. The exact invocation and results are in docs/phase4/PHASE4-COMPLETION.md. Do not install or replace the system runtime merely to use the preview.
