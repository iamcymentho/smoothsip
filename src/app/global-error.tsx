"use client";

import { useEffect } from "react";
import { logger } from "@/lib/logger";

/**
 * Catches errors that escape every route-level error boundary — including
 * errors thrown from the root layout itself. CLAUDE.md §14: every error is
 * logged with enough context to diagnose it without waiting for a customer
 * complaint. This is the last line of defense; route segments add their own
 * error.tsx for friendlier, context-specific recovery UI as those are built.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Unhandled error reached the root boundary", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div style={{ padding: "3rem 1.5rem", textAlign: "center", fontFamily: "system-ui" }}>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>Something went wrong</h1>
          <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>
            We hit an unexpected error. It has been logged — please try again.
          </p>
          <button
            onClick={() => reset()}
            style={{
              padding: "0.5rem 1.25rem",
              borderRadius: "9999px",
              border: "1px solid currentColor",
              background: "none",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
