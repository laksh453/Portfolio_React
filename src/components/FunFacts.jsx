import { useState } from "react";

function FunFacts() {
  const [fact, setFact] = useState("");

  return (
    <section className="section">
      <h2>Know Me Better</h2>

      <div className="fact-buttons">
        <button
          onClick={() =>
            setFact("🎮 I enjoy gaming in my free time.")
          }
        >
          Gaming
        </button>

        <button
          onClick={() =>
            setFact("🎵 Music helps me stay productive.")
          }
        >
          Music
        </button>

        <button
          onClick={() =>
            setFact("⚽ I love sports and teamwork.")
          }
        >
          Sports
        </button>

        <button
          onClick={() =>
            setFact(
              "📚 I enjoy learning new technologies."
            )
          }
        >
          Learning
        </button>
      </div>

      <div className="content-box">
        <p>{fact}</p>
      </div>
    </section>
  );
}

export default FunFacts;