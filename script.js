// NCERT catalogue demo for Classes 9–12.
// IMPORTANT: These are sample listings and editable demo prices, not verified live stock or official NCERT prices.
// Confirm the current edition, language, syllabus and availability before selling any physical copy.
const books = [
  // Class 9 — current 2026–27 syllabus titles; check the official portal for the latest subject-wise releases.
  {id:901,classNo:9,title:"Ganita Prakash",subject:"Mathematics",author:"NCERT",price:120,cover:"#376b8b",label:"CLASS IX · MATHEMATICS"},
  {id:902,classNo:9,title:"Exploration",subject:"Science",author:"NCERT",price:150,cover:"#56745c",label:"CLASS IX · SCIENCE"},
  {id:903,classNo:9,title:"Kaveri",subject:"English",author:"NCERT",price:100,cover:"#b76b4b",label:"CLASS IX · ENGLISH"},
  {id:904,classNo:9,title:"Malhar",subject:"Hindi",author:"NCERT",price:100,cover:"#94704d",label:"CLASS IX · HINDI"},
  {id:905,classNo:9,title:"Social Science",subject:"Social Science",author:"NCERT",price:150,cover:"#7a648b",label:"CLASS IX · CHECK LATEST EDITION"},
  // Class 10 — common NCERT titles; language and edition options may vary.
  {id:1001,classNo:10,title:"Mathematics",subject:"Mathematics",author:"NCERT",price:140,cover:"#376b8b",label:"CLASS X · MATHEMATICS"},
  {id:1002,classNo:10,title:"Science",subject:"Science",author:"NCERT",price:165,cover:"#56745c",label:"CLASS X · SCIENCE"},
  {id:1003,classNo:10,title:"First Flight",subject:"English",author:"NCERT",price:70,cover:"#b76b4b",label:"CLASS X · ENGLISH"},
  {id:1004,classNo:10,title:"Footprints Without Feet",subject:"English Supplementary",author:"NCERT",price:35,cover:"#806b8c",label:"CLASS X · SUPPLEMENTARY"},
  {id:1005,classNo:10,title:"Kshitij",subject:"Hindi",author:"NCERT",price:60,cover:"#94704d",label:"CLASS X · HINDI"},
  {id:1006,classNo:10,title:"Kritika",subject:"Hindi Supplementary",author:"NCERT",price:30,cover:"#9b625d",label:"CLASS X · SUPPLEMENTARY"},
  {id:1007,classNo:10,title:"India and the Contemporary World II",subject:"History",author:"NCERT",price:125,cover:"#68765e",label:"CLASS X · HISTORY"},
  {id:1008,classNo:10,title:"Contemporary India II",subject:"Geography",author:"NCERT",price:65,cover:"#4f8190",label:"CLASS X · GEOGRAPHY"},
  {id:1009,classNo:10,title:"Understanding Economic Development",subject:"Economics",author:"NCERT",price:65,cover:"#9a784d",label:"CLASS X · ECONOMICS"},
  {id:1010,classNo:10,title:"Democratic Politics II",subject:"Political Science",author:"NCERT",price:80,cover:"#74678c",label:"CLASS X · POLITICAL SCIENCE"},
  // Class 11 — common subject and stream titles.
  {id:1101,classNo:11,title:"Mathematics",subject:"Mathematics",author:"NCERT",price:180,cover:"#376b8b",label:"CLASS XI · MATHEMATICS"},
  {id:1102,classNo:11,title:"Physics Part I",subject:"Physics",author:"NCERT",price:130,cover:"#536b83",label:"CLASS XI · PHYSICS"},
  {id:1103,classNo:11,title:"Physics Part II",subject:"Physics",author:"NCERT",price:105,cover:"#405b73",label:"CLASS XI · PHYSICS"},
  {id:1104,classNo:11,title:"Chemistry Part I",subject:"Chemistry",author:"NCERT",price:155,cover:"#9a674d",label:"CLASS XI · CHEMISTRY"},
  {id:1105,classNo:11,title:"Chemistry Part II",subject:"Chemistry",author:"NCERT",price:105,cover:"#a64f45",label:"CLASS XI · CHEMISTRY"},
  {id:1106,classNo:11,title:"Biology",subject:"Biology",author:"NCERT",price:200,cover:"#56745c",label:"CLASS XI · BIOLOGY"},
  {id:1107,classNo:11,title:"Hornbill",subject:"English Core",author:"NCERT",price:50,cover:"#b76b4b",label:"CLASS XI · ENGLISH"},
  {id:1108,classNo:11,title:"Snapshots",subject:"English Supplementary",author:"NCERT",price:35,cover:"#806b8c",label:"CLASS XI · ENGLISH"},
  {id:1109,classNo:11,title:"Themes in World History",subject:"History",author:"NCERT",price:155,cover:"#8b7554",label:"CLASS XI · HISTORY"},
  {id:1110,classNo:11,title:"Fundamentals of Physical Geography",subject:"Geography",author:"NCERT",price:80,cover:"#4f8190",label:"CLASS XI · GEOGRAPHY"},
  {id:1111,classNo:11,title:"Indian Economic Development",subject:"Economics",author:"NCERT",price:85,cover:"#9a784d",label:"CLASS XI · ECONOMICS"},
  {id:1112,classNo:11,title:"Indian Constitution at Work",subject:"Political Science",author:"NCERT",price:100,cover:"#74678c",label:"CLASS XI · POLITICAL SCIENCE"},
  {id:1113,classNo:11,title:"Business Studies",subject:"Business Studies",author:"NCERT",price:115,cover:"#68765e",label:"CLASS XI · COMMERCE"},
  {id:1114,classNo:11,title:"Accountancy Part I",subject:"Accountancy",author:"NCERT",price:125,cover:"#9b625d",label:"CLASS XI · COMMERCE"},
  {id:1115,classNo:11,title:"Psychology",subject:"Psychology",author:"NCERT",price:120,cover:"#94704d",label:"CLASS XI · ELECTIVE"},
  // Class 12 — common subject and stream titles.
  {id:1201,classNo:12,title:"Mathematics Part I",subject:"Mathematics",author:"NCERT",price:115,cover:"#c59b54",label:"CLASS XII · MATHEMATICS"},
  {id:1202,classNo:12,title:"Mathematics Part II",subject:"Mathematics",author:"NCERT",price:130,cover:"#b77f91",label:"CLASS XII · MATHEMATICS"},
  {id:1203,classNo:12,title:"Physics Part I",subject:"Physics",author:"NCERT",price:170,cover:"#a36d3f",label:"CLASS XII · PHYSICS"},
  {id:1204,classNo:12,title:"Physics Part II",subject:"Physics",author:"NCERT",price:140,cover:"#8e633d",label:"CLASS XII · PHYSICS"},
  {id:1205,classNo:12,title:"Chemistry Part I",subject:"Chemistry",author:"NCERT",price:170,cover:"#9a674d",label:"CLASS XII · CHEMISTRY"},
  {id:1206,classNo:12,title:"Chemistry Part II",subject:"Chemistry",author:"NCERT",price:115,cover:"#a64f45",label:"CLASS XII · CHEMISTRY"},
  {id:1207,classNo:12,title:"Biology",subject:"Biology",author:"NCERT",price:170,cover:"#56745c",label:"CLASS XII · BIOLOGY"},
  {id:1208,classNo:12,title:"Flamingo",subject:"English Core",author:"NCERT",price:45,cover:"#b76b4b",label:"CLASS XII · ENGLISH"},
  {id:1209,classNo:12,title:"Vistas",subject:"English Supplementary",author:"NCERT",price:40,cover:"#806b8c",label:"CLASS XII · ENGLISH"},
  {id:1210,classNo:12,title:"Themes in Indian History Part I",subject:"History",author:"NCERT",price:80,cover:"#8b7554",label:"CLASS XII · HISTORY"},
  {id:1211,classNo:12,title:"Themes in Indian History Part II",subject:"History",author:"NCERT",price:95,cover:"#987a50",label:"CLASS XII · HISTORY"},
  {id:1212,classNo:12,title:"Themes in Indian History Part III",subject:"History",author:"NCERT",price:115,cover:"#77634d",label:"CLASS XII · HISTORY"},
  {id:1213,classNo:12,title:"Fundamentals of Human Geography",subject:"Geography",author:"NCERT",price:65,cover:"#4f8190",label:"CLASS XII · GEOGRAPHY"},
  {id:1214,classNo:12,title:"India: People and Economy",subject:"Geography",author:"NCERT",price:95,cover:"#557d83",label:"CLASS XII · GEOGRAPHY"},
  {id:1215,classNo:12,title:"Microeconomics",subject:"Economics",author:"NCERT",price:65,cover:"#9a784d",label:"CLASS XII · ECONOMICS"},
  {id:1216,classNo:12,title:"Macroeconomics",subject:"Economics",author:"NCERT",price:65,cover:"#b18b54",label:"CLASS XII · ECONOMICS"},
  {id:1217,classNo:12,title:"Contemporary World Politics",subject:"Political Science",author:"NCERT",price:100,cover:"#74678c",label:"CLASS XII · POLITICAL SCIENCE"},
  {id:1218,classNo:12,title:"Business Studies Part I",subject:"Business Studies",author:"NCERT",price:95,cover:"#68765e",label:"CLASS XII · COMMERCE"},
  {id:1219,classNo:12,title:"Business Studies Part II",subject:"Business Studies",author:"NCERT",price:75,cover:"#5b725a",label:"CLASS XII · COMMERCE"},
  {id:1220,classNo:12,title:"Accountancy Part I",subject:"Accountancy",author:"NCERT",price:100,cover:"#9b625d",label:"CLASS XII · COMMERCE"},
  {id:1221,classNo:12,title:"Accountancy Part II",subject:"Accountancy",author:"NCERT",price:115,cover:"#8b554e",label:"CLASS XII · COMMERCE"},
  {id:1222,classNo:12,title:"Psychology",subject:"Psychology",author:"NCERT",price:125,cover:"#94704d",label:"CLASS XII · ELECTIVE"}
];

let cart = JSON.parse(localStorage.getItem("paperPagesCart") || "[]");
const pageName = document.body.dataset.page || "home";
const bookGrid = document.getElementById("bookGrid");
const cartOverlay = document.getElementById("cartOverlay");
const toast = document.getElementById("toast");
let toastTimer;
function money(amount){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount);}
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
function renderBooks(){
  if(!bookGrid)return;
  const search=document.getElementById("searchInput");
  const classFilter=document.getElementById("classFilter");
  const sortSelect=document.getElementById("sortSelect");
  const term=search?search.value.trim().toLowerCase():"";
  const fixedClass=pageName.startsWith("class-")?pageName.split("-")[1]:null;
  if(fixedClass && classFilter){classFilter.value=fixedClass;classFilter.disabled=true;}
  const classValue=fixedClass || (classFilter?classFilter.value:"all");
  const sort=sortSelect?sortSelect.value:"featured";
  let visible=books.filter(book=>(classValue==="all"||String(book.classNo)===classValue)&&(book.title+" "+book.author+" "+book.subject+" class "+book.classNo).toLowerCase().includes(term));
  if(sort==="low")visible.sort((a,b)=>a.price-b.price);if(sort==="high")visible.sort((a,b)=>b.price-a.price);
  if(pageName==="home")visible=visible.slice(0,6);
  bookGrid.innerHTML=visible.map(book=>`<article class="book-card"><div class="book-cover"><img class="book-cover-image" src="assets/covers/${book.id}.svg" alt="Decorative practice cover for ${book.title}, Class ${book.classNo} ${book.subject}" loading="lazy"></div><div class="book-info"><div><h3>${book.title}</h3><p>Class ${book.classNo} · ${book.subject}</p></div><span class="book-price">${money(book.price)}</span></div><button class="add-button" data-add="${book.id}">ADD TO BAG ＋</button></article>`).join("");
  const empty=document.getElementById("emptyState");if(empty)empty.hidden=visible.length!==0;
  const heading=document.getElementById("catalogTitle");if(heading&&fixedClass)heading.innerHTML=`Class ${fixedClass} <em>collection!</em> 📚`;
}
function saveCart(){localStorage.setItem("paperPagesCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(row=>row.id===id);if(item)item.qty+=1;else cart.push({id,qty:1});saveCart();showToast("Textbook added to your bag!");}
function changeQty(id,change){const item=cart.find(row=>row.id===id);if(!item)return;item.qty+=change;if(item.qty<=0)cart=cart.filter(row=>row.id!==id);saveCart();}
function renderCart(){const count=cart.reduce((sum,item)=>sum+item.qty,0);const countEl=document.getElementById("cartCount");if(countEl)countEl.textContent=count;const label=document.getElementById("cartItemLabel");if(label)label.textContent=`(${count})`;
 const rows=cart.map(item=>{const book=books.find(b=>b.id===item.id);if(!book)return "";return `<div class="cart-row"><div class="mini-cover"><img src="assets/covers/${book.id}.svg" alt="${book.title} cover"></div><div><strong>${book.title}</strong><small>Class ${book.classNo} · ${money(book.price)} each</small><div class="qty-controls"><button data-qty="${book.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${book.id}" data-change="1">+</button></div><button class="remove-item" data-remove="${book.id}">Remove</button></div><strong>${money(book.price*item.qty)}</strong></div>`;}).join("");
 const items=document.getElementById("cartItems");if(items)items.innerHTML=rows||'<p class="empty-state">Your bag is waiting for a textbook.</p>';const total=cart.reduce((sum,item)=>{const b=books.find(book=>book.id===item.id);return sum+(b?b.price*item.qty:0)},0);const subtotal=document.getElementById("cartSubtotal");if(subtotal)subtotal.textContent=money(total);}
function openCart(){if(cartOverlay){cartOverlay.hidden=false;document.body.style.overflow="hidden";}}
function closeCart(){if(cartOverlay){cartOverlay.hidden=true;document.body.style.overflow="";}}
if(bookGrid)bookGrid.addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(button)addToCart(Number(button.dataset.add));});
const cartItems=document.getElementById("cartItems");if(cartItems)cartItems.addEventListener("click",event=>{const qty=event.target.closest("[data-qty]"),remove=event.target.closest("[data-remove]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.change));if(remove){cart=cart.filter(item=>item.id!==Number(remove.dataset.remove));saveCart();}});
const searchInput=document.getElementById("searchInput");if(searchInput)searchInput.addEventListener("input",renderBooks);
const classFilter=document.getElementById("classFilter");if(classFilter)classFilter.addEventListener("change",renderBooks);
const sortSelect=document.getElementById("sortSelect");if(sortSelect)sortSelect.addEventListener("change",renderBooks);
const openCartButton=document.getElementById("openCart");if(openCartButton)openCartButton.addEventListener("click",openCart);
["closeCart","closeCartX"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("click",closeCart);});
const checkout=document.getElementById("checkoutButton");if(checkout)checkout.addEventListener("click",()=>showToast(cart.length?"Demo checkout only. Payment is not connected yet.":"Add a textbook before checkout."));
const form=document.getElementById("contactForm");if(form)form.addEventListener("submit",event=>{event.preventDefault();showToast("Thanks! This demo form is not connected yet.");form.reset();});
const menu=document.getElementById("menuToggle");if(menu)menu.addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
renderBooks();renderCart();
