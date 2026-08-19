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
        "text": "My Portfolio features a diverse range of high-quality software development projects, including scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire the developer behind My Portfolio for my next project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently open to discussing new opportunities in software development and web application architecture."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio include examples of full-stack web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, My Portfolio highlights my expertise in full-stack development, showcasing end-to-end web applications that demonstrate proficiency in both modern front-end frameworks and robust back-end server technologies."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are highlighted throughout My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio focuses on modern software development stacks, including JavaScript, React, Node.js, and cloud-based infrastructure, ensuring that all web applications are built for performance, security, and scalability."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see the source code for the projects in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Many of the projects featured in My Portfolio have linked repositories. You can explore the code quality and development standards of my web applications by visiting the GitHub links provided within each project description."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, including scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire the developer behind My Portfolio for my next project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently open to discussing new opportunities in software development and web application architecture.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio include examples of full-stack web applications?</h3>
          <p style={{ color: "#4b5563" }}>Yes, My Portfolio highlights my expertise in full-stack development, showcasing end-to-end web applications that demonstrate proficiency in both modern front-end frameworks and robust back-end server technologies.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are highlighted throughout My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio focuses on modern software development stacks, including JavaScript, React, Node.js, and cloud-based infrastructure, ensuring that all web applications are built for performance, security, and scalability.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I see the source code for the projects in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Many of the projects featured in My Portfolio have linked repositories. You can explore the code quality and development standards of my web applications by visiting the GitHub links provided within each project description.</p>
        </div>
      </div>
    </div>
  );
}
