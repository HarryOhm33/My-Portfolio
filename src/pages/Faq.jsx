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
        "text": "My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive user interfaces designed to solve real-world problems."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire the developer behind My Portfolio for a project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, you can reach out via the contact form on My Portfolio. I am currently open to discussing new software development opportunities and custom web application builds."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio showcase experience with specific web technologies?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, My Portfolio highlights my expertise in modern web development stacks. Each project entry details the specific languages, frameworks, and tools used to build robust and efficient web applications."
      }
    },
    {
      "@type": "Question",
      "name": "Are the web applications in My Portfolio available for live demo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Many of the projects featured in My Portfolio include live links or GitHub repository access, allowing you to interact with the web applications and review the underlying code quality firsthand."
      }
    },
    {
      "@type": "Question",
      "name": "What makes the software development approach in My Portfolio unique?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio reflects a commitment to clean, maintainable code and user-centric design. My approach to software development ensures that every web application is not only functional but also optimized for performance and scalability."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive user interfaces designed to solve real-world problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire the developer behind My Portfolio for a project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, you can reach out via the contact form on My Portfolio. I am currently open to discussing new software development opportunities and custom web application builds.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio showcase experience with specific web technologies?</h3>
          <p style={{ color: "#4b5563" }}>Yes, My Portfolio highlights my expertise in modern web development stacks. Each project entry details the specific languages, frameworks, and tools used to build robust and efficient web applications.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are the web applications in My Portfolio available for live demo?</h3>
          <p style={{ color: "#4b5563" }}>Many of the projects featured in My Portfolio include live links or GitHub repository access, allowing you to interact with the web applications and review the underlying code quality firsthand.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What makes the software development approach in My Portfolio unique?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio reflects a commitment to clean, maintainable code and user-centric design. My approach to software development ensures that every web application is not only functional but also optimized for performance and scalability.</p>
        </div>
      </div>
    </div>
  );
}
