(function(){
  var rm=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sc=document.getElementById("scroller");
  if(sc){
    function by(d){sc.scrollBy({left:d*sc.clientWidth*0.8,behavior:rm?"auto":"smooth"})}
    var p=document.getElementById("tl-prev"),n=document.getElementById("tl-next");
    if(p)p.addEventListener("click",function(){by(-1)});
    if(n)n.addEventListener("click",function(){by(1)});
    document.querySelectorAll(".jump").forEach(function(b){b.addEventListener("click",function(){
      var t=document.getElementById(b.dataset.j);
      if(t){if(t.hidden){var a=document.querySelector('.flt[data-f="all"]');if(a)a.click()}
        sc.scrollTo({left:t.offsetLeft-4,behavior:rm?"auto":"smooth"})}})});
    document.querySelectorAll(".flt").forEach(function(b){b.addEventListener("click",function(){
      var f=b.dataset.f;
      document.querySelectorAll(".flt").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
      sc.querySelectorAll(".ev").forEach(function(e){e.hidden=!(f==="all"||e.dataset.t===f)});
      sc.scrollLeft=0})});
    var down=false,sx=0,sl=0,moved=false;
    sc.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse"||e.target.closest("a,button"))return;down=true;moved=false;sx=e.clientX;sl=sc.scrollLeft});
    window.addEventListener("pointermove",function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;sc.classList.add("drag")}if(moved)sc.scrollLeft=sl-dx});
    window.addEventListener("pointerup",function(){if(!down)return;down=false;sc.classList.remove("drag")});
  }
  document.querySelectorAll(".flt2").forEach(function(b){b.addEventListener("click",function(){
    var f=b.dataset.f;
    document.querySelectorAll(".flt2").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
    document.querySelectorAll(".fund").forEach(function(c){c.hidden=!(f==="all"||c.dataset.k===f)})})});
})();
