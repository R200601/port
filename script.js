// Dark Mode Toggle (Saved in Local Storage)
const toggleBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark");
}

if(toggleBtn){
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
      localStorage.setItem("theme","dark");
    }else{
      localStorage.setItem("theme","light");
    }
  });
}

// Skill Animation
window.addEventListener("load", () => {
  const bars = document.querySelectorAll(".progress div");
  bars.forEach(bar => {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width;
    },300);
  });
});

// Project Filter
function filterProjects(category){
  const cards = document.querySelectorAll(".card");
  cards.forEach(card=>{
    if(category==="all"){
      card.style.display="block";
    }else if(card.classList.contains(category)){
      card.style.display="block";
    }else{
      card.style.display="none";
    }
  });
}
