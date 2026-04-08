import React, { useEffect, useRef, useState } from "react";
import "../Collections/Collections.css"
import products from "../../data/products";
import { useNavigate } from "react-router-dom";
import Carousel from '../Collections/Slider/slider';
import FadeSlider from "./Slider/slider2";
import necklaceDisplay from '../../assets/displayCards/necklaceDisplay.jpeg'
import pendantDisplay from '../../assets/displayCards/pendantDisplay.jpeg'
import braceletDisplay from '../../assets/displayCards/braceletDisplay.jpeg'
import earingDisplay from '../../assets/displayCards/earingDisplay.jpeg'

// Main Collections Page
export default function CollectionsPage() {
  const necklaces = products.necklaces;
  const bracelets = products.bracelets;
  const pendants = products.pendants;
  const charms = products.charms;
  const navigate = useNavigate();

  return (
    <div id="collections" className="collections-page">
      
      <h1>Collections</h1>
      <div className="collection-cards">

        <div className="jcard" onClick={() => navigate("/category/necklaces")}>
          <img src={necklaceDisplay} alt="" />
          <div className="overlay">
            <h2>NECKLACES</h2>
          </div>
        </div>

        <div className="jcard" onClick={() => navigate("/category/pendants")}>
          <img src={pendantDisplay} alt="" />
          <div className="overlay">
            <h2>PENDANTS</h2>
          </div>
        </div>

        <div className="jcard" onClick={() => navigate("/category/bracelets")}>
          <img src={braceletDisplay} alt="" />
          <div className="overlay">
            <h2>BRACELETS</h2>
          </div>
        </div>

        <div className="jcard" onClick={() => navigate("/category/charms")}>
          <img src={necklaceDisplay} alt="" />
          <div className="overlay">
            <h2>CHARMS</h2>
          </div>
        </div>

        <div className="jcard" onClick={() => navigate("/category/charms")}>
          <img src={earingDisplay} alt="" />
          <div className="overlay">
            <h2>EARINGS</h2>
          </div>
        </div>

        <div className="jcard" onClick={() => navigate("/category/pendants")}>
          <img src={pendantDisplay} alt="" />
          <div className="overlay">
            <h2>PENDANTS</h2>
          </div>
        </div>
      </div>

      <div className="necklaces">
        <div className="collection-title">
          <h2>Necklaces</h2>
          <p>Discover jewellery that tells your story — each piece thoughtfully designed to capture moments, emotions, and individuality. From delicate everyday adornments to statement creations for life’s grand celebrations, our collections blend exquisite artistry with the finest materials. Every gemstone is hand-selected, every detail perfected, ensuring you don’t just wear jewellery — you wear a legacy of beauty, passion, and craftsmanship.</p>
        </div>
        <Carousel items={necklaces} />
      </div>

      <div className="pendants">
        {/* <Carousel items={pendants} /> */}
        <div className="grid-container">
          {pendants.map((img, index) => (
            <div className="grid-item" key={index}>
              <img src={img.image} alt="" />
            </div>
          ))}
        </div>
        <div className="collection-title">
          <h2>Pendants</h2>
          <p>Discover jewellery that tells your story — each piece thoughtfully designed to capture moments, emotions, and individuality. From delicate everyday adornments to statement creations for life’s grand celebrations, our collections blend exquisite artistry with the finest materials. Every gemstone is hand-selected, every detail perfected, ensuring you don’t just wear jewellery — you wear a legacy of beauty, passion, and craftsmanship.</p>
        </div>
      </div>


      <div className="bracelets">
        <div className="collection-title">
          <h2>Bracelets</h2>
          <p>Discover jewellery that tells your story — each piece thoughtfully designed to capture moments, emotions, and individuality. From delicate everyday adornments to statement creations for life’s grand celebrations, our collections blend exquisite artistry with the finest materials. Every gemstone is hand-selected, every detail perfected, ensuring you don’t just wear jewellery — you wear a legacy of beauty, passion, and craftsmanship.</p>
        </div>
        <Carousel items={bracelets} />
      </div>

      <div className="charms">
        {/* <Carousel items={pendants} /> */}
        <div className="grid-container">
          {charms.map((img, index) => (
            <div className="grid-item" key={index}>
              <img src={img.image} alt="" />
            </div>
          ))}
        </div>
        <div className="collection-title">
          <h2>Charms</h2>
          <p>Discover jewellery that tells your story — each piece thoughtfully designed to capture moments, emotions, and individuality. From delicate everyday adornments to statement creations for life’s grand celebrations, our collections blend exquisite artistry with the finest materials. Every gemstone is hand-selected, every detail perfected, ensuring you don’t just wear jewellery — you wear a legacy of beauty, passion, and craftsmanship.</p>
        </div>
      </div>

      <div className="earings">
        <div className="collection-title">
          <h2>Earings</h2>
          <p>Discover jewellery that tells your story — each piece thoughtfully designed to capture moments, emotions, and individuality. From delicate everyday adornments to statement creations for life’s grand celebrations, our collections blend exquisite artistry with the finest materials. Every gemstone is hand-selected, every detail perfected, ensuring you don’t just wear jewellery — you wear a legacy of beauty, passion, and craftsmanship.</p>
        </div>
        <Carousel items={bracelets} />
      </div>

      {/* <h2>Necklaces</h2>
      <MultiSlider images={necklaces} />

      <h2>Bracelets</h2>
      <MultiSlider images={bracelets} />

      <h2>Pendants</h2>
      <MultiSlider images={pendants} /> */}
    </div>
  );
}
