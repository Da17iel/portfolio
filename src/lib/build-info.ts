import { execSync } from 'node:child_process';

const REPO_URL = 'https://github.com/Da17iel/portfolio';

// Evaluated once per build, so every page shows the same commit and date.
function currentCommit(): string | undefined {
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    // No git available (e.g. building from a tarball): fall back to the CI variable.
    return process.env.GITHUB_SHA;
  }
}

const commit = currentCommit();
const builtAt = new Date();

export const buildInfo = {
  commit: commit?.slice(0, 7) ?? 'unknown',
  commitUrl: commit ? `${REPO_URL}/tree/${commit}` : undefined,
  builtAt,
  builtAtLabel: builtAt.toLocaleDateString('de-CH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Europe/Zurich',
  }),
};
