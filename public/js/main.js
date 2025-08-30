

document.addEventListener("DOMContentLoaded",()=>{
    
})


//header 
window.addEventListener("scroll", function() {
  const header = document.querySelector(".header");
  
  if (window.scrollY >300) { // 200px = 20rem (approx)
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});
