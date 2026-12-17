/**
 * Generates src/lib/contentDates.ts — when each glossary entry, battle card and
 * a few hub pages were first published and last changed, read from git.
 *
 * Why: the prerenderer emits an Article node with datePublished/dateModified
 * for these pages (scripts/prerender.ts). Search engines and AI tools weigh
 * freshness and show dates next to citations, and the Ahrefs site audit flagged
 * the pages as articles without machine-readable dates. The dates must be
 * real, so they come from the commit history of the entry itself rather than
 * from the build date.
 *
 * Runs in `prebuild`. Without a full git history (no git, or a shallow clone
 * whose oldest commit would pass for the publication date), the committed file
 * is left as it is. Entries that are not committed yet get today's date.
 */
import { execFileSync } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const outFile = resolve(root, 'src/lib/contentDates.ts');

const DEFINITIONS = 'src/lib/definitions.ts';
const BATTLE_CARDS = 'src/lib/battle-cards.ts';

interface Dates {
  published: string;
  modified: string;
}

const today = new Date().toISOString().slice(0, 10);

function git(args: string[]): string {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

function dates(lines: string): string[] {
  return lines.split('\n').map((line) => line.trim()).filter((line) => /^\d{4}-\d{2}-\d{2}$/.test(line));
}

/** Commit dates (newest first) of commits that touched the given line range. */
function rangeDates(file: string, range: string): string[] {
  try {
    return dates(git(['log', '-L', `${range}:${file}`, '--format=%as', '-s']));
  } catch {
    return []; // the range does not exist in HEAD yet
  }
}

/** Date of the first commit that added `text` to `file`. */
function firstAdded(file: string, text: string): string | undefined {
  try {
    return dates(git(['log', '--reverse', '-S', text, '--format=%as', '--', file]))[0];
  } catch {
    return undefined;
  }
}

/** First and last commit date of a whole file. */
function fileDates(file: string): Dates {
  try {
    const all = dates(git(['log', '--follow', '--format=%as', '--', file]));
    if (all.length) return { published: all[all.length - 1], modified: all[0] };
  } catch {
    // fall through
  }
  return { published: today, modified: today };
}

const max = (...values: string[]) => values.filter(Boolean).sort().pop() ?? today;
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Ids of the entries of an array that use `id: '<slug>'` at four spaces. */
function entryIds(file: string, from = 0, to = Infinity): string[] {
  const lines = readFileSync(resolve(root, file), 'utf8').split(/\r?\n/).slice(from, to);
  return lines.map((line) => line.match(/^ {4}id: '([^']+)'/)?.[1]).filter((id): id is string => !!id);
}

function entryDates(file: string, id: string): Dates {
  const marker = `id: '${id}'`;
  const touched = rangeDates(file, `/${escapeRegex(marker)}/,/^  },/`);
  const published = firstAdded(file, marker) ?? today;
  return { published, modified: touched[0] ?? today };
}

function main() {
  try {
    if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
      console.warn('generate-content-dates: shallow clone, keeping the committed src/lib/contentDates.ts');
      return;
    }
  } catch {
    console.warn('generate-content-dates: git is not available, keeping the committed src/lib/contentDates.ts');
    return;
  }

  const result: Record<string, Dates> = {};

  for (const id of entryIds(DEFINITIONS)) {
    result[`definition:${id}`] = entryDates(DEFINITIONS, id);
  }

  // A battle card has a compact entry in `battleCards` and a long comparison in
  // `battleCardDetails` (keyed by id, unquoted or quoted); both are page content.
  const battleSource = readFileSync(resolve(root, BATTLE_CARDS), 'utf8').split(/\r?\n/);
  const detailsStart = battleSource.findIndex((line) => line.startsWith('export const battleCardDetails'));
  for (const id of entryIds(BATTLE_CARDS, 0, detailsStart === -1 ? Infinity : detailsStart)) {
    const card = entryDates(BATTLE_CARDS, id);
    const key = escapeRegex(id);
    const detail = rangeDates(BATTLE_CARDS, `/^  (${key}|'${key}'): {/,/^  },/`);
    result[`battleCard:${id}`] = { published: card.published, modified: max(card.modified, detail[0] ?? '') };
  }

  const children = (prefix: string) =>
    Object.entries(result).filter(([key]) => key.startsWith(prefix)).map(([, value]) => value.modified);

  const hub = (pageFile: string, dataFiles: string[], childPrefix?: string): Dates => {
    const page = fileDates(pageFile);
    const data = dataFiles.map(fileDates);
    return {
      published: page.published,
      modified: max(page.modified, ...data.map((d) => d.modified), ...(childPrefix ? children(childPrefix) : [])),
    };
  };

  result['page:definitions'] = hub('src/pages/Definitions.tsx', [], 'definition:');
  result['page:battleCards'] = hub('src/pages/BattleCards.tsx', [], 'battleCard:');
  result['page:successStories'] = hub('src/pages/SuccessStories.tsx', ['src/lib/successStories.ts']);
  result['page:expertTalk'] = hub('src/pages/ExpertTalk.tsx', ['src/lib/expertTalk.ts']);

  const body = Object.entries(result)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `  '${key}': { published: '${value.published}', modified: '${value.modified}' },`)
    .join('\n');

  writeFileSync(
    outFile,
    `// Generated by scripts/generate-content-dates.ts — do not edit by hand.\n` +
      `// First and last commit date of each entry, used for datePublished/dateModified.\n\n` +
      `export interface ContentDates {\n  published: string;\n  modified: string;\n}\n\n` +
      `export const contentDates: Record<string, ContentDates> = {\n${body}\n};\n`
  );
  console.log(`generate-content-dates: wrote ${Object.keys(result).length} entries to src/lib/contentDates.ts`);
}

main();
