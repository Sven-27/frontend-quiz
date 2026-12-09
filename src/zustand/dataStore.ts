import { create } from 'zustand';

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
}

// Define states based on selected or button clicks
export const useDataStore = create<DataStore>((set) => ({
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
})
)