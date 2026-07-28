const steps = [
  {
    number: "01",
    title: "Tell Us Your Problem",
    description:
      "Share the repetitive tasks or business processes that are slowing your team down.",
  },
  {
    number: "02",
    title: "We Find the Opportunity",
    description:
      "We analyze your workflow and identify where AI and automation can save time.",
  },
  {
    number: "03",
    title: "We Build the Solution",
    description:
      "We create a practical automation solution designed around your business needs.",
  },
  {
    number: "04",
    title: "You Focus on Growth",
    description:
      "Your team spends less time on repetitive work and more time growing the business.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works">
      <div>
        <p>HOW IT WORKS</p>

        <h2>
          From manual work to intelligent automation.
        </h2>

        <p>
          A simple process to identify, build, and implement
          automation for your business.
        </p>
      </div>

      <div>
        {steps.map((step) => (
          <div key={step.number}>
            <span>{step.number}</span>

            <div>
              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;