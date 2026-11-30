import {mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const M=['U','U2',"U'",'R','R2',"R'",'F','F2',"F'",'D','D2',"D'",'L','L2',"L'",'B','B2',"B'"];
const E=new WebAssembly.Instance(new WebAssembly.Module(readFileSync(join(dirname(fileURLToPath(import.meta.url)),'core.wasm'))),{env:{abort(){throw new Error();}}}).exports;
const mem=E.memory,inP=E.inPtr(),outP=E.outPtr();
E.initTables();
for(const id of readdirSync(I).sort()){
let s='\n';
try{
const f=readFileSync(join(I,id,'cube.txt'),'utf8').trim();
if(f.length===54){
const b=new Uint8Array(mem.buffer,inP,64);
let ok=true;
for(let i=0;i<54;i++){const c='URFDLB'.indexOf(f[i]);if(c<0){ok=false;break;}b[i]=c;}
if(ok){
const n=E.solve();
if(n>0){const v=new Uint8Array(mem.buffer,outP,n),a=[];for(let i=0;i<n;i++)a.push(M[v[i]]);s=a.join(' ')+'\n';}
}
}
}catch{s='\n';}
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),s);
}
