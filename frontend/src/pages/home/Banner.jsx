import React from "react";
import { Link } from "react-router-dom";
import bannerImg from "../../assets/header.png";

export default function Banner() {
  return (
    <div className="section__container header__container">
      <div className="header__content z-30">
        <h4 className="uppercase">Up To 20% Discount on</h4>
        <h1>Girl's Fashion</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Temporibus
          aliquam minus repellendus nemo fuga maiores nobis deserunt dignissimos
          ipsa mollitia recusandae, nesciunt velit accusamus accusantium non vel
          veritatis quasi rerum incidunt nam! Nesciunt obcaecati ad repellat
          vitae harum vel ullam?
        </p>
        <button className="btn">
          <Link to="/shop">Explore Now </Link>
        </button>
      </div>

      <div className="header__image">
        <img src={bannerImg} alt={bannerImg} />
      </div>
    </div>
  );
}
