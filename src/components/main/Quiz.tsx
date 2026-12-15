import { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProgressBar from "../ProgressBar";
import { useQuestionsStore } from "../../zustand/questionsStore";
import type { ApiProps } from "../../zustand/questionsStore";
import { useCountStore } from "../../zustand/countStore";
import { useScoreStore } from "../../zustand/countStore";
import type { CountStore , ScoreStore} from "../../zustand/countStore";
import { useDataStore } from "../../zustand/dataStore";
import type { DataStore } from "../../zustand/dataStore";
import SubmitButton from "./buttons/SubmitButton";
import CountButton from "./buttons/CountButton";
import SelectButtons from "./buttons/SelectButtons";
import { getTopicByTitle } from "../../utils/getTopic";

const Quiz = () => {
  const { questions }: ApiProps = useQuestionsStore();
  const { count }: CountStore = useCountStore();
  const { score }: ScoreStore = useScoreStore();
  const { options, isDisabled, errMsg }: DataStore = useDataStore();
  const { title } = useParams<{ title: string }>();
  const questionRef = useRef<HTMLHeadingElement>(null);
  const currentQuestion = getTopicByTitle(questions ?? [], title)?.questions[count - 1]?.question;

  useEffect(() => {
      questionRef.current?.focus();
    }, [currentQuestion]);

    console.log("Current Question:", currentQuestion);
    console.log("Current Count:", count);
    console.log("Current Score:", score);

  return (
    <div className="h-full w-full flex flex-col lg:flex-row z-10 gap-9">

      <section className="w-full lg:grow-5 flex flex-col lg:justify-between">
        <div>
        <span className="text-grey-500 italic text-[clamp(14px,2vw,20px)]">Question { count } of 10</span>
        <h1 
          className="text-[clamp(20px,4vw,36px)] leading-[1.2] lg:max-w-[20ch] font-medium my-4 text-blue-900 font-light dark:text-gray-200"
          ref={questionRef}
          tabIndex={-1}
        >
          {
            getTopicByTitle(questions ?? [], title)?.questions[count - 1]?.question
          }
        </h1>
        </div>
        <ProgressBar progress={ count * 10 }  />
      </section>
      <section className="w-full lg:grow-5 flex flex-col gap-4">
        <SelectButtons />
        {
          !isDisabled ? (
            <SubmitButton />
          ) : (
            <CountButton />
          )
        }
        <span 
          role="alert"
          aria-live="assertive"
            aria-atomic="true"  
          className={`text-red-500 flex items-center justify-center mt-2 text-[clamp(14px,2vw,20px)] ${options === "" && errMsg ? "block" : "hidden"}`}>
          <img 
            src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwIDQwIDQwIj4KICA8cGF0aCBmaWxsPSIjRUU1NDU0IiBkPSJNMjAgNWExNSAxNSAwIDEgMSAwIDMwIDE1IDE1IDAgMCAxIDAtMzBabTAgMi41YTEyLjUgMTIuNSAwIDEgMCAwIDI1IDEyLjUgMTIuNSAwIDAgMCAwLTI1Wm0tNS40MDIgNy40MTUuMTQyLS4xNzVhMS4yNSAxLjI1IDAgMCAxIDEuNTk1LS4xNDNsLjE3NS4xNDNMMjAgMTguMjMzbDMuNDktMy40OTNhMS4yNSAxLjI1IDAgMCAxIDEuNTk1LS4xNDNsLjE3NS4xNDNhMS4yNSAxLjI1IDAgMCAxIC4xNDIgMS41OTVsLS4xNDIuMTc1TDIxLjc2NyAyMGwzLjQ5MyAzLjQ5YTEuMjUgMS4yNSAwIDAgMSAuMTQyIDEuNTk1bC0uMTQyLjE3NWExLjI1IDEuMjUgMCAwIDEtMS41OTUuMTQybC0uMTc1LS4xNDJMMjAgMjEuNzY3bC0zLjQ5IDMuNDkzYTEuMjUgMS4yNSAwIDAgMS0xLjU5NS4xNDJsLS4xNzUtLjE0MmExLjI1IDEuMjUgMCAwIDEtLjE0My0xLjU5NWwuMTQzLS4xNzVMMTguMjMzIDIwbC0zLjQ5My0zLjQ5YTEuMjUgMS4yNSAwIDAgMS0uMTQzLTEuNTk1WiI+PC9wYXRoPgo8L3N2Zz4K" 
            alt="Error Icon" 
            className="size-[clamp(14px,4vw,20px)] mr-2" 
          />
          {errMsg && <p>Please select an answer</p>}
        </span>
      </section>
    </div>
  )
}

export default Quiz