(function(){
  // ---- edit these to change the shop ----
  var COLORS=[{n:"Blossom",c:"#eeb0bc"},{n:"Sage",c:"#a9c5a0"},{n:"Honey",c:"#e6bb55"},{n:"Terracotta",c:"#d58a65"},{n:"Oat",c:"#eadfcb"}];
  var SIZES=[{n:"Mini",d:"Pocket-sized",p:6500},{n:"Classic",d:"Desk buddy",p:9500}];
  var MODES=[{n:"Simple Buddy",d:"A friendly check-in companion",p:0},{n:"Personalised Pal",d:"Comfort settings for how you think and feel",p:2500}];
  var IMG_DIR="assets/images/Lieli_Product_Images/";
  var EXTS=[".png",".jpg",".jpeg",".webp"];   // put your real extension first, e.g. [".jpg"]

  var st={c:0,s:1,m:0};
  var $=function(i){return document.getElementById(i)};
  function pkr(n){return "PKR "+n.toLocaleString("en-US")}

  /* ---------- product photo: Lieli_<Pocket|Desk>_<Colour> ---------- */
  function setPalImage(base){
    var img=$("pal-img");
    if(!img||img.dataset.base===base)return;
    img.dataset.base=base;
    var i=0;
    img.style.opacity=0;
    img.onload=function(){img.style.opacity=1};
    img.onerror=function(){
      i++;
      if(i<EXTS.length)img.src=base+EXTS[i];
      else console.warn("Image not found:",base+"(.png/.jpg/.jpeg/.webp)");
    };
    img.src=base+EXTS[0];
  }

  /* ---------- light / dark ---------- */
  var root=document.documentElement;
  function setTheme(t,save){
    root.setAttribute("data-theme",t);
    $("theme-label").textContent=t==="dark"?"Light Mode":"Dark Mode";
    if(save){try{localStorage.setItem("pp-theme",t)}catch(e){}}
  }
  var saved=null;try{saved=localStorage.getItem("pp-theme")}catch(e){}
  setTheme(saved||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),false);
  $("theme").onclick=function(){setTheme(root.getAttribute("data-theme")==="dark"?"light":"dark",true)};

  /* ---------- views ---------- */
  function show(v){
    $("v-home").classList.toggle("on",v!=="shop");
    $("v-shop").classList.toggle("on",v==="shop");
    if(v==="shop")window.scrollTo(0,0);
    try{history.replaceState(null,"","#"+v)}catch(e){}
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest("[data-go]");if(!a)return;
    e.preventDefault();
    show(a.dataset.go);
    var j=a.dataset.jump;
    if(j)setTimeout(function(){var t=$(j);if(t)t.scrollIntoView({behavior:"smooth"})},40);
  });
  window.addEventListener("hashchange",function(){if(location.hash==="#shop")show("shop");else if(location.hash==="#home")show("home")});
  if(location.hash==="#shop")show("shop");

  /* ---------- shop ---------- */
  function btn(list,box,key,fmt){
    box.innerHTML="";
    list.forEach(function(o,i){
      var b=document.createElement("button");b.className="ch";b.type="button";
      b.setAttribute("aria-pressed",st[key]===i);b.innerHTML=fmt(o);
      b.onclick=function(){st[key]=i;render()};box.appendChild(b);
    });
  }
  function render(){
    var box=$("colors");box.innerHTML="";
    COLORS.forEach(function(o,i){
      var b=document.createElement("button");b.className="sw";b.type="button";
      b.style.background=o.c;b.title=o.n;b.setAttribute("aria-label",o.n);
      b.setAttribute("aria-pressed",st.c===i);b.onclick=function(){st.c=i;render()};box.appendChild(b);
    });
    btn(SIZES,$("sizes"),"s",function(o){return o.n+" · "+pkr(o.p)+"<small>"+o.d+"</small>"});
    btn(MODES,$("modes"),"m",function(o){return o.n+(o.p?" · +"+pkr(o.p):"")+"<small>"+o.d+"</small>"});
    $("custom").classList.toggle("on",st.m===1);
    $("s-color").textContent=COLORS[st.c].n;
    $("s-size").textContent=SIZES[st.s].n;
    $("s-mode").textContent=MODES[st.m].n;
    $("s-name").textContent=$("pname").value||"—";
    $("s-total").textContent=pkr(SIZES[st.s].p+MODES[st.m].p);
    setPalImage(IMG_DIR+"Lieli_"+(st.s===0?"Pocket":"Desk")+"_"+COLORS[st.c].n);
    var ex=[];
    if(st.m===1){
      var v=$("cond").value;if(v!=="Prefer not to say")ex.push(v);
      document.querySelectorAll("#custom input[type=checkbox]:checked").forEach(function(c){ex.push(c.dataset.n)});
    }
    $("s-extras").textContent=ex.join(" · ");
  }
  document.addEventListener("input",function(e){if(e.target.closest("#v-shop"))render()});
  $("order").onclick=function(){$("thanks").style.display="block"};
  render();
})();