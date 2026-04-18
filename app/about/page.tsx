'use client';

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="page-header">
          <h1>About Greenpa Infotech</h1>
          <p>Your Trusted IT Partner in Chennai</p>
        </div>

        <div className="content-section">
          <h2>Who We Are</h2>
          <p>
            Greenpa Infotech is Chennai's leading provider of IT products and services.
            With over 15 years of experience, we specialize in delivering comprehensive
            IT solutions for both home and business clients.
          </p>

          <h2>Our Mission</h2>
          <p>
            To provide reliable, affordable, and professional IT services that empower
            individuals and businesses to leverage technology effectively.
          </p>

          <h2>Why Choose Us?</h2>
          <ul>
            <li>✓ Certified and experienced technicians</li>
            <li>✓ Comprehensive product range</li>
            <li>✓ Same-day service available</li>
            <li>✓ Transparent and competitive pricing</li>
            <li>✓ Customer satisfaction guarantee</li>
          </ul>

          <h2>Contact Us</h2>
          <div className="contact-info">
            <p><strong>Address:</strong> No. 123, Anna Salai, T. Nagar, Chennai - 600017</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Email:</strong> info@greenpa.com</p>
            <p><strong>Hours:</strong> Mon-Sat: 9:00 AM - 7:00 PM</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-page {
          padding: 2rem 0 4rem;
        }

        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .page-header h1 {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .page-header p {
          color: #10b981;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .content-section {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .content-section h2 {
          font-size: 1.75rem;
          color: #1f2937;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }

        .content-section h2:first-child {
          margin-top: 0;
        }

        .content-section p {
          color: #4b5563;
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        .content-section ul {
          list-style: none;
          padding: 0;
          margin: 1rem 0;
        }

        .content-section li {
          color: #4b5563;
          padding: 0.5rem 0;
          line-height: 1.6;
        }

        .contact-info {
          background: #f9fafb;
          padding: 1.5rem;
          border-radius: 8px;
          margin-top: 1rem;
        }

        .contact-info p {
          margin-bottom: 0.75rem;
          color: #1f2937;
        }

        .contact-info strong {
          color: #10b981;
        }
      `}</style>
    </div>
  );
}
