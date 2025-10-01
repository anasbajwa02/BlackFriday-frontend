import React, { useRef } from "react";
import "./ProductDisplay.css"
const ZoomImage = ({ src, alt }) => {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    const image = imgRef.current;

    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100; 
    const y = ((e.clientY - top) / height) * 100;

    image.style.transformOrigin = `${x}% ${y}%`;
    image.style.transform = "scale(2)";
  };

  const handleMouseLeave = () => {
    const image = imgRef.current;
    image.style.transformOrigin = "center center";
    image.style.transform = "scale(1)";
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="image-section"
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
       
      />
    </div>
  );
};

export default ZoomImage;
