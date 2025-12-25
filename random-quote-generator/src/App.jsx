import React from "react";

function App() {
  const [quoteObj, setQuoteObj] = React.useState(null);

  React.useEffect(() => {
    // fetch one quote on mount
    fetch("https://dummyjson.com/quotes/random")
      .then((response) => response.json())
      .then((data) => setQuoteObj(data))
      .catch((err) => {
        console.error("Fetch failed:", err);
        setQuoteObj(null);
      });
  }, []);

  // Fetch a new random quote when the button is clicked
  function handleClick() {
    fetch("https://dummyjson.com/quotes/random")
      .then((response) => response.json())
      .then((data) => setQuoteObj(data))
      .catch((err) => {
        console.error("Fetch failed:", err);
      });
  }

  return (
    <div className="container">
      <button onClick={handleClick}>GET QUOTE</button>
      <div className="quote-container">
        {quoteObj ? (
          <>
            <span className="quote-text">{quoteObj.quote}</span>
            <br />
            <span className="quote-author">— {quoteObj.author}</span>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default App;
