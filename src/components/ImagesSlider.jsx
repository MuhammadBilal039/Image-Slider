import axios from "axios";
import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const ImagesSlider = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      const data = await response.data.products;
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  console.log(products);

  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
  };

  return (
    <div className="card-slider">
      <Slider {...settings}>
        {products?.map((item, index) => {
          return (
            <div className="slider-cards">
              <div className="image-div">
                <img src={item.images} alt={item.title} />
              </div>
              <div className="image-details">
                <h3>{item.title}</h3>
                <p>
                  <span>Price :</span> ${item.price}
                </p>
                <p>
                  <span>Rating :</span> {item.rating}
                </p>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default ImagesSlider;
