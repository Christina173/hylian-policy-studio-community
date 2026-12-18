const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const docEvents={},elements={},storage=new Map(),downloads=new Map(),urlMap=new Map();
function el(id){return elements[id]??={id,innerHTML:'',textContent:'',value:'',open:false,className:'',classList:{add(){},remove(){},toggle(){}},events:{},addEventListener(k,fn){this.events[k]=fn},showModal(){this.open=true},close(){this.open=false},focus(){},click(){if(this.download&&this.href)downloads.set(this.download,urlMap.get(this.href));this.onclick?.()},remove(){},appendChild(){}}}
const document={getElementById:el,addEventListener(k,fn){docEvents[k]=fn},createElement(){return el('download-link')},body:el('body')};
const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const context=vm.createContext({document,localStorage,window:{scrollTo(){},print(){},addEventListener(){}},Blob,TextEncoder,Uint8Array,Uint32Array,DataView,URL:{createObjectURL(b){const u='url'+urlMap.size;urlMap.set(u,b);return u},revokeObjectURL(){}},FormData:class{constructor(target){this.data=target.data}get(k){return this.data[k]}},crypto:require('crypto'),confirm:()=>true,setTimeout:()=>1,clearTimeout(){},console});
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');vm.runInContext(html.split('<script>')[1].split('</script>')[0],context);const run=s=>vm.runInContext(s,context);
(async()=>{
 assert(elements.content.innerHTML.includes('Policy &amp; procedure overview')||elements.content.innerHTML.includes('Policy & procedure overview'));
 assert.equal(run('TEMPLATES.length'),4);
 assert.equal(run('KEY'),'hylian-policy-studio-community-v1');
 assert.equal(run('typeof exportWord'),'undefined');
 assert.equal(run('typeof docx'),'undefined');
 run('seedDemo()');assert.equal(run('state.docs.length'),3);assert.equal(run('state.docs.filter(d=>d.status==="Approved").length'),1);
 run('newDoc("access")');assert.equal(run('state.docs.length'),4);
 const id=run('editorId');assert(run('placeholders(working)')>0);
 assert.throws(()=>run('submitReview()'),/owner/);
 run('working.owner="Security";dirty=true');assert.throws(()=>run('submitReview()'),/template prompts/);
 run('working.title="Test policy <script> & draft";working.sections=working.sections.map(s=>({...s,body:"Original editable content & notes."}));dirty=true;persistDraft()');
 assert(elements.content.innerHTML.includes('Test policy &lt;script&gt; &amp; draft'));assert(!elements.content.innerHTML.includes('Test policy <script>'));
 run('working.sections.push({id:uid(),heading:"Additional section",body:"Draft content"});dirty=true;changeSection(working.sections.at(-1).id,-1)');assert.equal(run('working.sections.at(-2).heading'),'Additional section');
 run('persistDraft();submitReview()');assert.equal(run('find(editorId).status'),'In review');
 assert.throws(()=>run('persistDraft()'),/Only drafts/);
 assert.throws(()=>run('approve("",today(),dayPlus(30),"")'),/approver/);
 run('sendBack("Needs wording clarification")');assert.equal(run('find(editorId).status'),'Draft');
 run('working.sections[0].body="Updated approved content";dirty=true;submitReview();approve("Authorized Manager",today(),dayPlus(30),"Reviewed example")');
 assert.equal(run('find(editorId).status'),'Approved');assert.equal(run('find(editorId).approver'),'Authorized Manager');
 assert.equal(run('find(editorId).history.filter(h=>h.record.status==="Approved").length'),1);
 const approved=run('find(editorId).history.find(h=>h.record.status==="Approved")');
 assert.throws(()=>run('revise("1.0","Duplicate")'),/unused version/);
 run('revise("1.1","New draft for update")');
 assert.equal(run('find(editorId).status'),'Draft');assert.equal(run('find(editorId).version'),'1.1');assert.equal(run('find(editorId).approver'),'');
 assert.equal(run('find(editorId).history.find(h=>h.record.status==="Approved").record.sections[0].body'),'Updated approved content');
 run('working.sections[0].body="Unsaved revision";dirty=true;showPrint(working,"editor");action("back-print")');assert.equal(run('working.sections[0].body'),'Unsaved revision');assert.equal(run('dirty'),true);run('persistDraft()');

 run('exportMarkdown(working)');const md=await [...downloads.values()].at(-1).text();assert(md.includes('NOT A CURRENT APPROVED DOCUMENT'));assert(md.includes('Unsaved revision'));
 run('go("documents");search="Test policy";registerCsv()');const csv=await [...downloads.values()].at(-1).text();assert(csv.includes('Test policy'));assert(!csv.includes('Internal document management policy'));
 assert.equal(run('csvValue("=1+1")'),'"\'=1+1"');
 run('go("reviews")');assert(elements.content.innerHTML.includes('Review queue'));
 run('backup()');const backup=await [...downloads.values()].at(-1).text();assert.equal(JSON.parse(backup).docs.length,4);
 run('action("reset")');assert.equal(run('state.docs.length'),0);
 await elements['import-file'].events.change({target:{files:[{size:backup.length,text:()=>Promise.resolve(backup)}],value:'backup'}});assert.equal(run('state.docs.length'),4);
 const invalid=JSON.parse(backup);invalid.docs[1].code=invalid.docs[0].code;await elements['import-file'].events.change({target:{files:[{size:backup.length,text:()=>Promise.resolve(JSON.stringify(invalid))}],value:'invalid'}});assert.equal(run('state.docs.length'),4);assert(elements.toast.textContent.includes('Import failed'));
 assert.equal(run('find('+JSON.stringify(id)+').history.find(h=>h.record.status==="Approved").org.name'),'Alder Ridge Services (fictional)');
 console.log('PASS: 4 templates, sample data, placeholder and metadata validation, HTML escaping, section sorting, draft save, review locking, return and approve, new revision and saved snapshot preservation, unsaved print-preview preservation, Markdown and filtered CSV, backup/reset/restore, duplicate import rejection, snapshot branding.');

})().catch(e=>{console.error(e);process.exit(1)});
