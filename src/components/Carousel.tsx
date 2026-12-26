import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";

import style from "./styles/Carousel.scss";
import script from "./scripts/carousel.inline";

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
    images: [],
    ...userOptions,
  };

  const Carousel: QuartzComponent = (_props: QuartzComponentProps) => {
    const slides = options.images;

    if (slides.length === 0) return null;

    return (
      <section class="carousel" data-carousel>
        <div class="carousel-image">
          <div class="carousel-track">
            {slides.map((slide, index) => (
              <div
                class={`carousel-slide ${index === 0 ? "active" : ""}`}
                data-slide
                aria-hidden={index !== 0}
              >
                <img src={slide.src} alt={slide.title ?? ""} draggable={false} />
              </div>
            ))}
          </div>
        </div>

        <div class="carousel-description">
          {slides.map((slide, index) => (
            <p
              class={`carousel-description-text ${index === 0 ? "active" : ""}`}
              data-description
              aria-hidden={index !== 0}
            >
              {slide.description}
            </p>
          ))}
        </div>

        <div class="carousel-controls">
          <button
            class="carousel-previous"
            data-previous
            disabled={slides.length < 2}
            aria-label="Previous image"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right preview-icon"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>

          <div class="carousel-dots">
            {slides.map((_, index) => (
              <button
                class={`carousel-dot ${index === 0 ? "active" : ""}`}
                data-dot={index}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === 0 ? "true" : undefined}
              />
            ))}
          </div>

          <button
            class="carousel-next"
            data-next
            disabled={slides.length < 2}
            aria-label="Next image"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-right preview-icon"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>
    );
  };

  Carousel.css = style;
  Carousel.afterDOMLoaded = script;

  return Carousel;
}) satisfies QuartzComponentConstructor<CarouselOptions>;
