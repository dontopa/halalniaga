const loadImage = async (file: File) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('Unsupported file type');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const preview = new Image();
    preview.onload = () => resolve(preview);
    preview.onerror = () => reject(new Error('Could not read image'));
    preview.src = dataUrl;
  });

  return { dataUrl, image };
};

/**
 * Compress a photo in the browser before it lands in localStorage.
 *
 * Invoice and halal-stamp photos only need to be readable, not printable, so a
 * 900px JPEG keeps each record well inside the browser storage quota.
 */
export const fileToCompressedDataUrl = async (
  file: File,
  maxSize = 900,
  quality = 0.7,
): Promise<string> => {
  const { dataUrl, image } = await loadImage(file);

  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);

  const context = canvas.getContext('2d');
  if (!context) return dataUrl;

  // White base so transparent PNGs do not turn black as JPEG.
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  return canvas.toDataURL('image/jpeg', quality);
};

const LOGO_SIZE = 128;

/**
 * Shop logo: any size in, a 128px square JPEG of a few KB out. The whole
 * picture is kept (wide logos are not cropped) and the rest is filled white.
 */
export const fileToLogo = async (
  file: File,
): Promise<{ image: string; sourceSize: number }> => {
  const { image } = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = LOGO_SIZE;
  canvas.height = LOGO_SIZE;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas unavailable');

  const sourceSize = Math.max(image.width, image.height);
  const width = (image.width * LOGO_SIZE) / sourceSize;
  const height = (image.height * LOGO_SIZE) / sourceSize;
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, LOGO_SIZE, LOGO_SIZE);
  context.imageSmoothingQuality = 'high';
  context.drawImage(
    image,
    (LOGO_SIZE - width) / 2,
    (LOGO_SIZE - height) / 2,
    width,
    height,
  );
  return { image: canvas.toDataURL('image/jpeg', 0.82), sourceSize };
};
