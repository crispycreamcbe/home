const products = [
  {name:"Milk Bread",category:"Bread",image:"milk-bread.jpg",desc:"Soft, fluffy and milk-rich bread with a mild, rich taste.",tag:"Multiple Sizes | Retail & Wholesale"},
  {name:"Sandwich Bread",category:"Bread",image:"sandwich-bread.jpg",desc:"Soft and even-textured bread, ideal for delicious sandwiches.",tag:"Regular / Large | Retail & Wholesale"},
  {name:"Wheat Bread",category:"Bread",image:"wheat-bread.jpg",desc:"Wholesome bread made with quality wheat.",tag:"High Fibre | Retail & Wholesale"},
  {name:"Burger Buns",category:"Buns & Rolls",image:"burger-buns.jpg",desc:"Soft and fluffy buns, ideal for burgers and sandwiches.",tag:"Plain / Sesame | Retail & Wholesale"},
  {name:"Pav",category:"Buns & Rolls",image:"pav.jpg",desc:"Traditional soft pav, perfect for vada pav, bhaji and more.",tag:"Standard Pack | Retail & Wholesale"},
  {name:"Pizza Base",category:"Bases & Others",image:"pizza-base.jpg",desc:"Ready-to-use pizza bases for homemade or commercial pizzas.",tag:"Multiple Sizes | Retail & Wholesale"},
  {name:"Cream Bun",category:"Buns & Rolls",image:"cream-bun.jpg",desc:"Soft, sweet bun filled with rich and creamy vanilla cream.",tag:"Classic Treat | Retail Supply"},
  {name:"Jam Bun",category:"Buns & Rolls",image:"jam-bun.jpg",desc:"Soft and spongy bun with delicious fruit jam filling.",tag:"Fruit Jam Filled | Retail Supply"},
  {name:"Fruit Bun",category:"Buns & Rolls",image:"fruit-bun.jpg",desc:"Soft and tasty bun enriched with a mix of fruit bits.",tag:"Classic Fruit Mix | Retail Supply"},
  {name:"Coconut Bun",category:"Buns & Rolls",image:"coconut-bun.jpg",desc:"Soft and aromatic bun topped and filled with delicious coconut.",tag:"With Coconut | Retail Supply"},
  {name:"Rusk",category:"Snacks",image:"rusk.jpg",desc:"Crispy, crunchy and delicious, perfect for tea time.",tag:"Classic Rusk | Retail & Wholesale"},
  {name:"Sweet Buns",category:"Buns & Rolls",image:"sweet-buns.jpg",desc:"Soft and delightful sweet buns, a bakery favourite.",tag:"Sugar Topped | Retail Supply"}
];
const grid=document.getElementById("productGrid"), search=document.getElementById("searchInput");
let active="All";
function enquiryUrl(name){return "https://wa.me/919976422440?text="+encodeURIComponent("Hello Crispy Cream, I would like to enquire about "+name+". Please share the details.");}
function render(){
  const q=search.value.trim().toLowerCase();
  const list=products.filter(p=>(active==="All"||p.category===active)&&[p.name,p.category,p.desc].join(" ").toLowerCase().includes(q));
  grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-photo"><img loading="lazy" src="images/${p.image}" alt="${p.name}"></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="tag">${p.tag}</span><a class="enquire" href="${enquiryUrl(p.name)}" target="_blank" rel="noopener">Enquire Now →</a></div></div></article>`).join(""):'<div class="empty">No products found. Try another search.</div>';
}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;active=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
search.addEventListener("input",render);
const toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
render();
