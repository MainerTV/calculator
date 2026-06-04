import { useState } from "react";

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [op, setOp] = useState('+');
  const [res, setRes] = useState('');

  const calc = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);

    if (op === '+') setRes(n1 + n2);
    if (op === '-') setRes(n1 - n2);
    if (op === '*') setRes(n1 * n2);
    if (op === '/') setRes(n2 !== 0 ? n1 / n2 : 'Делить на ноль нельзя 0');
  };

  return (
    <>
      <div>
        <input type="number" value={num1} onChange={(event) => setNum1(event.target.value)} />
        <select value={op} onChange={(event) => setOp(event.target.value)}>
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
        <input type="number" value={num2} onChange={(event) => setNum2(event.target.value)} />
        <button onClick={calc}>Посчитать</button>
      </div>
      <div>
        Ответ: {res}
      </div>
    </>
  );
}

export default App;
