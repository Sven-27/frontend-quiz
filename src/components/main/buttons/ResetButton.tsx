import { Link } from "react-router-dom"
import { useResetStore, type ResetStore } from "../../../zustand/resetStore";

const ResetButton = () => {
  const { resetAll }: ResetStore = useResetStore();
  return (
    <Link
      to="/frontend-quiz"
      className="w-full flex justify-center items-center bg-purple-600 text-white rounded-xl md:rounded-3xl py-[clamp(16px,2.5vw,32px)] text-[clamp(18px,2.5vw,28px)]"
      onClick={() => resetAll()}
    >
      Play Again
    </Link>
  )
}

export default ResetButton