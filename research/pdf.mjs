import{createRequire}from'module';const{chromium}=createRequire('/home/user/x.js')('playwright');
const b=await chromium.launch({args:['--no-sandbox']});
const p=await b.newPage();
await p.goto('file://'+process.cwd()+'/research/tabla-eleccion-clinica.html');
await p.waitForTimeout(2500); await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:'research/Meridian-Tabla-Eleccion-de-Clinica.pdf',width:'216mm',height:'279mm',printBackground:true});
const bad=await p.evaluate(()=>[...document.querySelectorAll('.page')].filter(c=>c.scrollHeight>c.clientHeight+1).map(c=>'+'+(c.scrollHeight-c.clientHeight)+'px'));
console.log('overflow:',bad.length?bad:'none');
await b.close();
