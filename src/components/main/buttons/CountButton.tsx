import { Link, useParams } from "react-router-dom"
import { useActionStore, type ActionStore } from "../../../zustand/actionStore";
import { useCountStore, type CountStore } from "../../../zustand/countStore";

const CountButton = () => {
  const { count }: CountStore = useCountStore();
   const { nextQuestion }: ActionStore = useActionStore();

   const { title } = useParams<{ title: string }>();
   
  return (
    <>
      {
        count === 10 ? (
          <Link 
            to={`/frontend-quiz/score/${title}`}
            className="mt-3 w-full py-4 bg-purple-600 hover:bg-purple-400 text-white font-regular rounded-xl lg:rounded-3xl shadow-xl transition text-center"
          >
            <span className="text-[clamp(16px,2vw,24px)]">Show Score</span>
          </Link>
        ) : (
          <button 
            type="button" 
            className="mt-3 w-full py-4 bg-purple-600 hover:bg-purple-400 text-white font-regular rounded-xl lg:rounded-3xl shadow-xl transition"
            onClick={() => {  
              nextQuestion();
            }}
          >
            <span className="text-[clamp(16px,2vw,24px)]">Next Question</span>
          </button>
        )
      }
    </>
  )
}

export default CountButton