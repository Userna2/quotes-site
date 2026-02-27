import React, { useState } from "react";
import quotes from "./quotes.json";
import "./App.css";

function App() {
  const [quote, setQuote] = useState(null);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="container">
      <div className="content">
        {quote && (
          <>
            <div className="text">{quote.text}</div>
            <div className="meta">
              {quote.from} • {new Date(quote.date).toLocaleDateString()}
            </div>
          </>
        )}
      </div>

      <button className="button" onClick={getRandomQuote}>
        ⟳
      </button>
    </div>
  );
}

export default App;