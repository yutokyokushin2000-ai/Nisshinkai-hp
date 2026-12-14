(()=>{
'use strict';
const menu=document.querySelector('.nav-fold');
const summary=menu.querySelector('summary');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;summary.focus();}});
document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target)) menu.open=false;});
window.addEventListener('pageshow',()=>{menu.open=false;});
})();
