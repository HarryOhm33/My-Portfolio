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
        "text": "My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world problems."
      }
    },
    {
      "@type": "Question",
      "name": "Can I hire you for custom software development through My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My Portfolio serves as a showcase of my technical capabilities. If you are looking to build robust web applications or need expert software development services, feel free to reach out via the contact section on my site."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies do you specialize in for web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio highlights my expertise in modern web development stacks, including React, Node.js, Python, and cloud-native architectures, ensuring that every project I build is performant, secure, and scalable."
      }
    },
    {
      "@type": "Question",
      "name": "Is the source code for projects in My Portfolio available to view?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many of the projects featured in My Portfolio have links to their respective GitHub repositories, allowing you to review my coding standards, documentation practices, and software development workflow."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate your experience in web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio provides detailed case studies for each project, explaining the technical challenges faced, the solutions implemented, and the final impact of the web applications developed, giving you a clear view of my professional process."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development through My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My Portfolio serves as a showcase of my technical capabilities. If you are looking to build robust web applications or need expert software development services, feel free to reach out via the contact section on my site.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies do you specialize in for web applications?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio highlights my expertise in modern web development stacks, including React, Node.js, Python, and cloud-native architectures, ensuring that every project I build is performant, secure, and scalable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Is the source code for projects in My Portfolio available to view?</h3>
          <p style={{ color: "#4b5563" }}>Yes, many of the projects featured in My Portfolio have links to their respective GitHub repositories, allowing you to review my coding standards, documentation practices, and software development workflow.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate your experience in web applications?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio provides detailed case studies for each project, explaining the technical challenges faced, the solutions implemented, and the final impact of the web applications developed, giving you a clear view of my professional process.</p>
        </div>
      </div>
    </div>
  );
}
