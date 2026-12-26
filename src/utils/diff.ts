export interface DiffLine {
  type: 'equal' | 'add' | 'remove';
  oldLineNumber: number | null;
  newLineNumber: number | null;
  content: string;
}

export interface DiffStats {
  additions: number;
  deletions: number;
  unchanged: number;
}

/**
 * Computes a line-by-line unified diff using Longest Common Subsequence (LCS).
 */
export function computeLineDiff(originalText: string, modifiedText: string): {
  lines: DiffLine[];
  stats: DiffStats;
} {
  const a = originalText.replace(/\r\n/g, '\n').split('\n');
  const b = modifiedText.replace(/\r\n/g, '\n').split('\n');

  const n = a.length;
  const m = b.length;

  // Build DP table for LCS
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let additions = 0;
  let deletions = 0;
  let unchanged = 0;

  while (i < n && j < m) {
    if (a[i] === b[j]) {
      lines.push({
        type: 'equal',
        oldLineNumber: i + 1,
        newLineNumber: j + 1,
        content: a[i],
      });
      unchanged++;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({
        type: 'remove',
        oldLineNumber: i + 1,
        newLineNumber: null,
        content: a[i],
      });
      deletions++;
      i++;
    } else {
      lines.push({
        type: 'add',
        oldLineNumber: null,
        newLineNumber: j + 1,
        content: b[j],
      });
      additions++;
      j++;
    }
  }

  while (i < n) {
    lines.push({
      type: 'remove',
      oldLineNumber: i + 1,
      newLineNumber: null,
      content: a[i],
    });
    deletions++;
    i++;
  }

  while (j < m) {
    lines.push({
      type: 'add',
      oldLineNumber: null,
      newLineNumber: j + 1,
      content: b[j],
    });
    additions++;
    j++;
  }

  return {
    lines,
    stats: { additions, deletions, unchanged },
  };
}
