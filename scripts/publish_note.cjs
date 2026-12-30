'use strict';
// Publish only the homepage and approved videos, cloning each site's live baseline.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const [action, site, dir, suppliedDigest] = process.argv.slice(2);
assert(['plan', 'apply', 'restore'].includes(action));
assert(['crowdcue-dev', 'crowdcue-775b5'].includes(site));
assert.equal(dir, '/private/tmp/stelli-web-motion/note/' + site);
const root = path.resolve(__dirname, '..');
const git = args => cp.execFileSync('git', args, {cwd: root, maxBuffer: 64*1024*1024});
const sha = git(['rev-parse', 'HEAD']).toString().trim();
assert(fs.readFileSync(__filename).equals(git(['show', sha + ':scripts/publish_note.cjs'])));
const names = site === 'crowdcue-775b5' ? ['index.html'] : ['index.html', 'assets/demos/meet-stelli-v3-502df433.mp4', 'assets/demos/meet-stelli-v3-502df433.webp', 'assets/demos/synchronized-playback-v3-c48a206c.mp4', 'assets/demos/synchronized-playback-v3-c48a206c.webp', 'assets/demos/co-hosts-v3-2bfc89b2.mp4', 'assets/demos/co-hosts-v3-2bfc89b2.webp', 'assets/demos/clip-library-v3-05bdff20.mp4', 'assets/demos/clip-library-v3-05bdff20.webp', 'assets/demos/discover-v3-548077c2.mp4', 'assets/demos/discover-v3-548077c2.webp', 'assets/demos/shared-photo-gallery-v3-e0cf069c.mp4', 'assets/demos/shared-photo-gallery-v3-e0cf069c.webp', 'assets/demos/web-guests-v3-405cb3a4.mp4', 'assets/demos/web-guests-v3-405cb3a4.webp'];
const files = Object.fromEntries(names.map(n => {
  const b = fs.readFileSync(path.join(root, n));
  assert(b.equals(git(['show', sha + ':' + n])), 'Uncommitted page: ' + n);
  return ['/' + n, b];
}));
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const canonical = v => JSON.stringify(v && typeof v === 'object' ?
  (Array.isArray(v) ? v.map(x => JSON.parse(canonical(x))) : Object.fromEntries(Object.keys(v).sort().map(k => [k, JSON.parse(canonical(v[k]))]))) : v);
fs.mkdirSync(dir, {recursive: true, mode: 0o700});
const save = (n, v) => fs.writeFileSync(path.join(dir, n), JSON.stringify(v, null, 2) + '\n', {mode: 0o600});
const read = n => JSON.parse(fs.readFileSync(path.join(dir, n)));
(async () => {
  const auth = require('/opt/homebrew/lib/node_modules/firebase-tools/lib/auth');
  const account = auth.getGlobalDefaultAccount();
  const token = (await auth.getAccessToken(account.tokens.refresh_token, ['https://www.googleapis.com/auth/cloud-platform', 'https://www.googleapis.com/auth/firebase'])).access_token;
  let ownedOperation;
  const api = async (route, method = 'GET', body) => {
    assert(route.startsWith('sites/' + site + '/') || route === ownedOperation);
    const r = await fetch('https://firebasehosting.googleapis.com/v1beta1/' + route, {
      method, headers: {Authorization: 'Bearer ' + token, ...(body ? {'Content-Type': 'application/json'} : {})},
      body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(90000)
    });
    if (!r.ok) throw Error('Hosting HTTP ' + r.status + ' for ' + route);
    return r.json();
  };
  const latest = async () => (await api('sites/' + site + '/releases?pageSize=1')).releases[0];
  const current = await latest();
  if (action === 'plan') {
    assert(!fs.existsSync(path.join(dir, 'plan.json')), 'Plan already exists');
    if (site === 'crowdcue-775b5') {
      const proof = JSON.parse(fs.readFileSync(path.join(path.dirname(dir), 'dev-verified.json')));
      assert(proof.passed && proof.sourceSha === sha, 'Exact DEV verification required');
    }
    if (site === 'crowdcue-775b5') assert.equal(current.version.name,'sites/crowdcue-775b5/versions/8d6ea507b189bf1e');
    const version = await api(current.version.name);
    const inventory = await api(version.name + '/files?pageSize=1000');
    assert(!inventory.nextPageToken);
    for (const n of ["/index.html","/contact.html"]) assert(inventory.files.some(x => x.path === n), 'Missing baseline page: ' + n);
    const newCount = Object.keys(files).filter(n => !inventory.files.some(x => x.path === n)).length;
    save('before-release.json', current); save('before-version.json', version); save('before-files.json', inventory);
    const changes = Object.fromEntries(Object.entries(files).map(([n, b]) => [n, {sha256: hash(b), gzipSha256: hash(zlib.gzipSync(b, {level: 9}))}]));
    const plan = {site, sourceSha: sha, baselineVersion: version.name, baselineConfigSha256: hash(canonical(version.config)), fileCount: inventory.files.length, newCount, createdAt: Date.now(), changes};
    const digest = hash(canonical(plan)); save('plan.json', {...plan, digest});
    console.log(JSON.stringify({...plan, digest})); return;
  }
  const {digest, ...plan} = read('plan.json');
  assert.equal(hash(canonical(plan)), digest);
  if (action === 'restore') {
    assert.equal(current.version.name, read('release.json').version.name);
    const restored = await api('sites/' + site + '/releases?versionName=' + encodeURIComponent(plan.baselineVersion), 'POST', {message: 'Restore preserved baseline after website publication'});
    save('restored.json', restored); assert.equal((await latest()).version.name, plan.baselineVersion); return;
  }
  assert.equal(suppliedDigest, digest); assert.equal(sha, plan.sourceSha);
  assert(Date.now() - plan.createdAt < 900000); assert.equal(current.version.name, plan.baselineVersion);
  assert(!fs.existsSync(path.join(dir, 'release.json')));
  for (const [n, b] of Object.entries(files)) assert.equal(hash(b), plan.changes[n].sha256);
  const exclusions = Object.keys(files).map(name => '^' + name.replaceAll('.', '\\.') + '$');
  let op = await api('sites/' + site + '/versions:clone', 'POST', {sourceVersion: plan.baselineVersion, finalize: false, exclude: {regexes: exclusions}});
  assert(/^projects\/[0-9]+\/operations\/[A-Za-z0-9_=-]+$/.test(op.name)); ownedOperation = op.name;
  save('clone-operation.json', op); const until = Date.now() + 120000;
  while (!op.done) {assert(Date.now() < until); await new Promise(r => setTimeout(r, 1000)); op = await api(ownedOperation);}
  assert(!op.error); const versionName = op.response.name;
  assert(versionName.startsWith('sites/' + site + '/versions/'));
  const mapping = Object.fromEntries(Object.entries(plan.changes).map(([n, v]) => [n, v.gzipSha256]));
  const populate = await api(versionName + ':populateFiles', 'POST', {files: mapping});
  for (const needed of populate.uploadRequiredHashes || []) {
    const entry = Object.entries(files).find(([n]) => plan.changes[n].gzipSha256 === needed); assert(entry);
    const url = new URL(populate.uploadUrl + '/' + needed);
    assert.equal(url.hostname, 'upload-firebasehosting.googleapis.com'); assert(url.pathname.includes('/sites/' + site + '/versions/'));
    const r = await fetch(url, {method: 'POST', headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/octet-stream'}, body: zlib.gzipSync(entry[1], {level: 9}), signal: AbortSignal.timeout(90000)});
    assert(r.ok); await r.arrayBuffer();
  }
  await api(versionName + '?updateMask=status', 'PATCH', {status: 'FINALIZED'});
  const final = await api(versionName), finalFiles = await api(versionName + '/files?pageSize=1000');
  assert(!finalFiles.nextPageToken); assert.equal(finalFiles.files.length, plan.fileCount + plan.newCount);
  const old = new Map(read('before-files.json').files.map(x => [x.path, x.hash]));
  for (const f of finalFiles.files) assert.equal(f.hash, plan.changes[f.path]?.gzipSha256 || old.get(f.path), 'Unexpected changed file: ' + f.path);
  assert.equal(hash(canonical(final.config)), plan.baselineConfigSha256);
  save('final-version.json', final); save('final-files.json', finalFiles);
  assert.equal((await latest()).version.name, plan.baselineVersion);
  const release = await api('sites/' + site + '/releases?versionName=' + encodeURIComponent(versionName), 'POST', {message: 'Remove shared video player note ' + sha});
  save('release.json', release); assert.equal((await latest()).version.name, versionName);
  const result = {site, sourceSha: sha, version: versionName, changedPaths: Object.keys(files), preservedFiles: plan.fileCount + plan.newCount - names.length, configurationUnchanged: true};
  save('result.json', result); console.log(JSON.stringify(result));
})().catch(e => {console.error(e.message); process.exitCode = 1;});
