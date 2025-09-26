import React from "react";
import Categories from "../components/Categories";
import NewsLetter from "../components/NewsLetter";
import './styles/Home.css'

function Home() {
  return (
    <>
      <div className="home-header">
        <h1>Benvenuto su SalentoFood</h1>
        <p>Scopri i migliori prodotti tipici del Salento</p>
      </div>
      <Categories />
      <div className="featured-products">

      </div>
      <NewsLetter />
    </>
  );
}

export default Home;
