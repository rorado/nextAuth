import * as React from "react";

interface EmailTemplateProps {
  firstName: string;
  link: string;
}

export function EmailTemplate({ firstName, link }: EmailTemplateProps) {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9fafb",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "40px 30px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{ color: "#111827", fontSize: "28px", marginBottom: "16px" }}
        >
          Welcome, {firstName} 🎉
        </h1>

        <p style={{ color: "#4b5563", fontSize: "16px", lineHeight: "24px" }}>
          Thank you for signing up! please confirm your email address by
          clicking the button below:
        </p>

        <a
          href={link}
          style={{
            display: "inline-block",
            marginTop: "24px",
            padding: "14px 28px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            borderRadius: "8px",
            textDecoration: "none",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Verify Email
        </a>

        <p
          style={{
            marginTop: "30px",
            fontSize: "14px",
            color: "#6b7280",
            lineHeight: "22px",
          }}
        >
          If the button doesn&rsquo;t work, copy and paste this link into your
          browser: <br />
          <a href={link} style={{ color: "#2563eb", wordBreak: "break-all" }}>
            {link}
          </a>
        </p>
      </div>

      <p style={{ marginTop: "24px", fontSize: "12px", color: "#9ca3af" }}>
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </p>
    </div>
  );
}
