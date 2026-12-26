// let image = document.querySelector(".carousel-image");

// image.addEventListener("hover", () => {
//   console.log("hoverred");
// });
document.addEventListener("DOMContentLoaded", () => {
  const image = document.querySelector<HTMLImageElement>(".carousel-image");
  const carouselTitle = document.querySelector<HTMLHeadingElement>(".carousel-title");

  if (image && carouselTitle) {
    image.addEventListener("mouseenter", () => {
      carouselTitle.classList.add("carousel-title-hovered");
    });

    image.addEventListener("mouseleave", () => {
      carouselTitle.classList.remove("carousel-title-hovered");
    });
  }
});
