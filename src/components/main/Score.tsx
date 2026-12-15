import { useRef, useEffect } from 'react';
import { useParams } from "react-router-dom";
import Confetti from "react-confetti";

import { useScoreStore } from "../../zustand/countStore";
import { useCountStore } from "../../zustand/countStore";
import { useQuestionsStore } from "../../zustand/questionsStore";

import type { ScoreStore } from "../../zustand/countStore";
import type { CountStore } from "../../zustand/countStore";
import type { ApiProps } from "../../zustand/questionsStore";

import ResetButton from "./buttons/ResetButton";
import { getTopicByTitle } from "../../utils/getTopic";

const Score = () => {
  const { score }: ScoreStore = useScoreStore();
  const { count }: CountStore = useCountStore();
  const { questions }: ApiProps = useQuestionsStore();
  const { title } = useParams<{ title: string }>();
  const topic = getTopicByTitle(questions ?? [], title);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
  headingRef.current?.focus();
}, []);

  return (
    <main className="h-full w-full flex flex-col xl:flex-row z-10">
      {score === count && <Confetti />}

      <section className="mb-[clamp(40px,4vw,64px)] xl:w-1/2">
        <h1 
          ref={headingRef}
          tabIndex={-1}
          className="text-[clamp(40px,4vw,64px)] text-blue-900 dark:text-white font-light leading-12 lg:leading-13 xl:leading-18">
          Quiz completed
          <br />
          <span className="font-medium">You scored...</span>
        </h1>
      </section>

      <section className="xl:w-1/2">
        <div
          aria-live="polite" 
          className="flex flex-col items-center bg-white dark:bg-blue-850 p-[clamp(32px,4vw,48px)] mb-[clamp(16px,4vw,24px)] rounded-xl md:rounded-3xl shadow-lg">
          
          {topic && (
            <div className="flex items-center gap-3 mb-6">
                <img
                  src={topic.icon}
                  alt={topic.title}
                  className="bg-white size-[clamp(40px,6vw,56px)] p-1 lg:p-[5px] rounded-lg"
                />
              <span className="text-[clamp(18px,2.5vw,28px)] font-medium text-blue-900 dark:text-white">
                {title}
              </span>
            </div>
          )}

          <span className="text-[clamp(88px,10vw,144px)] font-bold text-blue-900 dark:text-white">
            {score}
          </span>

          <p className="text-[clamp(18px,2.5vw,28px)] text-grey-500 dark:text-blue-300">
            out of {count}
          </p>
        </div>

        <ResetButton />
      </section>
    </main>
  );
};

export default Score;