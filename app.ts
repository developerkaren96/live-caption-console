import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Live Caption Console</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Live Caption Console</h1><p>Monitor and search a simulated real-time caption stream.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const lines=['Welcome to the live session.','Audio levels are stable.','The next speaker will join shortly.','Please review the transcript for accuracy.','We have reached the end of the agenda.'];
let items:core.Caption[]=[], timer:number|undefined, index=0;
view('<section class="panel stack"><div class="row between"><h2>Caption feed</h2><span class="pill" id="status" role="status">Disconnected</span></div><div class="row"><button class="primary" id="connect">Connect demo stream</button><button id="clear">Clear</button><label class="field grow">Search captions<input id="search" placeholder="Filter transcript"></label></div><p class="muted">This feed simulates a streaming service locally. No microphone is used.</p><div id="feed" aria-live="polite"></div></section>');
function render(){const filtered=core.filterCaptions(items,el<HTMLInputElement>('#search').value);el('#feed').innerHTML=filtered.length?filtered.map(c=>'<div class="item"><small>#'+c.sequence+' · '+c.time.toFixed(1)+'s</small><p>'+esc(c.text)+'</p></div>').join(''):'<div class="empty">No captions to display.</div>';}
function stop(){window.clearInterval(timer);timer=undefined;el('#status').textContent='Disconnected';el('#connect').textContent='Connect demo stream';}
el('#connect').onclick=()=>{
  if(timer!==undefined){stop();return;}
  el('#status').textContent='Connected';el('#connect').textContent='Disconnect';
  timer=window.setInterval(()=>{items=core.appendCaption(items,{sequence:index+1,time:index*1.5,text:lines[index%lines.length]});index++;render();},1500);
};
el('#clear').onclick=()=>{items=[];render();};
el<HTMLInputElement>('#search').oninput=render;render();

