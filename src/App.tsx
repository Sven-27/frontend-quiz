
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from "./components/header/Header";
import Home from "./components/main/Home";
import Quiz from "./components/main/Quiz";
import Score from "./components/main/Score";
import  { themeStore } from './zustand/themeStore';
import { useQuestionsStore } from './zustand/questionsStore';

type DarkProp = {
  dark: boolean;
}

function App() {
  const { dark }: DarkProp = themeStore();
  const { fetchQuestions, loading, error } = useQuestionsStore();

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        Loading questions...
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center gap-4">
        <p>Failed to load questions.</p>
        <p>{error}</p>

        <button
          onClick={fetchQuestions}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <BrowserRouter>
     <div className={`container w-screen min-h-screen 2xl:max-h-[960px] overflow-hidden bg-grey-50 dark:bg-blue-900 flex flex-col items-center  relative px-[24px] lg:px-[8rem] py-[16px] ${dark ? 'dark' : ''}`}>
        <Header />
          <Routes>
            <Route path="/frontend-quiz" element={<Home />} />
            <Route path="/frontend-quiz/quiz/:title" element={<Quiz />} />
            <Route path="/frontend-quiz/score/:title" element={<Score />} />
          </Routes>
     </div>
        </BrowserRouter>
  )
}

export default App
