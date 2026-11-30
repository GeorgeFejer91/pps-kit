# GitHub Pages Dashboard

GitHub Pages publishes an installable study preview and the browser Experiment
Runner. The same compiled Planner and Runner frontend bytes are used for local
verification and Pages.

## Architecture

The primary navigation links to the [companion preprint](https://ppskit.com/preprint/).
The public abstract lives in `website/preprint/index.html`. **Download PDF**
serves its A4 preview at `website/preprint/pps-kit-preview.pdf`. When the
full manuscript is approved for publication, place its release PDF at
`website/preprint/pps-kit.pdf`. Pages then points the same button at the full
manuscript and removes the preparation notice. The [preprint formatting rules](../For-AI/research/publication/README.md#preprint-formatting-rules)
cover the manuscript and public preview.

- The site navigation opens **Experiment Planner**, **Experiment Runner**,
  **Documentation**, **Preprint**, and **Downloads** in that order.
- The Planner is an installable PWA. Online navigation fetches the current
  page. Offline navigation uses a complete cached build and the verified Study 5
  preview assets. After a new build finishes caching, the worker activates and
  retains one preceding snapshot for already-open tabs' compiled assets.
- The Runner stays on its own top-level route, with separate **Run on this device**
  and **Control another device** modes.
  See [browser pairing](CROSS_PLATFORM_RUNNER_AND_REMOTE.md#browser-companion).
- Downloads groups the PWA separately from the three Windows installer
  editions. [Installation notes](PPS_DOWNLOADS.md) describe the packages.
- The hosted Designer loads the committed preload inventory and profile JSON
  directly. It opens on Study 5 by default and supports profile inspection,
  trajectory and block previews, playback of available prebuilt audio, and
  browser-local composition and profile export.
- The installed Designer uses its own same-origin service for rendering, file
  generation, and Runner handoff.
- In the installed Designer, Segment 6 passes the prepared run setup to the local backend. Native Focus
  Mode owns participant metadata and runtime options; live LSL/event markers,
  local marker mirrors, trigger dictionaries, `events.csv`, and analysis CSVs
  are standard runner outputs, while the fail-safe local recording WAV remains
  an optional runner checkbox.
- Imported stimulus audio stays in browser storage when composing online or in
  local files when using the installed Designer.
- The browser Runner plays prepared studies and a practice demo with Web Audio
  and phone vibration in Android Chrome. Runs can start on the phone or from a
  paired browser after local arming. The phone records browser event timestamps
  in a downloadable JSON log. Timing-sensitive acquisition requires a qualified
  native route.
- The Documentation page includes a read-only, lazy-loaded PPS publication and
  citation network. It is a static GitHub Pages asset and never calls the local
  companion or moves literature metadata, PDFs, or participant data between the
  browser and the research PC.

## Audiotactile PPS Citation Map

The `Publication & Citation Network` documentation segment renders the tracked
`pps-publication-citation-network.v3` asset. It starts from 97 non-review
audio-tactile candidates but displays only the 94 publications for which the
normalized DOI, DOI-keyed identity, and canonical `https://doi.org/` link agree,
the dated exact-DOI resolver audit confirms the link, and an identified metadata
provider supplies a finite citation count. A valid zero
count is available citation metadata; a missing provider record is not. The
displayed set contains 90 publications retained from the original manual
confirmation audit and 4 added by later exact-DOI Toolkit literature audits.
Its 750 tracked directed citation links run from the citing publication to the
cited publication: 571 come from the frozen multi-source snapshot and 127 from
a non-overlapping, dated exact-DOI OpenAlex refresh. The retained graph also
includes 52 of 60 links verified directly in six primary reference lists; the
other 8 originate from the two DOI-less source records excluded by the stricter
node policy.

The visible introduction presents this set as a curated cross-section for
understanding the main audio–tactile PPS paradigms and design variations that
inform the Toolkit. It is an orientation to the field, not a systematic or
exhaustive review. The compact topology/year choice and map key sit below the
graph, while live status, node-size guidance, and Full screen remain above it.

The default topology is a real deterministic force layout, not a ranked grid:
citation neighbours attract, all papers repel and share weak centering, and
radius-aware collision separation keeps every node distinct on the same square
plotting surface at desktop and phone widths. The 91-node main
component uses the map broadly, while 3 records with no verified within-map link
settle under the same force rule instead of occupying an artificial perimeter.
Circle area encodes normalized citations received within the displayed network.
Specifically, each radius is derived only from the number of incoming links from
the other 93 displayed papers, using a monotonic log-normalized area scale from
`0.009` to `0.024`; external citation totals and centrality do not size nodes.
The declared normalized edge-to-edge clearance is `0.015` in both layouts.
All 750 eligible-set links remain visible; selecting a paper emphasizes and distinguishes
incoming from outgoing citations. The optional year layout
anchors horizontal position to publication year while retaining collision separation.

The map legend exposes two implementation states: 15 implemented and 79 not
implemented yet. Selecting a node still exposes the full four-state assessment
(15 runnable, 49 supported but parameter-incomplete, 29 not yet assessed, and
1 adjacent/scope conflict) alongside bibliographic metadata, abstract
availability/provenance, directional citation neighbours, and every exact-DOI
Toolkit audit record and extracted parameter available for that publication.
When a paper record declares bundled Toolkit template IDs, its details show one
new-tab Designer link for every deduplicated ID, including profiles that remain
parameter-incomplete. The link targets the shared dashboard with
`page=toolkit&template=<template_id>#study-segment`. The Designer validates the
ID against its built-in template catalogue and loads it once through committed
static assets or the installed Designer’s same-origin endpoint; papers without a
declared template show no template-link section.

The canonical v1 source remains the broader dated snapshot of 1,712 publications
and 10,109 citation edges. It is retained for reproducible provenance and future
audit work but is not the browser view. Neither the source nor the focused
projection is a systematic review, exhaustive bibliography, study-quality
ranking, or effect-size analysis. The inclusion audits, citation graph, and
metadata providers have dated and incomplete coverage.
Abstract text is included only where the generator records redistributable
OpenAlex provenance; otherwise the asset exposes a copyright caveat and source
link. Raw provider payloads, PDFs, supplements, extracted full text, and fuzzy
parameter matches do not belong in the public dashboard asset.

The canonical public-safe source snapshot lives in `For-AI/research/literature/publication-network/`.
Rebuild the generated dashboard asset after changing that snapshot, modality
reviews, or DOI-linked parameter audits:

```bash
node For-AI/research/literature/tools/build_publication_network_asset.mjs
```

For a deliberate initial refresh from a locally held network bundle, pass the
bundle explicitly; the bundle itself is not committed:

```bash
node For-AI/research/literature/tools/build_publication_network_asset.mjs --source-bundle /path/to/pps-citation-network-YYYYMMDD
```

Then run the publication-network tests and rebuild Vite so the packaged/local
and GitHub Pages dashboards receive the same source and generated data:

```bash
python -m pytest For-AI/engineering/tests/test_publication_network.py
npm --prefix apps/designer/frontend run build
```

The default data rebuild must be deterministic. Review the generated JSON diff,
run the dashboard visual-layout audit, inspect its desktop/mobile light/dark
screenshots, and publish the source dashboard, compiled dashboard, public
wrappers, data snapshot, tests, and project-memory changes together.

## Publish

GitHub Pages deploys the artifact assembled by
`For-AI/engineering/automation/build_pages.mjs` through the thin
`.github/workflows/pages.yml` wrapper. The assembly copies `website/` route
inputs, the compiled Designer, the allowlisted compiled Runner companion files,
approved catalogues, and `website/CNAME` into ignored `dist/pages/`. The public
dashboard URL is:

```text
https://ppskit.com/
```

The GitHub Pages fallback URL is:

```text
https://georgefejer91.github.io/pps-kit/
```

The Runner companion URLs are:

```text
https://ppskit.com/experiment-runner/
https://georgefejer91.github.io/pps-kit/experiment-runner/
```

The page files are byte-identical to the local compiled companion and contain
no Tauri bridge. GitHub Pages does not provide WebSocket upgrades. Phone
Experiment mode can run locally in the hosted page, but cross-device BRSP
pairing requires a browser-side WSS/WebRTC adapter and endpoint to be
implemented/configured, deployed, and qualified together.

The `github.com/GeorgeFejer91/pps-kit` URL is the GitHub repository/code view.
The assembled Pages root `index.html` loads the copied compiled Designer, and
the assembled root `CNAME` comes from `website/CNAME`. Relative static paths
allow the same compiled files to work on Pages and through local FastAPI.

## Custom Domain Cutover: `ppskit.com`

This repository uses **GitHub Actions** for Pages publication. Set
`ppskit.com` under **Repository Settings → Pages → Custom domain → Save**.
For Actions-based Pages, GitHub reads the custom-domain setting, **not** the
`CNAME` file in the deployed artifact; `website/CNAME` is retained as the
project's tracked, tested domain marker.

In Namecheap Advanced DNS, replace the registrar parking/URL-forwarding
records with the following GitHub Pages records. Do not modify unrelated mail
or TXT records:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `georgefejer91.github.io` |

Optionally add the four IPv6 AAAA records documented at
[GitHub Pages custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
Do not set a `www` URL redirect at Namecheap: GitHub Pages can redirect
`www.ppskit.com` to the configured apex domain itself.

The migration is **not verified** merely because source files or DNS records
change. Confirm the custom domain is saved in GitHub Pages settings, the
Pages workflow deploys successfully, the apex A records and `www` CNAME
resolve as expected, the HTTPS certificate is issued and **Enforce HTTPS**
is active, `https://www.ppskit.com` redirects to the apex, and the homepage,
`/documentation/`, `/download/`, and `/experiment-runner/` serve the
expected site. The old
`ppskit.qzz.io` hostname is not guaranteed to redirect unless its separate
DNS/hosting arrangements are maintained.

## Use On A Research PC

Open the [download page](https://ppskit.com/download/) and choose the Experiment
Planner + Runner Suite when its release is available. Launch the installed Designer to
generate stimuli and prepare profiles. Open the prepared profile in the
installed Runner to execute an experiment.

## Safety Boundary

A public website cannot silently install Python, packages, audio drivers, or
experiment dependencies. The download route lists Planner, Runner, and Suite. Their bootstrapper
artifacts are available only when attached to a published GitHub Release. Heavy payloads may live on Zenodo. Installation happens locally, and
each downloader verifies its component-specific payload and inventory hashes
before extraction or launch.

The public Designer preview makes no requests to the installed toolkit.
