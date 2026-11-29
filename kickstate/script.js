
const sneakers = [
 {id:1, brand:"Jordan", name:"Air Jordan 1 High OG Chicago", price:11500, cat:"Basketball / Retro", tags:["retro","color","collect","high"], desc:"The red, white and black icon that started it all."},
 {id:2, brand:"Jordan", name:"Air Jordan 4 Military Black", price:12500, cat:"Basketball / Retro", tags:["retro","white","collect","high"], desc:"Clean white and black with mesh panels and bold lines."},
 {id:3, brand:"Jordan", name:"Air Jordan 3 White Cement", price:11800, cat:"Basketball / Retro", tags:["retro","white","collect","high"], desc:"Elephant print details on a crisp white base."},
 {id:4, brand:"Jordan", name:"Air Jordan 11 Concord", price:13500, cat:"Basketball / Dress", tags:["clean","white","collect","high"], desc:"Patent leather shine, a formal classic."},
 {id:5, brand:"Nike", name:"Nike Dunk Low Panda", price:6500, cat:"Streetwear", tags:["street","dark","daily","low"], desc:"Black and white, goes with everything."},
 {id:6, brand:"Nike", name:"Nike Air Force 1 Low White", price:5800, cat:"Streetwear / Classic", tags:["clean","white","daily","low"], desc:"The all-white staple of street style."},
 {id:7, brand:"Nike", name:"Nike SB Dunk Low", price:6900, cat:"Skate", tags:["street","color","sport","low"], desc:"Padded tongue and grippy sole built for skating."},
 {id:8, brand:"Nike", name:"Nike Air Max 90", price:7200, cat:"Running / Retro", tags:["sport","color","daily","low"], desc:"Visible Air cushioning and a layered upper."},
 {id:9, brand:"Adidas", name:"Adidas Samba OG", price:5500, cat:"Terrace / Retro", tags:["retro","white","daily","low"], desc:"Slim football shoe turned street favorite."},
 {id:10, brand:"Adidas", name:"Adidas Campus 00s", price:5400, cat:"Streetwear / Retro", tags:["street","dark","daily","low"], desc:"Chunky suede look with a skater feel."},
 {id:11, brand:"Adidas", name:"Adidas Forum Low", price:5600, cat:"Basketball / Retro", tags:["retro","white","daily","low"], desc:"80s court style with a strap detail."},
 {id:12, brand:"Adidas", name:"Adidas Yeezy 350 V2", price:14000, cat:"Lifestyle / Knit", tags:["street","color","collect","low"], desc:"Soft Primeknit upper and Boost comfort."},
 {id:13, brand:"New Balance", name:"New Balance 550", price:6200, cat:"Basketball / Retro", tags:["retro","white","daily","low"], desc:"Vintage basketball look in clean leather."},
 {id:14, brand:"New Balance", name:"New Balance 9060", price:7800, cat:"Lifestyle / Chunky", tags:["street","color","daily","low"], desc:"Futuristic chunky shape with plush cushioning."},
 {id:15, brand:"New Balance", name:"New Balance 2002R", price:7500, cat:"Running / Retro", tags:["sport","color","daily","low"], desc:"Y2K runner with great comfort."},
 {id:16, brand:"ASICS", name:"ASICS GEL-1130", price:6400, cat:"Running / Retro", tags:["sport","white","daily","low"], desc:"Early 2000s runner with GEL cushioning."},
 {id:17, brand:"Vans", name:"Vans Old Skool", price:3800, cat:"Skate / Classic", tags:["clean","dark","sport","low"], desc:"Canvas and suede with the side stripe."},
 {id:18, brand:"Converse", name:"Converse Chuck 70", price:4500, cat:"Classic / Canvas", tags:["clean","dark","daily","high"], desc:"The premium take on the classic canvas high-top."},
 {id:19, brand:"Nike", name:"Nike Kobe 6 Protro", price:9800, cat:"Basketball / Performance", tags:["sport","color","sport","low"], desc:"Snakeskin-inspired low-top built for fast guards."},
 {id:20, brand:"Nike", name:"Nike LeBron 21", price:10500, cat:"Basketball / Performance", tags:["sport","dark","sport","high"], desc:"Cushioned, supportive and made for power players."},
 {id:21, brand:"Nike", name:"Nike KD 17", price:8200, cat:"Basketball / Performance", tags:["sport","white","sport","low"], desc:"Lightweight and smooth for scorers."},
 {id:22, brand:"Nike", name:"Nike Ja 1", price:5900, cat:"Basketball / Performance", tags:["sport","color","sport","low"], desc:"Quick, grippy and bold for explosive guards."},
 {id:23, brand:"Jordan", name:"Air Jordan 6 Infrared", price:12000, cat:"Basketball / Retro", tags:["retro","dark","collect","high"], desc:"Black with infrared accents, a championship classic."},
 {id:24, brand:"Adidas", name:"Adidas Harden Vol. 8", price:6800, cat:"Basketball / Performance", tags:["sport","color","sport","low"], desc:"Comfortable cushioning for step-back scorers."},
 {id:25, brand:"Puma", name:"Puma MB.03", price:7400, cat:"Basketball / Performance", tags:["street","color","sport","high"], desc:"Wild colors and a bold look from the LaMelo line."},
 {id:26, brand:"Under Armour", name:"Under Armour Curry 12", price:8600, cat:"Basketball / Performance", tags:["sport","white","sport","low"], desc:"Low and light for shooters."}
];
const brands = ["Nike","Jordan","Adidas","New Balance","ASICS","Vans","Converse","Puma","Under Armour"];
const questions = [
 {q:"What style do you like?", key:0, opts:[["Retro classics","retro"],["Streetwear","street"],["Sporty","sport"],["Clean and simple","clean"]]},
 {q:"Which color do you prefer?", key:1, opts:[["White","white"],["Dark tones","dark"],["Bold colors","color"]]},
 {q:"How will you use them?", key:2, opts:[["Every day","daily"],["Sports or skating","sport"],["Collecting","collect"]]},
 {q:"Preferred silhouette?", key:3, opts:[["Low-top","low"],["High-top","high"]]}
];


let activeBrand = "All";
let searchText = "";
let showAll = false;
let favorites = JSON.parse(localStorage.getItem("kickstateFavs") || "[]");
let quizStep = 0, quizAnswers = [];
const $ = id => document.getElementById(id);


function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""); }
function peso(n){ return "\u20B1" + n.toLocaleString(); }
function imgSrc(s){ return "images/" + slug(s.name) + ".png"; }
// Fallback: a drawn sneaker if the photo file is missing
const fallback = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><path d="M15 85 L25 40 Q60 35 80 55 L110 60 Q150 62 185 80 L185 95 L15 95Z" fill="#e10600"/><path d="M15 95 H185 V104 H15Z" fill="#222"/></svg>');
function imgTag(s){ return '<img src="'+imgSrc(s)+'" alt="'+s.name+'" loading="lazy" onerror="this.onerror=null;this.src=\''+fallback+'\'">'; }
function toast(msg){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),1800); }
function byId(id){ return sneakers.find(s=>s.id==id); }


function cardHTML(s){
 const on = favorites.includes(s.id);
 return '<article class="card"><button class="heart '+(on?"on":"")+'" data-fav="'+s.id+'" aria-label="Favorite">'+(on?"\u2665":"\u2661")+'</button>'+
  '<div class="pic">'+imgTag(s)+'</div><div class="info"><small>'+s.brand+'</small><h4>'+s.name+'</h4><span class="price">'+peso(s.price)+'</span>'+
  '<button class="btn small" data-view="'+s.id+'">View details</button></div></article>';
}
function render(){

 const list = sneakers.filter(s => (activeBrand==="All"||s.brand===activeBrand||(activeBrand==="Basketball"&&s.cat.indexOf("Basketball")===0)) &&
   (s.name+" "+s.brand).toLowerCase().includes(searchText.toLowerCase()));
 const shown = list;
 $("grid").innerHTML = shown.map(cardHTML).join("");
 $("empty").hidden = list.length>0;
 $("resultCount").textContent = list.length + " pairs";
 $("viewAllBtn").hidden = true;
 $("featuredGrid").innerHTML = [1,5,9,14].map(i=>cardHTML(byId(i))).join("");
 const favs = sneakers.filter(s=>favorites.includes(s.id));
 $("favGrid").innerHTML = favs.map(cardHTML).join("");
 $("favEmpty").hidden = favs.length>0;
 $("favCount").textContent = favs.length;
 document.querySelectorAll("#filters .chip").forEach(c=>c.classList.toggle("active",c.dataset.brand===activeBrand));
}


function buildFilters(){
 $("filters").innerHTML = ["All","Basketball",...brands].map(b=>'<button class="chip" data-brand="'+b+'">'+b+'</button>').join("");
 $("brandRow").innerHTML = brands.map(b=>'<button data-brandgo="'+b+'">'+b+'</button>').join("");
}
function setBrand(b){ activeBrand=b; render(); }
function resetAll(){ activeBrand="All"; searchText=""; showAll=false; $("searchInput").value=""; render(); }


function toggleFav(id){
 const i = favorites.indexOf(id);
 if(i>-1){ favorites.splice(i,1); toast("Removed from favorites"); } else { favorites.push(id); toast("Saved to favorites"); }
 localStorage.setItem("kickstateFavs", JSON.stringify(favorites));
 render();
 if(!$("modal").hidden) openModal(id);
}


function openModal(id){
 const s = byId(id);
 $("modalBody").innerHTML = '<div class="pic">'+imgTag(s)+'</div><small class="muted">'+s.brand+' &middot; '+s.cat+'</small><h3>'+s.name+'</h3><p>'+s.desc+'</p><p class="price">'+peso(s.price)+' <span class="muted">(demo price)</span></p>'+
  '<div class="row"><button class="btn small" data-fav="'+id+'">'+(favorites.includes(id)?"\u2665 Remove favorite":"\u2661 Add to favorites")+'</button><button class="btn ghost small" data-cmp="'+id+'">Add to compare</button></div>';
 $("modal").hidden = false;
}
function closeModal(){ $("modal").hidden = true; }


function showQuiz(){
 if(quizStep < questions.length){
  const q = questions[quizStep];
  $("quizStep").textContent = (quizStep+1)+" / "+questions.length;
  $("quizBox").innerHTML = '<div class="quiz-q"><h4>'+q.q+'</h4>'+q.opts.map(o=>'<button class="opt" data-ans="'+o[1]+'">'+o[0]+'</button>').join("")+'</div>';
  return;
 }

 const scored = sneakers.map(s=>({s, pts:s.tags.filter((t,i)=>t===quizAnswers[i]).length})).sort((a,b)=>b.pts-a.pts).slice(0,2);
 $("quizStep").textContent = "Done";
 $("quizBox").innerHTML = '<p class="muted">Your top matches:</p><div class="result">'+scored.map(r=>cardHTML(r.s)).join("")+'</div><div class="row"><button class="btn small" id="retake">Retake Quiz</button></div>';
}
function answerQuiz(v){ quizAnswers.push(v); quizStep++; showQuiz(); }
function retakeQuiz(){ quizStep=0; quizAnswers=[]; showQuiz(); }


function buildSelects(){
 const opts = '<option value="">Choose sneaker</option>'+sneakers.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join("");
 $("selA").innerHTML = opts; $("selB").innerHTML = opts;
}
function compareNow(){
 const a=$("selA").value, b=$("selB").value;
 if(!a||!b){ toast("Choose two sneakers first"); return; }
 $("compareOut").innerHTML = [byId(a),byId(b)].map(s=>'<div class="cmp"><div class="pic">'+imgTag(s)+'</div><b>'+s.name+'</b><p>'+s.brand+'</p><p class="price">'+peso(s.price)+'</p><p>'+s.cat+'</p><p>'+s.desc+'</p></div>').join("");
}
function clearCompare(){
 $("selA").value=""; $("selB").value="";
 $("compareOut").innerHTML = '<p class="muted">Pick two sneakers above to compare them.</p>';
}
function addToCompare(id){
 
 if(!$("selA").value) $("selA").value=id; else $("selB").value=id;
 closeModal();
 if($("selA").value && $("selB").value) compareNow();
 $("compare").scrollIntoView();
}


document.addEventListener("click", e=>{
 const t = e.target.closest("button, a"); if(!t) return;
 if(t.dataset.fav) toggleFav(+t.dataset.fav);
 else if(t.dataset.view) openModal(+t.dataset.view);
 else if(t.dataset.cmp) addToCompare(+t.dataset.cmp);
 else if(t.dataset.ans) answerQuiz(t.dataset.ans);
 else if(t.dataset.brandgo){ setBrand(t.dataset.brandgo); $("collection").scrollIntoView(); }
 else if(t.dataset.brand && t.classList.contains("chip")) setBrand(t.dataset.brand);
 else if(t.id==="brandAll"){ resetAll(); $("collection").scrollIntoView(); }
 else if(t.id==="retake") retakeQuiz();
 else if(t.id==="closeModal") closeModal();
 if(t.closest("#menu")) $("menu").classList.remove("open");
});
$("modal").addEventListener("click", e=>{ if(e.target.id==="modal") closeModal(); });
$("searchInput").addEventListener("input", e=>{ searchText=e.target.value.trim(); render(); });
$("searchBtn").addEventListener("click", ()=>{ render(); $("collection").scrollIntoView(); });
$("searchInput").addEventListener("keydown", e=>{ if(e.key==="Enter") $("collection").scrollIntoView(); });
$("fastSearch").addEventListener("click", e=>{ e.preventDefault(); $("searchInput").focus(); window.scrollTo({top:0,behavior:"smooth"}); });
$("resetBtn").addEventListener("click", resetAll);
$("viewAllBtn").addEventListener("click", ()=>{ showAll=true; render(); });
$("clearFavs").addEventListener("click", ()=>{ favorites=[]; localStorage.setItem("kickstateFavs","[]"); render(); toast("Favorites cleared"); });
$("compareBtn").addEventListener("click", compareNow);
$("clearCompare").addEventListener("click", clearCompare);
$("burger").addEventListener("click", ()=>$("menu").classList.toggle("open"));
$("loginBtn").addEventListener("click", ()=>{ const b=$("loginBtn"); const on=b.textContent==="Log in"; b.textContent=on?"Hi, Guest":"Log in"; toast(on?"Demo login: welcome, Guest":"Logged out"); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); });


function init(){
 buildFilters(); buildSelects();
 $("heroImg").src = imgSrc(byId(1)); $("heroImg").onerror = function(){ this.onerror=null; this.src=fallback; };
 render(); showQuiz();
}
init();
