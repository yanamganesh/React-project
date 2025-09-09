
import React from "react";

const WomanCollection = (props) => {

  const { title, Image1, Image2, Image3, Image4, Image5, Image6, Image7 } = props.ladiesFashion;
  return (
    <div className='collectionsSection'>
      <h2>{title}</h2>
      <div className="bannerBox">

        <img src="assets/ladiesBanner.jpg" alt=" " />
      </div>

      <div className="menImages">

        <img src={Image1} alt={title} />
        <img src={Image2} alt={title} />
        <img src={Image3} alt={title} />
        <img src={Image4} alt={title} />
        <img src={Image5} alt={title} />
        <img src={Image6} alt={title} />
        <img src={Image7} alt={title} />
      </div>
    </div>
  )
}

export default WomanCollection;