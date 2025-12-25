import React from "react";

function App() {
  const [count, setCount] = React.useState(0);

  function clickCount() {
    setCount((prevCount) => prevCount + 1);
  }

  return (
    <main>
      <div onClick={clickCount} className="sign">
        +
      </div>
      <div className="count">{count}</div>
    </main>
  );
}

export default App;
