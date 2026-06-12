import { useState } from "react";

function About() {
  const [active, setActive] = useState("education");

  return (
    <section id="about" className="section">
      <h2>About Me</h2>

      <div className="tabs">
        <button onClick={() => setActive("education")}>
          Education
        </button>

        <button onClick={() => setActive("skills")}>
          Skills
        </button>

        <button onClick={() => setActive("hobbies")}>
          Hobbies
        </button>
      </div>

      <div className="content-box">
        {active === "education" && (
          <p>
            Pursuing Computer Science and interested
            in Web Development and DSA.
          </p>
        )}

        {active === "skills" && (
          <p>
            React JS, Java, Python, Data Structures
            and Algorithms.
          </p>
        )}

        {active === "hobbies" && (
          <p>
            Coding, Gaming, Learning New Technologies,
            Music.
          </p>
        )}
      </div>
    </section>
  );
}

export default About;