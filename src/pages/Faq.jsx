import React from 'react';

export default function Faq() {
  const schemaData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What kind of software development services do you offer in your portfolio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My portfolio showcases a wide range of software development services, specializing in custom web applications, responsive front-end design, and scalable back-end architecture tailored to your business needs."
      }
    },
    {
      "@type": "Question",
      "name": "Can I see examples of web applications you have built?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely. You can explore my portfolio to see a curated collection of web applications, ranging from interactive dashboards to complex e-commerce platforms, demonstrating my technical expertise and design approach."
      }
    },
    {
      "@type": "Question",
      "name": "How does your portfolio demonstrate your expertise in modern development?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My portfolio highlights projects built with modern frameworks and technologies, proving my ability to deliver high-performance, secure, and user-centric web applications that solve real-world problems."
      }
    },
    {
      "@type": "Question",
      "name": "Are you available for freelance software development projects?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, I am currently accepting new projects. Please review my portfolio to understand my development style, and feel free to reach out via the contact form on my site to discuss how we can collaborate."
      }
    },
    {
      "@type": "Question",
      "name": "What makes your portfolio unique compared to other developers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "My portfolio stands out by focusing on the intersection of aesthetic design and robust software development. Every project listed is a testament to my commitment to writing clean, maintainable code for high-impact web applications."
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
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Find answers to common questions about Portfolio.</p>
      <div>
        <div key={0} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What kind of software development services do you offer in your portfolio?</h3>
          <p style={{ color: "#4b5563" }}>My portfolio showcases a wide range of software development services, specializing in custom web applications, responsive front-end design, and scalable back-end architecture tailored to your business needs.</p>
        </div>
        <div key={1} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Can I see examples of web applications you have built?</h3>
          <p style={{ color: "#4b5563" }}>Absolutely. You can explore my portfolio to see a curated collection of web applications, ranging from interactive dashboards to complex e-commerce platforms, demonstrating my technical expertise and design approach.</p>
        </div>
        <div key={2} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>How does your portfolio demonstrate your expertise in modern development?</h3>
          <p style={{ color: "#4b5563" }}>My portfolio highlights projects built with modern frameworks and technologies, proving my ability to deliver high-performance, secure, and user-centric web applications that solve real-world problems.</p>
        </div>
        <div key={3} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Are you available for freelance software development projects?</h3>
          <p style={{ color: "#4b5563" }}>Yes, I am currently accepting new projects. Please review my portfolio to understand my development style, and feel free to reach out via the contact form on my site to discuss how we can collaborate.</p>
        </div>
        <div key={4} className="faq-item" style={{ marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>What makes your portfolio unique compared to other developers?</h3>
          <p style={{ color: "#4b5563" }}>My portfolio stands out by focusing on the intersection of aesthetic design and robust software development. Every project listed is a testament to my commitment to writing clean, maintainable code for high-impact web applications.</p>
        </div>
      </div>
    </div>
  );
}
