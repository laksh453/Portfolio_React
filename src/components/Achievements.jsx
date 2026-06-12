import { useEffect, useState } from "react";

function Achievements() {
  const [projects, setProjects] = useState(0);
  const [certificates, setCertificates] = useState(0);
  const [skills, setSkills] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProjects((prev) =>
        prev < 15 ? prev + 1 : prev
      );

      setCertificates((prev) =>
        prev < 20 ? prev + 1 : prev
      );

      setSkills((prev) =>
        prev < 10 ? prev + 1 : prev
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section">
      <h2>Achievements</h2>

      <div className="achievement-container">
        <div className="achievement-card">
          <h3>{projects}+</h3>
          <p>Projects</p>
        </div>

        <div className="achievement-card">
          <h3>{certificates}+</h3>
          <p>Certificates</p>
        </div>

        <div className="achievement-card">
          <h3>{skills}+</h3>
          <p>Skills</p>
        </div>
      </div>
    </section>
  );
}

export default Achievements;