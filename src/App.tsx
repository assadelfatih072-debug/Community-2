import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuestionCard } from './components/QuestionCard';
import { Results } from './components/Results';
import { questions } from './data/questions';
import { QuizState } from './types';
import { FileText } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<QuizState>({
    status: 'idle',
    currentQuestionIndex: 0,
    answers: [],
  });

  const currentQuestion = questions[state.currentQuestionIndex];
  const currentAnswer = state.answers.find(a => a.questionId === currentQuestion?.id);

  const handleStart = () => {
    setState({
      status: 'active',
      currentQuestionIndex: 0,
      answers: [],
    });
  };

  const handleSelectOption = (index: number) => {
    setState(prev => {
      const isCorrect = index === currentQuestion.correctAnswerIndex;
      const newAnswer = { questionId: currentQuestion.id, selectedIndex: index, isCorrect };
      return {
        ...prev,
        answers: [...prev.answers, newAnswer]
      };
    });
  };

  const handleNext = () => {
    setState(prev => {
      const isLast = prev.currentQuestionIndex === questions.length - 1;
      if (isLast) {
        return { ...prev, status: 'finished' };
      }
      return {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      };
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans flex flex-col selection:bg-zinc-900 selection:text-white">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-10 w-full">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
             </div>
             <h1 className="font-bold text-xl tracking-tight text-zinc-900">Health System Formative</h1>
          </div>
          {state.status === 'active' && (
            <div className="text-sm font-bold text-zinc-600 bg-zinc-100 px-4 py-2 rounded-full tracking-wide">
              Q {state.currentQuestionIndex + 1} <span className="text-zinc-400 mx-1">/</span> {questions.length}
            </div>
          )}
        </div>
        {state.status === 'active' && (
          <div className="h-1 lg:h-1.5 bg-zinc-100 w-full">
            <motion.div
              className="h-full bg-zinc-900"
              initial={{ width: 0 }}
              animate={{ width: `${((state.currentQuestionIndex) / questions.length) * 100}%` }}
              transition={{ duration: 0.4, ease: "circOut" }}
            />
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-6 md:p-12 flex flex-col justify-center min-h-[calc(100vh-5rem)]">
        <AnimatePresence mode="wait">
          {state.status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-[2rem] shadow-sm border border-zinc-200 p-10 md:p-16 max-w-2xl mx-auto text-center"
            >
              <div className="mb-10 inline-flex items-center justify-center space-x-3 bg-zinc-50 border border-zinc-100 px-5 py-2.5 rounded-full text-zinc-700 font-bold text-sm tracking-wide">
                <span>{questions.length} Questions</span>
                <span className="text-zinc-300">•</span>
                <span>MCQs & True/False</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 mb-6 leading-tight">
                Health System Revision Notes
              </h2>
              <p className="text-lg text-zinc-500 mb-12 leading-relaxed max-w-md mx-auto">
                Test your knowledge of health delivery systems, capacity building, and public health policies based on the complete revision notes.
              </p>
              <button
                onClick={handleStart}
                className="w-full sm:w-auto bg-zinc-900 text-white px-12 py-5 rounded-2xl font-bold tracking-wide text-lg hover:bg-zinc-800 hover:shadow-xl hover:shadow-zinc-900/10 active:scale-[0.98] transition-all outline-none focus:ring-4 focus:ring-zinc-200"
              >
                Begin Quiz
              </button>
            </motion.div>
          )}

          {state.status === 'active' && currentQuestion && (
            <motion.div key={currentQuestion.id} className="w-full h-full flex flex-col justify-center">
               <QuestionCard
                question={currentQuestion}
                selectedIndex={currentAnswer?.selectedIndex ?? null}
                onSelectOption={handleSelectOption}
                onNext={handleNext}
                isLastQuestion={state.currentQuestionIndex === questions.length - 1}
               />
            </motion.div>
          )}

          {state.status === 'finished' && (
            <motion.div key="finished" className="w-full">
              <Results answers={state.answers} onRestart={handleStart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
