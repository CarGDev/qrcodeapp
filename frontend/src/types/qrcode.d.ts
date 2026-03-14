export type GenerateResult = { imageUrl?: string } | { mime: string; data: ArrayBuffer };

export type QRState = {
  text: string;
  size: number;
  imageUrl: string | null;
  loading: boolean;
  error: string | null;
};

export type Action =
  | { type: 'setText'; payload: string }
  | { type: 'setSize'; payload: number }
  | { type: 'setImageUrl'; payload: string | null }
  | { type: 'setLoading'; payload: boolean }
  | { type: 'setError'; payload: string | null };

export type ImageSizes = {
  value: number;
  text: string;
};
