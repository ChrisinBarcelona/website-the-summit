// Media asset configuration.
// Replace these placeholder URLs with your Higgsfield / CDN video links once exported.

export const MEDIA = {
  // Example: dramatic valley reveal hosted on Cloudinary/Bunny/Vimeo
  higgsfieldValley: '',

  // Fallback: static hero background image (optional)
  heroImage: '',

  // CDN base path for generated images
  imageBase: '/images',
}

export function hasVideo(key) {
  return Boolean(MEDIA[key] && MEDIA[key].trim().length > 0)
}
