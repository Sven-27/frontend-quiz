import { create } from "zustand";
import { useDataStore } from "./dataStore";
import { useCountStore } from "./countStore";


export type ActionStore = {
  nextQuestion: () => void;
};

export const useActionStore =
  create<ActionStore>(() => ({
    nextQuestion: () => {
      useCountStore.getState().incrementCount();
      useDataStore.getState().resetQuestion();
    }
  }));