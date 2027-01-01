import { useState } from "react";
import { challenges } from "./challenges";
import "./App.css";

function App() {
  const [selected, setSelected] = useState<number | null>(null);

  const challenge = challenges.find((item) => item.id === selected);

  const Solution = challenge?.component;

  return (
    <main className="container">
      <header>
        <h1>React Problem Solving</h1>
        <p>Practice React by solving coding challenges.</p>
      </header>

      {challenge ? (
        <section className="details">
          <button onClick={() => setSelected(null)}>← Back</button>

          {Solution && <Solution />}
        </section>
      ) : (
        <section className="challenges">
          {challenges.map((item) => (
            <article className="card" key={item.id}>
              <div>
                <h3>
                  {item.id}. {item.title}
                </h3>
                <p>{item.description}</p>
              </div>

              <span className="level">{item.level}</span>

              <button onClick={() => setSelected(item.id)}>
                View Challenge →
              </button>
            </article>
          ))}
        </section>
      )}

      <footer>Built with React & TypeScript | with talhaoui saber</footer>
    </main>
  );
}

export default App;
