import React from "react";

/**
 * Renders AVIF + WebP <picture> sources with JPEG fallback for raster images,
 * and plain <img> for vector SVG schematics. Preserves explicit dimensions to prevent CLS.
 */
export default function OptimizedImage({
  src,
  alt,
  width = 800,
  height = 500,
  loading = "lazy",
  fetchpriority,
  decoding = "async",
  className = "",
  style,
}) {
  const isJpg = typeof src === "string" && /\.jpe?g$/i.test(src);

  if (!isJpg) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchpriority}
        className={className}
        style={style}
      />
    );
  }

  const base = src.replace(/\.jpe?g$/i, "");

  return (
    <picture style={{ display: "contents" }}>
      <source srcSet={`${base}.avif`} type="image/avif" />
      <source srcSet={`${base}.webp`} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchpriority}
        className={className}
        style={style}
      />
    </picture>
  );
}
