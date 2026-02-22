import { useState } from "react";
import "../styles/contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      if (res.ok) {
        setStatus("Thank you for contacting me! 😊");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus("Server not reachable.");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="section-title">Contact Me</h2>

      <div className="contact-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit">Send Message</button>

          {/* Thank you message */}
          {status && <p className="contact-status">{status}</p>}
        </form>

        <div className="contact-info">
          <h3>Let’s Connect</h3>
          <p>
            I’m open to internships, collaborations, and learning opportunities.
          </p>

          <p><strong>Email:</strong> sukruthasukulasinkar31@gmail.com</p>
          <p><strong>Location:</strong> India</p>
        </div>
      </div>
    </section>
  );
}