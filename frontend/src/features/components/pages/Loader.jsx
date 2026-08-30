import React from "react";
import "../styles/loader.css";

/**
 * Loader (dot-pulse variant)
 *
 * Props:
 * - size: number (px) — diameter of each dot. Default 12.
 * - color: string — CSS color for the dots. Default currentColor.
 * - label: string — accessible label for screen readers. Default "Loading".
 * - fullScreen: boolean — if true, centers the loader in a full-viewport overlay.
 */
function Loader({
  size = 12,
  color = "currentColor",
  label = "Loading",
  fullScreen = false,
  dim = false,
}) {
  const spinner = (
    <div className="loader-dots" role="status" aria-label={label}>
      <span
        className="loader-dot"
        style={{ width: size, height: size, backgroundColor: color }}
      />
      <span
        className="loader-dot"
        style={{ width: size, height: size, backgroundColor: color }}
      />
      <span
        className="loader-dot"
        style={{ width: size, height: size, backgroundColor: color }}
      />
      <span className="loader-sr-only">{label}</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className={`loader-overlay${dim ? " loader-overlay--dim" : ""}`}>
        {spinner}
      </div>
    );
  }

  return spinner;
}

export default Loader;
