import { useState } from "react";
import "./App.css";

function App() {
  const [total, setTotal] = useState(0);

  function updateTotal(e, value) {
    const count = Number(e.target.value) || 0;
    const newAmount = count * value;

    const oldAmount = Number(e.target.dataset.amount) || 0;

    setTotal((prev) => prev - oldAmount + newAmount);

    e.target.dataset.amount = String(newAmount);
  }

  return (
    <>
      <div className="inputs">
        <input
          type="number"
          placeholder="0.1"
          className="input"
          onChange={(e) => updateTotal(e, 0.1)}
        />
        <input
          type="number"
          placeholder="0.5"
          className="input"
          onChange={(e) => updateTotal(e, 0.5)}
        />
        <input
          type="number"
          placeholder="1"
          className="input"
          onChange={(e) => updateTotal(e, 1)}
        />
        <input
          type="number"
          placeholder="2"
          className="input"
          onChange={(e) => updateTotal(e, 2)}
        />
        <input
          type="number"
          placeholder="5"
          className="input"
          onChange={(e) => updateTotal(e, 5)}
        />
        <input
          type="number"
          placeholder="10"
          className="input"
          onChange={(e) => updateTotal(e, 10)}
        />
        <input
          type="number"
          placeholder="20"
          className="input"
          onChange={(e) => updateTotal(e, 20)}
        />
        <input
          type="number"
          placeholder="50"
          className="input"
          onChange={(e) => updateTotal(e, 50)}
        />
        <input
          type="number"
          placeholder="100"
          className="input"
          onChange={(e) => updateTotal(e, 100)}
        />
        <input
          type="number"
          placeholder="200"
          className="input"
          onChange={(e) => updateTotal(e, 200)}
        />
      </div>

      <div className="photos">
        <img src="/cents.jpg" alt="cents" />
        <img src="/eo.png" alt="half" />
        <img src="/shkel.png" alt="one" />
        <img src="/2Shek.jpg" alt="two" />
        <img src="/5-shekels-1.png" alt="five" />
        <img src="/10S.png" alt="ten" />
        <img src="/20S.jpg" alt="twenty" />
        <img src="/50S.jpg" alt="fifty" />
        <img src="/100S.jpg" alt="hundred" />
        <img src="/200S.jpg" alt="twoHundred" />
      </div>

      <div className="result">
        <h1 className="total">{total.toFixed(2)}</h1>
      </div>
    </>
  );
}

export default App;
