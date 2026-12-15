/* eslint-disable @typescript-eslint/no-unused-expressions */
// import { useScoreStore } from "../../../zustand/countStore";
// import type { ScoreStore } from "../../../zustand/countStore";
import { useDataStore, type DataStore } from "../../../zustand/dataStore";

// eslint-disable-next-line @typescript-eslint/no-unused-expressions
const SubmitButton = () => {
  // const { incrementScore }: ScoreStore = useScoreStore();
  const { submitAnswer }: DataStore = useDataStore();
  // const { options, isAnswer, setIsCorrect, setIsDisabled, setIsSelected, setErrMsg }: DataStore = useDataStore();
  return (
    <button
      className="mt-3 w-full py-4 bg-purple-600 hover:bg-purple-400 text-white font-regular rounded-xl lg:rounded-3xl shadow-xl transition"
      onClick={() => submitAnswer()}
      >
      <span className="text-[clamp(16px,2vw,24px)]">Submit Answer</span>
    </button>
  )
}

export default SubmitButton