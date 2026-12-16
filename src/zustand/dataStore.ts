import { create } from 'zustand';
import { useScoreStore } from './countStore';

export type DataStore = {
  selected: null | number;
  options: string;
  isAnswer: string;
  isCorrect: boolean;
  isSelected: boolean;
  isDisabled: boolean;
  answerSelected: boolean;
  errMsg: boolean;
  selectedIndex: (index: number | null) => void;
  setOptions: (option: string) => void;
  setIsAnswer: (answer: string) => void;
  setIsCorrect: (correct: boolean) => void;
  setIsSelected: (select: boolean) => void;
  setIsDisabled: (disabled: boolean) => void;
  setAnswerSelected: (answerChosen: boolean) => void;
  setErrMsg: (msg: boolean) => void;
  submitAnswer: () => void;
  resetQuestion: () => void;
}

// Define states based on selected or button clicks
export const useDataStore = create<DataStore>((set, get) => ({
  selected: null,
  options: "",
  isAnswer: "",
  isCorrect: false,
  isSelected: false,
  isDisabled: false,
  answerSelected: false,
  errMsg: false,

  selectedIndex: (index: number | null) => set(() => ({selected: index })),
  setOptions: (option: string) => set(() => ({options: option })),
  setIsAnswer: (answer: string) => set(() => ({isAnswer: answer })),
  setIsCorrect: (correct: boolean) => set(() => ({isCorrect: correct })),
  setIsSelected: (select: boolean) => set(() => ({isSelected: select })),
  setIsDisabled: (disabled: boolean) => set(() => ({isDisabled: disabled })),
  setAnswerSelected: (answerChosen: boolean) => set(() => ({answerSelected:  answerChosen })),
  setErrMsg: (msg: boolean) => set(() => ({errMsg: msg })),

  submitAnswer: () => {
    const { options, isAnswer } = get();

    if (!options) {
      set({ errMsg: true });
      return;
    }

    const isCorrect = options === isAnswer;

    set({
      isCorrect,
      isSelected: true,
      isDisabled: true,
      answerSelected: true,
      errMsg: false,
    });

    if (isCorrect) {
      useScoreStore.getState().incrementScore();
    }
  },

  resetQuestion: () => {
    set({
      selected: null, 
      options: "",
      isAnswer: "",
      isCorrect: false,
      isSelected: false,  
      isDisabled: false,
      answerSelected: false,
      errMsg: false,
    });
  }
})
)
