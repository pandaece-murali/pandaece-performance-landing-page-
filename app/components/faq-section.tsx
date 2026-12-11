const questions = [
  {
    question: "What is performance marketing?",
    answer:
      "Marketing focused on generating measurable results like leads, sales and conversions.",
  },
  {
    question: "What services does PANDAeCE offer?",
    answer:
      "Google Ads, Meta Ads, SEO, lead generation and marketing automation.",
  },
  {
    question: "How can PANDAeCE generate leads for my business?",
    answer:
      "Through targeted advertising, landing pages and automated follow-ups.",
  },
  {
    question: "What is PANDAeCE All-in-One CRM?",
    answer:
      "A platform to manage leads, customers, conversations, payments and automation in one place.",
  },
  {
    question: "Do you provide WhatsApp automation?",
    answer:
      "Yes, we automate customer messages, reminders and follow-ups.",
  },
  {
    question: "How can I get started with PANDAeCE?",
    answer:
      "Contact our team to discuss your business goals and requirements.",
  },
];

export default function FAQSection() {
  return (
    <section className="faq" data-section-reveal="" aria-labelledby="faq-title">
      <div className="faq__grid" aria-hidden="true" />
      <div className="faq__inner">
        <header className="faq__intro">
          <p className="faq__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="faq__title" data-heading-reveal="" id="faq-title">
            Got Questions? We&apos;ve Got Answers.
          </h2>
        </header>

        <div className="faq__list">
          {questions.map((item, index) => (
            <details className="faq__item" key={item.question}>
              <summary className="faq__question">
                <span className="faq__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="faq__question-text">{item.question}</span>
                <span className="faq__toggle" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="faq__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}