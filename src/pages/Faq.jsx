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
      "name": "Can I hire you for custom software development through My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I am currently open to new opportunities. You can reach out via the contact section on My Portfolio to discuss how my expertise in web applications can help bring your project to life."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies do you specialize in for web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio highlights my proficiency in modern full-stack technologies, including React, Node.js, Python, and cloud-based architecture, ensuring that every web application I build is performant and secure."
      }
    },
    {
      "@type": "Question",
      "name": "How can I see the code behind the projects in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most projects featured in My Portfolio include direct links to their respective GitHub repositories, allowing you to review my coding standards, documentation, and software development process."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio offer services for maintaining existing web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. In addition to building new solutions, I provide maintenance and optimization services for existing web applications to ensure they remain secure, fast, and up-to-date with current industry standards."
      }
    }
  ]
};

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Frequently Asked Questions</h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Find answers to common questions about My Portfolio.</p>
      <div>
        <div key={0} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of projects are showcased in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development through My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I am currently open to new opportunities. You can reach out via the contact section on My Portfolio to discuss how my expertise in web applications can help bring your project to life.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies do you specialize in for web applications?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio highlights my proficiency in modern full-stack technologies, including React, Node.js, Python, and cloud-based architecture, ensuring that every web application I build is performant and secure.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I see the code behind the projects in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Most projects featured in My Portfolio include direct links to their respective GitHub repositories, allowing you to review my coding standards, documentation, and software development process.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio offer services for maintaining existing web applications?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. In addition to building new solutions, I provide maintenance and optimization services for existing web applications to ensure they remain secure, fast, and up-to-date with current industry standards.</p>
        </div>
      </div>
    </div>
  );
}
