const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
function assert(cond,msg){ if(!cond){ console.error('FAIL:',msg); process.exit(1);} console.log('PASS:',msg); }
const files=['index.html','faq.html','form.html','contact.html','privacy.html','css/style.css','README.md'];
files.forEach(f=>assert(fs.existsSync(path.join(root,f)), `exists ${f}`));
const css=fs.readFileSync(path.join(root,'css/style.css'),'utf8');
assert(css.includes('@media(max-width:600px)'),'responsive breakpoint exists');
assert(css.includes('grid-template-columns'),'grid layout exists');
const faq=fs.readFileSync(path.join(root,'faq.html'),'utf8');
assert(faq.includes('faq-q'),'FAQ accordion markup');
const form=fs.readFileSync(path.join(root,'form.html'),'utf8');
assert(form.includes('name="email"') && form.includes('ライバー応募'),'form fields');
const readme=fs.readFileSync(path.join(root,'README.md'),'utf8');
assert(readme.includes('13409168') && readme.includes('crowdworks.jp'),'README references job');
console.log('All tests passed');
