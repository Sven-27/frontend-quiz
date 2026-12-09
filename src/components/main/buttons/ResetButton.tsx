import { Link } from "react-router-dom"
import { useCountStore, useScoreStore, type CountStore, type ScoreStore } from "../../../zustand/countStore";
import { useDataStore, type DataStore } from "../../../zustand/dataStore";

const ResetButton = () => {
  const { resetCount }: CountStore = useCountStore();
  const { resetScore }: ScoreStore = useScoreStore();
  const { setOptions, setIsDisabled, 
          setIsSelected, setAnswerSelected, 
          setErrMsg, selectedIndex,
          setIsCorrect, setIsAnswer 
        }: DataStore = useDataStore();
  return (
    <Link
      to="/frontend-quiz"
      className="w-full flex justify-center items-center bg-purple-600 text-white rounded-xl md:rounded-3xl py-[clamp(16px,2.5vw,32px)] text-[clamp(18px,2.5vw,28px)]"
      onClick={() => {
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
      }}
    >
      Play Again
    </Link>
  )
}

export default ResetButton