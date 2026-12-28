const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const script=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).join('\n');
const start=script.indexOf('async function auditPuzzleDataset()');
const end=script.indexOf('\nfunction puzzleMatches',start);
assert(start>=0&&end>start,'dataset tools functions must exist');
const output={textContent:''};let exported=null,toastMessage='';
const ctx={Map,Array,Object,Number,String,Math,Date,Error,Promise,JSON,hasChess:()=>false,validatePuzzleLine:()=>true,
  puzzleStoreAll:async()=>[
    {id:'a',fen:'8/8/8/8/8/8/4K3/4k3 w - - 0 1',moves:['e2e3'],rating:1200,themes:['Fork']},
    {id:'b',fen:'bad',moves:['bad'],rating:1500,themes:[]},
    {id:'c',fen:'8/8/8/8/8/8/4K3/4k3 w - - 0 1',moves:['e2e3'],rating:900,themes:['Pin']}
  ],$:id=>id==='puzzleDatasetAudit'?output:null,download:(...args)=>exported=args,toast:m=>toastMessage=m};
vm.createContext(ctx);vm.runInContext(script.slice(start,end)+'\nglobalThis.runAudit=auditPuzzleDataset;globalThis.runExport=exportPuzzleLibrary;',ctx);
(async()=>{await ctx.runAudit();assert(output.textContent.includes('3 stored'));assert(output.textContent.includes('2 valid'));assert(output.textContent.includes('1 invalid FEN'));assert(output.textContent.includes('No records were changed'));await ctx.runExport();assert(exported&&exported[0].endsWith('.jsonl'));assert(exported[1].split('\n').filter(Boolean).length===3);assert(toastMessage.includes('prepared'));console.log('V27 dataset tools regression tests: 7 passed')})().catch(e=>{console.error(e);process.exit(1)});
