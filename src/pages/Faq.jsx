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
        "text": "Yes, I am currently available for freelance and contract opportunities. If you are looking for a dedicated developer to build robust web applications, please reach out via the contact form on My Portfolio to discuss your project requirements."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio are built using modern, industry-standard technologies, including React, Node.js, TypeScript, and cloud-native architectures, ensuring that every web application is performant, secure, and maintainable."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate expertise in software development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio serves as a comprehensive showcase of my technical proficiency, highlighting my ability to architect complex software development solutions, optimize database performance, and deliver seamless user experiences across various web applications."
      }
    },
    {
      "@type": "Question",
      "name": "Is the source code for projects in My Portfolio available for review?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most projects featured in My Portfolio include links to their respective GitHub repositories. You can explore the code quality, documentation, and development practices I employ in my software development work directly through the links provided on each project page."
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
          <p style={{ color: "#4b5563" }}>Yes, I am currently available for freelance and contract opportunities. If you are looking for a dedicated developer to build robust web applications, please reach out via the contact form on My Portfolio to discuss your project requirements.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio are built using modern, industry-standard technologies, including React, Node.js, TypeScript, and cloud-native architectures, ensuring that every web application is performant, secure, and maintainable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate expertise in software development?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio serves as a comprehensive showcase of my technical proficiency, highlighting my ability to architect complex software development solutions, optimize database performance, and deliver seamless user experiences across various web applications.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Is the source code for projects in My Portfolio available for review?</h3>
          <p style={{ color: "#4b5563" }}>Most projects featured in My Portfolio include links to their respective GitHub repositories. You can explore the code quality, documentation, and development practices I employ in my software development work directly through the links provided on each project page.</p>
        </div>
      </div>
    </div>
  );
}
