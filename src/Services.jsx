const services = [
  {
    title: "AI Customer Support",
    description:
      "Automate common customer questions and provide faster responses.",
  },
  {
    title: "Lead Automation",
    description:
      "Capture, organize, and manage potential customers automatically.",
  },
  {
    title: "Workflow Automation",
    description:
      "Connect repetitive business tasks and create efficient workflows.",
  },
  {
    title: "Email Automation",
    description:
      "Automate follow-ups, notifications, reminders, and customer emails.",
  },
  {
    title: "Data & Reports",
    description:
      "Automate data collection and generate useful business reports.",
  },
  {
    title: "Custom AI Solutions",
    description:
      "Build automation solutions designed specifically for your business.",
  },
];

function Services() {
  return (
    <section id="services">
      <div>
        <p>OUR SOLUTIONS</p>

        <h2>
          Automation built around your business.
        </h2>

        <p>
          We combine AI, software, and automation to simplify
          repetitive processes and help your business move faster.
        </p>
      </div>

      <div>
        {services.map((service, index) => (
          <div key={index}>
            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact">
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;