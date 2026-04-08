import React, { useState } from "react";
import "./slider.scss";

export default function Carousel({ items = [] }) {
  const [active, setActive] = useState(0);

  const moveLeft = () => {
    setActive((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const moveRight = () => {
    setActive((prev) => (prev + 1) % items.length);
  };

  const generateItems = () => {
    let rendered = [];

    for (let i = active - 2; i < active + 3; i++) {
      let index = i;

      if (i < 0) index = items.length + i;
      else if (i >= items.length) index = i % items.length;

      let level = active - i;

      rendered.push(
        <div key={index} className={`item level${level}`}>
          <img src={items[index].image} alt="" />
        </div>
      );
    }

    return rendered;
  };

  return (
    <div className="carousel">
      <button className="arrow left" onClick={moveLeft}>❮</button>

      <div className="carousel-track">
        {generateItems()}
      </div>

      <button className="arrow right" onClick={moveRight}>❯</button>
    </div>
  );
}