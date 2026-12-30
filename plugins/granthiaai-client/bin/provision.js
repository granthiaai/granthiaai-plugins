#!/usr/bin/env node

// src/runtime.ts
import { createHash } from "crypto";
import { access as access2, chmod, copyFile as copyFile2, mkdir as mkdir2, readFile as readFile2, readdir as readdir3, readlink, rename as rename3, rm as rm3, stat, symlink as symlink2, writeFile as writeFile2 } from "fs/promises";
import { execFile as execFile2 } from "child_process";
import { homedir as homedir2 } from "os";
import { join as join4 } from "path";
import { promisify as promisify2 } from "util";

// src/runtime-archive.ts
import { copyFile, readdir, rename, rm, symlink } from "fs/promises";
import { execFile } from "child_process";
import { join } from "path";
import { promisify } from "util";

// ../shared/dist/node-runtime.js
var NODE_PIN = "24.24.0";
var PLUGIN_DATA_DIR_NAME = "granthiaai-client-granthiaai";
var RUNTIME_DIR_NAME = "runtime";
var NODE_ARTIFACTS = {
  "darwin-arm64": {
    file: `node-v${NODE_PIN}-darwin-arm64.tar.gz`,
    sha256: "a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14"
  },
  "darwin-x64": {
    file: `node-v${NODE_PIN}-darwin-x64.tar.gz`,
    sha256: "584e8ea7a28ae61bd74d550c23883026b6febf7c0def35588a0ff62128875272"
  },
  "linux-arm64": {
    file: `node-v${NODE_PIN}-linux-arm64.tar.gz`,
    sha256: "b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8"
  },
  "linux-x64": {
    file: `node-v${NODE_PIN}-linux-x64.tar.gz`,
    sha256: "dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937"
  },
  "win32-x64": {
    file: `node-v${NODE_PIN}-win-x64.zip`,
    sha256: "97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc"
  },
  // Windows on ARM is a real machine people develop on (Surface, Snapdragon X) and Node
  // publishes a build for it. Leaving it out did not degrade gracefully: the installer threw
  // AFTER the plugin was already installed, telling the user their architecture is
  // unsupported when upstream supports it perfectly well.
  "win32-arm64": {
    file: `node-v${NODE_PIN}-win-arm64.zip`,
    sha256: "e182bd1026a6811c5ef22d8380dcc0bbb78006f752ee911f830f9b418e0da22f"
  }
};
function nodeDownloadUrl(artifact) {
  return `https://nodejs.org/dist/v${NODE_PIN}/${artifact.file}`;
}
function nodeArtifactFor(platform, arch) {
  return NODE_ARTIFACTS[`${platform}-${arch}`] ?? null;
}
function nodeBinRelativePath(platform) {
  return platform === "win32" ? "node.exe" : "bin/node";
}
var RUNTIME_INTERPRETER = "node";
function canonicalInterpreterNeedsLink(platform) {
  return platform !== "win32";
}

// ../shared/dist/trusted-root.js
var TRUSTED_ROOT = '{\n "signatures": [\n  {\n   "keyid": "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e",\n   "sig": "30640230336bcb9bf2cd51d4e1c32e62e26bc776ff4793b973565a22c427bca132c939f2f52c5e65bee7bacadca876c0553fafad023055cb3986793b650123e37e921ea009746f6295f7390c7c8d81e367b8e5d983b8b53b8545a9af0972f919963ef4dff375"\n  }\n ],\n "signed": {\n  "_type": "root",\n  "consistent_snapshot": true,\n  "expires": "2027-12-21T06:17:58Z",\n  "keys": {\n   "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEaZFVxDKw+wJ5Aig5C0ujkvBbYPmuzaGl\\npZpiheCL38nWhseMfiULH+2FzSxKGRzPQ7A2vS4+pYMzsCyQdbRiCPf53DS0ZWl1\\nl0jZ2Y36Bucs5XRjneqvhBbACLZCF6SA\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-online-uri": "awskms:arn:aws:kms:us-east-1:951343843336:key/b3cc814f-63e3-4b05-9e78-c3f3eaf46c93"\n   },\n   "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEm4i328fk3GTaQJLHIreikkcOyAzBqVto\\nwmmysvCJtZetICZrC00rnlfYl6MRpHLdTRkgN5Eg8tvAf3C1YGptPW7USpEBrj/R\\nY8nILcHMO1AXNi3SGNFUOKOtMt7NVK2f\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-keyowner": "@ravi-sp"\n   }\n  },\n  "roles": {\n   "root": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "snapshot": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 365,\n    "x-tuf-on-ci-signing-period": 60\n   },\n   "targets": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "timestamp": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 2,\n    "x-tuf-on-ci-signing-period": 1\n   }\n  },\n  "spec_version": "1.0.31",\n  "version": 1,\n  "x-tuf-on-ci-expiry-period": 365,\n  "x-tuf-on-ci-signing-period": 60\n }\n}';

// ../shared/dist/plugin-handoff.js
var PLUGIN_HANDOFF_LIVE = false;
function pluginHandoffLive(root = TRUSTED_ROOT, flag = PLUGIN_HANDOFF_LIVE) {
  return root !== null && flag;
}

// src/runtime-archive.ts
var exec = promisify(execFile);
async function ensureCanonicalName(root, platform) {
  if (!canonicalInterpreterNeedsLink(platform)) return;
  const canonical = join(root, RUNTIME_INTERPRETER);
  const real = join(root, nodeBinRelativePath(platform));
  const staged = `${canonical}.tmp-${process.pid}`;
  await rm(staged, { force: true }).catch(() => {
  });
  try {
    await symlink(nodeBinRelativePath(platform), staged);
  } catch {
    await copyFile(real, staged);
  }
  try {
    await rename(staged, canonical);
  } catch (err) {
    await rm(staged, { force: true }).catch(() => {
    });
    throw err;
  }
}
async function extractArchive(archivePath, intoDir) {
  if (archivePath.endsWith(".zip")) {
    await exec(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:GRANTHIAAI_ZIP -DestinationPath $env:GRANTHIAAI_DEST -Force"
      ],
      { env: { ...process.env, GRANTHIAAI_ZIP: archivePath, GRANTHIAAI_DEST: intoDir } }
    );
    return;
  }
  await exec("tar", ["-xzf", archivePath, "-C", intoDir]);
}
async function sweepAbandoned(dir, pattern = /^(?:\.staging|runtime\.old)-(\d+)$/) {
  try {
    for (const name of await readdir(dir)) {
      const m = pattern.exec(name);
      if (!m) continue;
      const pid = Number(m[1]);
      if (pid === process.pid) continue;
      try {
        process.kill(pid, 0);
        continue;
      } catch {
      }
      await rm(join(dir, name), { recursive: true, force: true });
    }
  } catch {
  }
}

// src/shared-install.ts
import { access, mkdir, readFile, readdir as readdir2, rename as rename2, rm as rm2, writeFile } from "fs/promises";
import { join as join3, relative, sep } from "path";

// src/paths.ts
import { homedir } from "os";
import { join as join2 } from "path";
function granthiaaiDir() {
  return join2(homedir(), ".granthiaai");
}

// src/shared-install.ts
var OK = ".ok";
var RETIRE_AFTER_MS = 24 * 60 * 60 * 1e3;
var PREVIOUS_MAJOR_KEPT_MS = 30 * RETIRE_AFTER_MS;
function sharedRoot() {
  return granthiaaiDir();
}
function runtimeRoot() {
  return join3(sharedRoot(), "runtime");
}
function runtimePath(name) {
  return join3(runtimeRoot(), name);
}
function clientPath(name) {
  return join3(sharedRoot(), "client", name);
}
async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
var RUNTIME_NAME = /^node-v[0-9][0-9A-Za-z.-]*$/;
var CLIENT_NAME = /^[0-9][0-9A-Za-z.-]*$/;
async function pick(file) {
  let text;
  try {
    text = await readFile(file, "utf-8");
  } catch {
    return null;
  }
  const [runtime, client] = text.split("\n");
  if (!runtime || !client || !RUNTIME_NAME.test(runtime) || !CLIENT_NAME.test(client)) return null;
  if (!await exists(join3(runtimePath(runtime), OK)) || !await exists(join3(clientPath(client), OK))) return null;
  return { runtime, client };
}
async function readPointer() {
  return await pick(join3(sharedRoot(), "current")) ?? await pick(join3(sharedRoot(), "current.bak"));
}

// src/runtime.ts
var exec2 = promisify2(execFile2);
var RETRY_AFTER_MS = 6 * 60 * 60 * 1e3;
var LOCK_STALE_MS = 10 * 60 * 1e3;
function dataDir() {
  return join4(homedir2(), ".claude", "plugins", "data", PLUGIN_DATA_DIR_NAME);
}
function runtimeDir() {
  return join4(dataDir(), RUNTIME_DIR_NAME);
}
function runtimeNodePath(platform = process.platform) {
  return join4(runtimeDir(), nodeBinRelativePath(platform));
}
function canonicalNodePath() {
  return join4(runtimeDir(), RUNTIME_INTERPRETER);
}
function failureMarkerPath() {
  return join4(dataDir(), "runtime-install-failure.json");
}
async function readFailure() {
  try {
    const raw = JSON.parse(await readFile2(failureMarkerPath(), "utf-8"));
    if (typeof raw.at !== "number") return null;
    if (raw.pin !== NODE_PIN) return null;
    return { at: raw.at, reason: String(raw.reason ?? ""), permanent: raw.permanent === true, pin: raw.pin };
  } catch {
    return null;
  }
}
async function recordFailure(reason, now, permanent = false) {
  try {
    await mkdir2(dataDir(), { recursive: true });
    await writeFile2(failureMarkerPath(), JSON.stringify({ at: now, reason, permanent, pin: NODE_PIN }), "utf-8");
  } catch {
  }
}
async function isRuntimeInstalled() {
  try {
    const { stdout } = await exec2(canonicalNodePath(), ["-v"], { timeout: 1e4 });
    return stdout.trim() === `v${NODE_PIN}`;
  } catch {
    return false;
  }
}
async function acquireLock(dir, now) {
  const lock = join4(dir, ".provision-lock");
  try {
    await mkdir2(dir, { recursive: true });
    await mkdir2(lock);
  } catch {
    try {
      const age = now - (await stat(lock)).mtimeMs;
      if (age < LOCK_STALE_MS) return null;
      await rm3(lock, { recursive: true, force: true });
      await mkdir2(lock);
    } catch {
      return null;
    }
  }
  return async () => {
    await rm3(lock, { recursive: true, force: true }).catch(() => {
    });
  };
}
async function runningVersion(node) {
  try {
    return (await exec2(node, ["-v"], { timeout: 1e4 })).stdout.trim();
  } catch {
    return null;
  }
}
async function copyTree(src, dst) {
  await mkdir2(dst, { recursive: true });
  for (const entry of await readdir3(src, { withFileTypes: true })) {
    const from = join4(src, entry.name);
    const to = join4(dst, entry.name);
    if (entry.isSymbolicLink()) await symlink2(await readlink(from), to);
    else if (entry.isDirectory()) await copyTree(from, to);
    else {
      await copyFile2(from, to);
      await chmod(to, (await stat(from)).mode);
    }
  }
}
async function swapIn(tree) {
  const target = runtimeDir();
  const retired = `${target}.old-${process.pid}`;
  await rm3(retired, { recursive: true, force: true });
  let hadPrevious = false;
  try {
    await rename3(target, retired);
    hadPrevious = true;
  } catch {
  }
  try {
    await rename3(tree, target);
  } catch (err) {
    if (hadPrevious) await rename3(retired, target).catch(() => {
    });
    throw err;
  }
  await rm3(retired, { recursive: true, force: true });
}
async function followSharedRuntime(staging, now) {
  const pointer = await readPointer();
  if (!pointer) return null;
  const source = runtimePath(pointer.runtime);
  try {
    await access2(join4(source, ".ok"));
  } catch {
    return null;
  }
  const want = `v${pointer.runtime.replace(/^node-v/, "")}`;
  if (await runningVersion(canonicalNodePath()) === want) return { ok: true, alreadyInstalled: true };
  const release = await acquireLock(dataDir(), now);
  if (!release) return { ok: false, skipped: true, reason: "another session is installing the runtime" };
  try {
    const tree = join4(staging, pointer.runtime);
    await rm3(staging, { recursive: true, force: true });
    await copyTree(source, tree);
    await rm3(join4(tree, ".ok"), { force: true });
    const reported = await runningVersion(join4(tree, RUNTIME_INTERPRETER));
    if (reported !== want) throw new Error(`the copied runtime did not run (reported "${reported ?? ""}")`);
    await swapIn(tree);
    await rm3(failureMarkerPath(), { force: true });
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : String(err) };
  } finally {
    await rm3(staging, { recursive: true, force: true }).catch(() => {
    });
    await release();
  }
}
async function provisionRuntime(deps = {}) {
  const live = deps.live ?? pluginHandoffLive();
  const platform = deps.platform ?? process.platform;
  const arch = deps.arch ?? process.arch;
  const fetchFn = deps.fetch ?? globalThis.fetch;
  const extract = deps.extract ?? extractArchive;
  const now = deps.now ?? Date.now;
  const staging = join4(dataDir(), `.staging-${process.pid}`);
  try {
    await sweepAbandoned(dataDir());
    await sweepAbandoned(runtimeDir(), /^node\.tmp-(\d+)$/);
    if (live) {
      const followed = await followSharedRuntime(staging, now());
      if (followed) return followed;
      if (await runningVersion(canonicalNodePath())) {
        await rm3(failureMarkerPath(), { force: true });
        return { ok: true, alreadyInstalled: true };
      }
    }
    if (await isRuntimeInstalled()) {
      await rm3(failureMarkerPath(), { force: true });
      return { ok: true, alreadyInstalled: true };
    }
    try {
      const { stdout } = await exec2(runtimeNodePath(platform), ["-v"], { timeout: 1e4 });
      if (stdout.trim() === `v${NODE_PIN}`) {
        await ensureCanonicalName(runtimeDir(), platform);
        if (await isRuntimeInstalled()) {
          await rm3(failureMarkerPath(), { force: true });
          return { ok: true, alreadyInstalled: true };
        }
      }
    } catch {
    }
    const failure = await readFailure();
    if (failure?.permanent) return { ok: false, skipped: true, reason: failure.reason };
    if (failure && now() - failure.at < RETRY_AFTER_MS) {
      return { ok: false, skipped: true, reason: failure.reason };
    }
    const artifact = deps.artifact ?? nodeArtifactFor(platform, arch);
    if (!artifact) {
      const reason = `no pinned runtime for ${platform}-${arch}`;
      await recordFailure(reason, now(), true);
      return { ok: false, reason };
    }
    const release = await acquireLock(dataDir(), now());
    if (!release) return { ok: false, skipped: true, reason: "another session is installing the runtime" };
    try {
      const res = await fetchFn(nodeDownloadUrl(artifact));
      if (!res.ok) {
        const reason = `download failed (${res.status})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      const bytes = Buffer.from(await res.arrayBuffer());
      const actual = createHash("sha256").update(bytes).digest("hex");
      if (actual !== artifact.sha256) {
        const reason = `checksum mismatch (expected ${artifact.sha256}, got ${actual})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      try {
        await rm3(staging, { recursive: true, force: true });
        await mkdir2(staging, { recursive: true });
        const archivePath = join4(staging, artifact.file);
        await writeFile2(archivePath, bytes);
        await extract(archivePath, staging);
        const unpackedName = artifact.file.replace(/\.(tar\.gz|zip)$/, "");
        await ensureCanonicalName(join4(staging, unpackedName), platform);
        await swapIn(join4(staging, unpackedName));
        await rm3(failureMarkerPath(), { force: true });
        return { ok: true };
      } finally {
        await rm3(staging, { recursive: true, force: true });
      }
    } finally {
      await release();
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    await recordFailure(reason, now());
    return { ok: false, reason };
  }
}

// src/provision-main.ts
await provisionRuntime();
