import skills from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      {skills.map((skill) => (
        <div key={skill.id} className="skill">
          <div className="skill-info">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;