import React from 'react';

export default function Faq() {
  const schemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What kind of projects are showcased in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio features a diverse range of high-performance software development projects, focusing primarily on scalable web applications, custom API integrations, and intuitive user interfaces designed to solve real-world business problems."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire the developer behind My Portfolio for my next project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new inquiries for freelance software development and long-term web application projects."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the web applications featured in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio are built using modern, industry-standard technologies including React, Node.js, TypeScript, and cloud-native architectures to ensure that every web application is fast, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio offer custom software development services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, My Portfolio serves as a showcase for my professional capabilities. I specialize in end-to-end software development, helping clients transform their ideas into robust, production-ready web applications tailored to their specific needs."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose the developer behind My Portfolio for my software needs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Choosing the developer behind My Portfolio means partnering with someone who prioritizes clean code, performance optimization, and user-centric design. My goal is to deliver web applications that not only function flawlessly but also drive measurable growth for your business."
      }
    }
  ]
};

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <div style={{ marginBottom: "1.5rem" }}>
        <button
          type="button"
          onClick={handleBack}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.5rem 1rem",
            backgroundColor: "#f3f4f6",
            color: "#374151",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
            fontWeight: "500",
            border: "1px solid #d1d5db",
            cursor: "pointer"
          }}
        >
          ← Back
        </button>
      </div>
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Frequently Asked Questions</h2>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Find answers to common questions about My Portfolio.</p>
      <div>
        <div key={0} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects are showcased in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-performance software development projects, focusing primarily on scalable web applications, custom API integrations, and intuitive user interfaces designed to solve real-world business problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire the developer behind My Portfolio for my next project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new inquiries for freelance software development and long-term web application projects.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the web applications featured in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio are built using modern, industry-standard technologies including React, Node.js, TypeScript, and cloud-native architectures to ensure that every web application is fast, secure, and maintainable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio offer custom software development services?</h3>
          <p style={{ color: "#4b5563" }}>Yes, My Portfolio serves as a showcase for my professional capabilities. I specialize in end-to-end software development, helping clients transform their ideas into robust, production-ready web applications tailored to their specific needs.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Why should I choose the developer behind My Portfolio for my software needs?</h3>
          <p style={{ color: "#4b5563" }}>Choosing the developer behind My Portfolio means partnering with someone who prioritizes clean code, performance optimization, and user-centric design. My goal is to deliver web applications that not only function flawlessly but also drive measurable growth for your business.</p>
        </div>
      </div>
    </div>
  );
}
