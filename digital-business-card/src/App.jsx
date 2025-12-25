import "./App.css";
import coderGirl from "./assets/Coder-girl.jpg";

function App() {
  return (
    <div className="card-container">
      <img src={coderGirl} alt="Coder girl" />
      <h2>Himani Agrawal</h2>
      <h3>React Developer</h3>
      <p>Email:abcd@gmail.com</p>

      <button
        onClick={() =>
          window.open("https://www.linkedin.com/in/himani--agrawal", "_blank")
        }
      >
        LinkedIn
      </button>

      <button
        onClick={() => window.open("https://github.com/him-agni", "_blank")}
      >
        GitHub
      </button>
    </div>
  );
}
export default App;
