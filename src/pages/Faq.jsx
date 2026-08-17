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
        "text": "My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire the developer behind My Portfolio for my next project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new freelance and contract opportunities for custom software development and web application builds."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio are built using modern, industry-standard technologies including React, Node.js, TypeScript, and cloud-native architectures to ensure that every web application is fast, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio offer services for custom web application development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, My Portfolio serves as a showcase for my professional capabilities. I specialize in end-to-end software development, helping clients transform their ideas into fully functional, high-performing web applications tailored to their specific needs."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see examples of previous client work in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My Portfolio includes a curated selection of case studies and live demos that highlight my expertise in software development, demonstrating how I have helped previous clients achieve their goals through robust web applications."
      }
    }
  ]
};

  const handleBack = (e) => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      e.preventDefault();
      window.history.back();
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <div style={{ marginBottom: "1.5rem" }}>
        <a
          href="/"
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
            textDecoration: "none",
            border: "1px solid #d1d5db",
            cursor: "pointer"
          }}
        >
          ← Back
        </a>
      </div>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Frequently Asked Questions</h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Find answers to common questions about My Portfolio.</p>
      <div>
        <div key={0} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects are showcased in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire the developer behind My Portfolio for my next project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new freelance and contract opportunities for custom software development and web application builds.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio are built using modern, industry-standard technologies including React, Node.js, TypeScript, and cloud-native architectures to ensure that every web application is fast, secure, and maintainable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio offer services for custom web application development?</h3>
          <p style={{ color: "#4b5563" }}>Yes, My Portfolio serves as a showcase for my professional capabilities. I specialize in end-to-end software development, helping clients transform their ideas into fully functional, high-performing web applications tailored to their specific needs.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I see examples of previous client work in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My Portfolio includes a curated selection of case studies and live demos that highlight my expertise in software development, demonstrating how I have helped previous clients achieve their goals through robust web applications.</p>
        </div>
      </div>
    </div>
  );
}
