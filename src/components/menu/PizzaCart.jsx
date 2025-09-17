import { useState } from "react";
import plus from "../../img/plus.svg";
import "./PizzaCart.css";

function PizzaCart({ e, i, add, addPizz }) {
  const [type, setType] = useState(0);
  const [size, setSize] = useState(0);
  const [price, setPrice] = useState(e.price);
  const [count, setCount] = useState(0);

  function handelClick() {
    setCount(count + 1);
    count == 0 && add(1);
    const pizzaItem = {
      name: e.name,
      price: price,
      type: e.type[type],
      size: e.size[size],
      img: e.img,
      count: count,
    };
    addPizz(pizzaItem);
  }

  return (
    <>
      <div key={i} className="pizza">
        <img src={e.img} alt="fv" />
        <h3 className="pizza-name">{e.name}</h3>
        <div className="pizza-inner">
          <p className="type-block">
            {e.type.map((t, i) => (
              <span
                onClick={() => setType(i)}
                className={type == i ? "type-textA" : "type-text"}
                key={i}
              >
                {t}
              </span>
            ))}
          </p>
          <p className="type-block">
            {e.size.map((s, i) => (
              <span
                onClick={() => {
                  setSize(i), setPrice(e.price + i * 100);
                }}
                className={size == i ? "size-textA" : "size-text"}
                key={i}
              >
                {s}
              </span>
            ))}
          </p>
        </div>
        <div>
          <span>от {price} сом</span>
          <button onClick={() => handelClick()}>
            <img src={plus} alt="" />
            Добавить{count > 0 && <span>{count}</span>}
          </button>
        </div>
      </div>
    </>
  );
}

export default PizzaCart;
