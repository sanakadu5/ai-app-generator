'use client';

import { create } from 'zustand';

interface AppState {
  configJson: string;
  setConfigJson: (value: string) => void;
}

const defaultJson = `{
  "component": "form",
  "title": "Registration",
  "fields": [
    {
      "type": "text",
      "label": "Name",
      "name": "name",
      "placeholder": "Enter your name"
    },
    {
      "type": "email",
      "label": "Email",
      "name": "email",
      "placeholder": "Enter your email"
    }
  ]
}`;

export const useAppStore = create<AppState>((set) => ({
  configJson: defaultJson,
  setConfigJson: (value) => set({ configJson: value }),
}));
