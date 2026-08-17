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
        "text": "Absolutely. I am currently open to new opportunities and freelance projects. If you are looking for expert software development services to build or scale your web applications, please reach out via the contact form on my site."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio utilize a modern tech stack, including React, Node.js, TypeScript, and various cloud-based infrastructures, ensuring that every web application is fast, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate expertise in software development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio serves as a comprehensive showcase of my technical proficiency. Each project includes detailed documentation of the development process, the challenges solved, and the architectural decisions made to ensure high-performance software development."
      }
    },
    {
      "@type": "Question",
      "name": "Are the web applications in My Portfolio available for live testing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, many of the projects featured in My Portfolio include live demo links. You can interact with these web applications directly to experience the functionality and user interface design firsthand."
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
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire the developer behind My Portfolio for custom web applications?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. I am currently open to new opportunities and freelance projects. If you are looking for expert software development services to build or scale your web applications, please reach out via the contact form on my site.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio utilize a modern tech stack, including React, Node.js, TypeScript, and various cloud-based infrastructures, ensuring that every web application is fast, secure, and maintainable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate expertise in software development?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio serves as a comprehensive showcase of my technical proficiency. Each project includes detailed documentation of the development process, the challenges solved, and the architectural decisions made to ensure high-performance software development.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are the web applications in My Portfolio available for live testing?</h3>
          <p style={{ color: "#4b5563" }}>Yes, many of the projects featured in My Portfolio include live demo links. You can interact with these web applications directly to experience the functionality and user interface design firsthand.</p>
        </div>
      </div>
    </div>
  );
}
