import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, stat, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { assemblePages, linkPreprintIfAvailable } from "./build_pages.mjs";


const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(scriptDir, "../../..");
const runnerCompiled = join(root, "apps", "runner", "compiled");
const companionAssets = ["companion.js", "text-layout.js", "style.css", "pps_runner_icon.svg"];
const companionVendorHashes = new Map([
  ["LICENSE-MPL-2.0.txt", "3f3d9e0024b1921b067d6f7f88deb4a60cbe7a78e76c64e3f1d7fc3b779b9d04"],
  ["NOTICE.md", "e9a94c863d79032c0371bb2a207f2ecbc5d78108c0191d2484d8c2f58626aacb"],
  ["vdoninja-sdk.js", "8097d5420d7ed2426623d7ff08f6abd45f03f89e6540a6cc4b86bcdc057d841e"],
  ["vdoninja-sdk.min.js", "390ea6c8b1a4e57bf7fa18ff2b394f25cc79e637130f97e4a29ca958a90fac77"],
]);

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

test("Pages assembly preserves existing custom outputs and rejects junction traversal", async () => {
  const temporaryRoot = await mkdtemp(join(tmpdir(), "pps-pages-guard-"));
  try {
    const existing = join(temporaryRoot, "existing");
    await mkdir(existing);
    await writeFile(join(existing, "sentinel.txt"), "preserve me");
    await assert.rejects(assemblePages(existing), /existing files are preserved/u);
    assert.equal(await readFile(join(existing, "sentinel.txt"), "utf8"), "preserve me");
    const alias = join(temporaryRoot, "alias");
    await symlink(existing, alias, process.platform === "win32" ? "junction" : "dir");
    await assert.rejects(assemblePages(join(alias, "new-pages")), /symbolic link or junction/u);
    assert.equal(await exists(join(existing, "new-pages")), false);
  } finally {
    await rm(temporaryRoot, { recursive: true, force: true });
  }
});

async function exists(path) {
  return Boolean(await stat(path).catch(() => null));
}

test("preprint downloads the abstract until the full manuscript is staged", async () => {
  const directory = await mkdtemp(join(tmpdir(), "pps-preprint-"));
  try {
    const source = await readFile(join(root, "website/preprint/index.html"), "utf8");
    const page = join(directory, "index.html");
    await writeFile(page, source);
    await linkPreprintIfAvailable(directory);
    assert.equal(await readFile(page, "utf8"), source);
    assert.match(source, /href="pps-kit-preview\.pdf" download aria-label="Download PDF of the abstract"/u);
    assert.doesNotMatch(source, /href="pps-kit\.pdf"/u);
    await writeFile(join(directory, "pps-kit.pdf"), "%PDF-1.7\nfixture");
    await linkPreprintIfAvailable(directory);
    const published = await readFile(page, "utf8");
    assert.match(published, /href="pps-kit\.pdf" download aria-label="Download PDF of the full preprint"/u);
    assert.doesNotMatch(published, /href="pps-kit-preview\.pdf"/u);
    assert.doesNotMatch(published, /Manuscript in preparation/u);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("Pages assembly publishes only the canonical browser companion bytes", async () => {
  const temporaryRoot = await mkdtemp(join(tmpdir(), "pps-pages-"));
  const output = join(temporaryRoot, "pages");
  try {
    assert.equal(await assemblePages(output), resolve(output));

    for (const route of ["index.html", "documentation/index.html", "download/index.html", "preprint/index.html", ".nojekyll"]) {
      assert.equal(await exists(join(output, route)), true, `missing existing Pages route ${route}`);
    }
    assert.equal((await readFile(join(output, "CNAME"), "utf8")).trim(), "ppskit.com");

    const previewBytes = await readFile(join(output, "preprint", "pps-kit-preview.pdf"));
    assert.equal(previewBytes.subarray(0, 5).toString("ascii"), "%PDF-");

    for (const entry of ["app/index.html", "experiment-runner/index.html", "preprint/index.html"]) {
      const html = await readFile(join(output, entry), "utf8");
      const nav = html.match(/<nav\b[^>]*class="[^"]*hosted-page-nav[^"]*"[^>]*>([\s\S]*?)<\/nav>/u)?.[1];
      assert.ok(nav, `missing primary navigation in ${entry}`);
      const links = [...nav.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gu)];
      const base = new URL(entry, "https://example.org/pps-kit/");
      assert.deepEqual(links.map((link) => new URL(link[1], base).pathname),
        ["", "experiment-runner/", "documentation/", "preprint/", "download/"].map((path) => "/pps-kit/" + path));
      if (entry === "preprint/index.html") assert.match(links[3][0], /aria-current="page"/u);
    }

    const sourceIndex = await readFile(join(runnerCompiled, "companion", "index.html"));
    const stagedIndex = await readFile(join(output, "experiment-runner", "index.html"));
    assert.deepEqual(stagedIndex, sourceIndex);
    for (const asset of companionAssets) {
      assert.deepEqual(
        await readFile(join(output, "assets", asset)),
        await readFile(join(runnerCompiled, "assets", asset)),
        `${asset} must remain byte-identical`,
      );
    }
    for (const [file, expectedHash] of companionVendorHashes) {
      const relative = join("vendor", "vdoninja", "1.5.5", file);
      const source = await readFile(join(runnerCompiled, relative));
      const staged = await readFile(join(output, relative));
      assert.deepEqual(staged, source, `${file} must remain byte-identical`);
      assert.equal(sha256(staged), expectedHash, `${file} must match the reviewed VDO.Ninja 1.5.5 hash`);
    }

    assert.equal(await exists(join(output, "assets", "desktop.js")), false);
    assert.equal(await exists(join(output, "experiment-runner", "src-tauri")), false);
    const html = stagedIndex.toString("utf8");
    for (const [base, expectedAssetsRoot] of [
      ["https://ppskit.com/experiment-runner/", "https://ppskit.com/assets/"],
      ["https://georgefejer91.github.io/pps-kit/experiment-runner/", "https://georgefejer91.github.io/pps-kit/assets/"],
    ]) {
      assert.equal(new URL("../assets/companion.js", base).href, `${expectedAssetsRoot}companion.js`);
      assert.equal(new URL("../assets/style.css", base).href, `${expectedAssetsRoot}style.css`);
      assert.equal(
        new URL("../vendor/vdoninja/1.5.5/vdoninja-sdk.min.js", base).href,
        new URL("vendor/vdoninja/1.5.5/vdoninja-sdk.min.js", new URL("../", base)).href,
      );
    }
    assert.match(html, /\.\.\/assets\/companion\.js/u);
    assert.match(html, /\.\.\/vendor\/vdoninja\/1\.5\.5\/vdoninja-sdk\.min\.js/u);
    assert.doesNotMatch(html, /desktop\.js|__TAURI_INTERNALS__/u);
  } finally {
    await rm(temporaryRoot, { recursive: true, force: true });
  }
});
