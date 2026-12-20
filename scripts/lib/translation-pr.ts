/** Read-only polling. Return control to the agent for fixes, re-review and merge. */
import { execFileSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const repository = 'kyama0/gitlab-handbook-ja';
const gh = (...args: string[]) => execFileSync('gh', args, { encoding: 'utf8', timeout: 60_000 }).trim();

interface PullRequest {
  state: string;
  isDraft: boolean;
  baseRefName: string;
  headRefOid: string;
  mergeable: string;
  mergeStateStatus: string;
  statusCheckRollup: { status?: string; conclusion?: string; state?: string }[];
}

export function reviewStatus(pr: PullRequest, approved: boolean, unresolved: number) {
  if (pr.state !== 'OPEN' || pr.baseRefName !== 'main' || pr.isDraft) return 'stop';
  if (pr.mergeable === 'CONFLICTING') return 'conflict';
  const checks = pr.statusCheckRollup.map(c => c.state ?? (c.status === 'COMPLETED' ? c.conclusion : 'PENDING'));
  if (checks.some(c => c && !['SUCCESS', 'SKIPPED', 'NEUTRAL', 'PENDING', 'EXPECTED'].includes(c))) return 'ci';
  if (unresolved > 0) return 'review';
  if (approved && unresolved === 0 && checks.includes('SUCCESS') &&
      checks.every(c => c && ['SUCCESS', 'SKIPPED', 'NEUTRAL'].includes(c)) &&
      pr.mergeable === 'MERGEABLE' && pr.mergeStateStatus === 'CLEAN') return 'ready';
  return 'wait';
}

function inspect(number: string) {
  const pr: PullRequest = JSON.parse(gh('pr', 'view', number, '--repo', repository, '--json',
    'state,isDraft,baseRefName,headRefOid,mergeable,mergeStateStatus,statusCheckRollup'));
  const thumbs = gh('api', '--paginate', `repos/${repository}/issues/${number}/reactions`,
    '--jq', '.[] | select(.content == "+1") | [.user.login, .created_at] | @tsv');
  const query = `query($endCursor:String) {
    repository(owner:"kyama0", name:"gitlab-handbook-ja") {
      pullRequest(number:${number}) {
        headRefOid
        commits(last:1) { nodes { commit { committedDate } } }
        reviewThreads(first:100, after:$endCursor) {
          nodes { isResolved }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }`;
  const results = gh('api', 'graphql', '--paginate', '-f', 'query=' + query,
    '--jq', '.data.repository.pullRequest | [.headRefOid, .commits.nodes[0].commit.committedDate, ([.reviewThreads.nodes[] | select(.isResolved != true)] | length)] | @tsv');
  let unresolved = 0;
  let approved = false;
  for (const result of results.split('\n')) {
    const [head, committed, count] = result.split('\t');
    if (!head || head !== pr.headRefOid || !/^\d+$/.test(count)) throw new Error('PR の最新状態を再取得してください');
    approved = hasApproval(thumbs, committed);
    unresolved += Number(count);
  }
  return { action: reviewStatus(pr, approved, unresolved), head: pr.headRefOid, approved, unresolved,
    mergeState: pr.mergeStateStatus, checks: pr.statusCheckRollup.map(c => c.conclusion || c.status || c.state) };
}

export function hasApproval(thumbs: string, committed: string) {
  return thumbs.split('\n').some(line => {
    const [name, created] = line.split('\t');
    return /^chatgpt-codex-connector(?:\[bot\])?$/.test(name) && Date.parse(created) >= Date.parse(committed);
  });
}

export async function watchPR(number: string, watch: boolean) {
  if (!/^[1-9]\d*$/.test(number)) throw new Error('PR 番号が必要です');
  let last = '';
  let since = Date.now();
  for (;;) {
    const result = inspect(number);
    const report = JSON.stringify(result);
    if (last !== report) {
      console.log(report);
      last = report;
      since = Date.now();
    }
    if (!watch || result.action !== 'wait') return;
    if (Date.now() - since >= 30 * 60_000) {
      console.log('30 分間変化なし。レビューと CI を確認してください');
      return;
    }
    await sleep(180_000);
  }
}
