const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(x => x[1]).join('\n');
const a = script.indexOf("const PUZZLE_DB='chessforge-puzzle-library'");
const b = script.indexOf('\nconst PUZZLE_LEARNING_KEY', a);
assert(a >= 0 && b > a, 'Could not locate puzzle storage module');
const storageCode = script.slice(a, b);

function makeOPFS() {
  let content = '';
  const handle = {
    async getFile() { return new Blob([content]); },
    async createWritable() {
      let next = content;
      return {
        async seek(offset) { next = content.slice(0, offset); },
        async write(value) { next += value; },
        async close() { content = next; }
      };
    }
  };
  const dir = { async getFileHandle() { return handle; } };
  return { handle, dir, get content() { return content; } };
}
function context({ opfs, storage, localStorage }) {
  const ctx = {
    Map, Set, Array, Object, Number, String, Math, Date, Error, Promise, JSON,
    TextDecoder, Blob, navigator: { storage: storage || {} },
    window: {}, localStorage: localStorage || {
      getItem() { return null; }, setItem() {}, removeItem() {}
    },
    IDBKeyRange: { only: x => x, bound: (a,b) => [a,b] },
    puzzles: [], data: { profile: { rating: '800–1199' } }
  };
  if (opfs) ctx.navigator.storage.getDirectory = async () => opfs.dir;
  vm.createContext(ctx);
  vm.runInContext(storageCode + '\n' + [
    'globalThis.testEnsure=ensurePuzzleStorage;',
    'globalThis.testWrite=writePuzzleBatch;',
    'globalThis.testCount=puzzleStoreCount;',
    'globalThis.testRandom=findRandomLibraryPuzzle;',
    'globalThis.testMode=()=>puzzleStorageMode;'
  ].join('\n'), ctx);
  return ctx;
}
(async () => {
  const opfs = makeOPFS();
  let c = context({ opfs });
  assert.strictEqual((await c.testEnsure()).mode, 'opfs');
  await c.testWrite([
    { id: 'one', rating: 1200, themes: ['fork'], moves: ['e2e4'] },
    { id: 'two', rating: 1800, themes: ['pin'], moves: ['d2d4'] }
  ]);
  await c.testWrite([{ id: 'one', rating: 1300, themes: ['fork','pin'], moves: ['g1f3'] }]);
  assert.strictEqual(await c.testCount(), 2, 'duplicate IDs must update, not increase unique count');
  const picked = await c.testRandom(1250, 1400, 'pin');
  assert.strictEqual(picked.id, 'one', 'rating and theme filters must intersect');
  assert(opfs.content.includes('"rating":1300'), 'OPFS append should persist the latest duplicate record');

  c = context({ opfs });
  assert.strictEqual((await c.testEnsure()).mode, 'opfs');
  assert.strictEqual(await c.testCount(), 2, 'OPFS records should survive a simulated app restart');
  assert.strictEqual((await c.testRandom(1250, 1400, 'fork')).rating, 1300);

  const local = new Map();
  const ls = { getItem: k => local.get(k) || null, setItem: (k,v) => local.set(k,v) };
  c = context({ localStorage: ls });
  assert.strictEqual((await c.testEnsure()).mode, 'localStorage');
  await c.testWrite([{ id: 'local-1', rating: 900, themes: ['mate'] }]);
  assert.strictEqual(await c.testCount(), 1);

  c = context({ localStorage: { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } } });
  assert.strictEqual((await c.testEnsure()).mode, 'memory');
  await c.testWrite([{ id: 'mem-1', rating: 1000, themes: ['fork'] }]);
  assert.strictEqual(await c.testCount(), 1);
  console.log('V26 storage regression tests: 12 passed');
})().catch(e => { console.error(e); process.exit(1); });
