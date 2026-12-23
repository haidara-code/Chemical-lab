import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { QUIZ_MAP, type QuizQuestion } from "../data/quizzes";
import { useGameStore } from "../store/gameStore";

interface Props {
  reactionId: string;
  onClose: () => void;
}

export default function QuizModal({ reactionId, onClose }: Props) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const questions: QuizQuestion[] = QUIZ_MAP[reactionId] || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const addQuizCorrect = useGameStore((s) => s.addQuizCorrect);

  if (questions.length === 0) {
    return null;
  }

  const question = questions[currentIndex];
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctIndex;

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    if (index === question.correctIndex) {
      setScore((s) => s + 1);
      addQuizCorrect();
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card w-full max-w-md p-5 flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-lab-neon flex items-center gap-2">
            🧠 {t("quiz.title")}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-lg">✕</button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-lab-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-lab-neon to-lab-neon2 transition-all duration-300"
              style={{ width: `${((finished ? questions.length : currentIndex) / questions.length) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            {finished ? questions.length : currentIndex + 1} / {questions.length}
          </span>
        </div>

        {!finished ? (
          <>
            {/* Question */}
            <div className="bg-lab-surface/50 rounded-lg p-3 border border-lab-border/50">
              <div className="text-[10px] text-lab-neon font-bold mb-1">
                {t("quiz.question")} {currentIndex + 1}
              </div>
              <p className="text-sm text-white font-semibold leading-relaxed">
                {isAr ? question.questionAr : question.questionEn}
              </p>
            </div>

            {/* Options */}
            <div className="flex flex-col gap-2">
              {(isAr ? question.optionsAr : question.optionsEn).map((option, index) => {
                let style = "bg-lab-surface border-lab-border text-slate-300 hover:border-lab-neon/40";
                if (isAnswered) {
                  if (index === question.correctIndex) {
                    style = "bg-lab-safe/20 border-lab-safe text-green-300";
                  } else if (index === selectedAnswer) {
                    style = "bg-lab-danger/20 border-lab-danger text-red-300";
                  } else {
                    style = "bg-lab-surface/30 border-lab-border/50 text-slate-500";
                  }
                }
                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    disabled={isAnswered}
                    className={`text-left px-3 py-2.5 rounded-lg border text-sm font-medium transition-all ${style} disabled:cursor-default`}
                  >
                    <span className="font-bold mr-2">
                      {isAnswered && index === question.correctIndex ? "✓ " : isAnswered && index === selectedAnswer ? "✗ " : ""}
                    </span>
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Explanation after answer */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="overflow-hidden"
                >
                  <div className={`rounded-lg p-3 border ${
                    isCorrect ? "bg-lab-safe/10 border-lab-safe/30" : "bg-lab-danger/10 border-lab-danger/30"
                  }`}>
                    <div className={`text-xs font-bold mb-1 ${isCorrect ? "text-lab-safe" : "text-lab-danger"}`}>
                      {isCorrect ? t("quiz.correct") : t("quiz.wrong")}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isAr ? question.explanationAr : question.explanationEn}
                    </p>
                  </div>
                  <button onClick={handleNext} className="btn-primary w-full mt-2 text-sm">
                    {currentIndex < questions.length - 1 ? t("quiz.next") : t("quiz.close")} →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          /* Final score */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3 py-4"
          >
            <div className="text-5xl">
              {score === questions.length ? "🏆" : score >= questions.length / 2 ? "🎉" : "📚"}
            </div>
            <div className="text-lg font-bold text-white">{t("quiz.score")}</div>
            <div className="text-3xl font-bold text-lab-neon">
              {score} / {questions.length}
            </div>
            <p className="text-sm text-slate-400 text-center">
              {score} {t("quiz.correctAnswers")}
            </p>
            <button onClick={onClose} className="btn-primary w-full text-sm">
              {t("quiz.close")}
            </button>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
