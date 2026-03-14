import React, { useState, useEffect, useRef } from 'react';
import styles from '@styles/QRForm.module.scss';
import { useQrStore } from '@store/qrStore';
import { generateQr } from '@api/qrcode';
import { imageSizes, initialState } from '@/constants';
import type { GenerateResult } from '@appTypes/qrcode';

const QRForm: React.FC = () => {
  const [callApiOnReset, setCallApiOnReset] = useState(false);
  const { state, dispatch } = useQrStore();
  const { text, size, loading } = state;

  const callingApi = async () => {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await callingApi();
  };

  const handleReset = () => {
    dispatch({ type: 'setText', payload: '' });
    setCallApiOnReset(true);
  };

  const hasCalledRef = useRef(false);
  useEffect(() => {
    if (hasCalledRef.current) {
      return;
    }
    hasCalledRef.current = true;
    callingApi();
  }, []);

  useEffect(() => {
    if (text === initialState.text && callApiOnReset) {
      callingApi();
      setCallApiOnReset(false);
    }
  }, [callApiOnReset]);

  return (
    <div className={styles.qrFormBody}>
      <form onSubmit={handleSubmit} onReset={handleReset}>
        <label className={styles.qrFormLabel}>Submit URL or text</label>
        <input
          type="text"
          value={text === initialState.text ? null : text}
          onChange={(e) => dispatch({ type: 'setText', payload: e.target.value })}
          placeholder={initialState.text}
          className={styles.qrFormInput}
        />

        <label className={styles.qrFormLabel}>Image size</label>
        <select
          value={String(size)}
          onChange={(e) => dispatch({ type: 'setSize', payload: Number(e.target.value) })}
          className={styles.qrFormSelect}
        >
          {imageSizes.map((imageSize) => {
            return (
              <option key={imageSize.value} value={imageSize.value}>
                {imageSize.text}
              </option>
            );
          })}
        </select>

        {state.error && <div className={styles.qrError}>{state.error}</div>}

        <div className={styles.buttons}>
          <button type="submit" disabled={loading} className={styles.qrFormButton}>
            {loading ? 'Generating…' : 'Generate'}
          </button>
          <button type="reset" className={styles.qrFormButton}>
            reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default QRForm;
