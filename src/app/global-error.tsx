"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ background: "#0a0a0a", color: "#f3f2ee", fontFamily: "system-ui, sans-serif", padding: 32 }}>
        <h1>GRIT hit an unexpected error.</h1>
        <p style={{ color: "#8b8a85" }}>Reload the page to try again.</p>
        <button onClick={reset} style={{ marginTop: 16, padding: "10px 16px", borderRadius: 6, background: "#f3f2ee", color: "#0a0a0a", fontWeight: 600 }}>
          Try again
        </button>
      </body>
    </html>
  );
}
