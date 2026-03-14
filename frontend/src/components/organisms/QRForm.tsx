import React from 'react';
import styles from '@styles/QRForm.module.scss';
import { useQrStore } from '@store/qrStore';
import { generateQr } from '@api/qrcode';
import type { GenerateResult } from '@types/qrcode';

const QRForm: React.FC = () => {
  const { state, dispatch } = useQrStore();
  const { text, size, loading } = state;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: 'setError', payload: null });
    dispatch({ type: 'setImageUrl', payload: null });

    if (!text.trim()) {
      dispatch({ type: 'setError', payload: 'Please enter a URL or text to encode.' });
      return;
    }

    dispatch({ type: 'setLoading', payload: true });
    try {
      const res: GenerateResult = await generateQr({ text, size });

      if ('imageUrl' in res && res.imageUrl) {
        dispatch({ type: 'setImageUrl', payload: res.imageUrl });
      } else if ('data' in res && res.data && res.mime) {
        const blob = new Blob([res.data], { type: res.mime });
        const objectUrl = URL.createObjectURL(blob);
        dispatch({ type: 'setImageUrl', payload: objectUrl });
      } else {
        dispatch({ type: 'setError', payload: 'Unexpected server response' });
      }
    } catch {
      dispatch({ type: 'setError', payload: 'Failed to generate QR code. Please try again.' });
    } finally {
      dispatch({ type: 'setLoading', payload: false });
    }
  };

  return (
    <div className={styles.qrFormBody}>
      <form onSubmit={handleSubmit}>
        <label className={styles.qrFormLabel}>Submit URL or text</label>
        <input
          type="text"
          value={text}
          onChange={(e) => dispatch({ type: 'setText', payload: e.target.value })}
          placeholder="https://example.com or some text"
          className={styles.qrFormInput}
        />

        <label className={styles.qrFormLabel}>Image size</label>
        <select
          value={String(size)}
          onChange={(e) => dispatch({ type: 'setSize', payload: Number(e.target.value) })}
          className={styles.qrFormSelect}
        >
          <option value="150">Small — 150x150</option>
          <option value="300">Medium — 300x300</option>
          <option value="600">Large — 600x600</option>
        </select>

        {state.error && <div className={styles.qrError}>{state.error}</div>}

        <button type="submit" disabled={loading} className={styles.qrFormButton}>
          {loading ? 'Generating…' : 'Generate'}
        </button>
      </form>
    </div>
  );
};

export default QRForm;
