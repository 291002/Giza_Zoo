/* Plain light / dark toggle. The choice is remembered in this browser. */
(function(){
const root=document.documentElement,el=document.getElementById('theme');let tm;
const show=()=>el.setAttribute('aria-checked',root.dataset.theme==='dark');
el.addEventListener('click',()=>{
 root.classList.add('theming');clearTimeout(tm);tm=setTimeout(()=>root.classList.remove('theming'),650);
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';show();
 try{localStorage.setItem('gizazoo.theme',root.dataset.theme)}catch{}
});
show();
})();
