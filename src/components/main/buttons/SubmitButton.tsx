import { useDataStore, type DataStore } from "../../../zustand/dataStore";

const SubmitButton = () => {
  const { submitAnswer }: DataStore = useDataStore();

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