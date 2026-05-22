"use client";

import React from "react";

interface DownloadButtonProps {
  targetId: string;
  filename: string;
}

export function DownloadButton({ targetId, filename }: DownloadButtonProps) {
  const getSvgSource = (): string | null => {
    const container = document.getElementById(targetId);
    if (!container) return null;

    const svg = container.tagName.toLowerCase() === "svg" ? container : container.querySelector("svg");
    if (!svg) return null;

    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svg);

    // Ensure namespace is present
    if (!source.match(/^<svg[^>]+xmlns="http\:\/\/www\.w3\.org\/2000\/svg"/)) {
      source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    return source;
  };

  const handleDownloadSVG = () => {
    const source = getSvgSource();
    if (!source) return;

    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadPNG = () => {
    const source = getSvgSource();
    if (!source) return;

    const container = document.getElementById(targetId);
    const svg = container?.tagName.toLowerCase() === "svg" ? container : container?.querySelector("svg");
    if (!svg) return;

    // Get dimensions
    const width = svg.getAttribute("width") || svg.getBoundingClientRect().width || 1100;
    const height = svg.getAttribute("height") || svg.getBoundingClientRect().height || 800;

    const canvas = document.createElement("canvas");
    canvas.width = Number(width);
    canvas.height = Number(height);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);

    img.onload = () => {
      // Draw background explicitly just in case
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.drawImage(img, 0, 0);
      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = filename.replace(".svg", ".png");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    img.src = url;
  };

  const btnStyle: React.CSSProperties = {
    padding: "8px 16px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "background-color 0.2s"
  };

  return (
    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
      <button
        onClick={handleDownloadSVG}
        style={btnStyle}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#1d4ed8")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#2563eb")}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Download SVG
      </button>

      <button
        onClick={handleDownloadPNG}
        style={{...btnStyle, backgroundColor: "#10b981"}}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#059669")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#10b981")}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        Download PNG
      </button>
    </div>
  );
}
