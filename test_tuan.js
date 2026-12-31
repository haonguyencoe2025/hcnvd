const fs=require('fs'),vm=require('vm'),s=fs.readFileSync(process.argv[2]||'index.html','utf8');
let n=0,bad=0;for(const m of s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){if(/src=|json/.test(m[1])||!m[2].trim())continue;n++;try{new vm.Script(m[2])}catch(e){bad++;console.log('LỖI CÚ PHÁP:',e.message)}}
console.log('script:',n,'lỗi:',bad);
const line=p=>s.split('\n').find(l=>l.startsWith(p));
eval(line('function ktD')+'\n'+s.slice(s.indexOf('function dstat'),s.indexOf('s("thGT")]}}',s.indexOf('function dstat'))+12));
var inDb=()=>true,S={doituong:[],kiemtra:[['Vượng','2026-12-29','2026-12-29'],['Duyên','2026-12-28','2026-12-28'],['Hằng KA','2026-12-22','2026-12-28'],['Kính','2026-12-15','2026-12-23']].map(x=>({ten:x[0],ngay:x[1],ngayXP:x[2]}))};
for(const [w,a,b] of [[3,'2026-12-17','2026-12-23'],[4,'2026-12-24','2026-12-30']])console.log('Tuần',w,':',dstat([],a,b).kt.map(k=>k.ten).join(', '));
