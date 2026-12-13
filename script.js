document.addEventListener("DOMContentLoaded", () => {
  const menu=document.querySelector(".menu"), links=document.querySelector(".navlinks");
  if(menu&&links){menu.addEventListener("click",()=>{const open=links.classList.toggle("show");menu.setAttribute("aria-expanded",String(open));});links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("show");menu.setAttribute("aria-expanded","false");}));}
  const modal=document.getElementById("dghLoginModal");
  const openLogin=()=>{if(modal){modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");}};
  const closeLogin=()=>{if(modal){modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");}};
  document.querySelectorAll("[data-dgh-login-open]").forEach(b=>b.addEventListener("click",openLogin));
  document.querySelectorAll("[data-dgh-login-close]").forEach(b=>b.addEventListener("click",closeLogin));
  if(location.hash==="#student-login")openLogin();
  // Keep the official brand identity and English brand messaging untranslated.
  document.querySelectorAll(".brand,.brand-name,.brand-heading,.footer-brand").forEach(el=>{el.classList.add("notranslate");el.setAttribute("translate","no");});
  document.querySelectorAll("p,small,strong,h1,h2,h3").forEach(el=>{
    const value=(el.textContent||"").trim().replace(/\\s+/g," ");
    if(value==="Learn Today. Grow Tomorrow."){el.classList.add("notranslate");el.setAttribute("translate","no");}
  });
  const localButtons=document.querySelectorAll("[data-language]");
  const setLocalLanguage=lang=>{
    document.querySelectorAll(".lang-hi").forEach(n=>n.hidden=lang!=="hi");
    document.querySelectorAll(".lang-en").forEach(n=>n.hidden=lang!=="en");
    localButtons.forEach(b=>{const active=b.dataset.language===lang;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
    document.documentElement.lang=lang;
  };
  if(localButtons.length){localButtons.forEach(b=>b.addEventListener("click",()=>setLocalLanguage(b.dataset.language)));setLocalLanguage("en");}
  const nav=document.querySelector(".navlinks");
  if(nav&&!document.querySelector(".dgh-language-control")){
    const group=document.createElement("div");group.className="dgh-language-control";group.setAttribute("role","group");group.setAttribute("aria-label","Choose website language");
    group.innerHTML='<button type="button" data-site-language="hi">हिंदी</button><button type="button" data-site-language="en" class="is-active">English</button>';nav.appendChild(group);
  }
  if(!document.getElementById("google_translate_element")){const holder=document.createElement("div");holder.id="google_translate_element";holder.setAttribute("aria-hidden","true");document.body.appendChild(holder);}
  window.googleTranslateElementInit=function(){if(window.google&&google.translate)new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"en,hi",autoDisplay:false},"google_translate_element");};
  if(!window.googleTranslateLoaded){window.googleTranslateLoaded=true;const t=document.createElement("script");t.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";t.async=true;document.head.appendChild(t);}
  const setLanguage=lang=>{
    document.cookie="googtrans=/en/"+lang+";path=/;max-age=31536000;SameSite=Lax";
    document.cookie="googtrans=/en/"+lang+";path=/;domain="+location.hostname+";max-age=31536000;SameSite=Lax";
    document.querySelectorAll("[data-site-language]").forEach(b=>{const active=b.dataset.siteLanguage===lang;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});
    if(localButtons.length)setLocalLanguage(lang);else location.reload();
  };
  document.querySelectorAll("[data-site-language]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.siteLanguage)));
  const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
});