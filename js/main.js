const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const updateImageSize = _.debounce((value) => {
  const newSize = 100 + value * 3; 
  image.style.width = `${newSize}px`;
}, 30); 

slider.addEventListener("input", (e) => {
  const value = e.target.value;
  updateImageSize(value);
});


const box = document.getElementById("box");

const moveBox = _.debounce((x, y) => {
  box.style.transform = `translate(${x}px, ${y}px)`;
}, 30);
document.addEventListener("mousemove", (e) => {
  moveBox(e.clientX, e.clientY);
});