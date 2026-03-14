import React, { createContext, useContext, useReducer } from 'react';
import type { QRState } from '@appTypes/';
import { initialState } from '@/constants';

const handlers: Record<string, (state: QRState, payload?: any) => QRState> = {
  setText: (state, payload) => ({ ...state, text: payload }),
  setSize: (state, payload) => ({ ...state, size: payload }),
  setImageUrl: (state, payload) => ({ ...state, imageUrl: payload }),
  setLoading: (state, payload) => ({ ...state, loading: payload }),
  setError: (state, payload) => ({ ...state, error: payload }),
  restore: (state) => ({ ...state, text: initialState.text }),
};

const reducer = (state: QRState, action: Action): QRState => {
  const handler = (handlers as any)[action.type];
  if (handler) return handler(state, (action as any).payload);
  return state;
};

const QrContext = createContext<{ state: QRState; dispatch: React.Dispatch<Action> } | undefined>(
  undefined
);

export const QrProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <QrContext.Provider value={{ state, dispatch }}>{children}</QrContext.Provider>;
};

export function useQrStore() {
  const ctx = useContext(QrContext);
  if (!ctx) throw new Error('useQrStore must be used within QrProvider');
  return ctx;
}
