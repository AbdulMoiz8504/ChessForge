const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(x => x[1]).join('\n');
const storageStart = script.indexOf("const PUZZLE_DB='chessforge-puzzle-library'");
const storageEnd = script.indexOf('\nconst PUZZLE_LEARNING_KEY', storageStart);
const importStart = script.indexOf('function puzzleCsvRow(');
const importEnd = script.indexOf('\nfunction useStarterPuzzle', importStart);
assert(storageStart >= 0 && storageEnd > storageStart && importStart >= 0 && importEnd > importStart);
const elements = new Map();
for (const id of ['puzzleImportStatus','cancelPuzzleImport','puzzleLibraryStatus','puzzleLibraryFile','puzzleStorageStatus']) elements.set(id,{textContent:'',disabled:true,value:''});
const local = new Map();
const ctx = {
  Map, Set, Array, Object, Number, String, Math, Date, Error, Promise, JSON,
  TextDecoder, Blob, FileReader: class {},
  window: {}, navigator: { storage: {} },
  localStorage: { getItem:k=>local.get(k)||null, setItem:(k,v)=>local.set(k,v) },
  IDBKeyRange: {},
  $: id => elements.get(id), toast() {},
  hasChess: () => false,
  validatePuzzleLine: () => true
};
vm.createContext(ctx);
vm.runInContext(script.slice(storageStart,storageEnd)+'\n'+script.slice(importStart,importEnd)+'\n'+[
  'globalThis.runImport=importPuzzleLibrary;',
  'globalThis.countPuzzles=puzzleStoreCount;',
  'globalThis.allPuzzles=puzzleStoreAll;',
  'globalThis.storageMode=()=>puzzleStorageMode;',
  'globalThis.normalizePuzzle=normalizeLibraryPuzzle;'
].join('\n'),ctx);
function file(name, text) { const b = new Blob([text]); Object.defineProperty(b,'name',{value:name}); return b; }
const fen='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const row=(id,rating,theme='fork')=>({PuzzleId:id,FEN:fen,Moves:'e2e4 e7e5',Rating:rating,Themes:theme});
(async()=>{
  await ctx.runImport(file('sample.json',JSON.stringify([row('dup',1000),row('two',1200,'pin'),row('dup',1400,'skewer'),{PuzzleId:'bad',FEN:'broken',Moves:'e2e4',Rating:800}])));
  assert.strictEqual(await ctx.countPuzzles(),2,'JSON duplicate IDs should collapse to one record');
  let records=await ctx.allPuzzles();
  assert.strictEqual(records.find(x=>x.id==='dup').rating,1400,'last duplicate record should replace earlier version');
  assert(elements.get('puzzleImportStatus').textContent.includes('3 valid rows processed'));

  await ctx.runImport(file('more.ndjson',JSON.stringify(row('three',1500,'mate'))+'\n'+JSON.stringify(row('four',1700,'fork'))+'\n'));
  assert.strictEqual(await ctx.countPuzzles(),4,'JSONL rows should append');

  const csv='PuzzleId,FEN,Moves,Rating,Themes\n'+['five', 'six'].map((id,i)=>[id,fen,'e2e4 e7e5',String(900+i*100),i?'pin':'fork'].join(',')).join('\n');
  await ctx.runImport(file('lichess.csv',csv));
  assert.strictEqual(await ctx.countPuzzles(),6,'CSV rows should import');
  assert.strictEqual(ctx.storageMode(),'localStorage');
  ctx.hasChess=()=>true; ctx.validatePuzzleLine=()=>false;
  assert.strictEqual(ctx.normalizePuzzle(row('illegal-line',1100)),null,'reject illegal complete UCI lines when chess.js is available');
  console.log('V26 importer regression tests: 11 passed');
})().catch(e=>{console.error(e);process.exit(1)});
