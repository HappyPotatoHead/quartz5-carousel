import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";

import style from "./styles/Carousel.scss";
import { useState, useRef } from "preact/hooks";
// import script from "./scripts/carousel";

export interface CarouselImage {
  src: string;
  title?: string;
  description?: string;
}

export interface CarouselOptions {
  title?: string;
  images: CarouselImage[];
}

export default ((userOptions?: CarouselOptions) => {
  const options: CarouselOptions = {
    title: "A little about me",
    images: [],
    ...userOptions,
  };

  const Carousel: QuartzComponent = (_props: QuartzComponentProps) => {
    const slides = options.images;

    const [activeIndex, setActiveIndex] = useState(0);
    const dragStart = useRef<number | null>(null);

    if (slides.length === 0) return null;

    const changeSlide = (dir: number) => {
      if (slides.length < 2) return;

      setActiveIndex((activeIndex + dir + slides.length) % slides.length);
    };

    const previous = () => changeSlide(-1);
    const next = () => changeSlide(1);

    const handlePointerDown = (e: PointerEvent) => {
      dragStart.current = e.clientX;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (dragStart.current === null) return;

      const distance = e.clientX - dragStart.current;
      dragStart.current = null;

      if (distance > 50) previous();
      else if (distance < -50) next();
    };

    const handlePointerCancel = () => {
      dragStart.current = null;
    };

    const current = slides[activeIndex % slides.length];
    if (!current) return null;

    return (
      <section class="carousel">
        <h3 class="carousel-heading">{options.title}</h3>

        <div
          class="carousel-image"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div class="carousel-track">
            <div class="carousel-slide">
              <div class="carousel-title">
                <h3>{current.title}</h3>
              </div>

              <img src={current.src} alt={current.title ?? ""} draggable={false} />
            </div>
          </div>
        </div>

        <div class="carousel-description">
          <p>{current.description}</p>
        </div>

        <div class="carousel-controls">
          <button
            class="carousel-previous"
            onClick={previous}
            disabled={slides.length < 2}
            aria-label="Previous image"
          >
            ←
          </button>

          <div class="carousel-dots">
            {slides.map((_, index) => (
              <button
                class={`carousel-dot ${index === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            class="carousel-next"
            onClick={next}
            disabled={slides.length < 2}
            aria-label="Next image"
          >
            →
          </button>
        </div>
      </section>
    );
  };

  Carousel.css = style;

  return Carousel;
}) satisfies QuartzComponentConstructor<CarouselOptions>;
