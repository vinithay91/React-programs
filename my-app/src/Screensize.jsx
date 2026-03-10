import React from 'react'
import { useState, useRef, useEffect } from 'react'
import './App.css'
const Screensize = () => {
  const [imageSize, setImageSize] = useState({
    width: 0,
    height: 0
  });
  const [imgWidth, setImgWidth] = useState(500);
  const imgRef = useRef(null);
  const getImageSize = () => {
    if (imgRef.current) {
      setImageSize({
        width: imgRef.current.offsetWidth,
        height: imgRef.current.offsetHeight
      });
    }
  };
  useEffect(() => {
    getImageSize();
  }, [imgWidth]);
  return (
    <div className="main-container">
      <div className="header-box">
        <h1>in this page we can find the size of the image</h1>
      </div>
      <div className="content-box">
        <input
          type="range"
          min="10"
          max="600"
          value={imgWidth}
          onChange={(e) => setImgWidth(e.target.value)}
        />
        <br /><br />
        <img
          ref={imgRef}
          src="images/classroom.jpg"
          alt="example"
          width={imgWidth}
        />
        <p>Width : {imageSize.width}px</p>
        <p>Height : {imageSize.height}px</p>
      </div>
    </div>
  )
}

export default Screensize
