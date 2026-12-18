import React from "react";
import "./CSS/ApplicationSteps.css";

const steps = [
  {
    number: "01",
    title: "Find a match",
    description: "Search by role or company, or explore a location.",
  },
  {
    number: "02",
    title: "Review the job details",
    description: "Check responsibilities, requirements and deadlines.",
  },
  {
    number: "03",
    title: "Send your application",
    description: "Complete the form and attach your CV.",
  },
];

const ApplicationSteps = () => {
  return (
    <section
      className="ApplicationSteps"
      aria-labelledby="application-steps-heading"
    >
      <header className="ApplicationStepsHeader">
        <h2 id="application-steps-heading">From search to application</h2>
        <p>Find a role, check the details and send your application.</p>
      </header>
      <div className="ApplicationStepsGrid">
        {steps.map((step) => (
          <article className="ApplicationStep" key={step.number}>
            <span className="ApplicationStepNumber">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ApplicationSteps;
