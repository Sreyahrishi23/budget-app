import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const savedTransactions =
      localStorage.getItem("transactions");

    if (savedTransactions) {
      setTransactions(
        JSON.parse(savedTransactions)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    const transaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([
      ...transactions,
      transaction,
    ]);

    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter(
        (item) => item.id !== id
      )
    );
  };

  const income = transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income + expense;

  return (
    <div className="container">
      <h1>💰 Budget Tracker</h1>

      <div className="balance">
        <h2>Current Balance</h2>
        <h3>₹{balance}</h3>
      </div>

      <div className="summary">
        <div className="card income-card">
          <h4>Income</h4>
          <p>₹{income}</p>
        </div>

        <div className="card expense-card">
          <h4>Expense</h4>
          <p>₹{Math.abs(expense)}</p>
        </div>
      </div>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Enter description"
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount (+ income, - expense)"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button type="submit">
          Add Transaction
        </button>
      </form>

      <h2 className="history">
        Transaction History
      </h2>

      {transactions.length === 0 ? (
        <p>No transactions added yet.</p>
      ) : (
        transactions.map((item) => (
          <div
            key={item.id}
            className={`transaction ${
              item.amount > 0
                ? "plus"
                : "minus"
            }`}
          >
            <span>
              {item.text} : ₹{item.amount}
            </span>

            <button
              className="delete-btn"
              onClick={() =>
                deleteTransaction(item.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;