import { describe, it, expect } from 'vitest';
import AdmZip from 'adm-zip';
import { extractConversationsFromZip, extractFromZip } from '../import/claude-ai-zip.js';

/** Helper: create a ZIP buffer with the given entries */
function makeZip(entries: Record<string, string | Buffer>): Buffer {
  const zip = new AdmZip();
  for (const [name, content] of Object.entries(entries)) {
    zip.addFile(name, typeof content === 'string' ? Buffer.from(content) : content);
  }
  return zip.toBuffer();
}

function makeConversation(uuid: string, name: string, messages: number = 1) {
  return {
    uuid,
    name,
    created_at: '2026-01-15T10:00:00.000Z',
    updated_at: '2026-01-15T10:05:00.000Z',
    chat_messages: Array.from({ length: messages }, (_, i) => ({
      uuid: `${uuid}-msg-${i}`,
      text: `Message ${i}`,
      sender: i % 2 === 0 ? 'human' : 'assistant',
      created_at: `2026-01-15T10:0${i}:00.000Z`,
      content: [{ type: 'text', text: `Message ${i}` }],
    })),
  };
}

// ── Format 1: root conversations.json array (current claude.ai format) ──

describe('extractConversationsFromZip — Format 1 (conversations.json array)', () => {
  it('extracts conversations from root conversations.json array', () => {
    const convs = [makeConversation('c1', 'First'), makeConversation('c2', 'Second')];
    const buf = makeZip({ 'conversations.json': JSON.stringify(convs) });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(2);
  });

  it('uses uuid in filename for each extracted conversation', () => {
    const convs = [makeConversation('abc-123', 'Test')];
    const buf = makeZip({ 'conversations.json': JSON.stringify(convs) });
    const result = extractConversationsFromZip(buf);
    expect(result[0].filename).toContain('abc-123');
  });

  it('skips entries in the array without chat_messages', () => {
    const convs = [
      makeConversation('c1', 'Valid'),
      { uuid: 'c2', name: 'No messages' },  // missing chat_messages
      { uuid: 'c3', name: 'Null messages', chat_messages: null },
    ];
    const buf = makeZip({ 'conversations.json': JSON.stringify(convs) });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
    expect((result[0].conversation as any).uuid).toBe('c1');
  });

  it('handles conversations.json nested in a subdirectory', () => {
    const convs = [makeConversation('c1', 'Nested')];
    const buf = makeZip({ 'export-data/conversations.json': JSON.stringify(convs) });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
  });

  it('falls back to index for filename when uuid is missing', () => {
    const conv = { name: 'No UUID', chat_messages: [{ uuid: 'm1', text: 'Hi', sender: 'human', created_at: '2026-01-15T10:00:00.000Z' }] };
    const buf = makeZip({ 'conversations.json': JSON.stringify([conv]) });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
    // Should use the array index as fallback
    expect(result[0].filename).toBeTruthy();
  });
});

// ── Format 2: individual files in conversations/ directory ──

describe('extractConversationsFromZip — Format 2 (conversations/ directory)', () => {
  it('extracts individual JSON files from conversations/ directory', () => {
    const buf = makeZip({
      'conversations/conv1.json': JSON.stringify(makeConversation('c1', 'First')),
      'conversations/conv2.json': JSON.stringify(makeConversation('c2', 'Second')),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(2);
  });

  it('preserves original filename for individual files', () => {
    const buf = makeZip({
      'conversations/my-chat.json': JSON.stringify(makeConversation('c1', 'My Chat')),
    });
    const result = extractConversationsFromZip(buf);
    expect(result[0].filename).toBe('conversations/my-chat.json');
  });

  it('skips files without chat_messages in conversations/ directory', () => {
    const buf = makeZip({
      'conversations/valid.json': JSON.stringify(makeConversation('c1', 'Valid')),
      'conversations/invalid.json': JSON.stringify({ uuid: 'c2', name: 'No messages' }),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
  });

  it('handles nested conversations/ path (e.g. export/conversations/)', () => {
    const buf = makeZip({
      'data/conversations/chat.json': JSON.stringify(makeConversation('c1', 'Nested')),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
  });
});

// ── Edge cases ──────────────────────────────────────────────

describe('extractConversationsFromZip — edge cases', () => {
  it('returns empty array for ZIP with no JSON files', () => {
    const buf = makeZip({
      'readme.txt': 'This is not a conversation',
      'data.csv': 'col1,col2\n1,2',
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(0);
  });

  it('returns empty array for ZIP with JSON outside conversations/', () => {
    // JSON file not named conversations.json and not in conversations/ directory
    const buf = makeZip({
      'settings.json': JSON.stringify({ theme: 'dark' }),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(0);
  });

  it('skips malformed JSON files gracefully', () => {
    const buf = makeZip({
      'conversations/valid.json': JSON.stringify(makeConversation('c1', 'Valid')),
      'conversations/broken.json': '{ invalid json !!!',
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
  });

  it('throws for invalid ZIP buffer', () => {
    expect(() => {
      extractConversationsFromZip(Buffer.from('not a zip'));
    }).toThrow();
  });

  it('skips directory entries', () => {
    const zip = new AdmZip();
    zip.addFile('conversations/', Buffer.alloc(0)); // directory entry
    zip.addFile('conversations/chat.json', Buffer.from(JSON.stringify(makeConversation('c1', 'Chat'))));
    const result = extractConversationsFromZip(zip.toBuffer());
    expect(result).toHaveLength(1);
  });

  it('handles both formats in same ZIP (conversations.json + conversations/ dir)', () => {
    const arrayConv = makeConversation('from-array', 'Array Conv');
    const dirConv = makeConversation('from-dir', 'Dir Conv');
    const buf = makeZip({
      'conversations.json': JSON.stringify([arrayConv]),
      'conversations/dir-conv.json': JSON.stringify(dirConv),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(2);
    const uuids = result.map((r) => (r.conversation as any).uuid);
    expect(uuids).toContain('from-array');
    expect(uuids).toContain('from-dir');
  });

  it('handles conversations.json that is an object (not array) — skips it', () => {
    // If conversations.json is an object instead of array, it's not Format 1
    // and it's not in conversations/ directory, so it should be skipped
    const buf = makeZip({
      'conversations.json': JSON.stringify({ uuid: 'single', name: 'Not array', chat_messages: [] }),
    });
    const result = extractConversationsFromZip(buf);
    // Not an array, so Format 1 doesn't match; not in conversations/ dir, so Format 2 doesn't match
    expect(result).toHaveLength(0);
  });

  it('handles empty conversations.json array', () => {
    const buf = makeZip({ 'conversations.json': '[]' });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(0);
  });

  it('skips non-.json files in conversations/ directory', () => {
    const buf = makeZip({
      'conversations/chat.json': JSON.stringify(makeConversation('c1', 'Chat')),
      'conversations/notes.txt': 'Some notes',
      'conversations/image.png': Buffer.alloc(10),
    });
    const result = extractConversationsFromZip(buf);
    expect(result).toHaveLength(1);
  });
});

// ── Decompressed-size cap (outside review K11: zip-bomb guard) ──

describe('extractFromZip — decompressed-size cap', () => {
  it('rejects an entry whose declared uncompressed size exceeds the per-entry cap', () => {
    const zip = new AdmZip();
    zip.addFile('conversations.json', Buffer.from('[]'));
    const entry = zip.getEntries().find((e) => e.entryName === 'conversations.json')!;
    // Simulate a zip-bomb entry: tiny on disk, lies about a huge declared size in its
    // central-directory header (what our guard reads, before calling getData()).
    entry.header.size = 500 * 1024 * 1024;
    expect(() => extractFromZip(zip.toBuffer())).toThrow(/decompress/i);
  });

  it('rejects when declared sizes across entries sum over the total cap', () => {
    const zip = new AdmZip();
    zip.addFile('conversations.json', Buffer.from('[]'));
    zip.addFile('projects.json', Buffer.from('[]'));
    for (const entry of zip.getEntries()) {
      entry.header.size = 300 * 1024 * 1024;
    }
    expect(() => extractFromZip(zip.toBuffer())).toThrow(/decompress/i);
  });

  it('accepts a normal small export under both caps', () => {
    const buf = makeZip({ 'conversations.json': JSON.stringify([makeConversation('c1', 'Fine')]) });
    expect(() => extractFromZip(buf)).not.toThrow();
  });
});

// ── A foreign writer's ZIP shape (unit-694, docs/research/unit-694…/arm-b) ──
//
// Every other fixture in this file is built AND left untouched by adm-zip, so none of them
// can tell whether Klatch can read an archive someone else's ZIP writer produced. A streaming
// writer (the common real-world shape, used when the total size isn't known up front) zeroes
// the LOCAL file header's crc/sizes and sets general-purpose bit 3, leaving the CENTRAL
// directory truthful. adm-zip 0.5.16 rejected that shape outright (`CRC32 checksum failed`);
// 0.6.1 reads it. Without this fixture, the 0.5.16 → 0.6.1 bump (`2481b45e`) could have broken
// or changed import for every streamed export and none of this file's other tests would show it,
// because all of them hand adm-zip a buffer that adm-zip itself just wrote.
function patchToStreamingShape(buf: Buffer): Buffer {
  const out = Buffer.from(buf);
  const LOCAL_SIG = Buffer.from([0x50, 0x4b, 0x03, 0x04]);
  for (let i = 0; i + 30 <= out.length; i++) {
    if (!out.subarray(i, i + 4).equals(LOCAL_SIG)) continue;
    const flags = out.readUInt16LE(i + 6);
    out.writeUInt16LE(flags | 0x08, i + 6); // bit 3: crc/sizes deferred to a data descriptor
    out.writeUInt32LE(0, i + 14); // crc
    out.writeUInt32LE(0, i + 18); // compressed size
    out.writeUInt32LE(0, i + 22); // uncompressed size
  }
  return out;
}

describe('extractFromZip — a foreign streaming writer (local header deferred, central truthful)', () => {
  it('reads a conversations.json whose local header is zeroed with bit 3 set', () => {
    const convs = [makeConversation('c1', 'Streamed')];
    const buf = makeZip({ 'conversations.json': JSON.stringify(convs) });
    const streamed = patchToStreamingShape(buf);
    const result = extractFromZip(streamed);
    expect(result.conversations).toHaveLength(1);
    expect((result.conversations[0].conversation as any).uuid).toBe('c1');
  });
});

// ── skippedEntries distinguishes decompression from parse (unit-694 P5/P9/P10) ──
//
// Regression for 5f69d6f5: a `getData()` throw (corrupt/truncated DEFLATE, failed CRC) and a JSON
// parse failure used to share one `catch` whose comment named only the parse case, so a zip entry
// that would not decompress returned `conversations: []` with no throw and no signal — identical
// to the intended "skip malformed JSON" case. Routed from Daedalus (docs/mail), who wrote the
// fixture helper below (arm D: corruptFirstEntry) but not this test. No suite in this repo
// presented extractFromZip with a zip it did not itself write, so none could see this class of
// defect either direction.
describe('extractFromZip — skippedEntries distinguishes decompression from parse failures', () => {
  const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

  /** Flip one byte mid-stream in the first DEFLATE entry found. Null if it could not be done. */
  function corruptFirstEntry(buf: Buffer): { out: Buffer; name: string } | null {
    for (let i = 0; i + 30 <= buf.length; i++) {
      if (!buf.subarray(i, i + 4).equals(LOCAL)) continue;
      const method = buf.readUInt16LE(i + 8);
      const csize = buf.readUInt32LE(i + 18);
      const nameLen = buf.readUInt16LE(i + 26);
      const extraLen = buf.readUInt16LE(i + 28);
      if (method !== 8 || csize < 8) return null; // STORED never reaches the inflater
      const copy = Buffer.from(buf);
      const target = i + 30 + nameLen + extraLen + Math.floor(csize / 2);
      copy[target] = copy[target] ^ 0xff;
      return { out: copy, name: buf.subarray(i + 30, i + 30 + nameLen).toString('utf-8') };
    }
    return null;
  }

  function twoEntryZip(): Buffer {
    return makeZip({
      'conversations/a.json': JSON.stringify(makeConversation('c1', 'First')),
      'conversations/b.json': JSON.stringify(makeConversation('c2', 'Second')),
    });
  }

  it('KN_CLEAN — a clean two-entry export reports zero skipped entries', () => {
    const result = extractFromZip(twoEntryZip());
    expect(result.conversations).toHaveLength(2);
    expect(result.skippedEntries).toEqual([]);
  });

  it('a corrupted entry is reported as reason "decompression", not silently dropped (P7/P9)', () => {
    const made = corruptFirstEntry(twoEntryZip());
    expect(made).not.toBeNull();

    // The fixture must actually carry the property under test, not be assumed to.
    expect(() => new AdmZip(made!.out).getEntries()[0].getData()).toThrow();

    const result = extractFromZip(made!.out);
    // Partial import: the one good entry still comes through — this is the P7 exposure
    // (1 of 2 imported, previously with no signal at all that the other was lost).
    expect(result.conversations).toHaveLength(1);
    expect(result.skippedEntries).toHaveLength(1);
    expect(result.skippedEntries[0]).toMatchObject({ filename: made!.name, reason: 'decompression' });
    expect(result.skippedEntries[0].message.length).toBeGreaterThan(0);
  });

  it('invalid JSON is reported as reason "parse", distinct from a decompression failure (P10)', () => {
    const buf = makeZip({ 'conversations/a.json': '{ this is not json' });
    const result = extractFromZip(buf);
    expect(result.skippedEntries).toHaveLength(1);
    expect(result.skippedEntries[0].reason).toBe('parse');

    // The two causes must be distinguishable at the call site — the whole point of splitting
    // the old shared `catch`. Drive both fixtures and compare reasons directly rather than
    // asserting each in isolation, so a future change that collapses them back to one reason
    // string fails here even if each individual assertion above would still pass.
    const made = corruptFirstEntry(twoEntryZip());
    const decompressionResult = extractFromZip(made!.out);
    expect(decompressionResult.skippedEntries[0].reason).not.toBe(result.skippedEntries[0].reason);
  });
});
