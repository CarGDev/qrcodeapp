import React, { useEffect, useRef } from 'react';
import styles from '@styles/QRImage.module.scss';
import { useQrStore } from '@store/qrStore';

const QRImage: React.FC = () => {
  const { state } = useQrStore();
  const { imageUrl } = state;
  const imgRef = useRef<HTMLImageElement | null>(null);
  const prevObjectRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevObjectRef.current && prevObjectRef.current.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(prevObjectRef.current);
      } catch {
        // ignore
      }
    }
    if (imageUrl && imageUrl.startsWith('blob:')) prevObjectRef.current = imageUrl;
    else prevObjectRef.current = null;

    return () => {
      if (prevObjectRef.current && prevObjectRef.current.startsWith('blob:')) {
        try {
          URL.revokeObjectURL(prevObjectRef.current);
        } catch {
          // ignore
        }
      }
    };
  }, [imageUrl]);

  const handleDownload = () => {
    const img = imgRef.current;
    if (!img || !img.src) return;
    const link = document.createElement('a');
    link.href = img.src;
    link.download = 'qrcode.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className={styles.qrImageBody}>
      <div className={styles.qrImageContainer}>
        {imageUrl ? (
          <img ref={imgRef} src={imageUrl} alt="QR code" className={styles.qrImg} />
        ) : (
          <span className={styles.qrSpan}>No image</span>
        )}
      </div>
      <button type="button" onClick={handleDownload} className={styles.qrButton}>
        Download
      </button>
    </div>
  );
};

export default QRImage;
