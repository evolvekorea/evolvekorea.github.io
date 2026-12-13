'use strict';
const tabs=document.querySelector('.ek-tabs');
if(tabs){
 const cards=[...document.querySelectorAll('.ek-game')];
 const buttons=[...tabs.querySelectorAll('button')];
 tabs.addEventListener('click',event=>{
  const chosen=event.target.closest('button[data-os]');
  if(!chosen)return;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(chosen===b)));
  let count=0;
  for(const card of cards){
   card.hidden=chosen.dataset.os==='ios' && card.dataset.ios!=='1';
   for(const link of card.querySelectorAll('.ek-stores a')){
    const os=link.hostname==='apps.apple.com'?'ios':'android';
    link.hidden=chosen.dataset.os!=='all' && chosen.dataset.os!==os;
   }
   if(!card.hidden)count++;
  }
  document.getElementById('total').textContent=count;
 });
 tabs.hidden=false;
}
