/* ===== DATA ===== */
const V = "Videos/", P = "Videos Icon/";
const projects = [
 ["Bahrawy Planet","Full Stack","https://bahrawy-planet-chi.vercel.app/",V+"Bahrawy-Planet.mp4",P+"17.PNG","Bilingual (Arabic / English) online bookstore with category filtering, book detail pages, a Why Choose Us section and customer feedback. Built as a fast, SEO-friendly storefront.",["Next.js","React","Tailwind CSS","Dynamic Routes","i18n AR/EN","Vercel"],"New"],
 ["SAFQA E-Auction","Full Stack","https://safqa-navy.vercel.app",V+"Safqa Final Video(1).mp4",P+"16.PNG","Scalable multi-role e-auction platform with dedicated apps for Administrators, Sellers, Buyers and Delivery Agents: product management, order lifecycle tracking, payments, delivery coordination and reporting dashboards.",["React","UI Components","Charts","ASP.Net Core API","SQL Server"],"Featured"],
 ["Ultra Instinct (Son Goku)","Front End","https://ahmed-phenomenal.github.io/Son-Goku/",V+"Son-Goku.mp4",P+"18.PNG","Anime-inspired interactive experience based on Dragon Ball Super. Scroll to charge Goku's energy from base form to silver Ultra Instinct, while his gaze follows your mouse.",["JavaScript","CSS Animations","Scroll Effects","Mouse Tracking","HTML"],"Animation"],
 ["Itachi Uchiha","Front End","https://ahmed-phenomenal.github.io/Itachi/",V+"Itachi.mp4",P+"20.PNG","Cinematic anime-inspired experience dedicated to Itachi Uchiha from Naruto. A dark, atmospheric design with smooth scroll storytelling, layered animations and Sharingan-style visual effects that bring the character to life.",["JavaScript","CSS Animations","Scroll Effects","Responsive","HTML"],"Animation"],
 ["Gojo Satoru","Front End","https://ahmed-phenomenal.github.io/Gojo-Saturo-/",V+"Gojo Saturo.mp4",P+"21.PNG","Interactive tribute to Gojo Satoru from Jujutsu Kaisen. Inspired by his Limitless and Hollow Purple techniques, with glowing energy effects, fluid transitions and an immersive, polished, fully responsive layout.",["JavaScript","CSS Animations","Scroll Effects","Responsive","HTML"],"Animation"],
 ["Hotel System","Full Stack","https://drive.google.com/file/d/1b_6n7L3X66JeLjRUBA-QQxx4sGuUV5H_/view?usp=drive_link",V+"1-Laravel Hotel Project.mp4",P+"1.PNG","Hotel management system where admins add or remove rooms, manage reservations and monitor bookings. Users browse rooms, images and prices and reserve by date and time.",["Laravel","MySQL","HTML","CSS","Responsive"]],
 ["Cart E-Commerce App","React","https://cart-react-ecommerce.vercel.app/",V+"3-Cart Ecommerce React.mp4",P+"2.PNG","Modern e-commerce cart app where users register, log in, browse products, manage their cart and complete purchases with a smooth, responsive shopping flow.",["React","Bootstrap","API"]],
 ["Employee Database","Full Stack","https://drive.google.com/file/d/1lh_Cu6ZEXPsipO0KnC5ncBhzSNVWOGnq/view?usp=drive_link",V+"My Employee Database(1).mp4",P+"19.PNG","Employee Management System with a clean admin dashboard to add, edit, search and delete employee records, organize departments, and track data through a secure, database-driven backend.",["PHP","Laravel","MySQL","Postman","ASP.NET"]],
 ["Movie App","Front End","https://ahmed-phenomenal.github.io/Movie-App/",V+"4-Movie App.mp4",P+"3.PNG","Explore movies, read descriptions, view ratings and save favorites in a personal list.",["HTML","CSS","API","Bootstrap","jQuery"]],
 ["Games Review","Front End","https://ahmed-phenomenal.github.io/Games-API/",V+"5-Games OOP App.mkv",P+"4.PNG","Gaming platform to browse categories, read reviews and view detailed game descriptions.",["HTML","CSS","Bootstrap","API","OOP JS"]],
 ["Yummy App","Front End","https://ahmed-phenomenal.github.io/Yummy-API/",V+"6-Yummy App.mp4",P+"5.PNG","Food exploration app to browse meals and categories from different countries with advanced search.",["HTML","CSS","JS","API"]],
 ["Weather App","Front End","https://ahmed-phenomenal.github.io/weather-API/",V+"7-Weather API.mp4",P+"6.PNG","Search any city and see current conditions and the forecast for the coming days.",["API","HTML","CSS","JavaScript"]],
 ["Egyptian Party","Front End","https://ahmed-phenomenal.github.io/Egyptian-Party/",V+"8-Egyptian Party.mkv",P+"7.PNG","Event landing page with details, a live countdown timer, location info and responsive design.",["API","HTML","CSS","JavaScript"]],
 ["Smart Login","Front End","https://ahmed-phenomenal.github.io/login-page/",V+"9-Smart Login.mkv",P+"8.PNG","Register and log in flow with validation, using browser local storage.",["Local Storage","HTML","CSS","JavaScript"]],
 ["My First Template","Front End","https://ahmed-phenomenal.github.io/template-3/",V+"Template 1.mp4",P+"15.PNG","My first frontend template, practicing HTML and CSS design.",["HTML","CSS"]],
 ["Full Template","Front End","https://ahmed-phenomenal.github.io/javascript-template/",V+"Full Template.mp4",P+"14.PNG","Advanced template with responsive layouts, JavaScript interactions and local storage.",["CSS","JS","HTML"]],
 ["Daniels","Front End","https://ahmed-phenomenal.github.io/Daniels-bootstrap/",V+"10-Exam Daniel Bootstrap.mkv",P+"9.PNG","Professional resume website created for a client.",["HTML","CSS","Bootstrap"]],
 ["Devfolio","Front End","https://ahmed-phenomenal.github.io/DevFolio/",V+"11-DevFolio bootstrap.mkv",P+"10.PNG","Modern portfolio and resume site for a client with responsive sections.",["HTML","CSS","Bootstrap"]],
 ["Bookmark","Front End","https://ahmed-phenomenal.github.io/Bookmark/",V+"12-Bookmark.mp4",P+"11.PNG","Save and organize favorite website links directly in the browser.",["Local Storage","HTML","CSS","JavaScript"]],
 ["Grid Master","Front End","https://ahmed-phenomenal.github.io/Grid-master/",V+"13-Grid Master.mkv",P+"12.PNG","Responsive image gallery built with CSS Grid that adapts to every screen.",["HTML","Grid CSS"]],
 ["Mealify","Front End","https://ahmed-phenomenal.github.io/mealify/",V+"14-Mealify Project.mkv",P+"13.PNG","Restaurant website to explore meals, chefs and restaurant info.",["HTML","CSS"]]
];
const skills = [
 ["React.js",100],["Next.js",90],["PHP",100],["Laravel",95],["MySQL",100],["REST APIs & JWT Authentication",90],
 ["HTML / CSS / JS / Responsive Design",100],["Tailwind CSS",90],["Bootstrap",100],["Git / GitHub / Postman",90],
 ["Networking (CCNA, TCP/IP, Subnetting)",85],["Firebase / Vercel / Netlify",80],["Cyber Security Fundamentals",70],
 ["Python / C++",80],["Technical Support (CRM & Ticketing)",100],["Word / Excel / PowerPoint",90],["MockUp Designs",100],
 ["English (B2)",80],["Arabic (Native)",100]
];
const jobs = [
 ["Freelance Web Developer","Upwork & Freelancer Platforms",["Delivered responsive websites for small businesses such as bookstores and restaurants through Upwork and Freelancer, handling each project from requirements to launch.","Worked independently, finding and winning client projects on these platforms and managing delivery, feedback, and revisions."]],
 ["Universal Agent, Rider & Vendor Technical Support","Octopus Outsourcing, Cairo | 06/2026 - 12/2026",["Resolved real-time technical and operational tickets for Riders and Vendors: live order issues, app errors and system incidents.","Streamlined escalation and resolution across HeroCare, Hurrier System, Portals System and AI Copilot tools.","Reached 100% attainment on QA, R-SAT, V-SAT and AHT."]],
 ["Tour Leader","Emeco Travel, Cairo | 10/2024 - 10/2025",["Led daily end-to-end itineraries and logistics for guest groups with punctual execution.","Handled real-time schedule changes and inquiries with zero major disruptions."]],
 ["Bachelor of Computer Science","Shrouk Academy, Cairo | 2026",["Graduation project documented with a book, presentation and banner (see About)."]]
];
const certs = [
 ["fa-network-wired","CCNA Complete Course","Networking, routing and switching, network security and troubleshooting."],
 ["fa-code","Full Stack Web Development Diploma","Route Academy, 2024 - 2025."],
 ["fa-shield-halved","Cyber Security","British University in Egypt / Medix, 2025."],
 ["fa-language","EF SET English Certificate","B2 Upper Intermediate, 2025."]
];

/* ===== RENDER ===== */
const $ = s => document.querySelector(s);
$("#skills").innerHTML = skills.map(([n,p]) => `<div class="skill rv"><div class="skill-info"><span>${n}</span><span>${p}%</span></div><div class="progress"><i data-w="${p}"></i></div></div>`).join("");
$("#timeline").innerHTML = jobs.map(([t,s,l]) => `<div class="tl rv"><h3>${t}</h3><small>${s}</small><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("");
$("#certList").innerHTML = certs.map(([i,t,d]) => `<div class="cert rv"><i class="fa-solid ${i}"></i><h4>${t}</h4><p>${d}</p></div>`).join("");
$("#grid").innerHTML = projects.map(p => `<article class="project-card rv ${p[8]?"top":""}" data-cat="${p[1]}">
 <div class="video-container">${p[8]?`<span class="badge">${p[8]}</span>`:""}<video controls preload="none" ${p[4]?`poster="${encodeURI(p[4])}"`:""}><source src="${encodeURI(p[3])}" type="video/mp4"></video></div>
 <div class="project-content"><h3>${p[0]}</h3><p>${p[5]}</p><div class="tech-stack">${p[6].map(t=>`<span>${t}</span>`).join("")}</div>
 <a class="demo" href="${p[2]}" target="_blank" rel="noopener">View project <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div></article>`).join("");
const cats = ["All","Full Stack","React","Front End"];
$("#filters").innerHTML = cats.map((c,i) => `<button class="${i?"":"on"}">${c}</button>`).join("");
$("#filters").onclick = e => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b === e.target));
  const c = e.target.textContent;
  document.querySelectorAll(".project-card").forEach(card => {
    const ok = c === "All" || card.dataset.cat === c || (c === "React" && /React|Next/.test(card.textContent));
    card.classList.toggle("hide", !ok);
  });
};

/* ===== TYPING ===== */
const roles = ["Full Stack Web Developer","React & Next.js Developer","Laravel & PHP Developer","Technical Support Specialist"];
let ri = 0, ci = 0, del = false;
(function type(){
  const w = roles[ri];
  $("#typed").textContent = w.slice(0, ci += del ? -1 : 1);
  let t = del ? 40 : 90;
  if (!del && ci === w.length){ del = true; t = 1500; }
  else if (del && ci === 0){ del = false; ri = (ri + 1) % roles.length; t = 400; }
  setTimeout(type, t);
})();

/* ===== NETWORK BACKGROUND (a nod to CCNA) ===== */
const cv = $("#net"), cx = cv.getContext("2d"); let pts = [], mouse = {x:-999,y:-999};
function size(){ cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  pts = Array.from({length: Math.min(80, cv.width / 14)}, () => ({x:Math.random()*cv.width, y:Math.random()*cv.height, vx:(Math.random()-.5)*.5, vy:(Math.random()-.5)*.5})); }
size(); addEventListener("resize", size);
cv.parentElement.addEventListener("mousemove", e => { const r = cv.getBoundingClientRect(); mouse = {x:e.clientX-r.left, y:e.clientY-r.top}; });
(function draw(){
  cx.clearRect(0,0,cv.width,cv.height);
  pts.forEach((p,i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x<0||p.x>cv.width) p.vx*=-1; if (p.y<0||p.y>cv.height) p.vy*=-1;
    cx.fillStyle = "rgba(96,165,250,.8)"; cx.beginPath(); cx.arc(p.x,p.y,2,0,7); cx.fill();
    for (let j=i+1;j<pts.length;j++){ const q=pts[j], d=Math.hypot(p.x-q.x,p.y-q.y);
      if (d<120){ cx.strokeStyle=`rgba(96,165,250,${.25*(1-d/120)})`; cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(q.x,q.y); cx.stroke(); } }
    const m = Math.hypot(p.x-mouse.x,p.y-mouse.y);
    if (m<160){ cx.strokeStyle=`rgba(255,255,255,${.4*(1-m/160)})`; cx.beginPath(); cx.moveTo(p.x,p.y); cx.lineTo(mouse.x,mouse.y); cx.stroke(); }
  });
  requestAnimationFrame(draw);
})();

/* ===== SCROLL EFFECTS ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add("in");
  const bar = el.querySelector("[data-w]"); if (bar) bar.style.width = bar.dataset.w + "%";
  el.querySelectorAll("[data-n]").forEach(c => { let n = 0; const end = +c.dataset.n;
    const id = setInterval(() => { n += Math.ceil(end/40); if (n >= end){ n = end; clearInterval(id); } c.textContent = n + c.dataset.s; }, 35); });
  io.unobserve(el);
}), {threshold:.15});
document.querySelectorAll(".reveal,.rv").forEach((el,i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  $(".nav").classList.toggle("solid", h.scrollTop > 60);
});
addEventListener("mousemove", e => { const g = $("#glow"); g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; });

/* ===== 3D TILT ON PROJECT CARDS ===== */
document.querySelectorAll(".project-card").forEach(c => {
  c.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
    c.style.transform = `perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`; });
  c.addEventListener("mouseleave", () => c.style.transform = "");
});

/* ===== PDF EXPORT ===== */
function downloadPortfolio(){
  const pdf = new window.jspdf.jsPDF("p","mm","a4"); let y = 20;
  const line = (t, size, bold, x = 20, gap = 7) => { pdf.setFont("helvetica", bold ? "bold" : "normal"); pdf.setFontSize(size);
    pdf.splitTextToSize(t, 170).forEach(s => { if (y > 280){ pdf.addPage(); y = 20; } pdf.text(s, x, y); y += gap; }); };
  line("Ahmed Tamer", 26, 1, 20, 11); line("Full Stack Web Developer | Technical Support Specialist", 13, 0, 20, 9);
  line("ahmedtamer18102003@gmail.com | +20 155 459 4915 | El Shorouk, Cairo, Egypt", 10, 0, 20, 12);
  line("Skills", 18, 1, 20, 9); skills.forEach(([n,p]) => line(`- ${n}: ${p}%`, 10, 0, 24, 6)); y += 6;
  line("Experience", 18, 1, 20, 9); jobs.forEach(j => { line(j[0], 12, 1, 20, 6); line(j[1], 10, 0, 20, 6); j[2].forEach(x => line("- " + x, 10, 0, 24, 5.5)); y += 3; });
  line("Certifications", 18, 1, 20, 9); certs.forEach(c => line(`- ${c[1]}: ${c[2]}`, 10, 0, 24, 6)); y += 6;
  line("Projects", 18, 1, 20, 9);
  projects.forEach((p,i) => { line(`${i+1}. ${p[0]}`, 12, 1, 20, 6); line(p[5], 10, 0, 24, 5);
    line("Tech: " + p[6].join(" | "), 10, 0, 24, 5);
    pdf.setTextColor(37,99,235); pdf.textWithLink("Project link", 24, y, {url:p[2]}); pdf.setTextColor(0); y += 9; });
  pdf.save("Ahmed-Portfolio.pdf");
}