// The server accepts images of up to 600 KB
const MAX_BYTES = 550 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

// Photos from a phone are several megabytes, so they are reduced in the browser before they are sent.
// Throws when the file is not an image that the browser can open.
export default async function compressImage(file) {
  const bitmap = await createImageBitmap(file);
  try {
    if (file.size <= MAX_BYTES && ACCEPTED.includes(file.type)) return file;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    for (let side = 1800; side >= 600; side -= 300) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      context.fillStyle = "#fff"; // JPEG has no transparency
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.85, 0.7]) {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
        if (blob && blob.size <= MAX_BYTES) {
          return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
        }
      }
    }
    throw new Error("The image could not be reduced");
  } finally {
    bitmap.close();
  }
}
