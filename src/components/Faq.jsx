import React, { useState } from "react";

const faqData = [
  {
    question: "What is your return policy for subscription-based services?",
    answer:
      "As a startup focused on delivering continuous value, we offer a 30-day satisfaction guarantee.",
  },
  {
    question: "How long does it take to see results from our services?",
    answer:
      "Results depend on various factors, including your specific business goals and market readiness.",
  },
  {
    question: "What kind of customer support do we provide for growing startups?",
    answer:
      "We offer 24/7 customer support to ensure you're never stuck when it comes to solving challenges.",
  },
  {
    question: "What's the biggest challenge most startups face, and how do we help?",
    answer:
      "Most startups struggle with scaling efficiently. Our services provide tailored solutions to accelerate growth.",
  },
];

const Faq = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="w-4/5 m-auto my-20 p-4">
      <h1 className="text-2xl font-semibold text-gray-600 mb-6">
        Frequently Asked Questions
      </h1>

      {faqData.map((faq, index) => (
        <div key={index} className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <div
            className="flex justify-between items-center bg-white/50 px-4 py-3 cursor-pointer"
            onClick={() => toggleFaq(index)}
          >
            <h2 className="text-lg font-medium text-gray-700">{faq.question}</h2>
            <span className="text-xl text-gray-500">
              {openFaq === index ? "−" : "+"}
            </span>
          </div>
          {openFaq === index && (
            <div className="px-4 py-3 bg-gray-50">
              <p className="p-3 text-gray-400">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Faq;