const root=document.documentElement, menu=document.querySelector('.menu'),lang=document.querySelector('.lang'), bar=document.querySelector('header');
function setLang(zh){
  root.lang=zh?'zh-CN':'en';
  lang.setAttribute('aria-label',zh?'Switch to English':'切换至中文');
  menu.setAttribute('aria-label',zh?'菜单':'Menu');
  try{localStorage.setItem('lbp_language',root.lang)}catch{}
}
let zh=new URLSearchParams(location.search).get('lang');
try{zh=zh||localStorage.getItem('lbp_language')}catch{}
setLang(zh?.startsWith('zh'));
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  bar.classList.toggle('open',open)
}
lang.onclick=()=>{setLang(root.lang==='en');toggleMenu(false)};
menu.onclick=()=>toggleMenu(!bar.classList.contains('open'));
document.addEventListener('click', e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){toggleMenu(false);menu.focus()}});
bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget))toggleMenu(false)});
