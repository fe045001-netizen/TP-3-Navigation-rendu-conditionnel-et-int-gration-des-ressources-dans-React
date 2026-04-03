import React from "react";
import img1 from "./img1.png"; 
import img2 from "./img2.png";
import img3 from "./img3.png";

function Galerie() {
  const images = [img1, img2, img3];
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {images.map((img, index) => (
        <img key={index} src={img} alt={`Image ${index + 1}`} width="150" />
      ))}
    </div>
  );
}

export default Galerie;