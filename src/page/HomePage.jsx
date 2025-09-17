import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import Pizza from "../components/menu/Pizza";
import Nav from "../components/Nav/Nav";

function HomePage({ addPizz }) {
  const [countPizza, setCountPizza] = useState(0);

  function addCount(e) {
    setCountPizza(countPizza + e);
  }

  return (
    <>
      <Header count={countPizza} />
      <Nav />
      <Pizza add={addCount} addPizz={addPizz} />
    </>
  );
}

export default HomePage;
