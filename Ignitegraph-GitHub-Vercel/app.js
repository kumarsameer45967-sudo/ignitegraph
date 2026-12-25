const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
function toggleNav(show,restore=false){
  nav.classList.toggle('open',show);
  document.body.classList.toggle('nav-open',show);
  menu.setAttribute('aria-expanded',String(show));
  menu.setAttribute('aria-label',show?'Close navigation':'Open navigation');
  menu.querySelector('.menu-label').textContent=show?'Close':'Menu';
  document.querySelector('main').inert=show;
  document.querySelector('footer').inert=show;
  if(show)nav.querySelector('[aria-current="page"],a').focus({preventScroll:true});
  else if(restore)menu.focus({preventScroll:true});
}
if(menu&&nav){
  window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches&&nav.classList.contains('open'))toggleNav(false)});
  menu.addEventListener('click',()=>toggleNav(!nav.classList.contains('open'),true));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))toggleNav(false)});
  document.addEventListener('keydown',e=>{
    if(!nav.classList.contains('open'))return;
    if(e.key==='Escape'){e.preventDefault();toggleNav(false,true)}
    if(e.key==='Tab'){
      const nodes=[...document.querySelectorAll('.topbar a,.topbar button')].filter(n=>n.getClientRects().length);
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
}
const form=document.getElementById('project-form');
if(form){
  const requestedService=new URLSearchParams(window.location.search).get('service');
  const service=form.elements.service;
  if(requestedService&&Array.from(service.options).some(o=>o.value===requestedService))service.value=requestedService;
  let brief='';
  form.addEventListener('submit',e=>{
    e.preventDefault();const f=new FormData(form);
    brief='IGNITEGRAPH — PROJECT BRIEF\n\nName: '+f.get('name')+'\nEmail: '+f.get('email')+'\nPhone: '+(f.get('phone')||'Not provided')+'\nService: '+f.get('service')+'\nBudget: '+f.get('budget')+'\n\nProject details:\n'+f.get('details');
    document.getElementById('form-output').hidden=false;
    document.getElementById('status').textContent='Your project brief is ready. Copy or download it to share with Ignitegraph.'
  });
  document.getElementById('copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);document.getElementById('status').textContent='Project brief copied.'}catch{document.getElementById('status').textContent='Clipboard unavailable. Download your brief instead.'}});
  document.getElementById('download-brief').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([brief],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='ignitegraph-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
}
