import { createRequire } from 'module';
import { useState, useRef } from 'preact/hooks';
import { jsxs, jsx } from 'preact/jsx-runtime';

createRequire(import.meta.url);

// src/components/styles/Carousel.scss
var Carousel_default = ".carousel {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.carousel-image {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 4/6;\n  overflow: hidden;\n  border-radius: 0.5rem;\n  cursor: grab;\n  user-select: none;\n  touch-action: pan-y;\n}\n.carousel-image:active {\n  cursor: grabbing;\n}\n.carousel-image:hover .carousel-title {\n  opacity: 1;\n}\n\n.carousel-track {\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\n\n.carousel-slide {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.carousel-slide img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  pointer-events: none;\n  -webkit-user-drag: none;\n}\n\n.carousel-title {\n  position: absolute;\n  bottom: 0;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  padding: 0.75rem;\n  background-color: rgba(0, 0, 0, 0.5);\n  opacity: 0;\n  transition: opacity 250ms ease;\n}\n.carousel-title h3 {\n  margin: 0;\n  color: white;\n  text-align: center;\n}\n\n.carousel-description p {\n  font-size: 0.85rem;\n  line-height: 1.6;\n  color: var(--darkgray, #888);\n  margin: 0;\n}\n\n.carousel-controls {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.carousel-controls .carousel-previous,\n.carousel-controls .carousel-next {\n  cursor: pointer;\n  border: none;\n  background: transparent;\n  font-size: 1.2rem;\n  padding: 0.4rem;\n}\n.carousel-controls button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.carousel-controls span {\n  font-size: 0.8rem;\n  color: var(--darkgray, #888);\n}\n\n.carousel-dots {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n}\n\n.carousel-dot {\n  width: 7px;\n  height: 7px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background-color: white;\n  opacity: 0.3;\n  cursor: pointer;\n  transition: opacity 200ms ease, transform 200ms ease;\n}\n\n.carousel-dot.active {\n  opacity: 1;\n  transform: scale(1);\n  background-color: white;\n}";
var Carousel_default2 = ((userOptions) => {
  const options = {
    title: "A little about me",
    images: [],
    ...userOptions
  };
  const Carousel = (_props) => {
    const slides = options.images;
    const [activeIndex, setActiveIndex] = useState(0);
    const dragStart = useRef(null);
    if (slides.length === 0) return null;
    const changeSlide = (dir) => {
      if (slides.length < 2) return;
      setActiveIndex((activeIndex + dir + slides.length) % slides.length);
    };
    const previous = () => changeSlide(-1);
    const next = () => changeSlide(1);
    const handlePointerDown = (e) => {
      dragStart.current = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    const handlePointerUp = (e) => {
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
    return /* @__PURE__ */ jsxs("section", { class: "carousel", children: [
      /* @__PURE__ */ jsx("h3", { class: "carousel-heading", children: options.title }),
      /* @__PURE__ */ jsx(
        "div",
        {
          class: "carousel-image",
          onPointerDown: handlePointerDown,
          onPointerUp: handlePointerUp,
          onPointerCancel: handlePointerCancel,
          children: /* @__PURE__ */ jsx("div", { class: "carousel-track", children: /* @__PURE__ */ jsxs("div", { class: "carousel-slide", children: [
            /* @__PURE__ */ jsx("div", { class: "carousel-title", children: /* @__PURE__ */ jsx("h3", { children: current.title }) }),
            /* @__PURE__ */ jsx("img", { src: current.src, alt: current.title ?? "", draggable: false })
          ] }) })
        }
      ),
      /* @__PURE__ */ jsx("div", { class: "carousel-description", children: /* @__PURE__ */ jsx("p", { children: current.description }) }),
      /* @__PURE__ */ jsxs("div", { class: "carousel-controls", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            class: "carousel-previous",
            onClick: previous,
            disabled: slides.length < 2,
            "aria-label": "Previous image",
            children: "\u2190"
          }
        ),
        /* @__PURE__ */ jsx("div", { class: "carousel-dots", children: slides.map((_, index) => /* @__PURE__ */ jsx(
          "button",
          {
            class: `carousel-dot ${index === activeIndex ? "active" : ""}`,
            onClick: () => setActiveIndex(index),
            "aria-label": `Go to slide ${index + 1}`
          }
        )) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            class: "carousel-next",
            onClick: next,
            disabled: slides.length < 2,
            "aria-label": "Next image",
            children: "\u2192"
          }
        )
      ] })
    ] });
  };
  Carousel.css = Carousel_default;
  return Carousel;
});

export { Carousel_default2 as Carousel };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map