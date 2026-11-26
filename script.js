let activate = false;
let octaneRotation = document.querySelector(".octane");
// idInterval = requestAnimationFrame(rotateOctane);
let count = 0;
let idInterval;
let button = document.querySelector("button");
console.log(button);

const rotateOctane = () => {
  count++;
  idInterval = requestAnimationFrame(rotateOctane);
  if (count < 1500) {
    octaneRotation.style.left = count + "px";
  } else {
    cancelAnimationFrame(idInterval);
  }
};

const resetOctane = () => {
  count = 0;
  octaneRotation.style.left = "0px";
  cancelAnimationFrame(idInterval);
};

octaneRotation.addEventListener("click", () => {
  if (activate) {
    cancelAnimationFrame(idInterval);
    activate = false;
  } else {
    idInterval = requestAnimationFrame(rotateOctane);
    activate = true;
  }
});

button.addEventListener("click", resetOctane);
