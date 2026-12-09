import fs from 'fs';

export interface ReceiptShipped {
  title: string;
  repo: string;
  ref: string;
  evidence: string;
}

export interface ReceiptHeld {
  title: string;
  repo: string;
  reason: string;
  waitingOn: string;
}

export interface ReceiptDecision {
  question: string;
  recommendation: string;
  reason: string;
  costOfWaiting: string;
  confidence?: 'high' | 'medium' | 'low';
}

export interface ReceiptInput {
  since: string;
  until: string;
  shipped: ReceiptShipped[];
  held: ReceiptHeld[];
  decision: ReceiptDecision | null;
  notes: string[];
}

/**
 * Adapters turn a real source (Queen reports, lane ledger, pr-gate records) into
 * a ReceiptInput. None are implemented yet because their file formats are not
 * defined here. Add one by implementing this interface; the renderer stays as is.
 */
export interface ReceiptAdapter {
  readonly name: string;
  collect(): Promise<ReceiptInput>;
}

/** The only adapter today: a file already in the normalized shape. */
export function jsonFileAdapter(file: string): ReceiptAdapter {
  return {
    name: 'json-file',
    async collect() {
      return parseReceiptInput(JSON.parse(fs.readFileSync(file, 'utf8')));
    }
  };
}

export function parseReceiptInput(raw: unknown): ReceiptInput {
  if (!raw || typeof raw !== 'object') throw new Error('Receipt input must be a JSON object');
  const r = raw as Record<string, unknown>;
  if (typeof r.since !== 'string' || typeof r.until !== 'string') {
    throw new Error('Receipt input needs string fields "since" and "until"');
  }
  const list = (v: unknown): any[] => (Array.isArray(v) ? v : []);
  return {
    since: r.since,
    until: r.until,
    shipped: list(r.shipped),
    held: list(r.held),
    decision: r.decision && typeof r.decision === 'object' ? (r.decision as ReceiptDecision) : null,
    notes: list(r.notes).filter((n): n is string => typeof n === 'string')
  };
}

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const count = (n: number) => (n < WORDS.length ? WORDS[n] : String(n));
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const sentence = (s: string) => {
  const t = (s ?? '').trim();
  return t === '' ? '' : /[.!?]$/.test(t) ? t : t + '.';
};
const join = (...parts: string[]) => parts.filter(Boolean).join(' ');

function summaryLine(shipped: number, held: number): string {
  const s = shipped === 0 ? 'Nothing shipped' : `${cap(count(shipped))} ${shipped === 1 ? 'thing' : 'things'} shipped`;
  if (shipped === 0 && held === 0) return 'Nothing shipped and nothing is held.';
  if (held === 0) return `${s}, nothing is held.`;
  if (shipped > 0) return `${s}, ${count(held)} ${held === 1 ? 'is' : 'are'} held.`;
  return `${s}, ${count(held)} ${held === 1 ? 'thing is' : 'things are'} held.`;
}

const CONFIDENCE = {
  high: 'I am confident.',
  medium: 'I am fairly sure.',
  low: 'I am not very sure.'
};

function decisionLines(d: ReceiptDecision | null): string[] {
  if (!d) return ['Nothing needs a decision from you.'];
  const sure = d.confidence ? CONFIDENCE[d.confidence] : '';
  return [
    sentence(d.question),
    join('My recommendation:', sentence(d.recommendation)),
    join(sentence(d.reason), sure),
    join('If this waits:', sentence(d.costOfWaiting))
  ].filter(Boolean);
}

export function renderMorningReceipt(input: ReceiptInput): string {
  const out: string[] = ['# Morning receipt', '', `${input.since} to ${input.until}`, ''];
  out.push(summaryLine(input.shipped.length, input.held.length), '');
  out.push(...decisionLines(input.decision), '');

  if (input.shipped.length) {
    out.push('## Shipped', '');
    for (const s of input.shipped) out.push(`- ${s.title} (${s.repo} ${s.ref}). Evidence: ${sentence(s.evidence)}`);
    out.push('');
  }
  if (input.held.length) {
    out.push('## Held', '');
    for (const h of input.held) out.push(`- ${join(`${h.title} (${h.repo}).`, sentence(h.reason), h.waitingOn?.trim() ? `Waiting on ${sentence(h.waitingOn)}` : '')}`);
    out.push('');
  }
  if (input.notes.length) {
    out.push('## Notes', '');
    for (const n of input.notes) out.push(`- ${n}`);
    out.push('');
  }
  return out.join('\n').replace(/\n+$/, '\n');
}

export async function writeMorningReceipt(adapter: ReceiptAdapter, outFile: string): Promise<string> {
  const input = await adapter.collect();
  const page = renderMorningReceipt(input);
  fs.writeFileSync(outFile, page);
  return page;
}
