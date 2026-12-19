const {tokens,searchNotes}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=searchNotes("A | network dns\nB | printer toner","DNS");check(a[0].title==="A"&&a.length===1);check(searchNotes("A | paper","router").length===0);
console.log("Passed "+count+" assertions.");
