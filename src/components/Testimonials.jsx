import { useEffect, useState } from "react";

function Testimonials() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("testimonials")) || [];

    setTestimonials(saved);
  }, []);

  const addTestimonial = () => {
    if (!name || !message) return;

    const newTestimonials = [
      ...testimonials,
      { name, message }
    ];

    setTestimonials(newTestimonials);

    localStorage.setItem(
      "testimonials",
      JSON.stringify(newTestimonials)
    );

    setName("");
    setMessage("");
  };

  return (
    <section className="section">
      <h2>Testimonials</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Your Feedback"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={addTestimonial}>
        Add Feedback
      </button>

      {testimonials.map((item, index) => (
        <div key={index} className="testimonial-card">
          <h4>{item.name}</h4>
          <p>{item.message}</p>
        </div>
      ))}
    </section>
  );
}

export default Testimonials;