const fs=require('fs'),s=fs.readFileSync(__dirname+'/../index.html','utf8');
const tests=[
['Woodpecker is reachable from training catalogue',s.includes("go('woodpecker');startWoodpecker()")],
['Woodpecker view has a dedicated legal board',s.includes('id="woodpeckerBoard"')],
['Session supports configurable set size and rounds',s.includes('id="woodpeckerSize"')&&s.includes('id="woodpeckerRound"')],
['Round order is deterministic',s.includes('woodpeckerOrder.sort')],
['Correct moves are checked against validated starter puzzle moves',s.includes('p.moves.includes(uci)')],
['Progress and accuracy are rendered',s.includes('woodpeckerProgress')&&s.includes('woodpeckerAccuracy')],
['Round history and best time persist locally',s.includes('data.woodpecker.rounds.push(entry)')&&s.includes('data.woodpecker.bestSeconds')],
['Skip and hint controls are wired',s.includes('function woodpeckerSkip()')&&s.includes('function woodpeckerHint()')],
['Shared drag/drop move path routes Woodpecker moves',s.includes("else if(id==='woodpeckerBoard')woodpeckerCheckMove(m)")],
['Legacy profile gets safe Woodpecker defaults',s.includes('data.woodpecker=data.woodpecker||{rounds:[],bestSeconds:null}')]
];let failed=0;for(const [n,ok] of tests){console.log((ok?'PASS ':'FAIL ')+n);if(!ok)failed++}console.log(`V30 Woodpecker regression: ${tests.length-failed} passed`);process.exit(failed?1:0);
