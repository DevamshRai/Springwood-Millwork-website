# Springwood Millwork

This workspace contains the local homepage and estimate form prototype. See the [implementation plan](docs/implementation-plan.md) and the [reference audit](docs/reference-audit.md).

## Preview on this computer

From this folder in PowerShell, use Node 24 (see `.nvmrc`), then run:

```powershell
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). Press Ctrl+C in PowerShell when finished.

For this review, the verified Node 24 runtime was downloaded into a temporary folder. If Windows still reports Node 22 and the temporary download is present, use this line in the same PowerShell window before the commands above:

```powershell
$env:Path = (Join-Path $env:TEMP 'springwood-node-24.22.3/node-v24.22.3-win-x64') + ';' + $env:Path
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

Service descriptions live in `app/content/home.ts`. Homepage copy and sections live in `app/routes/home.tsx`, and navigation labels and the temporary wordmark live in `app/components/home-header.tsx`.
