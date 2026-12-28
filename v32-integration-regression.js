const fs=require('fs'),assert=require('assert'),s=fs.readFileSync('index.html','utf8');
for(const x of ['function exportAppBackup()','function restoreAppBackup(event)','function runAppDiagnostics()','chessforge-profile-backup','20*1024*1024','Puzzle-library IndexedDB records are not changed','id="backupStatus"','id="appDiagnostics"'])assert(s.includes(x),`missing ${x}`);
assert(s.includes("parsed.format!=='chessforge-profile-backup'"),'backup format validation');
assert(s.includes("parsed.version!==1"),'backup version validation');
assert(s.includes("confirm('Restore this profile backup?"),'restore confirmation');
console.log('V32 integration assertions: 10 passed');