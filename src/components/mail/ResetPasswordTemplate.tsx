import * as React from "react";

interface IResetPasswordTemplate {
  firstName: string;
  link: string;
}

export function ResetPasswordTemplate({
  firstName,
  link,
}: IResetPasswordTemplate) {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f4f7",
        padding: "40px 0",
        margin: 0,
      }}
    >
      <table
        style={{
          width: "100%",
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <tbody>
          <tr>
            <td style={{ padding: "40px 30px" }}>
              <h1
                style={{
                  color: "#333333",
                  fontSize: "24px",
                  marginBottom: "20px",
                }}
              >
                Hello {firstName},
              </h1>
              <p
                style={{
                  color: "#555555",
                  fontSize: "16px",
                  lineHeight: "1.6",
                  marginBottom: "24px",
                }}
              >
                We received a request to reset your password. If this was you,
                click the button below to reset it. If you didn&rsquo;t request
                this, you can safely ignore this email.
              </p>

              <div style={{ textAlign: "center", marginBottom: "30px" }}>
                <a
                  href={link}
                  style={{
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                    padding: "12px 24px",
                    fontSize: "16px",
                    borderRadius: "6px",
                    textDecoration: "none",
                    display: "inline-block",
                  }}
                >
                  Reset Password
                </a>
              </div>

              <p
                style={{
                  color: "#888888",
                  fontSize: "14px",
                  lineHeight: "1.5",
                }}
              >
                Or copy and paste this link into your browser:
              </p>
              <p
                style={{
                  wordBreak: "break-all",
                  fontSize: "14px",
                  color: "#4f46e5",
                  marginTop: "8px",
                }}
              >
                {link}
              </p>

              <p
                style={{
                  marginTop: "40px",
                  color: "#777777",
                  fontSize: "14px",
                }}
              >
                Thanks,
                <br />
                The Support Team
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
