import Link from "next/link";

export default function AboutPage() {
  return (
    <main style={{ padding: "1rem" }}>
      <div className="container">
        <div
          className="card"
          style={{
            maxWidth: "600px",
            margin: "2rem auto",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div className="card-header bg-primary text-white">
            <h2 className="card-title mb-0">About This Application</h2>
          </div>
          <div className="card-body">
            <p className="card-text">
              <strong>Boss:</strong> Brennan Bania
            </p>
            <p className="card-text">
              This is a music album management application built with Next.js
              and React. It demonstrates modern web development practices
              including server-side rendering, API integration, and component
              composition.
            </p>
            <p className="card-text">
              <strong>Features:</strong>
            </p>
            <ul>
              <li>Browse and search albums</li>
              <li>Create new albums</li>
              <li>Edit existing albums</li>
              <li>View detailed album information</li>
            </ul>
            <p className="card-text text-muted small">
              <em>
                This AboutBox is a Server-Side Rendering (SSR) component. It
                renders on the server before being sent to the browser,
                ensuring the content is immediately available and fully
                indexable by search engines.
              </em>
            </p>
          </div>
          <div className="card-footer">
            <Link href="/" className="btn btn-primary">
              Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
