// Delivery-time transformations for Cloudinary video URLs. Uploaded files are
// stored at full size; these URLs ask Cloudinary for a version sized for the
// portfolio cards (shown at most ~400 CSS px wide, so 720 px covers 2x screens).

const VIDEO_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/;

function split(url: string) {
  const match = VIDEO_UPLOAD.exec(url);
  return match ? { base: match[1], rest: match[2] } : null;
}

/** Compressed video (best codec for the mp4 container), capped at 720 px. */
export function optimizedVideoUrl(url: string) {
  const parts = split(url);
  return parts ? `${parts.base}q_auto,vc_auto,w_720,c_limit/${parts.rest}` : url;
}

/** First frame as a JPEG poster, or null for non-Cloudinary videos. */
export function videoPosterUrl(url: string) {
  const parts = split(url);
  if (!parts) return null;
  const rest = parts.rest.replace(/\.[a-z0-9]+(\?.*)?$/i, "") + ".jpg";
  return `${parts.base}so_0,q_auto,w_720,c_limit/${rest}`;
}
