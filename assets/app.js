(function(){
"use strict";
var BANKS={
 classic:{adj:["Palm","Ocean","Sunset","Coral","Flamingo","Biscayne","Marina","Tropical","Golden","Scarlet","Ivory","Azure","Coconut","Harbor","Riviera","Vintage","Velvet","Crystal"],
  noun:["Kings","Outlaws","Bandits","Runners","Sharks","Vipers","Panthers","Royals","Rogues","Falcons","Wolves","Cobras","Barons","Legends","Drifters","Saints"],
  suffix:["Syndicate","Crew","Family","Empire","Cartel","Club","Society","Dynasty","Collective","Brotherhood"]},
 neon:{adj:["Neon","Electric","Cyber","Laser","Ultraviolet","Chrome","Midnight","Pixel","Voltage","Glitch","Hologram","Plasma","Arcade","Digital","Radiant","Vivid","Static","Quantum"],
  noun:["Vipers","Ghosts","Riders","Wolves","Serpents","Phantoms","Jackals","Strikers","Nomads","Reapers","Hunters","Outcasts","Renegades","Specters","Vandals","Foxes"],
  suffix:["Syndicate","Crew","Empire","Collective","Network","Dynasty","Society","Brotherhood","Alliance","Order"]},
 cartel:{adj:["Golden","Iron","Blood","Desert","Sierra","Rio","Santa","Black","Scarlet","Silent","Savage","Royal","Costa","Palma","Oro","Plata","Crimson","Obsidian"],
  noun:["Cobras","Scorpions","Jaguars","Bulls","Kings","Barons","Wolves","Serpents","Hawks","Tigers","Panthers","Vipers","Bandits","Lords","Patrons","Falcons"],
  suffix:["Cartel","Syndicate","Family","Empire","Organization","Dynasty","Alliance","Network","Brotherhood","Federation"]},
 street:{adj:["Concrete","Asphalt","Corner","Alley","Block","Southside","Northside","Eastside","Westside","Brick","Steel","Raw","Gritty","Urban","Harbor","Metro","Downtown","Backstreet"],
  noun:["Kings","Hustlers","Runners","Wolves","Bulldogs","Soldiers","Outlaws","Bandits","Rebels","Hooligans","Scrappers","Nomads","Strikers","Vandals","Jackals","Hyenas"],
  suffix:["Crew","Gang","Family","Syndicate","Mob","Collective","Brotherhood","Posse","Unit","Set"]},
 luxury:{adj:["Velvet","Diamond","Golden","Platinum","Crystal","Marble","Ivory","Champagne","Royal","Imperial","Opal","Sapphire","Emerald","Pearl","Gilded","Prestige","Regal","Sovereign"],
  noun:["Barons","Royals","Monarchs","Aristocrats","Magnates","Tycoons","Sovereigns","Elites","Patrons","Lords","Dukes","Princes","Emperors","Nobles","Icons","Legends"],
  suffix:["Empire","Syndicate","Society","Dynasty","Club","Family","Collective","Alliance","House","Order"]},
 funny:{adj:["Flamingo","Coconut","Banana","Disco","Pickle","Waffle","Turbo","Sleepy","Grumpy","Bouncy","Funky","Wobbly","Cheesy","Spicy","Salty","Noodle","Soggy","Dizzy"],
  noun:["Bandits","Pirates","Penguins","Flamingos","Grandmas","Uncles","Raccoons","Pigeons","Llamas","Donuts","Pickles","Bananas","Tacos","Muffins","Goblins","Ferrets"],
  suffix:["Crew","Club","Gang","Syndicate","Society","Family","Empire","Posse","Collective","Cartel"]}
};
var CATS=Object.keys(BANKS);
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function titleCase(s){return s.replace(/\S+/g,function(w){return w.charAt(0).toUpperCase()+w.slice(1);});}
function makeName(cat,keyword){
  var b=BANKS[cat],adj=pick(b.adj),noun=pick(b.noun),suffix=pick(b.suffix),r=Math.random();
  if(keyword){
    var k=titleCase(keyword);
    var patterns=[
      k+" "+noun+" "+suffix,
      "The "+k+" "+suffix,
      adj+" "+k+" "+suffix,
      k+" "+adj+" "+noun,
      "The "+adj+" "+k,
      k+" "+suffix,
      adj+" "+k+" "+noun,
      "The "+k+" "+noun
    ];
    return pick(patterns);
  }
  if(r<0.34)return adj+" "+noun+" "+suffix;
  if(r<0.55)return "The "+adj+" "+noun;
  if(r<0.72)return noun+" "+suffix;
  if(r<0.88)return adj+" "+suffix;
  return "The "+noun+" of "+adj+" "+pick(["Bay","Shores","Heights","Palms","Nights"]);
}
var KEY="vc-favorites";
function loadFavs(){try{var v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function saveFavs(f){try{localStorage.setItem(KEY,JSON.stringify(f));}catch(e){}}
var favs=loadFavs();
var resultsEl=document.getElementById("results");
var favListEl=document.getElementById("fav-list");
var favEmptyEl=document.getElementById("fav-empty");
var toastEl=document.getElementById("toast");
var toastTimer=null;
function toast(msg){
  toastEl.textContent=msg;toastEl.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove("show");},1800);
}
function copyText(text,btn){
  function done(){
    toast("Copied: "+text);
    if(btn){var old=btn.textContent;btn.textContent="Copied!";setTimeout(function(){btn.textContent=old;},1400);}
  }
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");
    ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");}catch(e){}
    document.body.removeChild(ta);done();
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  }else{fallback();}
}
function isFav(name){return favs.indexOf(name)!==-1;}
function renderFavs(){
  favListEl.innerHTML="";
  favEmptyEl.style.display=favs.length?"none":"block";
  favs.forEach(function(name){
    var li=document.createElement("li");
    var span=document.createElement("span");span.className="name";span.textContent=name;
    var copy=document.createElement("button");copy.type="button";copy.className="icon-btn";copy.textContent="Copy";
    copy.setAttribute("aria-label","Copy "+name);
    copy.addEventListener("click",function(){copyText(name,copy);});
    var rm=document.createElement("button");rm.type="button";rm.className="icon-btn";rm.textContent="Remove";
    rm.setAttribute("aria-label","Remove "+name+" from favorites");
    rm.addEventListener("click",function(){
      favs=favs.filter(function(f){return f!==name;});saveFavs(favs);renderFavs();syncStars();
    });
    li.appendChild(span);li.appendChild(copy);li.appendChild(rm);
    favListEl.appendChild(li);
  });
}
function syncStars(){
  var stars=resultsEl.querySelectorAll(".star");
  stars.forEach(function(s){
    var on=isFav(s.getAttribute("data-name"));
    s.setAttribute("aria-pressed",on?"true":"false");
    s.textContent=on?"\u2605":"\u2606";
  });
}
function renderNames(names){
  resultsEl.innerHTML="";
  names.forEach(function(name){
    var li=document.createElement("li");
    var span=document.createElement("span");span.className="name";span.textContent=name;
    var copy=document.createElement("button");copy.type="button";copy.className="icon-btn copy-btn";copy.textContent="Copy";
    copy.setAttribute("aria-label","Copy "+name);
    copy.addEventListener("click",function(){copyText(name,copy);});
    var star=document.createElement("button");star.type="button";star.className="icon-btn star";
    star.setAttribute("data-name",name);
    star.setAttribute("aria-label","Save "+name+" to favorites");
    star.setAttribute("aria-pressed",isFav(name)?"true":"false");
    star.textContent=isFav(name)?"\u2605":"\u2606";
    star.addEventListener("click",function(){
      if(isFav(name)){favs=favs.filter(function(f){return f!==name;});toast("Removed from favorites");}
      else{favs.push(name);toast("Saved to favorites");}
      saveFavs(favs);renderFavs();syncStars();
    });
    li.appendChild(span);li.appendChild(copy);li.appendChild(star);
    resultsEl.appendChild(li);
  });
}
function generate(){
  var keyword=document.getElementById("keyword").value.trim().replace(/\s+/g," ");
  var cat=document.getElementById("category").value;
  var seen={},names=[],guard=0;
  while(names.length<10&&guard<600){
    guard++;
    var c=(cat==="all")?pick(CATS):cat;
    var n=makeName(c,keyword);
    if(!seen[n]){seen[n]=true;names.push(n);}
  }
  renderNames(names);
}
document.getElementById("generate").addEventListener("click",generate);
document.getElementById("keyword").addEventListener("keydown",function(e){
  if(e.key==="Enter"){e.preventDefault();generate();}
});
document.getElementById("clear-favs").addEventListener("click",function(){
  favs=[];saveFavs(favs);renderFavs();syncStars();toast("Favorites cleared");
});
renderFavs();
generate();
})();
