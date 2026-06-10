import { motion } from 'motion/react';
import { UserAnswer } from '../types';
import { questions } from '../data/questions';
import { Trophy, RotateCcw } from 'lucide-react';

interface Props {
  answers: UserAnswer[];
  onRestart: () => void;
}

export function Results({ answers, onRestart }: Props) {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const percentage = Math.round((correctCount / questions.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-[2rem] shadow-sm border border-zinc-100 p-10 md:p-16 max-w-xl mx-auto text-center"
    >
      <div className="w-24 h-24 bg-zinc-50 rounded-full border-8 border-zinc-100 flex items-center justify-center mx-auto mb-8">
        <Trophy className="w-10 h-10 text-zinc-900" />
      </div>

      <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 mx-auto mb-3">
        Quiz Complete!
      </h2>
      <p className="text-zinc-500 text-lg mb-10 max-w-md mx-auto leading-relaxed">
        You've finished the comprehensive Health System Revision notes. Let's see how you did.
      </p>

      <div className="flex justify-center items-center space-x-12 mb-10 border-y border-zinc-100 py-8 bg-zinc-50/50 rounded-3xl">
        <div>
          <div className="text-5xl font-black text-zinc-900 tracking-tighter">
            {correctCount}
            <span className="text-2xl text-zinc-300 font-medium">/{questions.length}</span>
          </div>
          <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest mt-2">Correct Answers</div>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full flex items-center justify-center space-x-3 bg-zinc-900 text-white px-8 py-5 rounded-2xl font-bold tracking-wide hover:bg-zinc-800 active:scale-[0.98] transition-all focus:ring-4 focus:ring-zinc-200 outline-none"
      >
        <RotateCcw className="w-5 h-5" />
        <span className="text-lg">Restart Quiz</span>
      </button>
    </motion.div>
  );
}
