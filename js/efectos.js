console.log("efectos.js funcionando!");

const imagen = document.querySelector(".imagen");

imagen.addEventListener("mouseenter", () => {
  imagen.style.transform = "scale(1.1)";
  imagen.style.transition = "0.3s";
});

imagen.addEventListener("mouseleave", () => {
  imagen.style.transform = "scale(1)";
});
