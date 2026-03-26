let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach((s) => s.classList.remove("active"));
  slides[index].classList.add("active");
}

// Right Arrow
document.querySelector(".right-arrow").onclick = () => {
  current = (current + 1) % slides.length;
  showSlide(current);
};

// Left Arrow
document.querySelector(".left-arrow").onclick = () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
};

// Auto Slide
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 3000);

  const links = document.querySelectorAll(".menu a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    if(link.getAttribute("href") === currentPage){
      link.classList.add("active");

      // dropdown parent active
      const dropdown = link.closest(".dropdown");
      if(dropdown){
        dropdown.querySelector("a").classList.add("active");
      }
    }
  });

document.querySelectorAll(".dropdown > a").forEach(function(menu){
  menu.addEventListener("click", function(e){
    
    if(window.innerWidth <= 768){
      e.preventDefault();

      let parent = this.parentElement;
      parent.classList.toggle("active");
    }

  });
});


