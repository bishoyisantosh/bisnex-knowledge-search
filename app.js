"use strict";
const by=id=>document.getElementById(id),val=id=>by(id).value;
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=String(text);return node;};
const bind=(id,fn)=>by(id).addEventListener("click",fn);
function output(items){let out=by("out");out.replaceChildren();let m=el("div","metrics");items.forEach(([k,v])=>{let d=el("div","metric");d.append(el("span","",k),el("strong","",v));m.append(d);});out.append(m);}
function heading(t){by("out").append(el("h3","",t));}
function note(t){by("out").append(el("p","note",t));}
function error(t){by("out").replaceChildren(el("p","error",t));}
function list(items){let ul=el("ol","");items.forEach(t=>ul.append(el("li","",t)));by("out").append(ul);}
function table(headers,rows){if(!rows.length){note("No records to display.");return;}let wrap=el("div","table-wrap"),t=el("table",""),thead=el("thead",""),tr=el("tr","");headers.forEach(h=>{let th=el("th","",h);th.scope="col";tr.append(th)});thead.append(tr);t.append(thead);let tbody=el("tbody","");for(let row of rows){let r=el("tr","");row.forEach(v=>r.append(el("td","",v)));tbody.append(r);}t.append(tbody);wrap.append(t);by("out").append(wrap);}
function download(name,contents,type){let url=URL.createObjectURL(new Blob([contents],{type:type+";charset=utf-8"})),a=el("a","");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvDownload(name,rows){const safe=v=>{let s=String(v??"");if(/^[\s]*[=+@-]/.test(s)&&!/^[-+]?\d+(?:\.\d+)?$/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};download(name,rows.map(r=>r.map(safe).join(",")).join("\r\n"),"text/csv");}
function run(){try{let hits=searchNotes(val("docs"),val("query"));output([["Matching notes",hits.length],["Top similarity",hits.length?Math.round(hits[0].score*100)+"%":"0%"]]);heading("Ranked documents");if(!hits.length)return note("No shared search terms. Try a more specific query.");for(let h of hits){let wrap=el("article","result-card");wrap.append(el("h3","",h.title),el("p","score",Math.round(h.score*100)+"% cosine similarity · matched: "+h.matches.join(", ")),el("p","",h.body));by("out").append(wrap);}note("Similarity scores are not probabilities or proof that a note is correct.");}catch(e){error(e.message)}}bind("run",run);run();
