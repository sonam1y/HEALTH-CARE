


const slider = document.querySelector(".patientReview");
let count = 4;

function slideImages() {
  const totalImages = slider.querySelectorAll("img").length;
  count++;
  if (count >= totalImages) {
    count = 3;
  }
  slider.style.transform = `translateX(-${count * 100}%)`;
}

slider.style.display = "flex";
slider.style.transition = "transform 0.5s ease-in-out";

setInterval(slideImages, 2000);
