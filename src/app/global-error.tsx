"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error?: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#111315] text-white p-6 font-sans">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">Critical Application Error</h1>
          <p className="text-sm text-[#A5A9AC]">
            A critical system error occurred. Please attempt to reset the application runtime.
          </p>
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-[#B7F34A] text-[#111315] font-semibold rounded-lg hover:brightness-110 transition-all"
          >
            Reset Application
          </button>
        </div>
      </body>
    </html>
  );
}
