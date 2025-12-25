import React from "react";
import { MdOutlineWbSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";

function App() {
  const [isDark, setIsDark] = React.useState(false);

  function toggle() {
    setIsDark((prevDark) => !prevDark);
  }
  return (
    <main>
      <button onClick={toggle}>
        {isDark ? <MdOutlineWbSunny /> : <FaMoon />}
      </button>
      <div className={`box ${isDark ? "dark" : "light"}`}>
        <h1>{isDark ? "Dark" : "Light"} Mode</h1>
        <p>
          The mode of this page changes from light to dark on clicking above
          button
        </p>
      </div>
    </main>
  );
}

export default App;
