import type { ImageAttachment } from '../types/oracle';

export function processImageFile(
  file: File,
  maxDimension = 768
): Promise<ImageAttachment> {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('이미지 파일(JPG, PNG, WEBP 등)만 첨부할 수 있습니다.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result !== 'string') {
        reject(new Error('이미지를 읽을 수 없습니다.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('이미지 캔버스 처리에 실패했습니다.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        const base64Data = dataUrl.split(',')[1];
        resolve({
          base64Data,
          mimeType: 'image/jpeg',
          previewUrl: dataUrl,
          fileName: file.name || 'clipboard_image.jpg',
        });
      };
      img.onerror = () => reject(new Error('이미지를 불러오지 못했습니다.'));
      img.src = result;
    };
    reader.onerror = () => reject(new Error('파일을 읽지 못했습니다.'));
    reader.readAsDataURL(file);
  });
}
