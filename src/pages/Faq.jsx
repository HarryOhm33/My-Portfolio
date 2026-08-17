import React from 'react';

export default function Faq() {
  const schemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What kind of projects are featured in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio showcases a diverse range of high-performance software development projects, focusing primarily on scalable web applications and intuitive user interfaces designed to solve real-world business challenges."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire you for a software development project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, please reach out via the contact form on my portfolio. I am currently open to discussing new opportunities for custom web applications and full-stack development projects."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize modern tech stacks, including React, Node.js, and cloud-native architectures, ensuring that every web application is secure, responsive, and built for long-term growth."
      }
    },
    {
      "@type": "Question",
      "name": "Can you help me build a custom web application from scratch?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My expertise lies in end-to-end software development. Whether you have a rough concept or a detailed specification, I can help you architect and deploy a robust web application tailored to your specific needs."
      }
    },
    {
      "@type": "Question",
      "name": "Why should I choose your services for my software development needs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "By choosing to work with me, you get a dedicated developer who prioritizes clean code, seamless user experience, and performance. My Portfolio reflects a commitment to delivering professional-grade web applications that drive measurable results."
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
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects are featured in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio showcases a diverse range of high-performance software development projects, focusing primarily on scalable web applications and intuitive user interfaces designed to solve real-world business challenges.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire you for a software development project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, please reach out via the contact form on my portfolio. I am currently open to discussing new opportunities for custom web applications and full-stack development projects.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize modern tech stacks, including React, Node.js, and cloud-native architectures, ensuring that every web application is secure, responsive, and built for long-term growth.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can you help me build a custom web application from scratch?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My expertise lies in end-to-end software development. Whether you have a rough concept or a detailed specification, I can help you architect and deploy a robust web application tailored to your specific needs.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Why should I choose your services for my software development needs?</h3>
          <p style={{ color: "#4b5563" }}>By choosing to work with me, you get a dedicated developer who prioritizes clean code, seamless user experience, and performance. My Portfolio reflects a commitment to delivering professional-grade web applications that drive measurable results.</p>
        </div>
      </div>
    </div>
  );
}
