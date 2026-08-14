/**
 * Removes white/light background from an image URL using HTML5 Canvas,
 * returning a Promise that resolves to a transparent PNG Data URL.
 */
export function removeWhiteBackground(imageUrl: string, threshold = 220): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(imageUrl);
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Process pixels: make white/light pixels transparent with smooth alpha falloff
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Calculate lightness
        const brightness = (r + g + b) / 3;

        if (brightness >= threshold) {
          // Pure light background -> fully transparent
          data[i + 3] = 0;
        } else if (brightness > threshold - 40) {
          // Feather/anti-alias edge
          const factor = (threshold - brightness) / 40;
          data[i + 3] = Math.floor(data[i + 3] * Math.max(0, factor));
        }
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = () => {
      resolve(imageUrl);
    };
  });
}
