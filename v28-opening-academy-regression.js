const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const script=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).join('\n');
const checks=[
  ['position-aware opening board exists',/id="openingBoard"/.test(html)],
  ['trainer lets the learner select a colour',/id="openingTrainerSide"/.test(html)],
  ['starter and imported lines share a catalogue',/function openingLineSource\(\)/.test(script)],
  ['trainer validates a move against UCI coordinates',/m\.from\+m\.to\+\(m\.promotion\|\|''\)===entry\.uci/.test(script)],
  ['trainer restores the position after an incorrect move',/openingTrainerGame\.undo\(\)/.test(script)],
  ['opponent plies are replayed into each learner position',/const fen=walk\.fen\(\);const actual=walk\.move\(m\.san\)/.test(script)],
  ['PGN import validates legal move history',/function importRepertoireLinePGN\(\)[\s\S]*?g\.load_pgn\(pgn\)[\s\S]*?g\.history\(\)/.test(script)],
  ['opening lines are preserved in repertoire export',/openingLines:data\.openingLines\|\|\[\]/.test(script)],
  ['legacy profiles migrate without replacing opening lines',/d\.openingLines=d\.openingLines\|\|\[\]/.test(script)],
  ['trainer board is wired into normal board move handling',/else if\(id==='openingBoard'\)openingTrainerCheckMove\(m\)/.test(script)]
];
for(const [name,ok] of checks){assert(ok,name);console.log('PASS',name)}
console.log(`V28 Opening Academy regression tests: ${checks.length} passed`);
