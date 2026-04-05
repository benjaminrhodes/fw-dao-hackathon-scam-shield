export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: "#1E3A5F", color: "#ffffff" }}
      className="w-full px-6 py-8 mt-auto"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4 text-center">
        {/* Brand */}
        <p style={{ fontSize: "20px", fontWeight: 700, lineHeight: "1.4" }}>
          FW Scam Shield &mdash; Protecting Fort Worth Residents
        </p>

        {/* Emergency contacts */}
        <div
          style={{ fontSize: "18px", lineHeight: "1.6" }}
          className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4"
        >
          <span>
            Fort Worth Police Non-Emergency:{" "}
            <a
              href="tel:8173924222"
              style={{
                color: "#93C5FD",
                textDecoration: "underline",
                fontWeight: 600,
              }}
              aria-label="Call Fort Worth Police Non-Emergency at 8 1 7, 3 9 2, 4 2 2 2"
            >
              817-392-4222
            </a>
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline"
            style={{ color: "#93C5FD" }}
          >
            |
          </span>
          <span>
            FTC:{" "}
            <a
              href="tel:8773824357"
              style={{
                color: "#93C5FD",
                textDecoration: "underline",
                fontWeight: 600,
              }}
              aria-label="Call the Federal Trade Commission at 8 7 7, 3 8 2, 4 3 5 7"
            >
              877-382-4357
            </a>
          </span>
        </div>

        {/* Copyright */}
        <p style={{ fontSize: "18px", color: "#CBD5E1" }}>
          &copy; {currentYear} FW Scam Shield. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
