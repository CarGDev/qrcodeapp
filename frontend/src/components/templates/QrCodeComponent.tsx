import QRImage from '@organisms/QRImage';
import Title from '@organisms/Title';
import QRForm from '@organisms/QRForm';
import styles from '@styles/QRComponent.module.scss';

const QRComponent = () => {
  return (
    <div className={styles.qrComponentBody}>
      <section className={styles.titleSection}>
        <Title />
      </section>
      <section className={styles.qrBody}>
        <QRImage src="tmp" />
        <QRForm />
      </section>
    </div>
  );
};

export default QRComponent;
