import { useEffect, useState } from "react";
import "./App.css";
import { Character } from "./components/Characters";

function App() {
  const [characters, setCharacters] = useState(
    [
      "jeff",
      "marissa",
      "hanabi",
      "shadow",
      "jopay",
      "jun",
      "lory",
      "katkat",
      "sindy",
      "ban",
      "ronaldo",
      "messi",
    ].map((name) => ({
      id: crypto.randomUUID(),
      name,
      image: "",
    })),
  );

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cardTracker, setCardTracker] = useState([]);
  const [thumbsUp, setThumbsUp] = useState(false);
  const [crying, setCrying] = useState(false);
  const apiKey = "aLVouXjvtxLssCwK6mB6exEk1V1JdH3k";

  useEffect(() => {
    async function catsApi() {
      const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=cats&limit=12`,
      );

      const result = await response.json();
      console.log(result);
      const data = result.data.map((gif) => {
        return gif.images.fixed_width.url;
      });

      setCharacters((previousValue) =>
        previousValue.map((obj, index) => {
          return {
            ...obj,
            image: data[index],
          };
        }),
      );
    }

    catsApi();
  }, []);

  function handleClick(objId) {
    const randomChar = characters
      .map((char) => ({ char, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ char }) => char);
    setCharacters(randomChar);

    if (!cardTracker.includes(objId)) {
      const nextScore = score + 1;
      setScore(nextScore);
      setBestScore((previousValue) => Math.max(nextScore, previousValue));
      setThumbsUp(true);
      setCrying(false);
      setCardTracker((previousValue) => [...previousValue, objId]);
    } else {
      setThumbsUp(false);
      setCrying(true);
      setScore(0);
      setCardTracker([]);
    }
  }
  return (
    <>
      <div className={thumbsUp ? "thumbsUp up" : "thumbsUp"}></div>
      <div className={crying ? "crying cry" : "crying"}></div>
      <div className="mainContainer">
        <section className="titleHero">
          <h1 className="title">Memory Game</h1>
          <p style={{ textAlign: "center" }}>Give your best shot!</p>
        </section>
        <section className="cardContainer">
          {characters.map((obj) => {
            return (
              <Character
                name={obj.name}
                url={obj.image}
                key={obj.id}
                clickHandler={() => handleClick(obj.id)}
              ></Character>
            );
          })}
        </section>
        <section className="scoreCard">
          <h1>
            Score:{" "}
            <p style={{ color: "brown", fontFamily: "ui-serif" }}>{score}</p>
          </h1>
          <h1>
            Best Score:{" "}
            <p style={{ color: "green", fontFamily: "ui-serif" }}>
              {bestScore}
            </p>
          </h1>
        </section>
      </div>
    </>
  );
}

export default App;
