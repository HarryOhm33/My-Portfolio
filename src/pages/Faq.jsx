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
      "name": "Can I hire you for custom software development based on your portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My Portfolio serves as a testament to my technical expertise. If you are looking for a dedicated developer to build robust web applications, feel free to reach out via the contact section on harryohm33.info to discuss your project requirements."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize a modern tech stack, including React, Node.js, Python, and cloud-native architectures. Each web application is built with performance, security, and maintainability as top priorities."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate your problem-solving skills?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each case study in My Portfolio highlights the specific technical challenges I faced during software development and the strategic solutions I implemented to ensure the success and efficiency of the web applications."
      }
    },
    {
      "@type": "Question",
      "name": "Are the web applications in My Portfolio available for live demo?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many of the projects featured in My Portfolio include live links or GitHub repositories, allowing you to interact with the web applications directly and evaluate the quality of my software development work firsthand."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development based on your portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My Portfolio serves as a testament to my technical expertise. If you are looking for a dedicated developer to build robust web applications, feel free to reach out via the contact section on harryohm33.info to discuss your project requirements.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize a modern tech stack, including React, Node.js, Python, and cloud-native architectures. Each web application is built with performance, security, and maintainability as top priorities.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate your problem-solving skills?</h3>
          <p style={{ color: "#4b5563" }}>Each case study in My Portfolio highlights the specific technical challenges I faced during software development and the strategic solutions I implemented to ensure the success and efficiency of the web applications.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are the web applications in My Portfolio available for live demo?</h3>
          <p style={{ color: "#4b5563" }}>Yes, many of the projects featured in My Portfolio include live links or GitHub repositories, allowing you to interact with the web applications directly and evaluate the quality of my software development work firsthand.</p>
        </div>
      </div>
    </div>
  );
}
