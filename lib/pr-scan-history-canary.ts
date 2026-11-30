/** Branch-only canary for the PR scanner history-read and result-save path. */
export function formatPrScanCanaryLabel(pullNumber: number): string {
  if (!Number.isSafeInteger(pullNumber) || pullNumber <= 0) {
    throw new Error("A positive pull request number is required.");
  }
  return `Security scan preview for PR #${pullNumber}`;
}
