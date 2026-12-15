import { create } from 'zustand';
import { useCountStore, useScoreStore, type CountStore, type ScoreStore } from './countStore';
import { useDataStore, type DataStore } from './dataStore';

const { resetCount }: CountStore = useCountStore.getState();
const { resetScore }: ScoreStore = useScoreStore.getState();
const { setOptions, setIsDisabled, setIsSelected, setAnswerSelected, setErrMsg, selectedIndex, setIsCorrect, setIsAnswer }: DataStore = useDataStore.getState();

export type ResetStore = {
  resetAll: () => void;
};

export const useResetStore = create<ResetStore>(() => ({
  resetAll: () => {
    resetCount();
    resetScore();
    setIsDisabled(false);
    setIsSelected(false);
    setAnswerSelected(false);
    setOptions("");
    setErrMsg(false);
    selectedIndex(null);
    setIsCorrect(false);
    setIsAnswer("");
  },
})); 