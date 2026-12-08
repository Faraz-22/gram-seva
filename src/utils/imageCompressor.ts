/**
 * Client-side image compression and EXIF GPS extractor.
 * Compresses images using HTML5 Canvas to keep uploads lightweight on 2G/3G networks.
 */

import exifr from 'exifr';

export interface ProcessedImage {
  id: string;
  file: File;
  previewUrl: string;
  originalSize: number;
  compressedSize: number;
  latitude?: number;
  longitude?: number;
}

/**
 * Extract GPS coordinates from image EXIF metadata if present.
 */
export async function extractExifGps(file: File): Promise<{ latitude?: number; longitude?: number }> {
  try {
    const output = await exifr.gps(file);
    if (output && typeof output.latitude === 'number' && typeof output.longitude === 'number') {
      return {
        latitude: output.latitude,
        longitude: output.longitude,
      };
    }
  } catch (err) {
    console.warn('Could not extract EXIF GPS data:', err);
  }
  return {};
}

/**
 * Compress an image file to a maximum dimension and file size (target < 500 KB).
 */
export async function compressImage(
  file: File,
  maxDimension = 1600,
  quality = 0.75
): Promise<ProcessedImage> {
  // Extract GPS before canvas strips metadata
  const gps = await extractExifGps(file);

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        let { width, height } = img;

        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return reject(new Error('Failed to get 2D canvas context'));
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              return reject(new Error('Canvas toBlob conversion failed'));
            }

            const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, '') + '.webp', {
              type: 'image/webp',
              lastModified: Date.now(),
            });

            const previewUrl = URL.createObjectURL(blob);

            resolve({
              id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
              file: compressedFile,
              previewUrl,
              originalSize: file.size,
              compressedSize: blob.size,
              latitude: gps.latitude,
              longitude: gps.longitude,
            });
          },
          'image/webp',
          quality
        );
      };

      img.src = e.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}

