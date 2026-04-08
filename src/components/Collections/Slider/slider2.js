import React, { useState } from "react";
import "./slider2.scss";

export default function FadeSlider({ items = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) =>
      (prev - 1 + items.length) % items.length
    );
  };

  const next = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % items.length
    );
  };

  return (
    <div className="fade__wrapper">
      <div className="fade__container">
        {items.map((item, index) => (
          <img
            key={index}
            src={item.image}
            className={`fade__image ${
              index === currentIndex ? "active" : ""
            }`}
            alt=""
          />
        ))}
      </div>

      <div className="fade__controls">
        <button onClick={prev}>❮</button>
        <button onClick={next}>❯</button>
      </div>
    </div>
  );
}