import { createRequire } from 'module';
import { jsxs, jsx } from 'preact/jsx-runtime';

createRequire(import.meta.url);

// src/components/styles/Carousel.scss
var Carousel_default = ".carousel {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.carousel-image {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 4/6;\n  overflow: hidden;\n  border-radius: 0.5rem;\n  cursor: grab;\n  user-select: none;\n  touch-action: pan-y;\n}\n.carousel-image:active {\n  cursor: grabbing;\n}\n\n.carousel-track {\n  position: relative;\n  width: 100%;\n  height: 100%;\n}\n\n.carousel-slide {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.carousel-slide img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n  display: block;\n  pointer-events: none;\n  -webkit-user-drag: none;\n}\n\n.carousel-description {\n  opacity: 0.3;\n  transition: all ease-in-out 0.2s;\n}\n.carousel-description p {\n  font-size: 0.85rem;\n  line-height: 1.6;\n  color: var(--darkgray);\n  margin: 0;\n}\n\n.carousel-controls {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  opacity: 0.3;\n  transition: all ease-in-out 0.2s;\n}\n.carousel-controls .carousel-previous,\n.carousel-controls .carousel-next {\n  cursor: pointer;\n  border: none;\n  background: transparent;\n  font-size: 1.2rem;\n  padding: 0.4rem;\n}\n.carousel-controls button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.carousel-controls span {\n  font-size: 0.8rem;\n  color: var(--darkgray);\n}\n\n.carousel:hover .carousel-controls,\n.carousel:hover .carousel-description {\n  opacity: 1;\n}\n\n.carousel-dots {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.4rem;\n}\n\n.carousel-dot {\n  width: 7px;\n  height: 7px;\n  padding: 0;\n  border: none;\n  border-radius: 50%;\n  background-color: var(--tertiary);\n  opacity: 0.3;\n  cursor: pointer;\n  transition: opacity 200ms ease, transform 200ms ease;\n}\n\n.carousel-dot.active {\n  opacity: 1;\n  transform: scale(1);\n  background-color: --secondary;\n}\n\n.carousel-slide,\n.carousel-description-text {\n  display: none;\n}\n\n.carousel-slide.active,\n.carousel-description-text.active {\n  display: block;\n}\n\n.carousel-image {\n  touch-action: pan-y;\n  cursor: grab;\n}\n\n.carousel-image:active {\n  cursor: grabbing;\n}\n\n.lucide-arrow-left,\n.lucide-arrow-right {\n  color: var(--secondary);\n  stroke: currentColor;\n}";

// src/components/scripts/carousel.inline.ts
var carousel_inline_default = 'document.addEventListener("nav",()=>{document.querySelectorAll("[data-carousel]").forEach(i=>{let a=i.querySelectorAll("[data-slide]"),h=i.querySelectorAll("[data-description]"),L=i.querySelectorAll("[data-dot]"),d=i.querySelector("[data-previous]"),u=i.querySelector("[data-next]"),t=i.querySelector(".carousel-image");if(a.length<2||!d||!u||!t)return;let o=0,c=null,s=n=>{o=(n+a.length)%a.length,a.forEach((e,l)=>{let r=l===o;e.classList.toggle("active",r),e.setAttribute("aria-hidden",String(!r))}),h.forEach((e,l)=>{let r=l===o;e.classList.toggle("active",r),e.setAttribute("aria-hidden",String(!r))}),L.forEach((e,l)=>{let r=l===o;e.classList.toggle("active",r),r?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")})},v=()=>s(o-1),E=()=>s(o+1);d.addEventListener("click",v),u.addEventListener("click",E),L.forEach((n,e)=>{n.addEventListener("click",()=>s(e))});let m=n=>{c=n.clientX,t.setPointerCapture(n.pointerId)},g=n=>{if(c===null)return;let e=n.clientX-c;c=null,e>50?v():e<-50&&E()},p=()=>{c=null};t.addEventListener("pointerdown",m),t.addEventListener("pointerup",g),t.addEventListener("pointercancel",p),window.addCleanup(()=>{d.removeEventListener("click",v),u.removeEventListener("click",E),t.removeEventListener("pointerdown",m),t.removeEventListener("pointerup",g),t.removeEventListener("pointercancel",p)}),s(0)})});\n';
var Carousel_default2 = ((userOptions) => {
  const options = {
    images: [],
    ...userOptions
  };
  const Carousel = (_props) => {
    const slides = options.images;
    if (slides.length === 0) return null;
    return /* @__PURE__ */ jsxs("section", { class: "carousel", "data-carousel": true, children: [
      /* @__PURE__ */ jsx("div", { class: "carousel-image", children: /* @__PURE__ */ jsx("div", { class: "carousel-track", children: slides.map((slide, index) => /* @__PURE__ */ jsx(
        "div",
        {
          class: `carousel-slide ${index === 0 ? "active" : ""}`,
          "data-slide": true,
          "aria-hidden": index !== 0,
          children: /* @__PURE__ */ jsx("img", { src: slide.src, alt: slide.title ?? "", draggable: false })
        }
      )) }) }),
      /* @__PURE__ */ jsx("div", { class: "carousel-description", children: slides.map((slide, index) => /* @__PURE__ */ jsx(
        "p",
        {
          class: `carousel-description-text ${index === 0 ? "active" : ""}`,
          "data-description": true,
          "aria-hidden": index !== 0,
          children: slide.description
        }
      )) }),
      /* @__PURE__ */ jsxs("div", { class: "carousel-controls", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            class: "carousel-previous",
            "data-previous": true,
            disabled: slides.length < 2,
            "aria-label": "Previous image",
            children: /* @__PURE__ */ jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "24",
                height: "24",
                viewBox: "0 0 24 24",
                fill: "none",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                class: "lucide lucide-arrow-left preview-icon",
                children: [
                  /* @__PURE__ */ jsx("path", { d: "m12 19-7-7 7-7" }),
                  /* @__PURE__ */ jsx("path", { d: "M19 12H5" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsx("div", { class: "carousel-dots", children: slides.map((_, index) => /* @__PURE__ */ jsx(
          "button",
          {
            class: `carousel-dot ${index === 0 ? "active" : ""}`,
            "data-dot": index,
            "aria-label": `Go to slide ${index + 1}`,
            "aria-current": index === 0 ? "true" : void 0
          }
        )) }),
        /* @__PURE__ */ jsx(
          "button",
          {
            class: "carousel-next",
            "data-next": true,
            disabled: slides.length < 2,
            "aria-label": "Next image",
            children: /* @__PURE__ */ jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "24",
                height: "24",
                viewBox: "0 0 24 24",
                fill: "none",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                class: "lucide lucide-arrow-right preview-icon",
                children: [
                  /* @__PURE__ */ jsx("path", { d: "M5 12h14" }),
                  /* @__PURE__ */ jsx("path", { d: "m12 5 7 7-7 7" })
                ]
              }
            )
          }
        )
      ] })
    ] });
  };
  Carousel.css = Carousel_default;
  Carousel.afterDOMLoaded = carousel_inline_default;
  return Carousel;
});

export { Carousel_default2 as Carousel };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map