import "./pizza.css";
import pizza from "../../img/pizza.svg";
import PizzaCart from "./PizzaCart";

const pizzas = [
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26cm", "30см", "40см"],
    type: ["тонкое", "традисионое"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26cm", "30см", "40см"],
    type: ["тонкое", "традисионое"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26cm", "30см", "40см"],
    type: ["тонкое", "традисионое"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26cm", "30см", "40см"],
    type: ["тонкое", "традисионое"],
  },
  {
    name: "Чизбургер-пицца",
    price: 395,
    img: pizza,
    size: ["26cm", "30см", "40см"],
    type: ["тонкое", "традисионое"],
  },
];

function Pizza({ add, addPizz }) {
  return (
    <section className="pizza">
      <div className="container pizza-container">
        <h2 className="pizza-title">Все пиццы</h2>
        <main className="pizza-menu">
          {pizzas.map((e, i) => (
            <PizzaCart add={add} e={e} i={i} addPizz={addPizz} />
          ))}
        </main>
      </div>
    </section>
  );
}

export default Pizza;
