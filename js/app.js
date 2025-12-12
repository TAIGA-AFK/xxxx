console.log("app.js cargado correctamente!");

const btnColor = document.getElementById("cambiarColor");

btnColor.addEventListener("click", () => {
  document.body.style.background =
    document.body.style.background === "white" ? "#f4f4f4" : "white";
});
