const fs=require('fs'),s=fs.readFileSync(__dirname+'/../index.html','utf8');
const tests=[
['Completed engine reports have additive persistent storage',s.includes('data.gameReports=data.gameReports||[]')],
['Report captures coverage and engine-derived mistake categories',s.includes('coverage:Math.round(analysed/reviewStates.length*100)')&&s.includes('blunders:counts.Blunder')],
['Only completed non-stopped local engine runs are saved',s.includes('if(!sfStop)saveCurrentGameReport')],
['Saved reports render in the analysis screen',s.includes('id="savedGameReports"')&&s.includes('function renderSavedGameReports()')],
['Reports can be exported as JSON',s.includes('function exportGameReports()')],
['Coach game count uses saved analysis reports',s.includes("$('coachGamesReviewed').textContent=(data.gameReports||[]).length")],
['Coach blunder note uses saved report data',s.includes('Saved local Stockfish reports:')],
['Report history is bounded to 50 records',s.includes('data.gameReports=data.gameReports.slice(-50)')],
['Report identifies its engine source and depth',s.includes("source:'Stockfish 19 Lite'")&&s.includes('depth:Number($(')],
['Chess.com import remains public-API based and password-free',s.includes('api.chess.com/pub/player/')&&!s.includes('type="password"')]
];let failed=0;for(const [n,ok] of tests){console.log((ok?'PASS ':'FAIL ')+n);if(!ok)failed++}console.log(`V31 Coach/Game Analytics regression: ${tests.length-failed} passed`);process.exit(failed?1:0);
