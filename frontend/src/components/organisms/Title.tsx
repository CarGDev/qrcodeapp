import React from 'react';
import styles from '@styles/title.module.scss';

const Title: React.FC = () => (
  <header className={styles.title}>
    <h1>QRcode</h1>
    <h2>generator</h2>
  </header>
);

export default Title;
