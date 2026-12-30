#!/usr/bin/env node

// src/stub-main.ts
import { spawn } from "child_process";
import { homedir } from "os";
import { fileURLToPath, pathToFileURL } from "url";

// src/stub.ts
import { readFile as fsReadFile, realpath as fsRealpath } from "fs/promises";
import { isAbsolute, join, relative, resolve } from "path";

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
var RUNTIME_INTERPRETER = "node";

// ../shared/dist/trusted-root.js
var TRUSTED_ROOT = '{\n "signatures": [\n  {\n   "keyid": "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e",\n   "sig": "30640230336bcb9bf2cd51d4e1c32e62e26bc776ff4793b973565a22c427bca132c939f2f52c5e65bee7bacadca876c0553fafad023055cb3986793b650123e37e921ea009746f6295f7390c7c8d81e367b8e5d983b8b53b8545a9af0972f919963ef4dff375"\n  }\n ],\n "signed": {\n  "_type": "root",\n  "consistent_snapshot": true,\n  "expires": "2027-12-21T06:17:58Z",\n  "keys": {\n   "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEaZFVxDKw+wJ5Aig5C0ujkvBbYPmuzaGl\\npZpiheCL38nWhseMfiULH+2FzSxKGRzPQ7A2vS4+pYMzsCyQdbRiCPf53DS0ZWl1\\nl0jZ2Y36Bucs5XRjneqvhBbACLZCF6SA\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-online-uri": "awskms:arn:aws:kms:us-east-1:951343843336:key/b3cc814f-63e3-4b05-9e78-c3f3eaf46c93"\n   },\n   "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e": {\n    "keytype": "ecdsa",\n    "keyval": {\n     "public": "-----BEGIN PUBLIC KEY-----\\nMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEm4i328fk3GTaQJLHIreikkcOyAzBqVto\\nwmmysvCJtZetICZrC00rnlfYl6MRpHLdTRkgN5Eg8tvAf3C1YGptPW7USpEBrj/R\\nY8nILcHMO1AXNi3SGNFUOKOtMt7NVK2f\\n-----END PUBLIC KEY-----\\n"\n    },\n    "scheme": "ecdsa-sha2-nistp384",\n    "x-tuf-on-ci-keyowner": "@ravi-sp"\n   }\n  },\n  "roles": {\n   "root": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "snapshot": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 365,\n    "x-tuf-on-ci-signing-period": 60\n   },\n   "targets": {\n    "keyids": [\n     "c696c17865d9ae68c2202679fdb823673917ed0b3087237a3188022468b7f85e"\n    ],\n    "threshold": 1\n   },\n   "timestamp": {\n    "keyids": [\n     "5850736d6bc759358b7b8b02dbef9f987ddb419abfa8683db149033da8bce914"\n    ],\n    "threshold": 1,\n    "x-tuf-on-ci-expiry-period": 2,\n    "x-tuf-on-ci-signing-period": 1\n   }\n  },\n  "spec_version": "1.0.31",\n  "version": 1,\n  "x-tuf-on-ci-expiry-period": 365,\n  "x-tuf-on-ci-signing-period": 60\n }\n}';

// ../shared/dist/plugin-handoff.js
var PLUGIN_HANDOFF_LIVE = false;
function pluginHandoffLive(root = TRUSTED_ROOT, flag = PLUGIN_HANDOFF_LIVE) {
  return root !== null && flag;
}

// src/stub.ts
var MIN_CLIENT_VERSION = "2026.12.4";
var RUNTIME = /^node-v(\d+)\.\d+\.\d+$/;
var CLIENT = /^(\d{4})\.(\d{1,2})\.(\d+)(?:-(?:qa|uat)\.\d+)?$/;
function atLeast(version, min) {
  const a = CLIENT.exec(version).slice(1).map(Number);
  const b = CLIENT.exec(min).slice(1).map(Number);
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return true;
}
function inside(dir, path) {
  const rel = relative(dir, path);
  return rel !== "" && !rel.startsWith("..") && !isAbsolute(rel);
}
async function pickClient(d) {
  const bundled = { file: d.bundled };
  if (!d.live) return bundled;
  const read = d.readFile ?? ((p) => fsReadFile(p, "utf-8"));
  const real = async (p) => (d.realpath ?? fsRealpath)(p).catch(() => resolve(p));
  const shared = join(d.home, ".granthiaai");
  const onGranthiaRuntime = async () => {
    const node = await real(d.execPath);
    const roots = await Promise.all(
      [join(shared, "runtime"), join(d.home, ".claude", "plugins", "data", PLUGIN_DATA_DIR_NAME, RUNTIME_DIR_NAME)].map(real)
    );
    return roots.some((root) => inside(root, node));
  };
  if (d.command === "provision-runtime" && !await onGranthiaRuntime()) return { file: d.provision };
  let pointer = null;
  for (const name of ["current", "current.bak"]) {
    const [runtime = "", client = ""] = (await read(join(shared, name)).catch(() => "")).trim().split(/\r?\n/);
    const major = RUNTIME.exec(runtime)?.[1];
    if (major && CLIENT.test(client)) {
      pointer = { runtime, client, major: Number(major) };
      break;
    }
  }
  if (!pointer) return bundled;
  const clientDir = join(shared, "client", pointer.client);
  const runtimeDir = join(shared, "runtime", pointer.runtime);
  for (const dir of [clientDir, runtimeDir]) {
    if (await read(join(dir, ".ok")).catch(() => null) === null) return bundled;
  }
  const script = join(clientDir, "granthiaai.js");
  if (!atLeast(pointer.client, MIN_CLIENT_VERSION)) {
    return { ...bundled, update: { node: join(runtimeDir, RUNTIME_INTERPRETER), script } };
  }
  if (!await onGranthiaRuntime()) return bundled;
  if (Number(d.nodeVersion.split(".")[0]) !== pointer.major) return bundled;
  return { file: script };
}

// src/stub-main.ts
var picked = await pickClient({
  live: pluginHandoffLive(),
  bundled: fileURLToPath(new URL("./client/granthiaai.js", import.meta.url)),
  provision: fileURLToPath(new URL("./provision.js", import.meta.url)),
  command: process.argv[2],
  home: homedir(),
  execPath: process.execPath,
  nodeVersion: process.versions.node
});
if (picked.update) {
  try {
    spawn(picked.update.node, [picked.update.script, "update", "--background"], {
      detached: true,
      stdio: "ignore",
      windowsHide: true
    }).on("error", () => {
    }).unref();
  } catch {
  }
}
process.argv[1] = picked.file;
await import(pathToFileURL(picked.file).href);
