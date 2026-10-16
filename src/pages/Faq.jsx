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
      "name": "Can I hire the developer behind My Portfolio for custom web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I am currently available for freelance and contract opportunities. If you are looking to build robust web applications, feel free to reach out via the contact section on My Portfolio to discuss your project requirements."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize a modern tech stack, including React, Node.js, TypeScript, and cloud-native infrastructure, ensuring that every web application is performant, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate expertise in software development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio serves as a comprehensive showcase of my software development lifecycle experience, highlighting my ability to translate complex requirements into clean, efficient code and intuitive user experiences."
      }
    },
    {
      "@type": "Question",
      "name": "Is the source code for the projects in My Portfolio available to view?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most of the projects featured in My Portfolio have links to their respective GitHub repositories, allowing you to review the code quality, architecture, and documentation behind each web application."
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
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire the developer behind My Portfolio for custom web applications?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I am currently available for freelance and contract opportunities. If you are looking to build robust web applications, feel free to reach out via the contact section on My Portfolio to discuss your project requirements.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize a modern tech stack, including React, Node.js, TypeScript, and cloud-native infrastructure, ensuring that every web application is performant, secure, and maintainable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate expertise in software development?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio serves as a comprehensive showcase of my software development lifecycle experience, highlighting my ability to translate complex requirements into clean, efficient code and intuitive user experiences.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Is the source code for the projects in My Portfolio available to view?</h3>
          <p style={{ color: "#4b5563" }}>Most of the projects featured in My Portfolio have links to their respective GitHub repositories, allowing you to review the code quality, architecture, and documentation behind each web application.</p>
        </div>
      </div>
    </div>
  );
}
