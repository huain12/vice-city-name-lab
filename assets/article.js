(function(){
"use strict";
var toastEl=document.getElementById("toast"),timer=null;
function toast(msg){toastEl.textContent=msg;toastEl.classList.add("show");clearTimeout(timer);timer=setTimeout(function(){toastEl.classList.remove("show");},1800);}
function copyText(text){
  function done(){toast("Copied: "+text);}
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");
    ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");}catch(e){}
    document.body.removeChild(ta);done();
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(fallback);}
  else{fallback();}
}
document.querySelectorAll(".name-chip").forEach(function(chip){
  chip.addEventListener("click",function(){copyText(chip.getAttribute("data-name"));});
});
})();
