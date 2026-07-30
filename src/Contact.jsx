import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact">
      <div>
        <p>GET IN TOUCH</p>

        <h2>
          Tell us what you want to automate.
        </h2>

        <p>
          Tell us about your repetitive tasks or business process.
          We will explore how AI and automation can help.
        </p>

        <div>
          <p>Email us</p>

          <a href="mailto:bshetty087@gmail.com">
             📧 bshetty087@gmail.com
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Your Name</label>

          <input
            id="name"
            type="text"
            placeholder="Your name"
            required
          />
        </div>

        <div>
          <label htmlFor="business">Business Name</label>

          <input
            id="business"
            type="text"
            placeholder="Your business"
            required
          />
        </div>

        <div>
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label htmlFor="message">
            What would you like to automate?
          </label>

          <textarea
            id="message"
            rows="5"
            placeholder="Tell us about the task or problem..."
            required
          ></textarea>
        </div>

        <button type="submit">
          Request Automation Consultation
        </button>

        {submitted && (
          <p>
            ✓ Thank you! Your request has been received.
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;