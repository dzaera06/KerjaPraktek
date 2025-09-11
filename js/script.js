// Dark/Light toggle
const toggle = document.getElementById("mode-toggle");
toggle.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  toggle.textContent=document.body.classList.contains("dark")?"☀️":"🌙";
});

// Scroll progress & back to top
window.onscroll=function(){
  const winScroll=document.body.scrollTop||document.documentElement.scrollTop;
  const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
  const scrolled=(winScroll/height)*100;
  document.getElementById("progress-bar").style.width=scrolled+"%";

  const backTop=document.getElementById("backTop");
  backTop.style.display=(winScroll>300)?"block":"none";
};

// Active menu highlight
const sections=document.querySelectorAll("section");
const navLi=document.querySelectorAll("nav ul li a");
window.addEventListener("scroll",()=>{
  let current="";
  sections.forEach(sec=>{
    const sectionTop=sec.offsetTop-130;
    if(pageYOffset>=sectionTop) current=sec.getAttribute("id");
  });
  navLi.forEach(li=>{
    li.classList.remove("active");
    if(li.getAttribute("href").includes(current)) li.classList.add("active");
  });
});

// Read More
const readBtns=document.querySelectorAll(".read-more-btn");
readBtns.forEach(btn=>{
  btn.addEventListener("click",()=>{
    const more=btn.previousElementSibling;
    if(more.style.display==="inline"){
      more.style.display="none";
      btn.textContent="Read More";
    }else{
      more.style.display="inline";
      btn.textContent="Read Less";
    }
  });
});

// Toggle menu titik tiga
const menuToggle = document.querySelector(".menu-toggle i");
const navMenu = document.querySelector("nav ul");

menuToggle.parentElement.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  // ganti ikon titik tiga ↔ X
  if (navMenu.classList.contains("show")) {
    menuToggle.classList.remove("fa-ellipsis-h");
    menuToggle.classList.add("fa-times");
  } else {
    menuToggle.classList.remove("fa-times");
    menuToggle.classList.add("fa-ellipsis-h");
  }
});

