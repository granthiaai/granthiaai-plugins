#!/usr/bin/env node
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/commands/login.ts
import { setTimeout as delay } from "timers/promises";
import { spawn } from "child_process";
import { platform } from "os";

// src/config.ts
import { readFile, writeFile, mkdir } from "fs/promises";
import { dirname } from "path";

// src/paths.ts
import { homedir } from "os";
import { join } from "path";
function granthiaaiDir() {
  return join(homedir(), ".granthiaai");
}
function credentialsPath() {
  return join(granthiaaiDir(), "credentials.json");
}
function configPath() {
  return join(granthiaaiDir(), "config.json");
}
function syncLogPath() {
  return join(granthiaaiDir(), "sync.log");
}
function refreshLockPath() {
  return join(granthiaaiDir(), "refresh.lock");
}
function lastFullScanPath() {
  return join(granthiaaiDir(), "last-full-scan");
}
function fullScanLockPath() {
  return join(granthiaaiDir(), "full-scan.lock");
}
function lastSuccessPath() {
  return join(granthiaaiDir(), "last-success");
}
function cursorPath(sessionPath) {
  return sessionPath + ".granthiaai-cursor";
}
var PENDING_SUFFIX = ".granthiaai-pending";
function pendingPath(sessionPath) {
  return sessionPath + PENDING_SUFFIX;
}
function promptPath(sessionPath) {
  return sessionPath + ".granthiaai-prompt";
}
function attemptsPath(sessionPath) {
  return sessionPath + ".granthiaai-attempts";
}
function lockPath(sessionPath) {
  return sessionPath + ".granthiaai-lock";
}
function claudeProjectsDir() {
  return join(homedir(), ".claude", "projects");
}

// src/config.ts
var DEFAULT_LOG = {
  max_bytes: 5 * 1024 * 1024,
  max_rotations: 3,
  retention_days: 7
};
var DEFAULT_CLIENT_ID = "granthiaai-cli";
var DEFAULT_ISSUER_URL = "https://auth.granthia.ai/realms/granthiaai";
var DEFAULT_ENGINE_URL = "https://search.granthia.ai";
var DEFAULT_CONTROL_URL = "https://granthia.ai";
function envUrl(name) {
  const v = process.env[name];
  return v && v.length > 0 ? v : void 0;
}
function withDefaults(raw) {
  return {
    engine_url: raw.engine_url ?? envUrl("GRANTHIAAI_ENGINE_URL") ?? DEFAULT_ENGINE_URL,
    issuer_url: raw.issuer_url ?? envUrl("GRANTHIAAI_ISSUER_URL") ?? raw.learned_issuer_url ?? DEFAULT_ISSUER_URL,
    issuer_explicit: raw.issuer_url !== void 0 || envUrl("GRANTHIAAI_ISSUER_URL") !== void 0,
    control_url: raw.control_url ?? envUrl("GRANTHIAAI_CONTROL_URL") ?? DEFAULT_CONTROL_URL,
    client_id: raw.client_id ?? DEFAULT_CLIENT_ID,
    excluded_projects: raw.excluded_projects ?? [],
    log: { ...DEFAULT_LOG, ...raw.log ?? {} }
  };
}
async function loadConfig() {
  return withDefaults(await readRawConfig());
}
async function readRawConfig() {
  try {
    return JSON.parse(await readFile(configPath(), "utf-8"));
  } catch {
    return {};
  }
}
async function saveEngineUrl(engineUrl) {
  const raw = await readRawConfig();
  if (raw.engine_url === engineUrl) return;
  const next = { ...raw, engine_url: engineUrl };
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify(next, null, 2)}
`);
}
async function saveIssuerUrl(issuerUrl) {
  const raw = await readRawConfig();
  if (raw.learned_issuer_url === issuerUrl) return;
  const next = { ...raw, learned_issuer_url: issuerUrl };
  await mkdir(dirname(configPath()), { recursive: true });
  await writeFile(configPath(), `${JSON.stringify(next, null, 2)}
`);
}

// src/region.ts
async function fetchPlacement(controlUrl, accessToken, deps = { fetch: globalThis.fetch }) {
  try {
    const url = `${controlUrl.replace(/\/+$/, "")}/api/me`;
    const res = await deps.fetch(url, {
      method: "GET",
      headers: { authorization: `Bearer ${accessToken}` },
      // Bounded. Without a signal, undici waits on its 300s headersTimeout - and the case that
      // stalls is exactly the one this code exists to detect (an endpoint that accepts the TCP
      // connection and then never answers). login() awaits this AFTER writing credentials, so an
      // unbounded wait looks like a five-minute hang and the user kills it.
      signal: AbortSignal.timeout(5e3)
    });
    if (!res?.ok) return null;
    const body = await res.json();
    if (typeof body?.region !== "string" || typeof body?.dataPlaneBaseUrl !== "string") {
      return null;
    }
    if (body.region.length === 0 || body.dataPlaneBaseUrl.length === 0) return null;
    if (!await probe(body.dataPlaneBaseUrl, deps)) return null;
    return { region: body.region, dataPlaneBaseUrl: body.dataPlaneBaseUrl };
  } catch {
    return null;
  }
}
async function probe(baseUrl, deps) {
  try {
    const res = await deps.fetch(`${baseUrl.replace(/\/+$/, "")}/health`, {
      method: "GET",
      // Same reasoning: a region that accepts the connection and stalls is precisely what a health
      // probe must treat as unhealthy, not as "still thinking".
      signal: AbortSignal.timeout(5e3)
    });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

// src/control-config.ts
async function fetchControlIssuer(controlUrl, deps = { fetch: globalThis.fetch }) {
  try {
    const url = `${controlUrl.replace(/\/+$/, "")}/api/cli-config`;
    const res = await deps.fetch(url, {
      method: "GET",
      headers: { accept: "application/json" },
      // Bounded, like every other discovery call: this runs before the browser opens, so an
      // endpoint that accepts the connection and then stalls would otherwise hold up login
      // for undici's 300s headersTimeout with nothing on screen.
      signal: AbortSignal.timeout(5e3)
    });
    if (!res?.ok) return null;
    const body = await res.json();
    if (typeof body?.issuer !== "string" || body.issuer.length === 0) return null;
    let parsed;
    try {
      parsed = new URL(body.issuer);
    } catch {
      return null;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return body.issuer;
  } catch {
    return null;
  }
}

// src/claude-settings.ts
import { readFile as readFile2, writeFile as writeFile2, rename, mkdir as mkdir2 } from "fs/promises";
import { homedir as homedir2 } from "os";
import { join as join2, dirname as dirname2 } from "path";
function settingsPath() {
  return join2(homedir2(), ".claude", "settings.json");
}
async function mirrorEngineUrlToClaudeEnv(engineUrl) {
  try {
    const file = settingsPath();
    let settings = {};
    try {
      const raw = await readFile2(file, "utf-8");
      const parsed = JSON.parse(raw);
      if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return false;
      settings = parsed;
    } catch (err) {
      const code = err?.code;
      if (code !== "ENOENT") return false;
    }
    const env = settings.env;
    if (env !== void 0 && (typeof env !== "object" || env === null || Array.isArray(env))) {
      return false;
    }
    if (env?.GRANTHIAAI_ENGINE_URL === engineUrl) return false;
    settings.env = { ...env ?? {}, GRANTHIAAI_ENGINE_URL: engineUrl };
    await mkdir2(dirname2(file), { recursive: true });
    const tmp = `${file}.granthiaai.${process.pid}.tmp`;
    await writeFile2(tmp, `${JSON.stringify(settings, null, 2)}
`);
    await rename(tmp, file);
    return true;
  } catch {
    return false;
  }
}

// src/credentials.ts
import { chmod, mkdir as mkdir3, open, readFile as readFile3, rm, writeFile as writeFile3 } from "fs/promises";
async function readCredentials() {
  try {
    return JSON.parse(await readFile3(credentialsPath(), "utf-8"));
  } catch {
    return null;
  }
}
async function writeCredentials(creds) {
  await mkdir3(granthiaaiDir(), { recursive: true });
  await writeFile3(credentialsPath(), JSON.stringify(creds, null, 2), { mode: 384 });
  await chmod(credentialsPath(), 384);
}
async function markRefreshRejected(refusedToken, now) {
  const current = await readCredentials();
  if (current === null || current.refresh_token !== refusedToken) return;
  const marked = JSON.stringify({ ...current, refresh_rejected_at: now }, null, 2);
  let handle;
  try {
    handle = await open(credentialsPath(), "r+");
  } catch {
    return;
  }
  try {
    await handle.truncate(0);
    await handle.write(marked, 0);
  } finally {
    await handle.close();
  }
}
async function clearCredentials() {
  await rm(credentialsPath(), { force: true });
}

// src/oauth.ts
import { createHash, randomBytes } from "crypto";
import { createServer } from "http";
function base64url(buf) {
  return buf.toString("base64url");
}
function makePkce(makeVerifier) {
  const verifier = makeVerifier ? makeVerifier() : base64url(randomBytes(32));
  const challenge = base64url(createHash("sha256").update(verifier).digest());
  return { verifier, challenge };
}
async function postForm(fetchFn, url, fields) {
  return fetchFn(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString()
  });
}
var ServiceUnreachableError = class extends Error {
};
async function reachableFetch(fetchFn, url, init) {
  try {
    return await fetchFn(url, init);
  } catch (err) {
    const code = err.cause?.code;
    let where;
    try {
      where = new URL(url).origin;
    } catch {
      where = url;
    }
    throw new ServiceUnreachableError(
      `Granthia service not reachable at ${where}` + (code ? ` (${code})` : "") + `. Check engine_url / issuer_url in ~/.granthiaai/config.json (or GRANTHIAAI_ENGINE_URL / GRANTHIAAI_ISSUER_URL), and that the service is up.`
    );
  }
}
async function discoverEndpoints(issuerUrl, fetchFn) {
  const url = `${issuerUrl.replace(/\/+$/, "")}/.well-known/openid-configuration`;
  const res = await reachableFetch(fetchFn, url);
  if (!res.ok) throw new Error(`OIDC discovery failed (${res.status}) at ${url}`);
  const doc = await res.json();
  if (!doc.token_endpoint) {
    throw new Error("OIDC metadata is missing token_endpoint");
  }
  return {
    authorization_endpoint: doc.authorization_endpoint,
    device_authorization_endpoint: doc.device_authorization_endpoint,
    token_endpoint: doc.token_endpoint
  };
}
function toCredentials(token, now) {
  return {
    access_token: token.access_token,
    refresh_token: token.refresh_token,
    expires_at: now + token.expires_in * 1e3
  };
}
async function login(opts, deps) {
  const endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  const deviceEndpoint = endpoints.device_authorization_endpoint;
  if (!deviceEndpoint) {
    throw new Error("OIDC metadata is missing device_authorization_endpoint");
  }
  const pkce = makePkce(deps.makeVerifier);
  const scope = opts.scope ?? "openid offline_access";
  const startRes = await postForm(deps.fetch, deviceEndpoint, {
    client_id: opts.clientId,
    scope,
    code_challenge: pkce.challenge,
    code_challenge_method: "S256"
  });
  if (!startRes.ok) {
    throw new Error(`device authorization request failed (${startRes.status})`);
  }
  const auth = await startRes.json();
  const verifyUrl = auth.verification_uri_complete ?? auth.verification_uri;
  deps.log(
    `A browser window will open to approve Granthia sync.
If it does not open, visit this URL to authorize:
  ${verifyUrl}
(enter code ${auth.user_code} if asked)`
  );
  deps.openBrowser?.(verifyUrl);
  let intervalMs = (auth.interval ?? 5) * 1e3;
  const deadline = deps.now() + auth.expires_in * 1e3;
  for (; ; ) {
    if (deps.now() >= deadline) {
      throw new Error("device authorization expired before approval; run `granthiaai login` again");
    }
    await deps.sleep(intervalMs);
    const res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      device_code: auth.device_code,
      client_id: opts.clientId,
      code_verifier: pkce.verifier
    });
    if (res.ok) {
      const token = await res.json();
      return toCredentials(token, deps.now());
    }
    const body = await res.json().catch(() => ({}));
    switch (body.error) {
      case "authorization_pending":
        continue;
      case "slow_down":
        intervalMs += 5e3;
        continue;
      case "expired_token":
        throw new Error("device authorization expired before approval; run `granthiaai login` again");
      case "access_denied":
        throw new Error("authorization was denied");
      default:
        throw new Error(`token request failed (${res.status})${body.error ? `: ${body.error}` : ""}`);
    }
  }
}
var DEFAULT_BROWSER_TIMEOUT_MS = 5 * 6e4;
var PROBE_TIMEOUT_MS = 3e3;
async function defaultProbe(url, fetchImpl) {
  try {
    const res = await fetchImpl(url, {
      method: "HEAD",
      // MUST NOT follow redirects. A deployment older than this CLI has /cli-login in
      // neither PUBLIC_PATHS nor PUBLIC_PREFIXES, so middleware answers this unauthenticated
      // HEAD with a 307 to /login - and Node's fetch defaults to following that, handing
      // back the sign-in page's own 200. A probe that follows would then report the
      // BRANDED PAGE reachable on precisely the deployment it exists to detect: the CLI
      // opens /cli-login, the browser is bounced to the web sign-in page instead, the
      // loopback listener never sees an authorization code, and login hangs for the full
      // 5-minute browser timeout before failing. Asking for the raw response instead (and
      // requiring a genuine 200, not the 307 a redirect produces) is what keeps this a
      // fallback rather than a hang. Do not "simplify" this back to a plain fetch.
      redirect: "manual",
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS)
    });
    return res.status === 200;
  } catch {
    return false;
  }
}
async function loginViaBrowser(opts, deps) {
  const endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  if (!endpoints.authorization_endpoint) {
    throw new Error("OIDC metadata is missing authorization_endpoint");
  }
  const pkce = makePkce(deps.makeVerifier);
  const state = deps.makeState ? deps.makeState() : base64url(randomBytes(16));
  const scope = opts.scope ?? "openid offline_access";
  const listener = await (deps.listen ?? defaultLoopbackListener)();
  try {
    const authParams = new URLSearchParams({
      client_id: opts.clientId,
      redirect_uri: listener.redirectUri,
      response_type: "code",
      scope,
      code_challenge: pkce.challenge,
      code_challenge_method: "S256",
      state
    });
    const directUrl = new URL(endpoints.authorization_endpoint);
    directUrl.search = authParams.toString();
    let target = directUrl.toString();
    let branded = false;
    const issuersAgree = opts.controlPlaneIssuer === opts.issuerUrl;
    if (opts.controlUrl && issuersAgree) {
      const chooser = new URL("/cli-login", opts.controlUrl);
      const probe2 = deps.probe ?? ((u) => defaultProbe(u, deps.fetch));
      let reachable = false;
      try {
        reachable = await probe2(chooser.toString());
      } catch {
        reachable = false;
      }
      if (reachable) {
        chooser.search = authParams.toString();
        target = chooser.toString();
        branded = true;
      } else {
        deps.log(
          `The Granthia sign-in page was not reachable at ${chooser.origin}; using the identity provider's sign-in page instead.`
        );
      }
    } else if (opts.controlUrl && opts.controlPlaneIssuer) {
      deps.log(
        `The control plane at ${new URL(opts.controlUrl).origin} signs in against ${opts.controlPlaneIssuer}, but this client is configured for ${opts.issuerUrl}; using the identity provider's sign-in page instead. Set control_url and issuer_url to the same environment in ~/.granthiaai/config.json to use the Granthia sign-in page.`
      );
    } else if (opts.controlUrl) {
      let where;
      try {
        where = new URL(opts.controlUrl).origin;
      } catch {
        where = opts.controlUrl;
      }
      if (where === "null") where = opts.controlUrl;
      deps.log(
        `Could not confirm which identity provider ${where} signs in against; using the identity provider's sign-in page instead.`
      );
    }
    deps.log(
      `A browser window will open to ${branded ? "sign in to Granthia" : "sign in"}.
If it does not open, visit this URL to continue:
  ${target}`
    );
    deps.openBrowser?.(target);
    const code = await listener.waitForCode(state, deps.timeoutMs ?? DEFAULT_BROWSER_TIMEOUT_MS);
    const res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "authorization_code",
      code,
      redirect_uri: listener.redirectUri,
      client_id: opts.clientId,
      code_verifier: pkce.verifier
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(
        `token exchange failed (${res.status})${body.error ? `: ${body.error}` : ""} at ${opts.issuerUrl}`
      );
    }
    const token = await res.json();
    return toCredentials(token, deps.now());
  } finally {
    listener.close();
  }
}
function callbackPage(message) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>Granthia</title></head><body style="font-family:system-ui,sans-serif;text-align:center;padding:3rem;color:#171a1f;background:#f8fafc"><p>${message}</p></body></html>`;
}
function defaultLoopbackListener() {
  let resolveCode;
  let rejectCode;
  const codePromise = new Promise((resolve, reject) => {
    resolveCode = resolve;
    rejectCode = reject;
  });
  let expectedState = "";
  const server = createServer((req, res) => {
    const reqUrl = new URL(req.url ?? "/", "http://127.0.0.1");
    if (reqUrl.pathname !== "/callback") {
      res.writeHead(404, { Connection: "close" }).end();
      return;
    }
    const error = reqUrl.searchParams.get("error");
    const code = reqUrl.searchParams.get("code");
    const state = reqUrl.searchParams.get("state");
    const send = (msg) => {
      res.writeHead(200, { "Content-Type": "text/html", Connection: "close" }).end(callbackPage(msg));
    };
    if (error) {
      send("Sign-in failed. You can close this tab and return to the terminal.");
      rejectCode(new Error(`authorization failed: ${error}`));
    } else if (!code || state !== expectedState) {
      send("Sign-in failed. You can close this tab and return to the terminal.");
      rejectCode(new Error("invalid authorization response (state mismatch)"));
    } else {
      send("Signed in to Granthia CLI. You can close this tab and return to the terminal.");
      resolveCode(code);
    }
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        redirectUri: `http://127.0.0.1:${port}/callback`,
        waitForCode: (state, timeoutMs) => {
          expectedState = state;
          let timer;
          const timeout = new Promise((_, rej) => {
            timer = setTimeout(
              () => rej(
                new Error(
                  "timed out waiting for browser sign-in; run `granthiaai login` again"
                )
              ),
              timeoutMs
            );
          });
          return Promise.race([codePromise, timeout]).finally(() => clearTimeout(timer));
        },
        // Force-destroy any lingering (e.g. browser preconnect) sockets so the
        // process exits promptly; server.close() alone would wait for them.
        close: () => {
          server.closeAllConnections();
          server.close();
        }
      });
    });
  });
}
async function refresh(opts, refreshToken, deps) {
  let endpoints;
  try {
    endpoints = await discoverEndpoints(opts.issuerUrl, deps.fetch);
  } catch (err) {
    return { kind: "outage", message: err.message };
  }
  let res;
  try {
    res = await postForm(deps.fetch, endpoints.token_endpoint, {
      grant_type: "refresh_token",
      client_id: opts.clientId,
      refresh_token: refreshToken
    });
  } catch (err) {
    return { kind: "outage", message: err.message };
  }
  if (res.ok) {
    const token = await res.json();
    return {
      kind: "ok",
      credentials: toCredentials(
        { access_token: token.access_token, refresh_token: token.refresh_token ?? refreshToken, expires_in: token.expires_in },
        deps.now()
      )
    };
  }
  if (res.status >= 400 && res.status < 500) {
    const body = await res.json().catch(() => ({}));
    return { kind: "rejected", message: body.error ?? `refresh rejected (${res.status})` };
  }
  return { kind: "outage", message: `refresh failed (${res.status})` };
}

// src/commands/login.ts
function openBrowser(url) {
  let cmd;
  let args;
  switch (platform()) {
    case "darwin":
      cmd = "open";
      args = [url];
      break;
    case "win32":
      cmd = "rundll32";
      args = ["url.dll,FileProtocolHandler", url];
      break;
    default:
      cmd = "xdg-open";
      args = [url];
  }
  try {
    spawn(cmd, args, { stdio: "ignore", detached: true }).on("error", () => {
    }).unref();
  } catch {
  }
}
function defaultOAuthDeps() {
  return {
    fetch: globalThis.fetch,
    now: () => Date.now(),
    sleep: (ms) => delay(ms),
    log: (msg) => console.log(msg),
    openBrowser
  };
}
function defaultBrowserDeps() {
  return {
    fetch: globalThis.fetch,
    now: () => Date.now(),
    log: (msg) => console.log(msg),
    openBrowser
  };
}
async function loginCommand(opts = {}) {
  const config = await loadConfig();
  if (!config.issuer_url) {
    throw new Error(
      "issuer_url is not set. Add it to ~/.granthiaai/config.json (your Granthia OIDC issuer URL)."
    );
  }
  const fetchImpl = opts.deviceDeps?.fetch ?? opts.browserDeps?.fetch ?? globalThis.fetch;
  const controlPlaneIssuer = config.control_url ? await fetchControlIssuer(config.control_url, { fetch: fetchImpl }) : null;
  const issuerWasLearned = !config.issuer_explicit && controlPlaneIssuer !== null;
  const issuerUrl = issuerWasLearned ? controlPlaneIssuer : config.issuer_url;
  const loginOpts = {
    issuerUrl,
    clientId: config.client_id,
    // Opens the BRANDED chooser; falls back to the identity provider's page if unreachable
    // OR if it belongs to a different deployment than the one we will redeem at.
    // Only the browser flow uses it - the device grant has no browser to send anywhere.
    controlUrl: config.control_url,
    controlPlaneIssuer
  };
  let credentials;
  try {
    if (opts.headless) {
      const deps = opts.deviceDeps ?? defaultOAuthDeps();
      deps.log(`Authorizing background sync against ${issuerUrl}`);
      credentials = await login(loginOpts, deps);
    } else {
      const deps = opts.browserDeps ?? defaultBrowserDeps();
      deps.log(`Authorizing background sync against ${issuerUrl}`);
      credentials = await loginViaBrowser(loginOpts, deps);
    }
  } catch (err) {
    throw explainLearnedIssuer(err, config.control_url, issuerUrl, issuerWasLearned);
  }
  await writeCredentials(credentials);
  if (issuerWasLearned) {
    await saveIssuerUrl(issuerUrl);
  }
  const placement = await fetchPlacement(config.control_url, credentials.access_token, {
    fetch: fetchImpl
  });
  if (placement) {
    await saveEngineUrl(placement.dataPlaneBaseUrl);
    const mcpUpdated = await mirrorEngineUrlToClaudeEnv(placement.dataPlaneBaseUrl);
    console.log(
      `Your data is stored in the ${placement.region} region (${placement.dataPlaneBaseUrl}).`
    );
    if (mcpUpdated) {
      console.log(
        "Restart Claude Code so search uses your region (background sync already does)."
      );
    }
  }
  console.log("Logged in. Background sync is now authorized.");
}
function explainLearnedIssuer(err, controlUrl, issuerUrl, issuerWasLearned) {
  if (!issuerWasLearned || !controlUrl) return err;
  if (!(err instanceof ServiceUnreachableError)) return err;
  return new Error(
    `${err.message}
The control plane at ${new URL(controlUrl).origin} says it signs in against ${issuerUrl}, and this machine cannot reach it. That address was published by the control plane, not read from your configuration - so point control_url at an environment whose identity provider you can reach, or set issuer_url in ~/.granthiaai/config.json to override it.`
  );
}

// src/commands/logout.ts
async function logoutCommand() {
  await clearCredentials();
  console.log("Logged out. Background sync is disabled until you log in again.");
}

// src/commands/status.ts
import { readFile as readFile5 } from "fs/promises";

// src/pending-backlog.ts
import { readdir, stat } from "fs/promises";
import { join as join3 } from "path";

// src/give-up.ts
import { mkdir as mkdir4, readFile as readFile4, rm as rm2, writeFile as writeFile4 } from "fs/promises";
var GIVE_UP_AFTER_MS = 14 * 24 * 60 * 60 * 1e3;
async function readAttempts(sessionPath) {
  try {
    const raw = JSON.parse(await readFile4(attemptsPath(sessionPath), "utf-8"));
    if (typeof raw.attempts !== "number") return null;
    return {
      attempts: raw.attempts,
      firstFailedAt: typeof raw.firstFailedAt === "number" ? raw.firstFailedAt : 0,
      givenUpAt: typeof raw.givenUpAt === "number" ? raw.givenUpAt : null
    };
  } catch {
    return null;
  }
}
async function write(sessionPath, state) {
  await writeFile4(attemptsPath(sessionPath), JSON.stringify(state), "utf-8");
}
async function recordFailedAttempt(sessionPath, now, lastSuccessAt) {
  const stored = await readAttempts(sessionPath);
  const revived = stored?.givenUpAt != null && lastSuccessAt !== null && stored.givenUpAt <= lastSuccessAt;
  const prev = revived ? null : stored;
  const firstFailedAt = prev?.firstFailedAt ?? now;
  const expired = now - firstFailedAt >= GIVE_UP_AFTER_MS;
  const justGaveUp = prev?.givenUpAt == null && expired;
  await write(sessionPath, {
    attempts: (prev?.attempts ?? 0) + 1,
    // diagnostics only; it does not drive give-up
    firstFailedAt,
    // Keep the give-up moment for the CURRENT episode once set: it is compared against the
    // last success, so refreshing it on every later attempt would keep moving it past that
    // success and the buffer would never come back.
    givenUpAt: prev?.givenUpAt ?? (expired ? now : null)
  });
  return justGaveUp;
}
async function giveUpNow(sessionPath, now) {
  const prev = await readAttempts(sessionPath);
  await write(sessionPath, {
    attempts: prev?.attempts ?? 0,
    firstFailedAt: prev?.firstFailedAt ?? now,
    givenUpAt: prev?.givenUpAt ?? now
  });
}
async function clearAttempts(sessionPath) {
  await rm2(attemptsPath(sessionPath), { force: true });
}
async function recordSuccess(now) {
  await mkdir4(granthiaaiDir(), { recursive: true });
  await writeFile4(lastSuccessPath(), JSON.stringify({ at: now }), "utf-8");
}
async function readLastSuccess() {
  try {
    const raw = JSON.parse(await readFile4(lastSuccessPath(), "utf-8"));
    return typeof raw.at === "number" ? raw.at : null;
  } catch {
    return null;
  }
}
function isGivenUp(state, lastSuccessAt) {
  if (state?.givenUpAt == null) return false;
  if (lastSuccessAt === null) return true;
  return state.givenUpAt > lastSuccessAt;
}

// src/pending-backlog.ts
async function pendingBacklog(excluded) {
  const empty = () => ({
    awaiting: { sessions: 0, bytes: 0 },
    givenUp: { sessions: 0, bytes: 0 }
  });
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir(root);
  } catch {
    return empty();
  }
  const skip = new Set(excluded);
  const lastSuccessAt = await readLastSuccess();
  const out = empty();
  for (const dir of dirs) {
    let files;
    try {
      files = await readdir(join3(root, dir));
    } catch {
      continue;
    }
    const projectExcluded = skip.has(dir);
    for (const f of files) {
      if (!f.endsWith(PENDING_SUFFIX)) continue;
      const full = join3(root, dir, f);
      try {
        const size = (await stat(full)).size;
        const sessionPath = full.slice(0, -PENDING_SUFFIX.length);
        const aside = projectExcluded || isGivenUp(await readAttempts(sessionPath), lastSuccessAt);
        const bucket = aside ? out.givenUp : out.awaiting;
        bucket.sessions++;
        bucket.bytes += size;
      } catch {
      }
    }
  }
  return out;
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  if (value >= 1023.95 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(1)} ${units[unit]}`;
}

// src/log.ts
import { appendFile, mkdir as mkdir5, rename as rename2, rm as rm3, stat as stat2 } from "fs/promises";
var NOT_LOGGED_IN_LOG = "Not logged in. Run `/granthiaai-client:login` in Claude Code to authorize background sync.";
var SESSION_EXPIRED_LOG = "Session expired. Run `/granthiaai-client:login` in Claude Code again to resume background sync.";
var BEARER = /\b[Bb]earer\s+[A-Za-z0-9._-]+/g;
async function fileSize(path) {
  try {
    return (await stat2(path)).size;
  } catch {
    return 0;
  }
}
async function safeRename(from, to) {
  try {
    await rename2(from, to);
  } catch {
  }
}
async function maintainLog(cfg, now = Date.now()) {
  try {
    await maintain(cfg, now);
  } catch {
  }
}
async function maintain(cfg, now) {
  await mkdir5(granthiaaiDir(), { recursive: true });
  const base = syncLogPath();
  if (await fileSize(base) > cfg.max_bytes) {
    await rm3(`${base}.${cfg.max_rotations}`, { force: true });
    for (let i = cfg.max_rotations - 1; i >= 1; i--) {
      await safeRename(`${base}.${i}`, `${base}.${i + 1}`);
    }
    await safeRename(base, `${base}.1`);
  }
  const cutoff = now - cfg.retention_days * 24 * 60 * 60 * 1e3;
  for (let i = 1; i <= cfg.max_rotations; i++) {
    const p = `${base}.${i}`;
    try {
      if ((await stat2(p)).mtimeMs < cutoff) await rm3(p, { force: true });
    } catch {
    }
  }
}
async function appendLog(line, now = /* @__PURE__ */ new Date()) {
  try {
    await mkdir5(granthiaaiDir(), { recursive: true });
    const safe = line.replace(BEARER, "Bearer [REDACTED]");
    const stamped = `${now.toISOString()} ${safe}`;
    await appendFile(syncLogPath(), stamped.endsWith("\n") ? stamped : `${stamped}
`);
  } catch {
  }
}
function logLineTimestamp(line) {
  const match = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z) /.exec(line);
  if (!match?.[1]) return null;
  const when = new Date(match[1]);
  return Number.isNaN(when.getTime()) ? null : when;
}

// src/version.ts
var CLIENT_VERSION = true ? "2026.12.3" : "0.0.0-dev";

// src/commands/status.ts
function accountFromToken(accessToken) {
  try {
    const payload = accessToken.split(".")[1];
    if (!payload) return null;
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (typeof claims.email === "string" && claims.email !== "") return claims.email;
    if (typeof claims.sub === "string" && claims.sub !== "") return claims.sub;
    return null;
  } catch {
    return null;
  }
}
function humanAge(then, now) {
  const seconds = Math.max(0, Math.round((now - then.getTime()) / 1e3));
  const units = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [Number.POSITIVE_INFINITY, "day"]
  ];
  let value = seconds;
  for (const [size, name] of units) {
    if (value < size) return value === 1 ? `1 ${name} ago` : `${value} ${name}s ago`;
    value = Math.floor(value / size);
  }
  return "a long time ago";
}
async function lastLogLine() {
  try {
    const lines = (await readFile5(syncLogPath(), "utf-8")).split("\n").filter((l) => l.trim());
    return lines.length ? lines[lines.length - 1].trim() : null;
  } catch {
    return null;
  }
}
async function gatherStatus(now = Date.now()) {
  const config = await loadConfig();
  const creds = await readCredentials();
  return {
    loggedIn: creds !== null,
    accessTokenExpired: creds !== null && creds.expires_at <= now,
    sessionExpired: creds?.refresh_rejected_at !== void 0,
    account: creds ? accountFromToken(creds.access_token) : null,
    engineUrl: config.engine_url,
    issuerUrl: config.issuer_url,
    version: CLIENT_VERSION,
    lastSync: await lastLogLine(),
    // Same exclusion list the scan honours, so the count only covers work that will
    // actually be delivered.
    pending: await pendingBacklog(config.excluded_projects)
  };
}
function pendingLine(p) {
  const parts = [];
  if (p.awaiting.sessions > 0) {
    const noun = p.awaiting.sessions === 1 ? "conversation" : "conversations";
    parts.push(`${p.awaiting.sessions} ${noun} awaiting delivery (${formatBytes(p.awaiting.bytes)})`);
  }
  if (p.givenUp.sessions > 0) {
    parts.push(`${p.givenUp.sessions} set aside (${formatBytes(p.givenUp.bytes)})`);
  }
  return parts.length ? parts.join(", ") : "none";
}
function lastSyncLine(lastSync, signedIn, now = Date.now()) {
  if (lastSync === null) return "(no sync log yet)";
  const when = logLineTimestamp(lastSync);
  const message = when === null ? lastSync : lastSync.slice(when.toISOString().length + 1);
  const superseded = signedIn && (message === NOT_LOGGED_IN_LOG || message === SESSION_EXPIRED_LOG);
  const tail = superseded ? " (superseded by the current sign-in)" : "";
  if (when === null) return `${lastSync}${tail}`;
  const stamp = when.toISOString().replace("T", " ").slice(0, 16);
  return `${stamp}Z (${humanAge(when, now)}) - ${message}${tail}`;
}
function loginLine(s) {
  if (!s.loggedIn) return "no - run `granthiaai login`";
  if (s.sessionExpired) return "no - session expired, run `granthiaai login`";
  return s.accessTokenExpired ? "yes (access token expired; will refresh)" : "yes";
}
async function statusCommand() {
  const s = await gatherStatus();
  console.log(`Granthia CLI ${s.version}`);
  console.log(`  logged in: ${loginLine(s)}`);
  if (s.loggedIn) {
    console.log(`  account:   ${s.account ?? "(unknown - could not read the stored token)"}`);
  }
  console.log(`  engine:    ${s.engineUrl || "(not configured)"}`);
  console.log(`  issuer:    ${s.issuerUrl || "(not configured)"}`);
  console.log(`  last sync: ${lastSyncLine(s.lastSync, s.loggedIn && !s.sessionExpired)}`);
  console.log(`  pending:   ${pendingLine(s.pending)}`);
  if (s.loggedIn) {
    console.log("  note:      searches use this account from the next Claude Code start");
  }
}

// src/commands/purge.ts
import { readdir as readdir2, rm as rm5, stat as stat4 } from "fs/promises";
import { join as join4 } from "path";

// src/lock.ts
import { mkdir as mkdir6, open as open2, readFile as readFile6, rm as rm4, stat as stat3 } from "fs/promises";
var STALE_MS = 10 * 60 * 1e3;
var REFRESH_LOCK_WAIT_MS = 15 * 1e3;
var REFRESH_LOCK_POLL_MS = 100;
var REFRESH_LOCK_STALE_MS = 60 * 1e3;
async function isStale(path, now, staleMs = STALE_MS) {
  try {
    const data = JSON.parse(await readFile6(path, "utf-8"));
    if (typeof data.at === "number") return now - data.at > staleMs;
  } catch {
  }
  try {
    const s = await stat3(path);
    return now - s.mtimeMs > staleMs;
  } catch {
    return true;
  }
}
async function tryCreate(path, now) {
  try {
    const fh = await open2(path, "wx");
    try {
      await fh.write(JSON.stringify({ pid: process.pid, at: now }));
    } finally {
      await fh.close();
    }
    return { release: () => rm4(path, { force: true }) };
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
    return "exists";
  }
}
async function acquireLock(sessionPath, now = Date.now()) {
  const path = lockPath(sessionPath);
  for (let attempt = 0; attempt < 2; attempt++) {
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (!await isStale(path, now)) return null;
    await rm4(path, { force: true });
  }
  return null;
}
var FULL_SCAN_STALE_MS = 45 * 60 * 1e3;
async function acquireFullScanLock(now = Date.now()) {
  await mkdir6(granthiaaiDir(), { recursive: true });
  const path = fullScanLockPath();
  for (let attempt = 0; attempt < 2; attempt++) {
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (!await isStale(path, now, FULL_SCAN_STALE_MS)) return null;
    await rm4(path, { force: true });
  }
  return null;
}
async function acquireRefreshLock(deps) {
  await mkdir6(granthiaaiDir(), { recursive: true });
  const path = refreshLockPath();
  const deadline = deps.now() + (deps.waitMs ?? REFRESH_LOCK_WAIT_MS);
  for (; ; ) {
    const now = deps.now();
    const lock = await tryCreate(path, now);
    if (lock !== "exists") return lock;
    if (await isStale(path, now, REFRESH_LOCK_STALE_MS)) {
      await rm4(path, { force: true });
      continue;
    }
    if (deps.now() >= deadline) return null;
    await deps.sleep(REFRESH_LOCK_POLL_MS);
  }
}

// src/commands/purge.ts
async function exists(path) {
  try {
    await stat4(path);
    return true;
  } catch {
    return false;
  }
}
async function purgeCommand() {
  const config = await loadConfig();
  const skip = new Set(config.excluded_projects);
  const lastSuccessAt = await readLastSuccess();
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir2(root);
  } catch {
    console.log("Nothing to purge: no conversations have been captured on this machine yet.");
    return;
  }
  let removed = 0;
  let bytes = 0;
  for (const dir of dirs) {
    let files;
    try {
      files = await readdir2(join4(root, dir));
    } catch {
      continue;
    }
    const projectExcluded = skip.has(dir);
    for (const f of files) {
      if (!f.endsWith(PENDING_SUFFIX)) continue;
      const sessionPath = join4(root, dir, f).slice(0, -PENDING_SUFFIX.length);
      const aside = projectExcluded || isGivenUp(await readAttempts(sessionPath), lastSuccessAt);
      if (!aside) continue;
      const lock = await acquireLock(sessionPath);
      if (!lock) continue;
      try {
        bytes += (await stat4(pendingPath(sessionPath))).size;
        await rm5(pendingPath(sessionPath), { force: true });
        await rm5(promptPath(sessionPath), { force: true });
        await rm5(attemptsPath(sessionPath), { force: true });
        if (!await exists(sessionPath)) await rm5(cursorPath(sessionPath), { force: true });
        removed++;
      } catch {
      } finally {
        await lock.release();
      }
    }
  }
  if (removed === 0) {
    console.log("Nothing to purge: no conversations have been set aside.");
    return;
  }
  const noun = removed === 1 ? "conversation" : "conversations";
  console.log(`Purged ${removed} set-aside ${noun} (${formatBytes(bytes)}).`);
  console.log("Conversations still awaiting delivery were left alone.");
}

// src/session-notice.ts
import { readdir as readdir3, readFile as readFile7 } from "fs/promises";
import { join as join5 } from "path";

// src/jsonl-parser.ts
function parseJSONL(raw) {
  const results = [];
  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      results.push(JSON.parse(trimmed));
    } catch {
    }
  }
  return results;
}
function renderToolResult(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.map(
      (b) => typeof b === "string" ? b : typeof b?.text === "string" ? b.text : ""
    ).filter(Boolean).join("\n");
  }
  return "";
}
function renderContent(content) {
  if (typeof content === "string") {
    return content;
  }
  if (!Array.isArray(content)) return null;
  const parts = [];
  for (const block of content) {
    switch (block.type) {
      case "text":
        if (block.text) parts.push(block.text);
        break;
      case "thinking":
        if (block.thinking) parts.push(block.thinking);
        break;
      case "tool_use":
        parts.push(
          `[tool: ${block.name ?? "unknown"}] ${JSON.stringify(
            block.input ?? {}
          )}`
        );
        break;
      case "tool_result": {
        const rendered = renderToolResult(block.content);
        if (rendered) parts.push(rendered);
        break;
      }
    }
  }
  return parts.length > 0 ? parts.join("\n") : null;
}
function isToolResultLine(content) {
  return Array.isArray(content) && content.some((b) => b.type === "tool_result");
}
function filterConversationTurns(lines) {
  const turns = [];
  for (const line of lines) {
    if (line.type !== "user" && line.type !== "assistant") continue;
    if (line.isMeta) continue;
    if (!line.message?.role || !line.message?.content) continue;
    const content = renderContent(line.message.content);
    if (!content) continue;
    const role = line.message.role === "user" && !isToolResultLine(line.message.content) ? "user" : "assistant";
    turns.push({
      role,
      content,
      timestamp: line.timestamp ?? (/* @__PURE__ */ new Date()).toISOString()
    });
  }
  return turns;
}

// src/session-notice.ts
var NOTICE_SIGNED_OUT = "Granthia is signed out on this machine, so your Claude Code conversations are not being captured.";
var NOTICE_EXPIRED = "Your Granthia sign-in on this machine has expired, so your Claude Code conversations are not being captured.";
var NOTICE_ACTION = "Run /granthiaai-client:login to resume capture.";
var COUNT_BUDGET_MS = 1500;
function refreshExpiryMs(refreshToken) {
  try {
    const payload = refreshToken.split(".")[1];
    if (!payload) return null;
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    return typeof claims.exp === "number" && claims.exp > 0 ? claims.exp * 1e3 : null;
  } catch {
    return null;
  }
}
function signInState(creds, now) {
  if (!creds) return "signed-out";
  if (creds.refresh_rejected_at !== void 0) return "expired";
  const expiry = refreshExpiryMs(creds.refresh_token);
  return expiry !== null && expiry <= now ? "expired" : "signed-in";
}
async function hasUnsentTurn(path, uploaded) {
  let lines;
  try {
    lines = (await readFile7(path, "utf-8")).split("\n");
  } catch {
    return false;
  }
  for (const line of lines.slice(uploaded)) {
    const entries = parseJSONL(line);
    if (entries.length > 0 && filterConversationTurns(entries).length > 0) return true;
  }
  return false;
}
async function uploadedLines(sessionPath) {
  try {
    return parseInt((await readFile7(cursorPath(sessionPath), "utf-8")).split(":")[0] ?? "", 10) || 0;
  } catch {
    return 0;
  }
}
async function countWaiting(excluded, deadline) {
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir3(root);
  } catch {
    return 0;
  }
  const skip = new Set(excluded);
  let waiting = 0;
  for (const dir of dirs) {
    if (skip.has(dir)) continue;
    if (Date.now() >= deadline) return null;
    let files;
    try {
      files = await readdir3(join5(root, dir));
    } catch {
      continue;
    }
    const buffered = /* @__PURE__ */ new Set();
    const transcripts = /* @__PURE__ */ new Set();
    for (const f of files) {
      if (f.endsWith(PENDING_SUFFIX)) buffered.add(f.slice(0, -PENDING_SUFFIX.length));
      else if (f.endsWith(".jsonl")) transcripts.add(f);
    }
    waiting += buffered.size;
    for (const f of transcripts) {
      if (buffered.has(f)) continue;
      if (Date.now() >= deadline) return null;
      const path = join5(root, dir, f);
      if (await hasUnsentTurn(path, await uploadedLines(path))) waiting++;
    }
  }
  return waiting;
}
async function excludedProjects() {
  try {
    return (await loadConfig()).excluded_projects;
  } catch {
    return [];
  }
}
function waitingSentence(n) {
  return n === 1 ? "1 conversation is waiting on this machine and will be lost if it is wiped before you sign in." : `${n} conversations are waiting on this machine and will be lost if it is wiped before you sign in.`;
}
async function buildSessionNotice(opts = {}) {
  const now = opts.now ?? Date.now();
  const state = signInState(await readCredentials(), now);
  if (state === "signed-in") return null;
  let waiting;
  try {
    waiting = await countWaiting(await excludedProjects(), Date.now() + (opts.budgetMs ?? COUNT_BUDGET_MS));
  } catch {
    waiting = null;
  }
  const parts = [state === "expired" ? NOTICE_EXPIRED : NOTICE_SIGNED_OUT];
  if (waiting) parts.push(waitingSentence(waiting));
  parts.push(NOTICE_ACTION);
  return parts.join(" ");
}
async function sessionNoticeCommand(opts = {}) {
  const write2 = opts.write ?? ((s) => void process.stdout.write(s));
  const build = opts.build ?? buildSessionNotice;
  let message;
  try {
    message = await build({ now: opts.now });
  } catch {
    return;
  }
  if (message) write2(`${JSON.stringify({ systemMessage: message })}
`);
}

// src/sync.ts
import { readdir as readdir4, readFile as readFile9 } from "fs/promises";
import { basename as basename2, dirname as dirname3, join as join6 } from "path";

// src/repo-identity.ts
import { execFileSync } from "child_process";
import { hostname } from "os";

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));

// ../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;

// ../shared/dist/ingest.js
var ingestChunk = external_exports.object({
  turn_index: external_exports.number().int().nonnegative(),
  user_content: external_exports.string(),
  assistant_content: external_exports.string(),
  // ISO 8601 instant; offsets accepted, normalized to UTC by the engine and
  // clamped against absurd future values before becoming created_at.
  timestamp: external_exports.string().datetime({ offset: true })
});
var ingestRequest = external_exports.object({
  repo_url: external_exports.string().min(1),
  hostname: external_exports.string().min(1),
  session_id: external_exports.string().min(1),
  chunks: external_exports.array(ingestChunk).min(1)
});
var ingestResponse = external_exports.object({
  synced: external_exports.number().int().nonnegative(),
  // Optional advisory floor (spec §10): the minimum supported client version.
  // When set and the client is older, the CLI prints a one-time update advisory.
  // Omitted entirely when no floor is configured.
  min_version: external_exports.string().min(1).optional(),
  // Phase 5b: why a synced:0 no-op was returned (storage cap reached, the tenant's
  // Pro-tier maximum storage size was reached, or the tenant is suspended). The CLI
  // surfaces this once and keeps its buffer. Absent on success.
  // "migrating" = a residency migration is in flight; ingest is frozen. The CLI treats every
  // one of these identically: KEEP THE BUFFER, surface once, do not retry-spin. So a freeze
  // needs no new client contract - the chunks simply land in the NEW region on the next sync
  // after the move completes.
  reason: external_exports.enum(["storage_cap", "storage_limit", "suspended", "migrating"]).optional()
});
var misdirectedResponse = external_exports.object({
  error: external_exports.string(),
  region: external_exports.string().min(1).nullable().optional()
});
var INGEST_MAX_BATCH_BYTES = 6 * 1024 * 1024;
var INGEST_BODY_LIMIT_BYTES = 8 * 1024 * 1024;

// ../shared/dist/redaction.js
var REDACTED = "[REDACTED_SECRET]";
var RULES = [
  {
    name: "pem-private-key",
    pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/g
  },
  { name: "aws-access-key-id", pattern: /\bAKIA[0-9A-Z]{16}\b/g },
  { name: "github-token", pattern: /\bgh[posru]_[A-Za-z0-9]{36,}\b/g },
  { name: "slack-token", pattern: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g },
  { name: "google-api-key", pattern: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { name: "openai-anthropic-key", pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/g },
  { name: "stripe-key", pattern: /\b[rs]k_(?:live|test)_[A-Za-z0-9]{16,}\b/g },
  {
    name: "jwt",
    pattern: /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g
  },
  { name: "bearer-token", pattern: /\b[Bb]earer\s+[A-Za-z0-9._-]{20,}/g }
];
function redactSecrets(text) {
  let out = text;
  for (const rule of RULES) {
    out = out.replace(rule.pattern, REDACTED);
  }
  return out;
}

// ../shared/dist/repo-url.js
function canonicalizeRepoUrl(raw) {
  let s = raw.trim();
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
  const firstSlash = s.indexOf("/");
  const authorityEnd = firstSlash === -1 ? s.length : firstSlash;
  const at = s.lastIndexOf("@", authorityEnd);
  if (at !== -1)
    s = s.slice(at + 1);
  const colon = s.indexOf(":");
  if (colon !== -1 && s.indexOf("/") > colon) {
    const after = s.slice(colon + 1);
    if (!/^\d+(\/|$)/.test(after)) {
      s = s.slice(0, colon) + "/" + after;
    }
  }
  const slash = s.indexOf("/");
  let host = slash === -1 ? s : s.slice(0, slash);
  let path = slash === -1 ? "" : s.slice(slash);
  host = host.replace(/:\d+$/, "");
  host = host.toLowerCase();
  path = path.replace(/\/+$/, "").replace(/\.git$/, "");
  return host + path;
}

// ../shared/dist/node-runtime.js
var NODE_PIN = "24.20.0";
var PLUGIN_DATA_DIR_NAME = "granthiaai-client-granthiaai";
var RUNTIME_DIR_NAME = "runtime";
var NODE_ARTIFACTS = {
  "darwin-arm64": {
    file: `node-v${NODE_PIN}-darwin-arm64.tar.gz`,
    sha256: "40e5607e5ecb3db9192723776da2d75d966260fc74a7a9e731c1bd67dda96bc8"
  },
  "darwin-x64": {
    file: `node-v${NODE_PIN}-darwin-x64.tar.gz`,
    sha256: "9e5b2644cf107befb6aefca676b96d3296bc10138096f022ed378d6233ed81f4"
  },
  "linux-arm64": {
    file: `node-v${NODE_PIN}-linux-arm64.tar.gz`,
    sha256: "3515603e2487879a39bc75716f1a2affd027500c64ba50e845cf72cb33219013"
  },
  "linux-x64": {
    file: `node-v${NODE_PIN}-linux-x64.tar.gz`,
    sha256: "855d581f8a4eb1a8117e3426de25fe02770592febcfb31369aee1ffbfee9e8ec"
  },
  "win32-x64": {
    file: `node-v${NODE_PIN}-win-x64.zip`,
    sha256: "6cac9ffbca8f6a47091e4b5c772e0606049c3871cb67d900c0cedde630e545ba"
  },
  // Windows on ARM is a real machine people develop on (Surface, Snapdragon X) and Node
  // publishes a build for it. Leaving it out did not degrade gracefully: the installer threw
  // AFTER the plugin was already installed, telling the user their architecture is
  // unsupported when upstream supports it perfectly well.
  "win32-arm64": {
    file: `node-v${NODE_PIN}-win-arm64.zip`,
    sha256: "31c6799744de8a54601643098040c68c3697e56c94e407d61d0e5fa5f34191d7"
  }
};
function nodeDownloadUrl(artifact) {
  return `https://nodejs.org/dist/v${NODE_PIN}/${artifact.file}`;
}
function nodeArtifactFor(platform2, arch) {
  return NODE_ARTIFACTS[`${platform2}-${arch}`] ?? null;
}
function nodeBinRelativePath(platform2) {
  return platform2 === "win32" ? "node.exe" : "bin/node";
}
var RUNTIME_INTERPRETER = "node";
function canonicalInterpreterNeedsLink(platform2) {
  return platform2 !== "win32";
}

// src/repo-identity.ts
var defaultReadRemote = (cwd) => {
  try {
    const out = execFileSync("git", ["-C", cwd, "config", "--get", "remote.origin.url"], {
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"]
    });
    const trimmed = out.trim();
    return trimmed || null;
  } catch {
    return null;
  }
};
function resolveRepoUrl(input, readRemote = defaultReadRemote) {
  if (!input.cwd) return input.projectDirName;
  const remote = readRemote(input.cwd);
  if (remote) return canonicalizeRepoUrl(remote);
  return input.cwd;
}
function getHostname() {
  return hostname();
}

// src/session-sync.ts
import { readFile as readFile8, writeFile as writeFile5, rm as rm6 } from "fs/promises";
import { basename } from "path";

// src/chunker.ts
var MIN_ASSISTANT_CONTENT_LENGTH = 30;
var WINDOW_SIZE = 3e3;
var WINDOW_OVERLAP = 200;
var USER_WINDOW_SIZE = 25e4;
function windowText(text, size = WINDOW_SIZE, overlap = WINDOW_OVERLAP) {
  if (text.length <= size) return [text];
  const step = size - overlap;
  const windows = [];
  for (let start = 0; start < text.length; start += step) {
    windows.push(text.slice(start, start + size));
    if (start + size >= text.length) break;
  }
  return windows;
}
function chunkTurns(turns, startIndex = 0) {
  const chunks = [];
  let chunkIndex = startIndex;
  let pendingUser = null;
  let assistantParts = [];
  let assistantTimestamp = "";
  function flush() {
    if (pendingUser === null) return;
    const assistant = assistantParts.join("\n");
    if (assistant.trim().length >= MIN_ASSISTANT_CONTENT_LENGTH) {
      for (const userWindow of windowText(pendingUser, USER_WINDOW_SIZE)) {
        for (const window of windowText(assistant)) {
          chunks.push({
            turn_index: chunkIndex,
            user_content: userWindow,
            assistant_content: window,
            timestamp: assistantTimestamp
          });
          chunkIndex++;
        }
      }
    }
    assistantParts = [];
    assistantTimestamp = "";
  }
  for (const turn of turns) {
    if (turn.role === "user") {
      flush();
      pendingUser = turn.content;
    } else if (pendingUser !== null) {
      assistantParts.push(turn.content);
      assistantTimestamp = turn.timestamp;
    }
  }
  flush();
  return chunks;
}

// src/ingest-client.ts
var REQUEST_TIMEOUT_MS = 12e4;
function chunkBytes(c) {
  return Buffer.byteLength(JSON.stringify(c));
}
function buildBatches(chunks) {
  const batches = [];
  let current = [];
  let size = 0;
  for (const c of chunks) {
    const cost = chunkBytes(c);
    if (current.length > 0 && size + cost > INGEST_MAX_BATCH_BYTES) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(c);
    size += cost;
  }
  if (current.length > 0) batches.push(current);
  return batches;
}
async function postBatch(engineUrl, accessToken, meta, chunks, deps) {
  const url = `${engineUrl.replace(/\/+$/, "")}/ingest`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), deps.timeoutMs ?? REQUEST_TIMEOUT_MS);
  let res;
  try {
    res = await deps.fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ ...meta, chunks }),
      signal: controller.signal
    });
  } catch (err) {
    return { kind: "outage", message: err.message };
  } finally {
    clearTimeout(timer);
  }
  if (res.ok) {
    const body = await res.json();
    return { kind: "ok", synced: body.synced, minVersion: body.min_version, reason: body.reason };
  }
  if (res.status === 401) return { kind: "unauthorized" };
  if (res.status === 403) return { kind: "no_tenant" };
  if (res.status === 421) {
    const region = await res.json().then((b) => {
      const r = b.region;
      return typeof r === "string" ? r : null;
    }).catch(() => null);
    return { kind: "misdirected", region };
  }
  if (res.status === 413) {
    return { kind: "outage", message: "ingest body too large (413); engine bodyLimit may be below the client batch budget" };
  }
  if (res.status >= 500) return { kind: "outage", message: `engine error (${res.status})` };
  return { kind: "error", status: res.status, message: `ingest failed (${res.status})` };
}
async function postIngest(engineUrl, accessToken, meta, chunks, deps = { fetch: globalThis.fetch }) {
  let synced = 0;
  let minVersion;
  let reason;
  for (const batch of buildBatches(chunks)) {
    const outcome = await postBatch(engineUrl, accessToken, meta, batch, deps);
    if (outcome.kind !== "ok") return outcome;
    synced += outcome.synced;
    minVersion = outcome.minVersion ?? minVersion;
    reason = outcome.reason ?? reason;
  }
  return { kind: "ok", synced, minVersion, reason };
}

// src/session-sync.ts
var defaultSleep = (ms) => new Promise((r) => setTimeout(r, ms));
function isSessionOver(r) {
  return r.kind === "rejected" && r.message === "invalid_grant";
}
async function refreshUnderLock(auth, used, deps) {
  const lock = await acquireRefreshLock({
    now: deps.now,
    sleep: deps.sleep ?? defaultSleep,
    waitMs: deps.refreshLockWaitMs
  });
  try {
    const current = await readCredentials() ?? used;
    if (current.refresh_token !== used.refresh_token) {
      return { kind: "ok", credentials: current };
    }
    if (!lock) {
      return { kind: "outage", message: "refresh lock busy" };
    }
    const refreshed = await refresh(auth, current.refresh_token, { fetch: deps.fetch, now: deps.now });
    if (refreshed.kind === "ok") await writeCredentials(refreshed.credentials);
    if (isSessionOver(refreshed)) await markRefreshRejected(current.refresh_token, deps.now());
    return refreshed;
  } finally {
    await lock?.release();
  }
}
async function getWatermark(path) {
  try {
    const raw = await readFile8(path, "utf-8");
    const parts = raw.trim().split(":");
    return { line: parseInt(parts[0] ?? "", 10) || 0, nextTurnIndex: parseInt(parts[1] ?? "", 10) || 0 };
  } catch {
    return { line: 0, nextTurnIndex: 0 };
  }
}
async function readLines(path) {
  try {
    return { kind: "read", lines: (await readFile8(path, "utf-8")).split("\n") };
  } catch (err) {
    return err.code === "ENOENT" ? { kind: "absent" } : { kind: "unreadable" };
  }
}
function weight(lines) {
  let total = 0;
  for (const l of lines) total += l.trim().length;
  return total;
}
function withAnsweredPrompt(delta, before) {
  const opens = filterConversationTurns(parseJSONL(delta.join("\n")))[0];
  if (opens?.role !== "assistant") return delta;
  for (let i = before.length - 1; i >= 0; i--) {
    const line = before[i];
    if (filterConversationTurns(parseJSONL(line))[0]?.role === "user") return [line, ...delta];
  }
  return delta;
}
function redactChunks(chunks) {
  return chunks.map((c) => ({
    ...c,
    user_content: redactSecrets(c.user_content),
    assistant_content: redactSecrets(c.assistant_content)
  }));
}
async function syncSession(params) {
  const { sessionPath, repoUrl, hostname: hostname2, engineUrl, auth, deps } = params;
  let credentials = params.credentials;
  const sessionId = basename(sessionPath, ".jsonl");
  const cursor = cursorPath(sessionPath);
  const pending = pendingPath(sessionPath);
  const { line: watermark, nextTurnIndex } = await getWatermark(cursor);
  const source = await readLines(sessionPath);
  const buffer = await readLines(pending);
  if (buffer.kind === "unreadable") {
    return {
      result: { kind: "outage", message: "session buffer could not be read" },
      credentials
    };
  }
  const sourceAbsent = source.kind === "absent";
  const sourceLines = source.kind === "read" ? source.lines : [];
  const sourceLen = sourceLines.length;
  const sourceDelta = watermark < sourceLen ? sourceLines.slice(watermark) : [];
  const pendingLines = buffer.kind === "read" ? buffer.lines : null;
  const promptFile = promptPath(sessionPath);
  const dropBuffer = async () => {
    await rm6(pending, { force: true });
    await rm6(promptFile, { force: true });
  };
  const settleCursor = async (turnIndex) => {
    if (source.kind === "unreadable") return;
    if (source.kind === "absent") await rm6(cursor, { force: true });
    else await writeFile5(cursor, `${sourceLen}:${turnIndex}`);
  };
  const delta = pendingLines && weight(sourceDelta) < weight(pendingLines) ? pendingLines : sourceDelta;
  if (weight(delta) === 0) {
    if (pendingLines) await dropBuffer();
    if (source.kind === "absent" || sourceLen !== watermark) await settleCursor(nextTurnIndex);
    return { result: { kind: "nothing" }, credentials };
  }
  const saved = await readLines(promptFile);
  const before = sourceLen >= watermark ? sourceLines.slice(0, watermark) : saved.kind === "read" ? saved.lines : [];
  const lines = withAnsweredPrompt(delta, before);
  const turns = filterConversationTurns(parseJSONL(lines.join("\n")));
  const chunks = chunkTurns(turns, nextTurnIndex);
  if (chunks.length === 0) {
    if (sourceAbsent) return { result: { kind: "unchunkable" }, credentials };
    if (pendingLines) await dropBuffer();
    await settleCursor(nextTurnIndex);
    return { result: { kind: "nothing" }, credentials };
  }
  await writeFile5(pending, delta.map(redactSecrets).join("\n"));
  if (lines !== delta) await writeFile5(promptFile, redactSecrets(lines[0]));
  else await rm6(promptFile, { force: true });
  const meta = { repo_url: repoUrl, hostname: hostname2, session_id: sessionId };
  const redacted = redactChunks(chunks);
  const send = (accessToken) => postIngest(engineUrl, accessToken, meta, redacted, { fetch: deps.fetch, timeoutMs: deps.timeoutMs });
  let outcome = await send(credentials.access_token);
  if (outcome.kind === "unauthorized") {
    const refreshed = await refreshUnderLock(auth, credentials, deps);
    if (refreshed.kind === "outage") {
      return { result: { kind: "outage", message: refreshed.message }, credentials };
    }
    if (refreshed.kind === "rejected") {
      return {
        result: { kind: "needs_login", definitive: isSessionOver(refreshed), message: refreshed.message },
        credentials
      };
    }
    credentials = refreshed.credentials;
    outcome = await send(credentials.access_token);
  }
  switch (outcome.kind) {
    case "ok":
      if (outcome.reason) {
        return { result: { kind: "capped", reason: outcome.reason }, credentials };
      }
      await dropBuffer();
      await settleCursor(nextTurnIndex + chunks.length);
      return {
        result: { kind: "synced", synced: outcome.synced, minVersion: outcome.minVersion },
        credentials
      };
    case "no_tenant":
      return { result: { kind: "no_tenant" }, credentials };
    case "misdirected":
      return { result: { kind: "misdirected", region: outcome.region }, credentials };
    case "unauthorized":
      return { result: { kind: "outage", message: "still unauthorized after refresh" }, credentials };
    case "outage":
    case "error":
      return { result: { kind: "outage", message: outcome.message }, credentials };
  }
}

// src/sync.ts
function defaultDeps() {
  return { fetch: globalThis.fetch, now: () => Date.now() };
}
function compareVersions(a, b) {
  const pa = a.split(".").map((n) => parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] ?? 0;
    const y = pb[i] ?? 0;
    if (x < y) return -1;
    if (x > y) return 1;
  }
  return 0;
}
async function cwdFromSession(sessionPath) {
  try {
    const raw = await readFile9(sessionPath, "utf-8");
    for (const line of raw.split("\n")) {
      const t = line.trim();
      if (!t) continue;
      try {
        const obj = JSON.parse(t);
        if (typeof obj.cwd === "string" && obj.cwd) return obj.cwd;
      } catch {
      }
    }
  } catch {
  }
  return null;
}
async function fullScanTargets(excluded) {
  const root = claudeProjectsDir();
  let dirs;
  try {
    dirs = await readdir4(root);
  } catch {
    return [];
  }
  const exclude = new Set(excluded);
  const targets = [];
  for (const dir of dirs) {
    if (exclude.has(dir)) continue;
    const projectDir = join6(root, dir);
    let files;
    try {
      files = await readdir4(projectDir);
    } catch {
      continue;
    }
    const sessions = /* @__PURE__ */ new Set();
    for (const f of files) {
      if (f.endsWith(".jsonl")) sessions.add(f);
      else if (f.endsWith(PENDING_SUFFIX)) sessions.add(f.slice(0, -PENDING_SUFFIX.length));
    }
    for (const f of sessions) {
      const sessionPath = join6(projectDir, f);
      const cwd = await cwdFromSession(sessionPath) ?? await cwdFromSession(pendingPath(sessionPath));
      targets.push({ sessionPath, cwd, projectDirName: dir });
    }
  }
  return targets;
}
async function runSync(payload, deps = defaultDeps()) {
  const config = await loadConfig();
  await maintainLog(config.log, deps.now());
  const creds = await readCredentials();
  if (!creds) {
    await appendLog(NOT_LOGGED_IN_LOG);
    return;
  }
  if (!config.engine_url || !config.issuer_url) {
    await appendLog("engine_url / issuer_url are not configured in ~/.granthiaai/config.json.");
    return;
  }
  const targets = payload?.transcript_path ? [
    {
      sessionPath: payload.transcript_path,
      cwd: payload.cwd ?? null,
      projectDirName: basename2(dirname3(payload.transcript_path))
    }
  ] : await fullScanTargets(config.excluded_projects);
  const sessionDeps = { fetch: deps.fetch, now: deps.now, timeoutMs: deps.timeoutMs };
  let credentials = creds;
  let minVersion;
  let sawRefusedRenewal = false;
  let sawSessionOver = false;
  let refusedRenewal;
  let sawNoTenant = false;
  let cappedReason;
  let engineUrl = config.engine_url;
  const noteIfGivenUp = async (sessionPath, now) => {
    if (!await recordFailedAttempt(sessionPath, now, lastSuccessAt)) return;
    await appendLog(
      `[${basename2(sessionPath)}] set aside after failing for ${Math.round(GIVE_UP_AFTER_MS / 864e5)} days. The capture is KEPT and will be retried again as soon as any conversation syncs. Run \`granthiaai purge\` to delete it instead.`
    );
  };
  let reResolved = false;
  let lastSuccessAt = await readLastSuccess();
  const unprocessable = [];
  let firstFailure;
  let stoppedEarly = false;
  for (const t of targets) {
    let lock;
    try {
      lock = await acquireLock(t.sessionPath, deps.now());
    } catch {
      unprocessable.push(basename2(t.sessionPath));
      continue;
    }
    if (!lock) continue;
    try {
      if (isGivenUp(await readAttempts(t.sessionPath), lastSuccessAt)) continue;
      const repoUrl = resolveRepoUrl({ cwd: t.cwd, projectDirName: t.projectDirName });
      const attemptSync = () => syncSession({
        sessionPath: t.sessionPath,
        repoUrl,
        hostname: getHostname(),
        engineUrl,
        auth: { issuerUrl: config.issuer_url, clientId: config.client_id },
        credentials,
        deps: sessionDeps
      });
      let out = await attemptSync();
      if (out.result.kind === "misdirected" && !reResolved) {
        const placement = await fetchPlacement(
          config.control_url,
          out.credentials.access_token,
          { fetch: deps.fetch }
        );
        if (!placement) {
          await appendLog(
            `[${basename2(t.sessionPath)}] sync deferred (kept buffer): this tenant is served by another region, and the control plane could not be reached to find out which.`
          );
          continue;
        }
        reResolved = true;
        if (placement.dataPlaneBaseUrl !== engineUrl) {
          await appendLog(
            `Data plane moved: this tenant is served by ${placement.region}. Switching to ${placement.dataPlaneBaseUrl}.`
          );
          engineUrl = placement.dataPlaneBaseUrl;
          await saveEngineUrl(engineUrl);
          if (await mirrorEngineUrlToClaudeEnv(engineUrl)) {
            await appendLog(
              `Search endpoint updated to ${engineUrl}. Restart Claude Code for search to use it.`
            );
          }
          credentials = out.credentials;
          out = await attemptSync();
        }
      }
      if (out.credentials !== credentials) {
        credentials = out.credentials;
      }
      const r = out.result;
      switch (r.kind) {
        case "synced":
          await appendLog(`[${basename2(t.sessionPath)}] synced ${r.synced} chunk(s).`);
          if (r.minVersion) minVersion = r.minVersion;
          await recordSuccess(deps.now());
          lastSuccessAt = deps.now();
          await clearAttempts(t.sessionPath);
          break;
        case "no_tenant":
          sawNoTenant = true;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "capped":
          cappedReason = r.reason;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "needs_login":
          sawRefusedRenewal = true;
          if (r.definitive) sawSessionOver = true;
          else refusedRenewal ??= r.message;
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "outage":
          await appendLog(`[${basename2(t.sessionPath)}] sync deferred (kept buffer): ${r.message}`);
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "misdirected":
          await appendLog(
            `[${basename2(t.sessionPath)}] sync deferred (kept buffer): the control plane says this tenant is served here, but the data plane says it is served by${r.region ? ` the ${r.region} region` : " another region"}. They disagree, so no endpoint will work until that is resolved - this is a platform issue, not a login problem.`
          );
          await noteIfGivenUp(t.sessionPath, deps.now());
          break;
        case "nothing":
          await clearAttempts(t.sessionPath);
          break;
        case "unchunkable":
          await appendLog(
            `[${basename2(t.sessionPath)}] its transcript is gone and the captured buffer holds no complete exchange to send, so nothing can be delivered. The capture is KEPT and set aside - run \`granthiaai purge\` to delete it.`
          );
          await giveUpNow(t.sessionPath, deps.now());
          break;
      }
    } catch (err) {
      unprocessable.push(basename2(t.sessionPath));
      firstFailure ??= err instanceof Error ? err.message : String(err);
      stoppedEarly = true;
    } finally {
      try {
        await lock.release();
      } catch {
      }
    }
    if (stoppedEarly) break;
    if (sawRefusedRenewal) break;
  }
  if (minVersion && compareVersions(CLIENT_VERSION, minVersion) < 0) {
    await appendLog(
      `A newer Granthia client is required (have ${CLIENT_VERSION}, need ${minVersion}). Update the plugin via /plugin.`
    );
  }
  if (unprocessable.length > 0) {
    const reason = firstFailure ? ` The first error was: ${firstFailure}.` : "";
    const stopped = stoppedEarly ? " The scan stopped there rather than moving on, because work that fails partway may already have renewed the sign-in, and reusing a renewed credential would end the session. The remaining conversations are untouched and are tried on the next run." : "";
    await appendLog(
      `${unprocessable.length} conversation(s) could not be completed this run (first: ${unprocessable[0]}) - a project folder is missing or unwritable, or the disk is full.${reason} They are NOT counted as failures, so nothing is set aside; clear the cause and they sync on the next run.${stopped}`
    );
  }
  if (sawNoTenant) {
    await appendLog("No active tenant yet - data is buffered and will sync once onboarding completes.");
  }
  if (cappedReason === "storage_cap") {
    await appendLog("Storage limit reached - data is buffered and will sync once you free space or upgrade your plan.");
  } else if (cappedReason === "storage_limit") {
    await appendLog(
      "Maximum storage size reached - data is buffered. Raise your maximum storage size in the Granthia dashboard, or delete data, to resume ingest."
    );
  } else if (cappedReason === "suspended") {
    await appendLog("Workspace suspended - data is buffered and will sync once the workspace is reactivated.");
  } else if (cappedReason === "migrating") {
    await appendLog(
      "Your data is being moved to another region - ingest is paused. Nothing is lost: it is buffered and will sync automatically once the move completes."
    );
  }
  if (sawSessionOver) {
    await appendLog(SESSION_EXPIRED_LOG);
  } else if (refusedRenewal) {
    await appendLog(`Sign-in could not be renewed (${refusedRenewal}) - captures are kept and will be retried.`);
  }
}

// src/scheduled-scan.ts
import { mkdir as mkdir7, readFile as readFile10, writeFile as writeFile6 } from "fs/promises";
var FULL_SCAN_INTERVAL_MS = 6 * 60 * 60 * 1e3;
function defaultScheduledScanDeps() {
  return {
    now: () => Date.now(),
    runSync: (payload) => runSync(payload),
    hasCredentials: async () => await readCredentials() !== null
  };
}
async function readLastScan() {
  try {
    const data = JSON.parse(await readFile10(lastFullScanPath(), "utf-8"));
    return typeof data.at === "number" ? data.at : null;
  } catch {
    return null;
  }
}
async function runScheduledScan(deps = defaultScheduledScanDeps()) {
  try {
    if (!await deps.hasCredentials()) return;
    const now = deps.now();
    const last = await readLastScan();
    if (last !== null && now >= last && now - last < FULL_SCAN_INTERVAL_MS) return;
    const lock = await acquireFullScanLock(now);
    if (!lock) return;
    try {
      await mkdir7(granthiaaiDir(), { recursive: true });
      await writeFile6(lastFullScanPath(), JSON.stringify({ at: now }), "utf-8");
      await deps.runSync(null);
    } finally {
      await lock.release();
    }
  } catch {
  }
}

// src/runtime.ts
import { createHash as createHash2 } from "crypto";
import { copyFile, mkdir as mkdir8, readdir as readdir5, readFile as readFile11, rename as rename3, rm as rm7, stat as stat5, symlink, writeFile as writeFile7 } from "fs/promises";
import { execFile } from "child_process";
import { homedir as homedir3 } from "os";
import { join as join7 } from "path";
import { promisify } from "util";
var exec = promisify(execFile);
var RETRY_AFTER_MS = 6 * 60 * 60 * 1e3;
var LOCK_STALE_MS = 10 * 60 * 1e3;
function dataDir() {
  return join7(homedir3(), ".claude", "plugins", "data", PLUGIN_DATA_DIR_NAME);
}
function runtimeDir() {
  return join7(dataDir(), RUNTIME_DIR_NAME);
}
function runtimeNodePath(platform2 = process.platform) {
  return join7(runtimeDir(), nodeBinRelativePath(platform2));
}
function canonicalNodePath() {
  return join7(runtimeDir(), RUNTIME_INTERPRETER);
}
async function ensureCanonicalName(root, platform2) {
  if (!canonicalInterpreterNeedsLink(platform2)) return;
  const canonical = join7(root, RUNTIME_INTERPRETER);
  const real = join7(root, nodeBinRelativePath(platform2));
  const staged = `${canonical}.tmp-${process.pid}`;
  await rm7(staged, { force: true }).catch(() => {
  });
  try {
    await symlink(nodeBinRelativePath(platform2), staged);
  } catch {
    await copyFile(real, staged);
  }
  try {
    await rename3(staged, canonical);
  } catch (err) {
    await rm7(staged, { force: true }).catch(() => {
    });
    throw err;
  }
}
function failureMarkerPath() {
  return join7(dataDir(), "runtime-install-failure.json");
}
async function readFailure() {
  try {
    const raw = JSON.parse(await readFile11(failureMarkerPath(), "utf-8"));
    if (typeof raw.at !== "number") return null;
    if (raw.pin !== NODE_PIN) return null;
    return { at: raw.at, reason: String(raw.reason ?? ""), permanent: raw.permanent === true, pin: raw.pin };
  } catch {
    return null;
  }
}
async function recordFailure(reason, now, permanent = false) {
  try {
    await mkdir8(dataDir(), { recursive: true });
    await writeFile7(failureMarkerPath(), JSON.stringify({ at: now, reason, permanent, pin: NODE_PIN }), "utf-8");
  } catch {
  }
}
async function isRuntimeInstalled() {
  try {
    const { stdout } = await exec(canonicalNodePath(), ["-v"], { timeout: 1e4 });
    return stdout.trim() === `v${NODE_PIN}`;
  } catch {
    return false;
  }
}
async function defaultExtract(archivePath, intoDir) {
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
    for (const name of await readdir5(dir)) {
      const m = pattern.exec(name);
      if (!m) continue;
      const pid = Number(m[1]);
      if (pid === process.pid) continue;
      try {
        process.kill(pid, 0);
        continue;
      } catch {
      }
      await rm7(join7(dir, name), { recursive: true, force: true });
    }
  } catch {
  }
}
async function acquireLock2(dir, now) {
  const lock = join7(dir, ".provision-lock");
  try {
    await mkdir8(dir, { recursive: true });
    await mkdir8(lock);
  } catch {
    try {
      const age = now - (await stat5(lock)).mtimeMs;
      if (age < LOCK_STALE_MS) return null;
      await rm7(lock, { recursive: true, force: true });
      await mkdir8(lock);
    } catch {
      return null;
    }
  }
  return async () => {
    await rm7(lock, { recursive: true, force: true }).catch(() => {
    });
  };
}
async function provisionRuntime(deps = {}) {
  const platform2 = deps.platform ?? process.platform;
  const arch = deps.arch ?? process.arch;
  const fetchFn = deps.fetch ?? globalThis.fetch;
  const extract = deps.extract ?? defaultExtract;
  const now = deps.now ?? Date.now;
  const staging = join7(dataDir(), `.staging-${process.pid}`);
  try {
    await sweepAbandoned(dataDir());
    await sweepAbandoned(runtimeDir(), /^node\.tmp-(\d+)$/);
    if (await isRuntimeInstalled()) {
      await rm7(failureMarkerPath(), { force: true });
      return { ok: true, alreadyInstalled: true };
    }
    try {
      const { stdout } = await exec(runtimeNodePath(platform2), ["-v"], { timeout: 1e4 });
      if (stdout.trim() === `v${NODE_PIN}`) {
        await ensureCanonicalName(runtimeDir(), platform2);
        if (await isRuntimeInstalled()) {
          await rm7(failureMarkerPath(), { force: true });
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
    const artifact = deps.artifact ?? nodeArtifactFor(platform2, arch);
    if (!artifact) {
      const reason = `no pinned runtime for ${platform2}-${arch}`;
      await recordFailure(reason, now(), true);
      return { ok: false, reason };
    }
    const release = await acquireLock2(dataDir(), now());
    if (!release) return { ok: false, skipped: true, reason: "another session is installing the runtime" };
    try {
      const res = await fetchFn(nodeDownloadUrl(artifact));
      if (!res.ok) {
        const reason = `download failed (${res.status})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      const bytes = Buffer.from(await res.arrayBuffer());
      const actual = createHash2("sha256").update(bytes).digest("hex");
      if (actual !== artifact.sha256) {
        const reason = `checksum mismatch (expected ${artifact.sha256}, got ${actual})`;
        await recordFailure(reason, now());
        return { ok: false, reason };
      }
      try {
        await rm7(staging, { recursive: true, force: true });
        await mkdir8(staging, { recursive: true });
        const archivePath = join7(staging, artifact.file);
        await writeFile7(archivePath, bytes);
        await extract(archivePath, staging);
        const unpackedName = artifact.file.replace(/\.(tar\.gz|zip)$/, "");
        await ensureCanonicalName(join7(staging, unpackedName), platform2);
        const target = runtimeDir();
        const retired = `${target}.old-${process.pid}`;
        await rm7(retired, { recursive: true, force: true });
        let hadPrevious = false;
        try {
          await rename3(target, retired);
          hadPrevious = true;
        } catch {
        }
        try {
          await rename3(join7(staging, unpackedName), target);
        } catch (err) {
          if (hadPrevious) await rename3(retired, target).catch(() => {
          });
          throw err;
        }
        await rm7(retired, { recursive: true, force: true });
        await rm7(failureMarkerPath(), { force: true });
        return { ok: true };
      } finally {
        await rm7(staging, { recursive: true, force: true });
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

// src/auth-header.ts
var REFRESH_MARGIN_MS = 6e4;
var LOCK_WAIT_MS = 2e3;
var REQUEST_TIMEOUT_MS2 = 2e3;
function sameOrigin(serverUrl, engineUrl) {
  try {
    return new URL(serverUrl).origin === new URL(engineUrl).origin;
  } catch {
    return false;
  }
}
async function authHeader(serverUrl, deps) {
  if (!serverUrl) return {};
  const config = await loadConfig();
  if (!sameOrigin(serverUrl, config.engine_url)) return {};
  const creds = await readCredentials();
  if (creds === null || creds.refresh_rejected_at !== void 0) return {};
  if (creds.expires_at - deps.now() > REFRESH_MARGIN_MS) {
    return { Authorization: `Bearer ${creds.access_token}` };
  }
  const refreshed = await refreshUnderLock(
    { issuerUrl: config.issuer_url, clientId: config.client_id },
    creds,
    { ...deps, refreshLockWaitMs: LOCK_WAIT_MS }
  );
  if (refreshed.kind !== "ok") return {};
  return { Authorization: `Bearer ${refreshed.credentials.access_token}` };
}
async function authHeaderCommand() {
  let headers = {};
  try {
    headers = await authHeader(process.env.CLAUDE_CODE_MCP_SERVER_URL, {
      fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS2) }),
      now: () => Date.now()
    });
  } catch {
    headers = {};
  }
  process.stdout.write(`${JSON.stringify(headers)}
`);
}

// src/index.ts
var USAGE = `Granthia CLI

Usage:
  granthiaai login    Authorize background sync (opens the browser; --headless for device flow)
  granthiaai logout   Remove cached credentials
  granthiaai status   Show login state, engine URL, and last sync
  granthiaai sync     Sync sessions (Stop hook = targeted; manual = full scan)
  granthiaai purge    Delete captures that were set aside as undeliverable`;
async function readHookPayload() {
  if (process.stdin.isTTY) return null;
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf-8").trim();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
async function main() {
  const command = process.argv[2];
  switch (command) {
    case "login":
      await loginCommand({ headless: process.argv.includes("--headless") });
      return;
    // Not in USAGE: it is a hook-driven migration step, not something to run by hand. It
    // puts the pinned runtime in place on installs that already work on a system node, so
    // that when the hooks are switched to it those installs do not update into a broken
    // state - auto-update is on by design (hooks/enable-autoupdate.mjs), so they would
    // otherwise be carried across through no action of their own.
    case "provision-runtime": {
      await provisionRuntime();
      return;
    }
    // Not in USAGE: the synchronous SessionStart hook that warns a signed-out machine (GIA-67).
    // It owns its output contract and swallows its own failures, so it can never be the reason a
    // session start shows a hook error.
    case "session-notice":
      await sessionNoticeCommand();
      return;
    // Not in USAGE: Claude Code runs it as the plugin MCP server's headersHelper so search
    // reuses this CLI's sign-in. It always prints a JSON object and never fails (auth-header.ts).
    case "auth-header":
      await authHeaderCommand();
      return;
    case "logout":
      await logoutCommand();
      return;
    case "status":
      await statusCommand();
      return;
    case "purge":
      await purgeCommand();
      return;
    case "sync": {
      if (process.argv.includes("--scheduled")) {
        await runScheduledScan();
        return;
      }
      try {
        await runSync(await readHookPayload());
      } catch (err) {
        await appendLog(`sync error: ${err.message}`);
      }
      return;
    }
    default:
      console.log(USAGE);
      return;
  }
}
main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
