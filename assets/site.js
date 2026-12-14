const menu=document.querySelector('#menu');
function toggle(open){
 document.querySelector('#nav').classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus();}
});
const tabs=document.querySelectorAll('[data-view]');
for(const tab of tabs)tab.onclick=()=>{
 for(const b of tabs)b.setAttribute('aria-pressed',String(b===tab));
 const image=document.querySelector('#screen');
 document.querySelector('#hint').textContent=tab.dataset.hint;
 image.src='assets/'+tab.dataset.view;
 image.alt='FirstSteps · '+tab.textContent;
 document.querySelector('#zoom').href=image.src;
 document.querySelector('#full').href=image.src;
};
const save=document.querySelector('#save');
if(save)save.onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['Cinnabar 0.16.0-rc.4.1\n'+document.querySelector('#topic').value+'\n'+document.querySelector('#report').value],{type:'text/plain'}));
 a.download='Cinnabar-report.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
