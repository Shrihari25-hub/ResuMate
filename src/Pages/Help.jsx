import { useState } from "react";

const resumeTips = [
  "Use action verbs like 'developed', 'managed', 'designed'.",
  "Tailor your resume for each job application.",
  "Highlight achievements with numbers wherever possible.",
  "Keep it concise: 1 page for freshers, max 2 for experienced.",
  "Use a clean, professional layout."
];

const faqs = [
  {
    question: "Do I need to create an account to use ResuMate?",
    answer: "No, you can start building your resume instantly without any login."
  },
  {
    question: "How many templates are available?",
    answer: "Currently, 4 modern templates are available, with more coming soon."
  },
  {
    question: "Can I edit my resume after downloading?",
    answer: "Yes, you can always update your details in the builder and download again."
  },
  {
    question: "Are the templates ATS-friendly?",
    answer: "Our templates are designed following best practices for ATS compliance, using clean formatting, standard fonts, and readable text. We recommend reviewing your resume with ATS-checker tools to ensure full compatibility."
  },
  {
    question: "Can I download my resume as PDF?",
    answer: "Yes, after filling in your details, you can download your resume instantly as a polished PDF."
  }
];

function Help() {
  const [openFAQ, setOpenFAQ] = useState(null);

  return (
    <section className="relative min-h-screen px-4 md:px-16 lg:px-48 py-24 bg-gray-50 overflow-hidden">
      
      {/* Subtle background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-20 tracking-tight relative z-10">
        Help & Guidance
      </h1>

      {/* Resume Tips */}
      <div className="mb-20 relative z-10 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          Resume Tips
        </h2>
        <ul className="list-disc list-inside space-y-3 text-gray-700 text-lg bg-white rounded-xl shadow-md p-6 border border-gray-200">
          {resumeTips.map((tip, index) => (
            <li key={index} className="pl-2 leading-relaxed">{tip}</li>
          ))}
        </ul>
      </div>

      {/* FAQ Section */}
      <div className="mb-20 relative z-10 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-xl p-5 cursor-pointer bg-white shadow-sm transition-all duration-200 ${
                openFAQ === index ? 'ring-1 ring-blue-300 scale-[1.01]' : 'hover:shadow-md hover:scale-[1.005]'
              }`}
              onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
            >
              <h3 className="text-lg md:text-xl font-medium text-gray-800 flex justify-between items-center">
                {faq.question}
                <span className="text-blue-600 text-2xl">{openFAQ === index ? "−" : "+"}</span>
              </h3>
              {openFAQ === index && (
                <p className="mt-3 text-gray-700 text-lg border-t pt-3 leading-relaxed">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
          How It Works
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-gray-700 text-lg bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <li className="leading-relaxed">Choose your preferred resume template.</li>
          <li className="leading-relaxed">Fill in your personal and professional details step by step.</li>
          <li className="leading-relaxed">Preview your resume before downloading.</li>
          <li className="leading-relaxed">Download your resume as a polished PDF in one click.</li>
        </ol>
      </div>
    </section>
  );
}

export { Help };
