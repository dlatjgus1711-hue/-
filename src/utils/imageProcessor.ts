import type { ImageAttachment } from '../types/oracle';

const IMAGE_EXTENSION_RE = /\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i;
const HEIC_RE = /(?:image\/heic|image\/heif|\.(?:heic|heif)$)/i;

export function processImageFile(
  file: File,
  maxDimension = 768
): Promise<ImageAttachment> {
  return new Promise((resolve, reject) => {
    const isImageMime = Boolean(file?.type && file.type.startsWith('image/'));
    const isImageExt = Boolean(file?.name && IMAGE_EXTENSION_RE.test(file.name));
    if (!file || (!isImageMime && !isImageExt)) {
      reject(new Error('이미지 파일(JPG, PNG, WEBP 등)만 첨부할 수 있습니다.'));
      return;
    }

    const isLikelyHeic = HEIC_RE.test(file.type || '') || HEIC_RE.test(file.name || '');
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    const cleanup = () => {
      URL.revokeObjectURL(objectUrl);
    };

    img.onload = () => {
      try {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;
        if (!width || !height) {
          cleanup();
          reject(new Error('이미지 크기를 확인할 수 없습니다. 다른 사진으로 시도해 주세요.'));
          return;
        }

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
          cleanup();
          reject(new Error('이미지 캔버스 처리에 실패했습니다.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
        const base64Data = dataUrl.split(',')[1];
        cleanup();

        if (!base64Data) {
          reject(new Error('사진 변환에 실패했습니다. JPG 또는 PNG 파일로 시도해 주세요.'));
          return;
        }

        resolve({
          base64Data,
          mimeType: 'image/jpeg',
          previewUrl: dataUrl,
          fileName: file.name || 'clipboard_image.jpg',
        });
      } catch {
        cleanup();
        reject(new Error('모바일 사진 처리 중 메모리 오류가 발생했습니다. 더 작은 사진으로 시도해 주세요.'));
      }
    };

    img.onerror = () => {
      cleanup();
      if (isLikelyHeic) {
        reject(
          new Error(
            '아이폰 HEIC 형식 사진은 일부 브라우저에서 직접 읽지 못할 수 있습니다. JPG/PNG 사진이나 스크린샷으로 첨부해 주세요.'
          )
        );
        return;
      }
      reject(new Error('이미지를 불러오지 못했습니다. JPG 또는 PNG 파일로 다시 시도해 주세요.'));
    };

    img.src = objectUrl;
  });
}
