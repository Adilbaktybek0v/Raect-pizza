import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./page/HomePage";
import CardPage from "./page/CardPage";
import { useState } from "react";

function App() {
  const [pizza, setPizza] = useState([]);

  function addPizzas(e) {
    setPizza((prev) => [...prev, e]);
  }

  console.log(pizza);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage addPizz={addPizzas} />} />
          <Route path="/card" element={<CardPage data={pizza} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
