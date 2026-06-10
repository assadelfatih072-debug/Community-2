import { motion } from 'motion/react';
import { Question } from '../data/questions';
import { cn } from '../lib/utils';
import { CheckCircle2, XCircle } from 'lucide-react';

interface Props {
  question: Question;
  selectedIndex: number | null;
  onSelectOption: (index: number) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function QuestionCard({ question, selectedIndex, onSelectOption, onNext, isLastQuestion }: Props) {
  const isAnswered = selectedIndex !== null;
  const { options, correctAnswerIndex } = question;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="bg-white rounded-[2rem] shadow-sm border border-zinc-100 overflow-hidden w-full max-w-2xl mx-auto"
    >
      <div className="p-8 md:p-10">
        <h3 className="text-2xl font-bold text-zinc-900 mb-8 leading-relaxed">
          <span className="text-zinc-400 font-mono text-xl mr-3">{question.id}.</span>
          {question.text}
        </h3>

        <div className="space-y-4">
          {options.map((option, index) => {
            const isSelected = selectedIndex === index;
            const isCorrect = isAnswered && index === correctAnswerIndex;
            const isWrong = isAnswered && isSelected && index !== correctAnswerIndex;

            return (
              <button
                key={index}
                onClick={() => !isAnswered && onSelectOption(index)}
                disabled={isAnswered}
                className={cn(
                  "w-full flex items-center justify-between p-5 rounded-2xl border-[3px] text-left transition-all duration-300 outline-none",
                  !isAnswered && "hover:border-zinc-300 hover:bg-zinc-50 border-zinc-100 bg-white focus:ring-4 focus:ring-zinc-100 active:scale-[0.98]",
                  isAnswered && !isCorrect && !isWrong && "border-zinc-100 bg-zinc-50/50 opacity-40",
                  isSelected && !isAnswered && "border-zinc-900 bg-zinc-900 text-white",
                  isCorrect && "border-green-500 bg-green-50/50 text-green-950",
                  isWrong && "border-red-500 bg-red-50/50 text-red-950"
                )}
              >
                <div className="flex items-center space-x-4">
                  <div className={cn(
                    "flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-colors",
                    !isAnswered && "bg-zinc-100 text-zinc-600",
                    isCorrect && "bg-green-500 text-white",
                    isWrong && "bg-red-500 text-white",
                    isAnswered && !isCorrect && !isWrong && "bg-zinc-200 text-zinc-400"
                  )}>
                    {question.type === 'tf' ? (index === 0 ? 'T' : 'F') : String.fromCharCode(65 + index)}
                  </div>
                  <span className={cn("font-medium text-lg", isAnswered && !isCorrect && !isWrong && "line-through")}>
                    {option}
                  </span>
                </div>

                {isCorrect && <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0" />}
                {isWrong && <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
            className="flex justify-end overflow-hidden"
          >
            <button
              onClick={onNext}
              className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold tracking-wide hover:bg-zinc-800 hover:shadow-lg active:scale-95 transition-all outline-none focus:ring-4 focus:ring-zinc-200 inline-flex items-center space-x-2"
            >
              <span>{isLastQuestion ? 'View Results' : 'Next Question'}</span>
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
