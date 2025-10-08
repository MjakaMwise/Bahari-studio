// utils/getImage.ts

/**
 * Returns the public URL path for an image inside /public/assets
 * @param name - The base file name of the image (without extension)
 * @param ext - The file extension (png, jpg, jpeg, webp, etc.)
 * @returns The URL path to the image
 */
export function getImage(name: string, ext: string = "jpeg"): string {
  return `/assets/${name}.${ext}`;
}
