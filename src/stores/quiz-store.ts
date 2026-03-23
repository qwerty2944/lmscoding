import { create } from 'zustand';

interface QuizState {
  currentQuestionIndex: number;
  answers: Record<string, string[]>;
  timeRemaining: number | null;
  isStarted: boolean;
  isSubmitted: boolean;
  setCurrentQuestion: (index: number) => void;
  setAnswer: (questionId: string, optionIds: string[]) => void;
  setTimeRemaining: (time: number | null) => void;
  startQuiz: (timeLimit: number) => void;
  submitQuiz: () => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>()((set) => ({
  currentQuestionIndex: 0,
  answers: {},
  timeRemaining: null,
  isStarted: false,
  isSubmitted: false,
  setCurrentQuestion: (index) => set({ currentQuestionIndex: index }),
  setAnswer: (questionId, optionIds) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: optionIds },
    })),
  setTimeRemaining: (time) => set({ timeRemaining: time }),
  startQuiz: (timeLimit) =>
    set({
      isStarted: true,
      isSubmitted: false,
      timeRemaining: timeLimit > 0 ? timeLimit * 60 : null,
      currentQuestionIndex: 0,
      answers: {},
    }),
  submitQuiz: () => set({ isSubmitted: true }),
  reset: () =>
    set({
      currentQuestionIndex: 0,
      answers: {},
      timeRemaining: null,
      isStarted: false,
      isSubmitted: false,
    }),
}));
