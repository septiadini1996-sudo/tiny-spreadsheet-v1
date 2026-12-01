import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const VE={e:'#VALUE!'},NE={e:'#NUM!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NAME?'},CI={e:'#CIRC!'};
const isE=v=>v!=null&&v.e!==undefined,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src,out){const ts=[...src.matchAll(TR)];let i=0;const op=v=>ts[i]&&ts[i][5]==v;
const bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=[7,ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':');const a=co(p),b=q?co(q):a;const n=q?[2,...a,...b]:[1,...a];out.push(n);return n}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const as=[];if(!op(')')){as.push(cmp());while(op(',')){i++;as.push(cmp())}}i++;return[6,w,as]}return[0,w=='TRUE'?true:w=='FALSE'?false:NM]}
const e=cmp();i++;return e};
const un=()=>{if(op('-')||op('+'))return[4,ts[i++][5],un()];let a=prim();while(op('%')){i++;a=[4,'%',a]}return a};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<><=>=');
return cmp()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function book(text){const M=new Map();
for(const ln of text.split('\n')){if(!ln)continue;const tb=ln.indexOf('\t'),s=ln.slice(tb+1),[c,r]=co(ln.slice(0,tb)),x={c,r};
s[0]=='='?x.ast=parse(s.slice(1),x.rf=[]):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const fs=[...M.values()].filter(x=>x.ast);
const rg=n=>n[0]==2?{c1:Math.min(n[1],n[3]),r1:Math.min(n[2],n[4]),c2:Math.max(n[1],n[3]),r2:Math.max(n[2],n[4])}:n[0]==1?{c1:n[1],r1:n[2],c2:n[1],r2:n[2]}:null;
for(const f of fs){f.dep=[];for(const s of f.rf)if(s[0]==1){const g=M.get(s[2]*32+s[1]);if(g&&g.ast)f.dep.push(g)}else{const q=rg(s);for(const g of fs)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)f.dep.push(g)}}
const cyc=new Set();for(const f of fs){const sn=new Set(),st=[...f.dep];while(st.length){const g=st.pop();if(g==f){cyc.add(f);break}if(!sn.has(g)){sn.add(g);st.push(...g.dep)}}}
const val=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(cyc.has(x))return CI;if(x.v===undefined)try{x.v=ev(x.ast)??0}catch(e){x.v=e}return x.v};
const toN=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))throw v;if(isB(v))return v?1:0;const m=NR.exec(v);if(!m)throw VE;return m[2]=='%'?+m[1]/100:+m[1]};
const toS=v=>{if(isS(v))return v;if(v===null)return'';if(isE(v))throw v;if(isB(v))return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const toB=v=>{if(isB(v))return v;if(isE(v))throw v;if(v===null)return false;if(isN(v))return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw VE};
const rk=v=>isN(v)?0:isS(v)?1:2;
const od=(a,b)=>{const d=t=>isN(t)?0:isS(t)?'':false;if(a===null)a=b===null?0:d(b);if(b===null)b=d(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return a<b?-1:a>b?1:0};
const C=(q,w)=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=(w?q.c1:q.c2);c++)o.push(val(c,r));return o};
const fin=x=>Number.isFinite(x)?x:NE,cnt=(as,lo,hi)=>as.length>=lo&&as.length<=hi,ia=a=>Math.trunc(toN(ev(a)));
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const agg=(as,m)=>{const x=[];for(const a of as){const q=rg(a);if(q){for(const v of C(q)){if(isE(v))return v;if(isN(v))x.push(v)}}else x.push(toN(ev(a)))}let s=m>1?(x.length?x[0]:0):0;for(const n of x)if(m<2)s+=n;else if(m==2?n<s:n>s)s=n;return m==1?x.length?fin(s/x.length):DE:m==0?fin(s):s};
const lv=as=>{const v=ev(as[0]);if(isE(v))return v;if(v===null)return NA;const q=rg(as[1]);return q?[v,q]:VE};
function side(as,l){if(!cnt(as,1,2))return VE;const t=toS(ev(as[0]));const n=as.length==2?ia(as[1]):1;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(as,k){if(!cnt(as,1,1))return VE;const n=Math.floor(toN(ev(as[0])));if(n<61||n>2958465)return NE;const t=new Date((n-25569)*864e5);return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()}
const F={
SUM:as=>agg(as,0),AVERAGE:as=>agg(as,1),MIN:as=>agg(as,2),MAX:as=>agg(as,3),
COUNT:as=>{let n=0;for(const a of as){const q=rg(a);if(q){for(const v of C(q))if(isN(v))n++;continue}let v;try{v=ev(a)}catch(e){v=e}if(isN(v)||isB(v))n++;else if(isS(v))try{toN(v);n++}catch{}}return n},
IF:as=>{if(!cnt(as,2,3))return VE;const c=toB(ev(as[0]));return c?ev(as[1]):as.length==3?ev(as[2]):false},
VLOOKUP:as=>{if(!cnt(as,3,4))return VE;const z=lv(as);if(isE(z))return z;const[v,q]=z;const c=ia(as[2]);const ap=as.length==4?toB(ev(as[3])):true;if(c<1)return VE;if(c>q.c2-q.c1+1)return RE;const k=lk(v,C(q,1),ap?1:0);return k<0?NA:val(q.c1+c-1,q.r1+k)},
INDEX:as=>{if(!cnt(as,2,3))return VE;const q=rg(as[0]);if(!q)return VE;let r=ia(as[1]),c=1;if(as.length==3)c=ia(as[2]);else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return VE;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return RE;return val(q.c1+c-1,q.r1+r-1)},
MATCH:as=>{if(!cnt(as,2,3))return VE;const z=lv(as);if(isE(z))return z;const[v,q]=z;let t=1;if(as.length==3)t=Math.sign(ia(as[2]));if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=lk(v,C(q),t);return k<0?NA:k+1},
CONCAT:as=>{let s='';for(const a of as){const q=rg(a);for(const v of q?C(q):[ev(a)])s+=toS(v)}return s},
LEFT:as=>side(as,1),RIGHT:as=>side(as,0),
LEN:as=>cnt(as,1,1)?toS(ev(as[0])).length:VE,
DATE:as=>{if(!cnt(as,3,3))return VE;const p=as.map(ia);const s=Date.UTC(p[0],p[1]-1,1)/864e5+25568+p[2];return p[0]<1900||p[0]>9999||s<61||s>2958465?NE:s},
YEAR:as=>part(as,0),MONTH:as=>part(as,1),DAY:as=>part(as,2)};
function ev(n){const k=n[0];
if(k<2)return k==0?n[1]:val(n[1],n[2]);if(k==2)return VE;
if(k==4){const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return n[1]=='%'?x/100:x==0?0:-x}
if(k==6)return F[n[1]]?F[n[1]](n[2]):NM;
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=='&')return toS(a)+toS(b);
if('<>='.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=toN(a),y=toN(b);
if(op=='/'&&y==0)return DE;
if(op=='^'){if(x==0)return y==0?NE:y<0?DE:0;const p=Math.pow(x,y);return Number.isNaN(p)?NE:fin(p)}
return fin(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y)}
const fmt=v=>isE(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):String(v);
return fs.map(f=>String.fromCharCode(64+f.c)+f.r+'\t'+fmt(val(f.c,f.r))+'\n').join('')}
for(const id of rd(I)){mk(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',book(rf(I+'/'+id+'/workbook.txt','utf8')))}
