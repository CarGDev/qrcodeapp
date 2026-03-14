import React from 'react';
import styles from '@styles/QRImage.module.scss';

type Props = {
  src?: string;
  alt?: string;
  filename?: string;
};

const QRImage = ({ src, alt = 'QR code', filename = 'qrcode.png' }: Props) => {
  const imgRef = React.useRef<HTMLImageElement | null>(null);

  const handleDownload = () => {
    const img = imgRef.current;
    if (!img || !img.src) {
      return;
    }
    const link = document.createElement('a');
    link.href = img.src;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className={styles.qrImageBody}>
      <div className={styles.qrImageContainer}>
        {src ? (
          <img ref={imgRef} src={src} alt={alt} className={styles.qrImg} />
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
