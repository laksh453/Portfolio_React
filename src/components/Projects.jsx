import { useState } from "react";
import projectsData from "../data/projects";

function Projects() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory =
      category === "All" ||
      project.category === category;

    const matchesSearch =
      project.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <input
        type="text"
        placeholder="Search Project..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-buttons">
        <button onClick={() => setCategory("All")}>
          All
        </button>

        <button onClick={() => setCategory("React")}>
          React
        </button>

        <button onClick={() => setCategory("Java")}>
          Java
        </button>

        <button onClick={() => setCategory("Python")}>
          Python
        </button>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>

            <p>{project.category}</p>

            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;