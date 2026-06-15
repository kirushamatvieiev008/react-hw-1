import "./App.css";

function App() {
  const name = "Кіріл";

  const imageUrl =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb";
  const imageAlt = "Гірський пейзаж";

  const favoriteSite = {
    siteName: "Google",
    url: "https://www.google.com/",
  };

  const num1 = 15;
  const num2 = 25;
  const sum = num1 + num2;

  const colors = ["Червоний", "Синій", "Зелений"];
  return (
    <>
      <div className="App">
        <h1>{name}</h1>

        <p>Ласкаво просимо до нашого сайту!</p>

        <img
          src={imageUrl}
          alt={imageAlt}
          width="300"
        />

        <p>
          Улюблений сайт:
          <a
            href={favoriteSite.url}
            target="_blank"
            rel="noreferrer"
          >
            {" "}
            {favoriteSite.siteName}
          </a>
        </p>

        <p>Сума чисел: {sum}</p>

        <h2>Список кольорів</h2>
        <ul>
          {colors.map((color, index) => (
            <li key={index}>{color}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
