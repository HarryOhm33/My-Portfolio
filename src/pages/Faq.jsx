import React from 'react';

export default function Faq() {
  const schemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What kind of projects can I expect to see in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio showcases a diverse range of high-performance web applications and custom software development projects, highlighting my expertise in building scalable, user-centric digital solutions."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate your software development expertise?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each project within My Portfolio is curated to demonstrate my technical proficiency, problem-solving skills, and ability to translate complex requirements into clean, efficient, and functional code."
      }
    },
    {
      "@type": "Question",
      "name": "Are the web applications featured in My Portfolio available for live testing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many of the web applications featured in My Portfolio include live links or detailed case studies, allowing you to interact with the software and evaluate the quality of my development work firsthand."
      }
    },
    {
      "@type": "Question",
      "name": "Can I hire you for custom software development based on the work in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My Portfolio serves as a testament to my capabilities, and I am always open to discussing new collaborations for custom software development or complex web application projects."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are highlighted throughout My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio highlights a modern tech stack, focusing on industry-standard tools and frameworks used in professional software development to build robust, secure, and responsive web applications."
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
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects can I expect to see in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio showcases a diverse range of high-performance web applications and custom software development projects, highlighting my expertise in building scalable, user-centric digital solutions.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate your software development expertise?</h3>
          <p style={{ color: "#4b5563" }}>Each project within My Portfolio is curated to demonstrate my technical proficiency, problem-solving skills, and ability to translate complex requirements into clean, efficient, and functional code.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are the web applications featured in My Portfolio available for live testing?</h3>
          <p style={{ color: "#4b5563" }}>Yes, many of the web applications featured in My Portfolio include live links or detailed case studies, allowing you to interact with the software and evaluate the quality of my development work firsthand.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development based on the work in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My Portfolio serves as a testament to my capabilities, and I am always open to discussing new collaborations for custom software development or complex web application projects.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are highlighted throughout My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio highlights a modern tech stack, focusing on industry-standard tools and frameworks used in professional software development to build robust, secure, and responsive web applications.</p>
        </div>
      </div>
    </div>
  );
}
