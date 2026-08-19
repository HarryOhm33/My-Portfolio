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
        "text": "My Portfolio features a diverse range of high-performance web applications and custom software development projects, highlighting my expertise in building scalable, user-centric digital solutions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I hire you for custom software development through My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, absolutely. My Portfolio serves as a gateway for potential clients to review my technical capabilities. You can reach out directly via the contact section to discuss your specific software development needs."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the web applications featured on My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects within My Portfolio are built using modern, industry-standard technologies, including React, Node.js, and cloud-native architectures, ensuring that every web application is fast, secure, and responsive."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate your problem-solving approach?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each project in My Portfolio includes a detailed breakdown of the challenges faced during development and the technical strategies I employed to solve them, providing insight into my professional software development workflow."
      }
    },
    {
      "@type": "Question",
      "name": "Is My Portfolio updated with your latest work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I regularly update My Portfolio with my most recent web applications and software development projects to ensure that visitors have a clear view of my evolving skill set and current technical focus."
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
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Frequently Asked Questions</h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Find answers to common questions about My Portfolio.</p>
      <div>
        <div key={0} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects are showcased in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-performance web applications and custom software development projects, highlighting my expertise in building scalable, user-centric digital solutions.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development through My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Yes, absolutely. My Portfolio serves as a gateway for potential clients to review my technical capabilities. You can reach out directly via the contact section to discuss your specific software development needs.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the web applications featured on My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects within My Portfolio are built using modern, industry-standard technologies, including React, Node.js, and cloud-native architectures, ensuring that every web application is fast, secure, and responsive.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate your problem-solving approach?</h3>
          <p style={{ color: "#4b5563" }}>Each project in My Portfolio includes a detailed breakdown of the challenges faced during development and the technical strategies I employed to solve them, providing insight into my professional software development workflow.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Is My Portfolio updated with your latest work?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I regularly update My Portfolio with my most recent web applications and software development projects to ensure that visitors have a clear view of my evolving skill set and current technical focus.</p>
        </div>
      </div>
    </div>
  );
}
