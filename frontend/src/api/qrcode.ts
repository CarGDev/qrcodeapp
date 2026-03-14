import axios from 'axios';
import type { GenerateResult } from '@appTypes/qrcode';

const host = 'http://localhost:5001';

export async function generateQr(payload: { text: string; size: number }): Promise<GenerateResult> {
  try {
    const url = `${host}/api/qrcode/generate`;
    const resp = await axios.post(url, payload, {
      responseType: 'arraybuffer',
      validateStatus: (status) => status >= 200 && status < 300,
    });

    const contentType = (resp.headers['content-type'] || '').toString();

    return { mime: contentType, data: resp.data as ArrayBuffer };
  } catch (error) {
    console.error(error);
  }
}
