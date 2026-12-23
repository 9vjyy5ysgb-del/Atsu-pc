const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const views=['home','remote','devices','files','notes','tools'];
function showView(name){views.forEach(v=>$('#view-'+v).classList.toggle('active',v===name));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#pageName').textContent=name[0].toUpperCase()+name.slice(1);$('.sidebar').classList.remove('open');if(name==='notes')renderNotes();if(name==='devices')renderDevices();if(name==='home')updateCounts();}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$$('.quick-card').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.go)));
$('#menuBtn').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
let selectedFiles=[];
$('#fileInput').addEventListener('change',e=>{selectedFiles=[...selectedFiles,...[...e.target.files].map(f=>({name:f.name,size:f.size,type:f.type||'File'}))];renderFiles();e.target.value='';});
function renderFiles(){let q=$('#fileSearch').value.toLowerCase();let rows=selectedFiles.filter(f=>f.name.toLowerCase().includes(q));$('#fileTotal').textContent=selectedFiles.length+' files selected';$('#fileCount').textContent=selectedFiles.length;$('#fileList').innerHTML=rows.length?rows.map(f=>`<div class="file-row"><div class="file-type">${(f.name.split('.').pop()||'FILE').slice(0,4).toUpperCase()}</div><div><strong>${escapeHtml(f.name)}</strong><small>${f.type||'File'} · ${formatSize(f.size)}</small></div></div>`).join(''):'<div class="empty-state"><span>▤</span><b>No matching files</b><p>Try another search or add files.</p></div>';}
$('#fileSearch').addEventListener('input',renderFiles);
function formatSize(n){if(n<1024)return n+' B';if(n<1048576)return (n/1024).toFixed(1)+' KB';return (n/1048576).toFixed(1)+' MB'}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let notes=JSON.parse(localStorage.getItem('atsuNotes')||'[]'),activeId=null;
function saveNotes(){localStorage.setItem('atsuNotes',JSON.stringify(notes));updateCounts();renderNotes();}
function updateCounts(){$('#noteCount').textContent=notes.length;$('#fileCount').textContent=selectedFiles.length;}
function renderNotes(){let list=$('#notesList');list.innerHTML=notes.length?notes.map(n=>`<button class="note-item ${n.id===activeId?'active':''}" data-id="${n.id}"><b>${escapeHtml(n.title||'Untitled note')}</b><small>${new Date(n.updated).toLocaleDateString()}</small></button>`).join(''):'<div class="empty-state"><b>No notes yet</b><p>Create your first note.</p></div>';$$('.note-item').forEach(b=>b.onclick=()=>openNote(b.dataset.id));}
function openNote(id){activeId=id;let n=notes.find(x=>x.id===id);$('#noteTitle').value=n?.title||'';$('#noteBody').value=n?.body||'';renderNotes();}
function newNote(){let n={id:String(Date.now()),title:'',body:'',updated:Date.now()};notes.unshift(n);activeId=n.id;saveNotes();openNote(n.id);$('#noteTitle').focus();}
function updateNote(){if(!activeId)return;let n=notes.find(x=>x.id===activeId);if(!n)return;n.title=$('#noteTitle').value;n.body=$('#noteBody').value;n.updated=Date.now();localStorage.setItem('atsuNotes',JSON.stringify(notes));$('#saveStatus').textContent='Saved on this device';renderNotes();updateCounts();}
$('#newNote').onclick=newNote;$('#noteTitle').addEventListener('input',updateNote);$('#noteBody').addEventListener('input',updateNote);
$('#deleteNote').onclick=()=>{if(!activeId)return;notes=notes.filter(n=>n.id!==activeId);activeId=null;$('#noteTitle').value='';$('#noteBody').value='';saveNotes();toast('Note deleted');};
if(notes.length)openNote(notes[0].id);else{renderNotes();$('#noteTitle').value='';$('#noteBody').value='';}
let calc='';$$('[data-calc]').forEach(b=>b.onclick=()=>{let v=b.dataset.calc;if(v==='C')calc='';else if(v==='='){try{if(!/^[0-9+\-*/.() ]+$/.test(calc))throw 0;let result=Function('"use strict";return ('+calc+')')();calc=Number.isFinite(result)?String(result):'Error';}catch{calc='Error';}}else if(calc==='Error')calc=v;else calc+=v;$('#calcDisplay').value=calc||'0';});
$('#copyText').onclick=async()=>{try{await navigator.clipboard.writeText($('#textPad').value);$('#copyStatus').textContent='Copied';}catch{$('#copyStatus').textContent='Clipboard access unavailable';}};
$('#pairBtn').onclick=()=>toast('Windows companion setup is not available yet.');
let devices=JSON.parse(localStorage.getItem('atsuDevices')||'[]');
function renderDevices(){const el=$('#deviceList');if(!el)return;el.innerHTML=devices.length?devices.map(d=>`<article class="device-row"><div class="device-symbol">${d.type==='iPhone'?'●':d.type==='Android phone'?'◆':'▣'}</div><div class="device-info"><b>${escapeHtml(d.name)}</b><small>${escapeHtml(d.type)} · Added ${new Date(d.added).toLocaleDateString()}</small><span class="device-status">Awaiting owner setup</span></div><button class="text-btn danger" data-remove-device="${d.id}">Remove</button></article>`).join(''):'<div class="empty-state"><span>⌁</span><b>No devices added</b><p>Add a device above to begin its authorised setup.</p></div>';$$('[data-remove-device]').forEach(b=>b.onclick=()=>{devices=devices.filter(d=>d.id!==b.dataset.removeDevice);localStorage.setItem('atsuDevices',JSON.stringify(devices));renderDevices();toast('Device removed from this list');});}
$('#deviceForm').addEventListener('submit',e=>{e.preventDefault();if(!$('#deviceConsent').checked)return;devices.unshift({id:String(Date.now()),name:$('#deviceName').value.trim(),type:$('#deviceType').value,added:Date.now()});localStorage.setItem('atsuDevices',JSON.stringify(devices));$('#deviceForm').reset();renderDevices();toast('Device added. Owner setup is still required.');});
renderDevices();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
updateCounts();