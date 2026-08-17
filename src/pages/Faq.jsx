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
        "text": "My Portfolio features a diverse range of high-performance web applications and custom software development projects, demonstrating my expertise in building scalable, user-centric digital solutions."
      }
    },
    {
      "@type": "Question",
      "name": "Can I hire you for custom software development through My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. My Portfolio serves as a gateway for potential clients to review my technical capabilities. If you have a project in mind, feel free to reach out via the contact section to discuss how I can help bring your vision to life."
      }
    },
    {
      "@type": "Question",
      "name": "What technologies are used in the projects within My Portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The projects in My Portfolio are built using modern, industry-standard technologies, including React, Node.js, and various cloud-based infrastructures, ensuring that every web application is fast, secure, and reliable."
      }
    },
    {
      "@type": "Question",
      "name": "How does My Portfolio demonstrate your experience in web applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My Portfolio provides detailed case studies for each project, outlining the problem-solving process, the specific software development challenges faced, and the final impact of the web applications I have delivered."
      }
    },
    {
      "@type": "Question",
      "name": "Is My Portfolio updated regularly with new work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I frequently update My Portfolio to include my latest software development work and newly launched web applications, ensuring you always see the most current examples of my technical skills."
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
          <p style={{ color: "#4b5563" }}>My Portfolio features a diverse range of high-performance web applications and custom software development projects, demonstrating my expertise in building scalable, user-centric digital solutions.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I hire you for custom software development through My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. My Portfolio serves as a gateway for potential clients to review my technical capabilities. If you have a project in mind, feel free to reach out via the contact section to discuss how I can help bring your vision to life.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What technologies are used in the projects within My Portfolio?</h3>
          <p style={{ color: "#4b5563" }}>The projects in My Portfolio are built using modern, industry-standard technologies, including React, Node.js, and various cloud-based infrastructures, ensuring that every web application is fast, secure, and reliable.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does My Portfolio demonstrate your experience in web applications?</h3>
          <p style={{ color: "#4b5563" }}>My Portfolio provides detailed case studies for each project, outlining the problem-solving process, the specific software development challenges faced, and the final impact of the web applications I have delivered.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Is My Portfolio updated regularly with new work?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I frequently update My Portfolio to include my latest software development work and newly launched web applications, ensuring you always see the most current examples of my technical skills.</p>
        </div>
      </div>
    </div>
  );
}
