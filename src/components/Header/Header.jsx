import React from "react";
import pizza from "../../img/logo.svg";
import cart from "../../img/card.svg";
import "./style.css";
import { Link } from "react-router-dom";

function Header({ count }) {
  return (
    <header className="header">
      <div className="container header-container">
        <a href="#" className="logo">
          <img src={pizza} alt="" />
          <p className="logo-text">
            <h2 className="logo-title">REACT PIZZA</h2>
            <span className="logo-span">самая вкусная пицца во вселенной</span>
          </p>
        </a>
        <Link to={"/card"} className="button">
          <span>520c</span>|
          <span>
            <img src={cart} alt="" />
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
