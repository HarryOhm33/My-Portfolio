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
        "text": "My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces."
      }
    },
    {
      "@type": "Question",
      "name": "Can I hire the developer behind My Portfolio for custom web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I am currently available for freelance opportunities and contract work. If you are looking to build robust web applications, feel free to reach out via the contact form on My Portfolio."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize modern tech stacks, including React, Node.js, TypeScript, and cloud-native infrastructure, ensuring that all web applications are performant and future-proof."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate expertise in software development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio serves as a comprehensive showcase of my software development lifecycle experience, highlighting my ability to solve complex technical challenges and deliver clean, maintainable code."
      }
    },
    {
      "@type": "Question",
      "name": "Are the web applications in My Portfolio open source?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While many of the projects in My Portfolio are proprietary, you can view the source code for my public repositories by following the GitHub links provided within each project description."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire the developer behind My Portfolio for custom web applications?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I am currently available for freelance opportunities and contract work. If you are looking to build robust web applications, feel free to reach out via the contact form on My Portfolio.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize modern tech stacks, including React, Node.js, TypeScript, and cloud-native infrastructure, ensuring that all web applications are performant and future-proof.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate expertise in software development?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio serves as a comprehensive showcase of my software development lifecycle experience, highlighting my ability to solve complex technical challenges and deliver clean, maintainable code.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are the web applications in My Portfolio open source?</h3>
          <p style={{ color: "#4b5563" }}>While many of the projects in My Portfolio are proprietary, you can view the source code for my public repositories by following the GitHub links provided within each project description.</p>
        </div>
      </div>
    </div>
  );
}
