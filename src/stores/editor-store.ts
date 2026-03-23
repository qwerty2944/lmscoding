import { create } from 'zustand';

interface EditorState {
  code: string;
  language: string;
  output: string;
  isRunning: boolean;
  fontSize: number;
  theme: 'vs-dark' | 'light';
  setCode: (code: string) => void;
  setLanguage: (language: string) => void;
  setOutput: (output: string) => void;
  setIsRunning: (running: boolean) => void;
  setFontSize: (size: number) => void;
  setEditorTheme: (theme: 'vs-dark' | 'light') => void;
  reset: () => void;
}

export const useEditorStore = create<EditorState>()((set) => ({
  code: '',
  language: 'javascript',
  output: '',
  isRunning: false,
  fontSize: 14,
  theme: 'vs-dark',
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setOutput: (output) => set({ output }),
  setIsRunning: (running) => set({ isRunning: running }),
  setFontSize: (size) => set({ fontSize: size }),
  setEditorTheme: (theme) => set({ theme }),
  reset: () =>
    set({
      code: '',
      language: 'javascript',
      output: '',
      isRunning: false,
    }),
}));
