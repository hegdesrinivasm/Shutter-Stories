/**
 * cloudinary.ts
 * ─────────────
 * Helper functions for building Cloudinary image URLs.
 * All image delivery goes through Cloudinary's CDN — never a raw upload URL.
 *
 * Usage:
 *   import { getCloudinaryUrl } from "@/lib/cloudinary";
 *   const src = getCloudinaryUrl("shutter-stories/2025-26/001", { width: 800 });
 */

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

if (!CLOUD_NAME) {
  // Soft warning during dev — won't throw at build time in CI if var is set
  console.warn(
    "[cloudinary.ts] NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not set. " +
    "Images will not load correctly. Add it to .env.local"
  );
}

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  /** Crop mode. Defaults to "fill" for cards, use "fit" for lightbox */
  crop?: "fill" | "fit" | "scale" | "thumb" | "pad";
  /** Quality. Defaults to "auto" */
  quality?: number | "auto";
  /** Output format. Defaults to "auto" (WebP/AVIF where supported) */
  format?: "auto" | "jpg" | "png" | "webp" | "avif";
  /** Gravity for smart cropping */
  gravity?: "auto" | "face" | "center";
}

/**
 * Build a Cloudinary delivery URL for an image.
 * @param publicId  The Cloudinary public ID, e.g. "shutter-stories/2025-26/001"
 * @param options   Optional transformation parameters
 */
export function getCloudinaryUrl(
  publicId: string,
  options: CloudinaryTransformOptions = {}
): string {
  const {
    width,
    height,
    crop = "fill",
    quality = "auto",
    format = "auto",
    gravity = "auto",
  } = options;

  const transformations: string[] = [
    `q_${quality}`,
    `f_${format}`,
    `g_${gravity}`,
    `c_${crop}`,
  ];

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);

  const transform = transformations.join(",");

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transform}/${publicId}`;
}

/**
 * Build a low-quality placeholder (LQIP) URL for blur-up loading.
 * @param publicId  The Cloudinary public ID
 */
export function getCloudinaryLqip(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/w_50,q_10,f_auto,e_blur:200/${publicId}`;
}

/**
 * Build a thumbnail URL — convenience wrapper for PhotoCard previews.
 * @param publicId  The Cloudinary public ID
 * @param width     Thumbnail width (default 600)
 */
export function getCloudinaryThumbnail(publicId: string, width = 600): string {
  return getCloudinaryUrl(publicId, { width, crop: "fill", quality: "auto" });
}
