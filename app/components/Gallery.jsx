"use client";

import { useState } from "react";
import SlideArt from "./SlideArt";
import { ChevL, ChevR } from "./Icons";

export default function Gallery({ product }) {
  const slides = product.gallery;
  const [i, setI] = useState(0);
  const go = (d) => setI((v) => (v + d + slides.length) % slides.length);
  return (
    <div>
      <div className="gallery__main">
        <div className="gallery__slide">
          <SlideArt kind={slides[i]} product={product} />
        </div>
        <button className="gallery__nav gallery__nav--l" aria-label="Previous image" onClick={() => go(-1)}>
          <ChevL />
        </button>
        <button className="gallery__nav gallery__nav--r" aria-label="Next image" onClick={() => go(1)}>
          <ChevR />
        </button>
      </div>
      <div className="gallery__thumbs">
        {slides.map((k, j) => (
          <button
            key={j}
            className={`gallery__thumb ${j === i ? "on" : ""}`}
            aria-label={`View image ${j + 1}`}
            onClick={() => setI(j)}
          >
            <SlideArt kind={k} product={product} />
          </button>
        ))}
      </div>
    </div>
  );
}
