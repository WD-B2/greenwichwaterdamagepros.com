(function(){
"use strict";
var root=document.documentElement;
var drawer=document.getElementById("drawer");
var openBtn=document.querySelector(".menu-btn");
var closeBtn=document.querySelector(".drawer-close");
function setDrawer(o){
  if(!drawer){return;}
  drawer.classList.toggle("open",o);
  drawer.setAttribute("aria-hidden",o?"false":"true");
  if(openBtn){openBtn.setAttribute("aria-expanded",o?"true":"false");}
  root.style.overflow=o?"hidden":"";
  if(o&&closeBtn){closeBtn.focus();}
  if(!o&&openBtn){openBtn.focus();}
}
if(openBtn){openBtn.addEventListener("click",function(){setDrawer(true);});}
if(closeBtn){closeBtn.addEventListener("click",function(){setDrawer(false);});}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
    setDrawer(false);
    document.querySelectorAll(".has-drop.open").forEach(function(d){d.classList.remove("open");});
  }
});
window.addEventListener("resize",function(){if(window.innerWidth>768){setDrawer(false);}});
if(drawer){drawer.addEventListener("click",function(e){if(e.target.closest("a")){root.style.overflow="";}});}
document.querySelectorAll(".has-drop>button").forEach(function(b){
  b.addEventListener("click",function(){
    var li=b.parentElement;var o=li.classList.toggle("open");
    b.setAttribute("aria-expanded",o?"true":"false");
  });
});
document.addEventListener("click",function(e){
  if(!e.target.closest(".has-drop")){document.querySelectorAll(".has-drop.open").forEach(function(d){d.classList.remove("open");});}
});
document.querySelectorAll(".faq-q").forEach(function(q){
  q.addEventListener("click",function(){
    var item=q.closest(".faq-item");var a=item.querySelector(".faq-a");
    var o=!item.classList.contains("open");
    item.classList.toggle("open",o);
    q.setAttribute("aria-expanded",o?"true":"false");
    a.style.maxHeight=o?a.scrollHeight+"px":"0px";
  });
});
window.addEventListener("resize",function(){
  document.querySelectorAll(".faq-item.open .faq-a").forEach(function(a){a.style.maxHeight=a.scrollHeight+"px";});
});
})();
