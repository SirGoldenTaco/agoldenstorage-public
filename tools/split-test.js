/* Tests for desktop/splitcore.js (Linux or Git Bash: needs cat, tar, diff). It expects a work folder holding big.bin (about 23 MB)
 * and a folder src with a few files, some with long and non-English names:   node tools/split-test.js /tmp/spt/w */
const C=require(require("path").join(__dirname,"..","desktop","splitcore.js")),fs=require("fs"),path=require("path"),cp=require("child_process"),crypto=require("crypto");
const W=(process.argv[2]||"/tmp/spt/w")+"/",sha=(f)=>crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const ok=(c,m)=>{console.log((c?"ok   ":"FAIL ")+m);if(!c)process.exitCode=1;};
(async()=>{
 const MB=1048576,big=1e12;
 // plan
 let p=C.plan(23*MB+777,{mode:"size",partSize:5*MB,spread:"fill"},[{path:W+"d1",free:12*MB+C.RESERVE},{path:W+"d2",free:big}]);
 ok(!p.error&&p.parts.length===5&&p.parts.filter(x=>x.dest.endsWith("d1")).length===2,"plan by free space: 2 on the small drive, 3 on the next · "+p.error);
 let pe=C.plan(23*MB+777,{mode:"size",partSize:5*MB,spread:"even"},[{path:W+"d1",free:big},{path:W+"d2",free:big}]);
 ok(pe.parts.map(x=>x.dest.slice(-2)).join("")==="d1d2d1d2d1","plan evenly");
 ok(C.plan(10*MB,{mode:"size",partSize:5*MB,spread:"fill"},[{path:"a",free:6*MB+C.RESERVE}]).error.includes("Not enough room"),"plan: not enough room is said");
 ok(C.plan(10e9,{mode:"size",partSize:5e9,spread:"fill"},[{path:"a",free:big,fat:true}]).error.includes("FAT32"),"plan: FAT32 refuses parts over 4 GB");
 let pf=C.plan(10e9,{mode:"fill"},[{path:"a",free:6e9+C.RESERVE,fat:true},{path:"b",free:big}]);
 ok(!pf.error&&pf.parts.every(x=>x.dest!=="a"||x.size<=C.FAT_MAX)&&pf.parts.reduce((s,x)=>s+x.size,0)===10e9,"plan fill each drive: "+pf.parts.map(x=>x.dest+":"+x.size).join(" "));
 let ph=C.plan(23*MB,{mode:"count",count:4,spread:"hand",hand:{a:1,b:3}},[{path:"a",free:big},{path:"b",free:big}]);
 ok(!ph.error&&ph.parts.length===4&&ph.parts[0].dest==="a","plan by hand, 4 equal parts");
 ok(C.plan(23*MB,{mode:"count",count:4,spread:"hand",hand:{a:1}},[{path:"a",free:big}]).error.includes("no drive"),"plan by hand: parts without a drive are said");
 // split a file over two folders, verify, find, check, join
 const info=await C.measure(W+"big.bin"); let prog=0;
 const man=await C.split(info,p.parts,{verify:true,onProgress:()=>prog++});
 ok(man.parts.length===5&&fs.existsSync(W+"d1/big.bin.agsplit/agsplit.json")&&fs.existsSync(W+"d2/big.bin.agsplit/big.bin.005")&&prog>5,"split: 5 parts, a description in both folders");
 ok(man.sha256===sha(W+"big.bin"),"split: whole checksum is the file's");
 cp.execSync(`cat ${W}d1/big.bin.agsplit/big.bin.00? ${W}d2/big.bin.agsplit/big.bin.00? > ${W}cat.bin`); ok(sha(W+"cat.bin")===man.sha256,"parts put end to end by hand give the file");
 let dirs=await C.look([W],2); let sets=C.gather(dirs);
 ok(dirs.length===2&&sets.length===1&&sets[0].found===5,"look + gather: one set, 5 of 5 parts, from 2 folders");
 const r=await C.join(sets[0],W+"out"); ok(sha(r.path)===man.sha256,"join: same file back");
 try{await C.join(sets[0],W+"out");ok(false,"join twice")}catch(e){ok(/already/.test(e.message),"join: never overwrites")}
 // damaged and missing parts
 const f3=W+"d2/big.bin.agsplit/big.bin.003",keep=fs.readFileSync(f3);const bad=Buffer.from(keep);bad[1000]^=255;fs.writeFileSync(f3,bad);
 let ch=await C.check(C.gather(dirs)[0]); ok(ch.filter(x=>x.state!=="ok").map(x=>x.n+x.state).join()==="3damaged","check: names the damaged part");
 try{await C.join(C.gather(dirs)[0],W+"out2");ok(false,"join damaged")}catch(e){ok(/Part 3 is damaged/.test(e.message)&&!fs.existsSync(W+"out2/big.bin"),"join: refuses a damaged part before writing")}
 { const raw=fs.readFileSync(path.join(dirs[0],"agsplit.json"),"utf8"),j=JSON.parse(raw); ok(j.v===2&&j.parts.every(p=>Object.keys(p).sort().join()==="file,n,sha256,size")&&!raw.includes(W.slice(0,-1))&&!/[\\/]/.test(raw.replace(/"created": "[^"]*"/,"")),"the file beside the parts holds names only: no folder, no drive"); }
 fs.rmSync(f3); let g=C.gather(dirs)[0]; ok(g.missing.join()==="3"&&g.parts[2].was==="","gather: part 3 missing; without this device's notes its place isn't known");
 g=C.gather(dirs,{[g.id]:{3:path.dirname(f3)}})[0]; ok(g.missing.join()==="3"&&g.parts[2].was.endsWith("d2/big.bin.agsplit"),"gather: with this device's notes, where part 3 was");
 fs.writeFileSync(f3,keep);
 // one folder away (a drive unplugged)
 let half=C.gather([W+"d1/big.bin.agsplit"])[0]; ok(half.found===2&&half.missing.join()==="3,4,5","one drive unplugged: 3 parts missing, named");
 // a folder
 const fi=await C.measure(W+"src"); const fp=C.plan(fi.size,{mode:"count",count:3,spread:"even"},[{path:W+"d1",free:big},{path:W+"d2",free:big}]);
 const fm=await C.split(fi,fp.parts,{}); ok(fm.folder&&fm.parts.length===3,"folder split: 3 parts · "+fi.files+" files");
 cp.execSync(`mkdir -p ${W}tarchk && cat ${W}d1/src.agsplit/src.001 ${W}d2/src.agsplit/src.002 ${W}d1/src.agsplit/src.003 | tar -x -C ${W}tarchk`);
 const diff=(a,b)=>{try{cp.execSync(`diff -r "${a}" "${b}"`);return true}catch{return false}};
 ok(diff(W+"src",W+"tarchk"),"folder parts put end to end are a normal .tar (system tar unpacks it the same)");
 const fs2=C.gather(await C.look([W+"d1",W+"d2"],1)).find(s=>s.name==="src"); const fr=await C.join(fs2,W+"out");
 ok(diff(W+"src",fr.path)&&fr.files===fi.files,"folder join: same folder back ("+fr.files+" files)");
 // stop in the middle: nothing left behind
 let n=0; try{await C.split(info,C.plan(info.size,{mode:"size",partSize:5*MB,spread:"fill"},[{path:W+"d3",free:big}]).parts,{stop:()=>++n>3});ok(false,"stop")}catch(e){ok(e.stopped&&!fs.existsSync(W+"d3/big.bin.agsplit"),"stopped split leaves nothing behind")}
 try{await C.split(info,p.parts,{});ok(false,"dupe")}catch(e){ok(/already a split/.test(e.message)&&fs.existsSync(W+"d1/big.bin.agsplit/big.bin.001"),"a second split of the same name is refused and the first is untouched")}
})().catch(e=>{console.log("CRASH",e);process.exitCode=1});
