"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  Phone,
  Mail,
  MessageSquare,
  Share2,
  CheckCircle2,
  XCircle,
  ChevronRight,
  RotateCcw,
  HelpCircle,
  Bookmark,
  AlertTriangle,
} from "lucide-react";
import quizData from "@/data/quiz.json";
import type { QuizQuestion } from "@/lib/types";

const questions = quizData as QuizQuestion[];

type GameState = "start" | "playing" | "results";

interface AnswerRecord {
  questionId: number;
  selected: number;
  correct: boolean;
}

/* ─── scenario styling helpers ─── */
function ScenarioDisplay({ question }: { question: QuizQuestion }) {
  const { scenario, scenarioType } = question;

  if (scenarioType === "text") {
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-500 text-base font-semibold">
          <MessageSquare size={20} />
          <span>Text Message</span>
        </div>
        <div className="bg-gray-100 rounded-2xl rounded-tl-md px-5 py-4 max-w-xl text-gray-900 text-xl leading-relaxed whitespace-pre-line border border-gray-200">
          {scenario}
        </div>
      </div>
    );
  }

  if (scenarioType === "email") {
    // Pull apart Subject line if present
    const lines = scenario.split("\n");
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-500 text-base font-semibold">
          <Mail size={20} />
          <span>Email Preview</span>
        </div>
        <div className="border border-gray-300 rounded-xl overflow-hidden max-w-xl">
          <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 space-y-1">
            {lines.slice(0, 3).map((line, i) => (
              <p key={i} className="text-gray-700 text-base font-mono leading-snug">
                {line}
              </p>
            ))}
          </div>
          <div className="bg-white px-5 py-4 text-gray-900 text-xl leading-relaxed whitespace-pre-line">
            {lines.slice(3).join("\n").trim()}
          </div>
        </div>
      </div>
    );
  }

  if (scenarioType === "phone") {
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-500 text-base font-semibold">
          <Phone size={20} />
          <span>Phone Call</span>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 max-w-xl">
          <p className="text-blue-900 text-xl leading-relaxed italic whitespace-pre-line">
            {scenario}
          </p>
        </div>
      </div>
    );
  }

  if (scenarioType === "social") {
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2 text-gray-500 text-base font-semibold">
          <Bookmark size={20} />
          <span>Social Media Post</span>
        </div>
        <div className="bg-white border-2 border-blue-300 rounded-xl px-5 py-4 max-w-xl shadow-sm">
          <p className="text-gray-900 text-xl leading-relaxed whitespace-pre-line">
            {scenario}
          </p>
        </div>
      </div>
    );
  }

  /* statement / default */
  return (
    <div className="mb-6">
      <div className="flex items-start gap-3 max-w-xl">
        <HelpCircle size={28} className="text-[#D97706] shrink-0 mt-1" />
        <p className="text-gray-900 text-xl leading-relaxed whitespace-pre-line">
          {scenario}
        </p>
      </div>
    </div>
  );
}

/* ─── rating helpers ─── */
function getRating(score: number) {
  if (score >= 9) {
    return {
      label: "Scam Shield Expert!",
      color: "text-[#059669]",
      bg: "bg-green-50 border-green-200",
      icon: <ShieldCheck size={36} className="text-[#059669]" />,
      message:
        "Outstanding! You have sharp scam-spotting instincts. Share what you know with friends and family.",
    };
  }
  if (score >= 7) {
    return {
      label: "Well Protected",
      color: "text-[#059669]",
      bg: "bg-green-50 border-green-200",
      icon: <Shield size={36} className="text-[#059669]" />,
      message:
        "Great job! You know the major red flags. Review the ones you missed to sharpen your skills even further.",
    };
  }
  if (score >= 5) {
    return {
      label: "Getting There",
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-200",
      icon: <AlertTriangle size={36} className="text-amber-600" />,
      message:
        "You are building your scam awareness. Take a look at the explanations below — a little more practice goes a long way.",
    };
  }
  return {
    label: "Stay Alert!",
    color: "text-[#DC2626]",
    bg: "bg-red-50 border-red-200",
    icon: <AlertTriangle size={36} className="text-[#DC2626]" />,
    message:
      "Scammers use clever tricks — that is why we built this quiz! Browse the scam library and try again. You can do this.",
  };
}

/* ═══════════════════════════════════════════════════════
   Main Page Component
═══════════════════════════════════════════════════════ */
export default function QuizPage() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  const total = questions.length;
  const question = questions[currentQuestion];
  const score = answers.filter((a) => a.correct).length;

  /* ─── handlers ─── */
  function startQuiz() {
    setGameState("playing");
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnswers([]);
  }

  function handleSelectAnswer(idx: number) {
    if (selectedAnswer !== null) return; // already answered
    const correct = idx === question.correctAnswer;
    setSelectedAnswer(idx);
    setShowExplanation(true);
    setAnswers((prev) => [
      ...prev,
      { questionId: question.id, selected: idx, correct },
    ]);
  }

  function handleNext() {
    if (currentQuestion + 1 >= total) {
      setGameState("results");
    } else {
      setCurrentQuestion((n) => n + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }

  /* ─── option button style ─── */
  function optionClass(idx: number): string {
    const base =
      "w-full text-left px-5 py-4 rounded-xl border-2 text-xl leading-snug font-medium transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-offset-2 min-h-[56px]";
    if (selectedAnswer === null) {
      return `${base} border-gray-300 bg-white hover:border-[#1E3A5F] hover:bg-blue-50 focus:ring-blue-300 cursor-pointer`;
    }
    if (idx === question.correctAnswer) {
      return `${base} border-[#059669] bg-green-50 text-[#059669] cursor-default`;
    }
    if (idx === selectedAnswer) {
      return `${base} border-[#DC2626] bg-red-50 text-[#DC2626] cursor-default`;
    }
    return `${base} border-gray-200 bg-gray-50 text-gray-400 cursor-default`;
  }

  /* ════════════════════════════════
     START SCREEN
  ════════════════════════════════ */
  if (gameState === "start") {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#1E3A5F] to-[#2d5282] flex flex-col items-center justify-center px-4 py-16">
        <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full px-8 py-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 rounded-full p-5">
              <Shield size={56} className="text-[#1E3A5F]" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#1E3A5F] mb-4 leading-tight">
            Can You Spot the Scam?
          </h1>
          <p className="text-xl text-gray-600 mb-4 leading-relaxed">
            Test your scam awareness with 10 real-world scenarios. See how well
            you can identify the tricks scammers use in Fort Worth and across
            Texas.
          </p>
          <ul className="text-left text-lg text-gray-700 mb-8 space-y-2 max-w-md mx-auto">
            <li className="flex items-center gap-2">
              <CheckCircle2 size={22} className="text-[#059669] shrink-0" />
              No time pressure — read carefully
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={22} className="text-[#059669] shrink-0" />
              Each answer has a clear explanation
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={22} className="text-[#059669] shrink-0" />
              Learn what to do if it happens to you
            </li>
          </ul>
          <button
            onClick={startQuiz}
            className="bg-[#D97706] hover:bg-amber-600 active:bg-amber-700 text-white text-2xl font-bold px-10 py-5 rounded-2xl shadow-lg transition-colors duration-150 focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-offset-2 w-full sm:w-auto"
          >
            Start Quiz
          </button>
        </div>
      </main>
    );
  }

  /* ════════════════════════════════
     RESULTS SCREEN
  ════════════════════════════════ */
  if (gameState === "results") {
    const rating = getRating(score);
    const shareText = `I scored ${score}/10 on FW Scam Shield! Test your scam awareness at fwscamshield.org`;

    return (
      <main className="min-h-screen bg-gray-50 px-4 py-10">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Score card */}
          <div className="bg-white rounded-3xl shadow-lg px-8 py-10 text-center">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">
              Quiz Complete!
            </h1>
            <p className="text-5xl font-extrabold text-[#1E3A5F] my-4">
              {score}{" "}
              <span className="text-3xl font-bold text-gray-400">
                / {total}
              </span>
            </p>
            <p className="text-2xl text-gray-700 mb-6">
              You got <strong>{score}</strong> out of <strong>{total}</strong>{" "}
              correct!
            </p>

            {/* Rating badge */}
            <div
              className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl border-2 ${rating.bg} mb-4`}
            >
              {rating.icon}
              <span className={`text-2xl font-bold ${rating.color}`}>
                {rating.label}
              </span>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg mx-auto">
              {rating.message}
            </p>
          </div>

          {/* Shareable text */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl px-6 py-5">
            <div className="flex items-center gap-2 mb-2 text-[#1E3A5F] font-semibold text-lg">
              <Share2 size={20} />
              <span>Share Your Score</span>
            </div>
            <p className="text-gray-800 text-xl leading-relaxed font-medium">
              {shareText}
            </p>
          </div>

          {/* Answer review */}
          <div className="bg-white rounded-3xl shadow-lg px-8 py-8">
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-5">
              Your Answers
            </h2>
            <ol className="space-y-4">
              {questions.map((q, i) => {
                const record = answers.find((a) => a.questionId === q.id);
                const correct = record?.correct ?? false;
                return (
                  <li key={q.id} className="flex items-start gap-3">
                    {correct ? (
                      <CheckCircle2
                        size={26}
                        className="text-[#059669] shrink-0 mt-0.5"
                      />
                    ) : (
                      <XCircle
                        size={26}
                        className="text-[#DC2626] shrink-0 mt-0.5"
                      />
                    )}
                    <div>
                      <p className="text-lg font-semibold text-gray-800">
                        Question {i + 1}
                      </p>
                      <p className="text-base text-gray-500 leading-snug line-clamp-2">
                        {q.scenario.slice(0, 90)}…
                      </p>
                      {!correct && record && (
                        <p className="text-base text-[#059669] mt-1">
                          Correct: {q.options[q.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={startQuiz}
              className="flex-1 flex items-center justify-center gap-2 bg-[#1E3A5F] hover:bg-[#2d5282] text-white text-xl font-bold px-8 py-5 rounded-2xl shadow transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-offset-2"
            >
              <RotateCcw size={22} />
              Retake Quiz
            </button>
            <Link
              href="/browse"
              className="flex-1 flex items-center justify-center gap-2 bg-[#D97706] hover:bg-amber-600 text-white text-xl font-bold px-8 py-5 rounded-2xl shadow transition-colors focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-offset-2 text-center"
            >
              Browse Scams to Learn More
              <ChevronRight size={22} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* ════════════════════════════════
     QUESTION SCREEN
  ════════════════════════════════ */
  const progressPercent = Math.round((currentQuestion / total) * 100);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress header */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl font-semibold text-[#1E3A5F]">
              Question {currentQuestion + 1} of {total}
            </span>
            <span className="text-lg text-gray-500 font-medium">
              {score} correct so far
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-[#1E3A5F] h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
              role="progressbar"
              aria-valuenow={currentQuestion}
              aria-valuemin={0}
              aria-valuemax={total}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl shadow-lg px-6 py-8 sm:px-10">
          {/* Scenario */}
          <ScenarioDisplay question={question} />

          {/* Options */}
          <div className="space-y-3" role="group" aria-label="Answer options">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectAnswer(idx)}
                className={optionClass(idx)}
                aria-pressed={selectedAnswer === idx}
                disabled={selectedAnswer !== null}
              >
                <span className="flex items-start gap-3">
                  {/* Indicator dot/icon after answering */}
                  {selectedAnswer !== null ? (
                    idx === question.correctAnswer ? (
                      <CheckCircle2
                        size={24}
                        className="text-[#059669] shrink-0 mt-0.5"
                      />
                    ) : idx === selectedAnswer ? (
                      <XCircle
                        size={24}
                        className="text-[#DC2626] shrink-0 mt-0.5"
                      />
                    ) : (
                      <span className="w-6 shrink-0" />
                    )
                  ) : (
                    <span className="w-6 h-6 rounded-full border-2 border-gray-400 inline-block shrink-0 mt-0.5" />
                  )}
                  <span>{option}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="mt-6 bg-amber-50 border-2 border-amber-200 rounded-2xl px-5 py-5">
              <p className="text-base font-bold text-amber-800 mb-1 uppercase tracking-wide">
                Explanation
              </p>
              <p className="text-xl text-gray-800 leading-relaxed">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Next button */}
          {showExplanation && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-[#1E3A5F] hover:bg-[#2d5282] active:bg-[#1a2f4e] text-white text-xl font-bold px-8 py-4 rounded-2xl shadow transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-offset-2"
              >
                {currentQuestion + 1 >= total ? "See Results" : "Next Question"}
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>

        {/* Encouragement footer */}
        <p className="text-center text-gray-500 text-lg">
          Take your time — there is no rush.
        </p>
      </div>
    </main>
  );
}
