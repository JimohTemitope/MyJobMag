import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CSS/GoodToKnow.css";

const questions = [
  {
    question: "What should I include in my application?",
    answer:
      "Check the listing for requirements, then prepare your CV and a cover letter if requested.",
  },
  {
    question: "Can I search for remote jobs?",
    answer:
      "Yes. Search for remote roles or select Remote from the location options to explore jobs you can do from anywhere.",
  },
  {
    question: "How do I find out when a job closes?",
    answer:
      "Check the closing date in the job listing and submit your application before that date.",
  },
];

const GoodToKnow = () => {
  const [openQuestion, setOpenQuestion] = useState(0);

  const toggleQuestion = (index) => {
    setOpenQuestion((current) => (current === index ? -1 : index));
  };

  return (
    <section className="good-to-know" aria-label="Common questions and next steps">
      <div className="good-to-know-faq">
        <header className="good-to-know-intro">
          <span>Common questions</span>
          <h2>Good to know</h2>
          <p>Before you send your first application.</p>
        </header>

        <div className="good-to-know-list">
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;
            const answerId = `good-to-know-answer-${index}`;

            return (
              <article className="good-to-know-item" key={item.question}>
                <button
                  className="good-to-know-question"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleQuestion(index)}
                >
                  <span>{item.question}</span>
                  <span className="good-to-know-toggle" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="good-to-know-answer" id={answerId}>
                    {item.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className="good-to-know-cta">
        <div>
          <h2>Ready to make your next move?</h2>
          <p>Create an account to save jobs and get ready to apply.</p>
        </div>
        <Link className="good-to-know-create-account" to="/create-account">
          Create an account
        </Link>
      </div>
    </section>
  );
};

export default GoodToKnow;
