document.addEventListener("DOMContentLoaded", () => {
  const menu=document.querySelector(".menu"), links=document.querySelector(".navlinks");
  if(menu&&links){menu.addEventListener("click",()=>{const open=links.classList.toggle("show");menu.setAttribute("aria-expanded",String(open));});links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("show");menu.setAttribute("aria-expanded","false");}));}
  const modal=document.getElementById("dghLoginModal");
  const openLogin=()=>{if(modal){modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");}};
  const closeLogin=()=>{if(modal){modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");}};
  document.querySelectorAll("[data-dgh-login-open]").forEach(b=>b.addEventListener("click",openLogin));
  document.querySelectorAll("[data-dgh-login-close]").forEach(b=>b.addEventListener("click",closeLogin));
  if(location.hash==="#student-login")openLogin();
  // Only the Founder Story has a Hindi/English switch.
  const founderButtons=document.querySelectorAll("[data-founder-language]");
  const setFounderLanguage=lang=>{
    document.querySelectorAll(".founder-about.lang-hi").forEach(el=>el.hidden=lang!=="hi");
    document.querySelectorAll(".founder-about.lang-en").forEach(el=>el.hidden=lang!=="en");
    founderButtons.forEach(btn=>{const active=btn.dataset.founderLanguage===lang;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active));});
  };
  if(founderButtons.length){founderButtons.forEach(btn=>btn.addEventListener("click",()=>setFounderLanguage(btn.dataset.founderLanguage)));setFounderLanguage("en");}

  // Basic protection against casual image saving on touch and desktop devices.
  // This discourages long-press/context-menu and drag-to-desktop; it cannot stop screenshots.
  document.querySelectorAll("img").forEach(img=>{
    img.setAttribute("draggable","false");
    img.style.webkitTouchCallout="none";
    img.style.webkitUserSelect="none";
    img.style.userSelect="none";
  });
  document.addEventListener("contextmenu",event=>{
    if(event.target && event.target.closest && event.target.closest("img")) event.preventDefault();
  });
  document.addEventListener("dragstart",event=>{
    if(event.target && event.target.closest && event.target.closest("img")) event.preventDefault();
  });
  const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
});