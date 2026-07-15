(function(){
  const app=()=>document.getElementById("app");
  const esc=s=>String(s).replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]));
  function math(tex,display=true){try{return katex.renderToString(tex,{throwOnError:false,displayMode:display})}catch(e){return esc(tex)}}
  function render(html){app().innerHTML=`<section class="screen">${html}</section>`;window.scrollTo({top:0,behavior:"smooth"})}
  function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2200)}
  function stars(n){return "★".repeat(n)+"☆".repeat(3-n)}
  function modal(title,body){const el=document.createElement("div");el.className="modal-backdrop";el.innerHTML=`<div class="modal"><button class="icon-button modal-close" aria-label="ปิด">✕</button><h2>${title}</h2>${body}</div>`;document.body.appendChild(el);el.querySelector(".modal-close").onclick=()=>el.remove();el.onclick=e=>{if(e.target===el)el.remove()}}
  function categoryName(c){return CATEGORY_LABELS[c]||c}
  window.UI={render,math,toast,stars,modal,esc,categoryName};
})();
