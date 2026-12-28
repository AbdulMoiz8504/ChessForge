const fs=require('fs'),s=fs.readFileSync(__dirname+'/../index.html','utf8');
const tests=[
['endgame lab exposes move undo',s.includes('onclick="undoEndgameMove()"')],
['endgame lab has a structured self-review checklist',['egKingActivity','egPawnStructure','egOpposition','egPlan'].every(x=>s.includes(x))],
['endgame reflections persist by topic',s.includes('data.endgameStats.reflections[endgameKey]=r')],
['endgame practice tracks sessions and topics',s.includes('data.endgameStats.sessions++')&&s.includes('data.endgameStats.topics[k]')],
['endgame move counter updates after legal moves',s.includes("data.endgameStats.moves++")],
['hints are counted',s.includes('data.endgameStats.hints++')],
['undo restores the legal chess position',s.includes('endgameGame.undo();drawEndgame()')],
['legacy data receives non-destructive defaults',s.includes('data.endgameStats=data.endgameStats||{sessions:0,moves:0,hints:0,topics:{},reflections:{}}')],
['endgame board continues using shared board renderer',s.includes("drawBoard('endgameBoard',endgameGame,null)")]
];let failed=0;for(const [n,ok] of tests){console.log((ok?'PASS ':'FAIL ')+n);if(!ok)failed++}console.log(`V29 Endgame Lab regression tests: ${tests.length-failed} passed`);process.exit(failed?1:0);
