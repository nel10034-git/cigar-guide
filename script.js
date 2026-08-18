
const quiz = [
 {q:"What strength level do you prefer?", sub:"Think about the intensity you enjoy from start to finish.",
  a:[
   ["Mild","Light, easy-going intensity", {strength:1,body:1}],
   ["Mild-Medium","Noticeable flavor without much weight",{strength:2,body:2}],
   ["Medium","Balanced richness and intensity",{strength:3,body:3}],
   ["Medium-Full","Rich, substantial and satisfying",{strength:4,body:4}],
   ["Full","Maximum intensity and body",{strength:5,body:5}]
 ]},
 {q:"How do you feel about pepper and spice?", sub:"This is about peppery sensation—not flavor complexity.",
  a:[
   ["Love it","Bring on the pepper",{spice:5}],
   ["Like it","Some spice is welcome",{spice:4}],
   ["Neutral","Balanced spice is fine",{spice:3}],
   ["Dislike it","Prefer smooth profiles",{spice:2}],
   ["Strongly dislike it","Avoid overpowering spice",{spice:1}]
 ]},
 {q:"Which flavor notes do you enjoy most?", sub:"Pick the closest match to what you want to taste.",
  a:[
   ["Sweet & creamy","Cream, caramel, vanilla, mild sweetness",{sweet:5,creamy:5}],
   ["Nutty & woody","Almond, cashew, cedar, oak",{nutty:5,woody:5}],
   ["Earthy","Soil, mineral, leather, roasted notes",{earth:5}],
   ["Coffee & cocoa","Espresso, cocoa, dark chocolate",{coffee:5,cocoa:5}],
   ["Floral & aromatic","Flowers, tea, spice, aromatic lift",{floral:5}]
  ]},
 {q:"Do you prefer straight tobacco or infused cigars?", sub:"This separates natural tobacco character from added flavor.",
  a:[
   ["Straight / uninfused","Natural tobacco first",{natural:5,infused:0}],
   ["Mostly straight","Mostly natural",{natural:4,infused:1}],
   ["Either","Open to both",{natural:3,infused:3}],
   ["Mostly infused","Added flavor is welcome",{natural:1,infused:4}],
   ["Infused","I want pronounced added flavor",{natural:0,infused:5}]
  ]},
 {q:"Which growing region interests you most?", sub:"Country is a starting point; subregion and blend still matter.",
  a:[
   ["Dominican Republic","Sweet, aromatic, creamy and balanced",{dr:5,nic:1,hon:1,mex:1,cr:2}],
   ["Nicaragua","Rich, earthy, powerful and varied",{dr:1,nic:5,hon:2,mex:1,cr:1}],
   ["Honduras","Earthy, woody, structured",{dr:1,nic:2,hon:5,mex:2,cr:1}],
   ["Mexico","Dark, rich, earthy-sweet wrapper character",{dr:1,nic:1,hon:2,mex:5,cr:1}],
   ["Costa Rica","Balanced, woody, nuanced and naturally sweet",{dr:2,nic:1,hon:1,mex:1,cr:5}]
  ]},
 {q:"What body do you prefer?", sub:"Body is the perceived weight and richness of the smoke.",
  a:[
   ["Light","Delicate and airy",{body:1}],
   ["Medium","Balanced weight",{body:3}],
   ["Full","Dense and substantial",{body:5}]
  ]},
 {q:"What matters most when choosing a cigar?", sub:"This determines what we prioritize in your recommendations.",
  a:[
   ["Flavor","Give me memorable flavor",{priority:"flavor"}],
   ["Smoothness","I want an easy, polished smoke",{priority:"smooth"}],
   ["Strength","Intensity matters most",{priority:"strength"}],
   ["Aroma","I want an aromatic experience",{priority:"aroma"}],
   ["Construction","Burn and draw come first",{priority:"construction"}],
   ["Value","Give me the best experience for the money",{priority:"value"}]
 ]}
];

let state={step:0,answers:[],score:{}};
const quizEl=document.querySelector("#quiz");
if(quizEl){
  renderQuiz();
}
function renderQuiz(){
  const q=quiz[state.step];
  document.querySelector("#qnum").textContent=state.step+1;
  document.querySelector("#qtotal").textContent=quiz.length;
  document.querySelector("#progress").style.width=((state.step+1)/quiz.length*100)+"%";
  document.querySelector("#question").textContent=q.q;
  document.querySelector("#sub").textContent=q.sub;
  const box=document.querySelector("#answers"); box.innerHTML="";
  q.a.forEach((item,i)=>{
    const b=document.createElement("button"); b.className="answer";
    b.innerHTML=`<b>${item[0]}</b><span>${item[1]}</span>`;
    b.onclick=()=>choose(i);
    box.appendChild(b);
  });
  document.querySelector("#back").style.visibility=state.step?"visible":"hidden";
}
function choose(i){
  state.answers[state.step]=i;
  if(state.step<quiz.length-1){state.step++;renderQuiz()}
  else{calculate();localStorage.setItem("cigarProfile",JSON.stringify(state));location.href="results.html"}
}
function merge(obj){
  Object.entries(obj).forEach(([k,v])=>{
    if(typeof v==="number")state.score[k]=(state.score[k]||0)+v;
    else state.score[k]=v;
  })
}
function calculate(){
  state.score={};
  quiz.forEach((q,idx)=>{const a=q.a[state.answers[idx]];if(a)merge(a[2])});
}
document.querySelector("#back")?.addEventListener("click",()=>{if(state.step>0){state.step--;renderQuiz()}});

function profileFromScore(s){
  if(s.dr>=s.nic && s.dr>=s.hon && s.dr>=s.mex && s.dr>=s.cr && s.spice<=2 && s.natural>=4)
    return {name:"Smooth Dominican",tag:"Your strongest match",desc:"Medium to medium-full cigars built around sweet, creamy, aromatic natural tobacco with spice kept in check.",region:"Dominican Republic",strength:"Medium – Medium Full",spice:"Low",flavors:"Sweet • Creamy • Nutty • Woody",image:"assets/cigar_guide_formal.png",recs:[
      ["Ashton Classic","Dominican Republic","Mild-Medium","Creamy, cedar, nuts"],
      ["Arturo Fuente Don Carlos","Dominican Republic","Medium-Full","Cedar, cocoa, sweetness"],
      ["La Aurora 1495","Dominican Republic","Medium","Sweet wood, coffee, balanced earth"],
      ["Davidoff Signature","Dominican Republic","Mild-Medium","Cream, cedar, gentle sweetness"]
    ]};
  if(s.sweet>=s.creamy && s.creamy>=4 && s.spice<=3)
    return {name:"Sweet & Creamy Medium",tag:"Flavor-first match",desc:"You favor polished medium-bodied cigars where sweetness, cream and natural tobacco lead the experience.",region:"Dominican Republic / Honduras",strength:"Medium",spice:"Low – Moderate",flavors:"Sweet • Creamy • Cocoa • Cedar",image:"assets/cigar_guide_casual.png",recs:[
      ["Ashton Classic","Dominican Republic","Mild-Medium","Creamy, cedar, nuts"],
      ["Arturo Fuente Hemingway","Dominican Republic","Medium","Wood, coffee, sweetness"],
      ["Rocky Patel Vintage 1999","Dominican Republic","Medium","Cream, cedar, toast"],
      ["La Aurora 1495","Dominican Republic","Medium","Sweet wood, coffee, earth"]
    ]};
  if(s.earth>=4 && s.body>=4 && s.spice<=3)
    return {name:"Earthy Medium-Full",tag:"Rich but controlled",desc:"You want substantial smoke and earthy depth without turning the experience into a pepper bomb.",region:"Honduras / Dominican Republic / Mexico",strength:"Medium – Medium Full",spice:"Low – Moderate",flavors:"Earth • Wood • Cocoa • Leather",image:"assets/cigar_guide_aficionado.png",recs:[
      ["Arturo Fuente Don Carlos","Dominican Republic","Medium-Full","Cedar, cocoa, earth"],
      ["Rocky Patel Vintage 1999","Dominican Republic","Medium","Earth, cream, cedar"],
      ["La Aurora 1495","Dominican Republic","Medium","Wood, coffee, earth"],
      ["San Andrés-wrapped blends","Mexico","Medium-Full","Earth, cocoa, coffee"]
    ]};
  if(s.nic>=s.dr && s.nic>=s.hon && s.spice>=4)
    return {name:"Spice-Seeking Nicaraguan",tag:"Intensity explorer",desc:"You enjoy the pepper, earth and intensity that make Nicaraguan tobacco so distinctive.",region:"Nicaragua",strength:s.strength>=4?"Medium-Full – Full":"Medium – Full",spice:"High",flavors:"Pepper • Earth • Cocoa • Coffee",image:"assets/cigar_guide_aficionado.png",recs:[
      ["Drew Estate Herrera Estelí","Nicaragua","Medium-Full","Pepper, coffee, earth"],
      ["A.J. Fernandez New World","Nicaragua","Medium-Full","Earth, cocoa, spice"],
      ["Oliva Serie V","Nicaragua","Medium-Full","Earth, coffee, pepper"],
      ["My Father Le Bijou 1922","Nicaragua","Full","Pepper, cedar, earth"]
    ]};
  return {name:"Balanced Explorer",tag:"Versatile palate",desc:"Your answers span several flavor families. Start with balanced medium-bodied blends and branch out by region.",region:"Dominican Republic • Nicaragua • Honduras",strength:"Medium",spice:"Moderate",flavors:"Wood • Nut • Earth • Sweetness",image:"assets/cigar_guide_casual.png",recs:[
    ["Ashton Classic","Dominican Republic","Mild-Medium","Cream, cedar, nuts"],
    ["La Aurora 1495","Dominican Republic","Medium","Sweet wood, coffee"],
    ["A.J. Fernandez New World","Nicaragua","Medium-Full","Earth, cocoa, spice"],
    ["Rocky Patel Vintage 1999","Dominican Republic","Medium","Cream, cedar, toast"]
  ]};
}
if(location.pathname.endsWith("results.html")){
  const saved=JSON.parse(localStorage.getItem("cigarProfile")||"null");
  const s=saved?.score||{dr:5,spice:1,natural:5,sweet:5,creamy:5,body:4};
  const p=profileFromScore(s);
  document.querySelector("#resultName").textContent=p.name;
  document.querySelector("#resultTag").textContent=p.tag;
  document.querySelector("#resultDesc").textContent=p.desc;
  document.querySelector("#resultRegion").textContent=p.region;
  document.querySelector("#resultStrength").textContent=p.strength;
  document.querySelector("#resultSpice").textContent=p.spice;
  document.querySelector("#resultFlavors").textContent=p.flavors;
  document.querySelector("#resultImage").src=p.image;
  document.querySelector("#recommendations").innerHTML=p.recs.map(r=>`<div class="card"><div class="card-body"><span class="pill">${r[2]}</span><h3>${r[0]}</h3><p>${r[1]} • ${r[3]}</p><a class="btn alt" href="https://www.google.com/search?q=${encodeURIComponent(r[0]+" cigar")}" target="_blank" rel="noopener">Research cigar</a></div></div>`).join("");
}
