const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const match=html.match(/function normalizeLibraryPuzzle\(x\)\{[\s\S]*?\n/);
assert(match,'normalizeLibraryPuzzle function found');
const ctx={};vm.createContext(ctx);vm.runInContext(match[0],ctx);
const valid={PuzzleId:'test-1',FEN:'8/8/8/8/8/8/4k3/4K3 w - - 0 1',Moves:'e1e2',Rating:1200,Themes:'endgame mate'};
assert.strictEqual(ctx.normalizeLibraryPuzzle(valid).id,'test-1');
assert.strictEqual(ctx.normalizeLibraryPuzzle({...valid,FEN:'not-a-fen'}),null);
assert.strictEqual(ctx.normalizeLibraryPuzzle({...valid,Moves:'e1z9'}),null);
assert.strictEqual(ctx.normalizeLibraryPuzzle({...valid,Rating:-1}),null);
assert.strictEqual(ctx.normalizeLibraryPuzzle({...valid,Rating:12001}),null);
console.log('Puzzle record normalization tests: 5 passed');
// Guard critical drag lifecycle invariants in the generated source.
assert(html.includes("d.node.style.left=(ev.clientX-r.left-d.grabX)+'px'"));
assert(html.includes("d.node.style.removeProperty('left');d.node.style.removeProperty('top')"));
assert(html.includes('el.onpointercancel=ev=>finishDrag(ev,true)'));
assert(html.includes('el.onlostpointercapture=ev=>finishDrag(ev,true)'));
assert(fs.readFileSync(__dirname+'/../sw.js','utf8').includes("const CACHE='chessforge-v22'"));
console.log('Board drag lifecycle / cache-version static assertions: 5 passed');
