document.addEventListener("nav", () => {
  const carousels = document.querySelectorAll<HTMLElement>("[data-carousel]");

  carousels.forEach((carousel) => {
    const slides = carousel.querySelectorAll<HTMLElement>("[data-slide]");
    const descriptions = carousel.querySelectorAll<HTMLElement>("[data-description]");
    const dots = carousel.querySelectorAll<HTMLButtonElement>("[data-dot]");
    const previous = carousel.querySelector<HTMLButtonElement>("[data-previous]");
    const next = carousel.querySelector<HTMLButtonElement>("[data-next]");
    const image = carousel.querySelector<HTMLElement>(".carousel-image");

    if (slides.length < 2 || !previous || !next || !image) return;

    let activeIndex = 0;
    let dragStart: number | null = null;

    const showSlide = (index: number) => {
      activeIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const active = i === activeIndex;
        slide.classList.toggle("active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      descriptions.forEach((description, i) => {
        const active = i === activeIndex;
        description.classList.toggle("active", active);
        description.setAttribute("aria-hidden", String(!active));
      });

      dots.forEach((dot, i) => {
        const active = i === activeIndex;
        dot.classList.toggle("active", active);

        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    const goPrevious = () => showSlide(activeIndex - 1);
    const goNext = () => showSlide(activeIndex + 1);

    previous.addEventListener("click", goPrevious);
    next.addEventListener("click", goNext);

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => showSlide(i));
    });

    const handlePointerDown = (event: PointerEvent) => {
      dragStart = event.clientX;
      image.setPointerCapture(event.pointerId);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (dragStart === null) return;

      const distance = event.clientX - dragStart;
      dragStart = null;

      if (distance > 50) goPrevious();
      else if (distance < -50) goNext();
    };

    const handlePointerCancel = () => {
      dragStart = null;
    };

    image.addEventListener("pointerdown", handlePointerDown);
    image.addEventListener("pointerup", handlePointerUp);
    image.addEventListener("pointercancel", handlePointerCancel);

    window.addCleanup(() => {
      previous.removeEventListener("click", goPrevious);
      next.removeEventListener("click", goNext);

      image.removeEventListener("pointerdown", handlePointerDown);
      image.removeEventListener("pointerup", handlePointerUp);
      image.removeEventListener("pointercancel", handlePointerCancel);
    });

    showSlide(0);
  });
});

export default "";
