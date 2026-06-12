import { useEffect, useState } from "react";

function Hero() {
  const roles = [
    "Frontend Developer",
    "React Developer",
    "Java Programmer",
    "DSA Enthusiast"
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="section hero">
      <h1>Hello, I'm Laksh 👋</h1>
      <h2>{roles[roleIndex]}</h2>

      <p>
        Passionate about React JS, Java, Python and
        building interactive web applications.
      </p>
    </section>
  );
}

export default Hero;