/** Read local Codex usage events. Never persist prompts, responses or tool output. */
import { createReadStream, globSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { basename, join } from 'node:path';

export interface Tokens {
  input: number;
  cached: number;
  output: number;
  reasoning: number;
  total: number;
}

export interface Breakdown extends Tokens {
  role: string;
  model: string;
  responses: number;
}

export interface Run {
  thread: string;
  turn: string;
  started: string;
  baseline: boolean;
  kind: 'batch' | 'handoff' | 'noop' | 'unknown';
  pr?: number;
  updated: number;
  created: number;
  complete: boolean;
  state: 'pending' | 'final' | 'partial';
  breakdown: Breakdown[];
}

const empty = (): Tokens => ({ input: 0, cached: 0, output: 0, reasoning: 0, total: 0 });

function add(to: Tokens, from: Tokens) {
  to.input += from.input;
  to.cached += from.cached;
  to.output += from.output;
  to.reasoning += from.reasoning;
  to.total += from.total;
}

export function total(rows: Breakdown[]) {
  const result = empty();
  for (const row of rows) add(result, row);
  return result;
}

function tokens(usage: Record<string, number>): Tokens {
  const result = {
    input: usage.input_tokens, cached: usage.cached_input_tokens, output: usage.output_tokens,
    reasoning: usage.reasoning_output_tokens, total: usage.total_tokens,
  };
  if (Object.values(result).some(n => !Number.isSafeInteger(n) || n < 0) ||
      result.cached > result.input || result.reasoning > result.output ||
      result.total !== result.input + result.output) throw new Error('Codex の使用量の形式を確認してください');
  return result;
}

// Each worktree and resumed PR clone can have a different cwd. Only follow
// child threads of the selected parent and events attributed to its exact turn.
async function* events(file: string, headerOnly = false) {
  const input = createReadStream(file);
  const lines = createInterface({ input, crlfDelay: Infinity });
  try {
    for await (const line of lines) {
      if (!line.trim()) continue;
      // Other active sessions can still be writing the first line. They
      // cannot be a child without a complete thread_spawn header.
      if (headerOnly && (!line.includes('"thread_spawn"') || !line.trimEnd().endsWith('}'))) return;
      const event = JSON.parse(line);
      yield event;
      if (headerOnly) return;
    }
  } finally {
    lines.close();
    input.destroy();
  }
}

export function rollouts(home: string) {
  return globSync(['sessions/**/rollout-*.jsonl', 'archived_sessions/rollout-*.jsonl'], { cwd: home })
    .map(file => join(home, file));
}

function parentFile(files: string[], thread: string) {
  const file = files.find(f => basename(f).endsWith(`-${thread}.jsonl`));
  if (!file) throw new Error('親の Codex セッションが見つかりません');
  return file;
}

export async function identify(files: string[], thread: string, historicalTurn?: string) {
  const file = parentFile(files, thread);
  let started = '';
  let turn = '';
  for await (const { type, payload, timestamp } of events(file)) {
    if (type === 'session_meta' && (payload.id !== thread || payload.source?.subagent)) {
      throw new Error('親エージェントから実行してください');
    }
    if (type !== 'event_msg') continue;
    if (payload.type === 'task_started' && (!historicalTurn || payload.turn_id === historicalTurn)) {
      started = timestamp;
      turn = payload.turn_id;
    }
    if (!historicalTurn && ['task_complete', 'turn_aborted'].includes(payload.type) && payload.turn_id === turn) turn = '';
  }
  if (!/^[a-f0-9-]{36}$/.test(turn) || !Number.isFinite(Date.parse(started))) {
    throw new Error('対象の Codex ターンが見つかりません');
  }
  return { thread, turn, started };
}

export async function measure(files: string[], run: Run): Promise<Run> {
  const root = parentFile(files, run.thread);
  const byModel = new Map<string, Breakdown>();
  const responses = new Set<string>();
  const seenAgents = new Set<string>();
  const expected = new Set<string>();
  const threads = new Set([run.thread]);
  const cumulative = new Map<string, { sum: number; last: number }>();
  let finished = false;
  let active = false;
  let aborted = false;

  async function readThread(file: string, id: string, role: string, path?: string) {
    for await (const { type, payload } of events(file)) {
      if (file === root) {
        if (type === 'event_msg' && payload.turn_id === run.turn) {
          if (payload.type === 'task_started') active = true;
          if (payload.type === 'task_complete') { finished = true; active = false; }
          if (payload.type === 'turn_aborted') { aborted = true; active = false; }
        }
        if (active && type === 'response_item' && payload.type === 'agent_message') expected.add(payload.author);
      }
      // token_count is a cumulative event reflecting these same responses.
      if (type !== 'token_usage_record' || payload.root_turn_id !== run.turn || payload.thread_id !== id) continue;
      if (!payload.response_id || !payload.turn_id || !payload.model) throw new Error('使用量の識別情報がありません');
      if (responses.has(payload.response_id)) continue;
      responses.add(payload.response_id);
      if (path) seenAgents.add(path);
      const usage = tokens(payload.usage);
      const key = JSON.stringify([role, payload.model]);
      const row = byModel.get(key) ?? { ...empty(), role, model: payload.model, responses: 0 };
      add(row, usage);
      row.responses++;
      byModel.set(key, row);
      const sum = (cumulative.get(payload.turn_id)?.sum ?? 0) + usage.total;
      cumulative.set(payload.turn_id, { sum, last: payload.turn_token_usage?.total_tokens });
    }
  }

  await readThread(root, run.thread, 'parent');
  // Read only the first line of unrelated rollouts. A subagent may have
  // started on an earlier turn and been reused, including across midnight.
  const candidates = [];
  const firstDay = basename(root).split('T')[0];
  for (const file of files) {
    if (file === root || basename(file) < firstDay) continue;
    for await (const { type, payload } of events(file, true)) {
      const spawn = type === 'session_meta' && payload.source?.subagent?.thread_spawn;
      if (spawn) candidates.push({ file, id: payload.id, parent: spawn.parent_thread_id,
        role: payload.agent_role ?? spawn.agent_role ?? 'other', path: payload.agent_path ?? spawn.agent_path });
    }
  }
  for (const parent of threads) {
    for (const child of candidates) {
      if (child.parent !== parent || threads.has(child.id)) continue;
      threads.add(child.id);
      await readThread(child.file, child.id, child.role, child.path);
    }
  }
  const breakdown = [...byModel.values()];
  const missing = !breakdown.some(row => row.role === 'parent') ||
    [...expected].some(path => !seenAgents.has(path)) ||
    [...cumulative.values()].some(({ sum, last }) => sum !== last) ||
    (run.kind === 'batch' && run.complete &&
      ['translator', 'translation-reviewer'].some(role => !breakdown.some(row => row.role === role)));
  const state = aborted || missing ? 'partial' : finished ? 'final' : 'pending';
  return { ...run, state, breakdown };
}

export function comparable(run: Run) {
  return run.state === 'final' && run.complete && run.kind === 'batch' && run.created + run.updated > 0;
}

export function summarize(runs: Run[]) {
  const counts = total(runs.flatMap(run => run.breakdown));
  const updated = runs.reduce((n, run) => n + run.updated, 0);
  const created = runs.reduce((n, run) => n + run.created, 0);
  const pages = updated + created;
  const nonCached = counts.input - counts.cached;
  return {
    runs: runs.length, updated, created, ...counts, nonCached,
    perPage: pages ? counts.total / pages : null,
    nonCachedPerPage: pages ? nonCached / pages : null,
    outputPerPage: pages ? counts.output / pages : null,
  };
}
