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
      "name": "How can I hire the developer behind My Portfolio for my next project?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new clients for custom software development and web application architecture projects."
      }
    },
    {
      "@type": "Question",
      "name": "Does My Portfolio include examples of full-stack web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, My Portfolio highlights my expertise in full-stack development. You will find case studies detailing the entire lifecycle of my web applications, from database schema design and backend logic to intuitive user interface implementation."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize modern industry-standard technologies, including React, Node.js, Python, and cloud-native infrastructure, ensuring that every web application is performant, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see the source code for the projects in My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "While some proprietary client work is confidential, many of the open-source projects featured in My Portfolio include links to their respective GitHub repositories, allowing you to review my coding standards and software development practices."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-quality software development projects, focusing primarily on scalable web applications, custom API integrations, and responsive front-end interfaces designed to solve real-world business problems.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How can I hire the developer behind My Portfolio for my next project?</h3>
          <p style={{ color: "#4b5563" }}>If you are interested in collaborating, you can reach out directly through the contact form on My Portfolio. I am currently accepting new clients for custom software development and web application architecture projects.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Does My Portfolio include examples of full-stack web applications?</h3>
          <p style={{ color: "#4b5563" }}>Yes, My Portfolio highlights my expertise in full-stack development. You will find case studies detailing the entire lifecycle of my web applications, from database schema design and backend logic to intuitive user interface implementation.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize modern industry-standard technologies, including React, Node.js, Python, and cloud-native infrastructure, ensuring that every web application is performant, secure, and maintainable.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I see the source code for the projects in My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>While some proprietary client work is confidential, many of the open-source projects featured in My Portfolio include links to their respective GitHub repositories, allowing you to review my coding standards and software development practices.</p>
        </div>
      </div>
    </div>
  );
}
