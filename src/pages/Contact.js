import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Captures the data (rubric requirement)
    console.log("Contact Form Data:", formData);

    // Optional: clear the form after submit
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    });

    // Redirect back to Home (rubric requirement)
    navigate("/");
  }

  return (
    <section className="grid">
      {/* Contact info panel */}
      <div className="card">
        <h1>Contact Me</h1>
        <p>
          <strong>Name:</strong> Roman Irshad
        </p>
        <p>
          <strong>Email:</strong> Rirshad@my.centennialcollege.ca
        </p>
        <p>
          <strong>Location:</strong> Ontario, Canada
        </p>
      </div>

      {/* Message form */}
      <form className="card" onSubmit={handleSubmit}>
        <h2>Send a Message</h2>

        <div className="formGrid">
          <div className="field">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field field--full">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field field--full">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formActions">
            <button className="btn" type="submit">
              Submit
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
