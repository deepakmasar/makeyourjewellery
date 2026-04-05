import React, { useEffect, useRef, useState } from "react";
import "../Collections/Collections.css"

// Import images
import logo from "../../assets/logo.png";

// Reusable Slider Component
function MultiSlider({ images }) {
  const [index, setIndex] = useState(0);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);
  const extended = [...images, ...images, ...images];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const slideWidth = slider.children[0].offsetWidth;

    slider.style.transition = "transform 0.5s linear";
    slider.style.transform = `translateX(-${index * slideWidth}px)`;

    if (index >= images.length) {
      setTimeout(() => {
        slider.style.transition = "none";
        setIndex(0);
        slider.style.transform = `translateX(0px)`;
      }, 500);
    }
  }, [index, images.length]);

  
  const next = () => setIndex((prev) => prev + 1);
  const prev = () => setIndex((prev) => prev - 1);

  return (
    <div className="multi-container">
      <button className="arrow left" onClick={prev}>❮</button>

      <div className="multi-slider" ref={sliderRef}>
        {extended.map((img, i) => (
          <div className="slide" key={i}>
            <img src={img} alt="slide" />
          </div>
        ))}
      </div>

      <button className="arrow right" onClick={next}>❯</button>
    </div>
  );
}

// Main Collections Page
export default function CollectionsPage() {
  const necklaces = [logo, logo, logo, logo, logo];
  const bracelets = [logo, logo, logo, logo, logo];
  const pendants = [logo, logo, logo, logo, logo];

  return (
    <div className="collections-page">
      <h1>Collections</h1>

      <h2>Necklaces</h2>
      <MultiSlider images={necklaces} />

      <h2>Bracelets</h2>
      <MultiSlider images={bracelets} />

      <h2>Pendants</h2>
      <MultiSlider images={pendants} />
    </div>
  );
}
