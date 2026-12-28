const fs = require('fs');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const checks = [
  ['IndexedDB open error is captured', /function openPuzzleDB\(\)[\s\S]*?req\.onerror=\(\)=>fail\(req\.error\)/.test(html)],
  ['versionchange closes stale connection', /puzzleLibraryDB\.onversionchange=\(\)=>\{puzzleLibraryDB\?\.close\(\);puzzleLibraryDB=null;puzzleStorageMode='uninitialized'\}/.test(html)],
  ['Find Puzzle falls back to starter puzzle', /function useStarterPuzzle\([\s\S]*?initPuzzle\(\)/.test(html)],
  ['fallback preserves imported database', /not been deleted/.test(html)],
  ['no automatic database deletion', !/indexedDB\.deleteDatabase\s*\(/.test(html)],
  ['normal piece scale reduced', /transform:scale\(\.875\)/.test(html)],
  ['lift scale reduced', /scale\(1\.0\)/.test(html)],
  ['official piece data is embedded and no black-only recolour filter remains', html.includes('const PIECE_DATA={') && !html.includes('.piece .cp.cp-b{filter:')],
  ['Find Puzzle catches IndexedDB errors and falls back', /catch\(e\)\{useStarterPuzzle\(e\?\.message\|\|puzzleDBUnavailableReason/.test(html)],
  ['database schema version remains 2', /indexedDB\.open\(PUZZLE_DB,2\)/.test(html)]
];
for (const [name, ok] of checks) console.log((ok ? 'PASS ' : 'FAIL ') + name);
if (checks.some(x => !x[1])) process.exit(1);
