"use client";

import { useState } from "react";
import ExamSetup from "../ExamSetup/ExamSetup";
import QuestionRunner from "../QuestionRunner/QuestionRunner";
import ResultsPanel from "../ResultsPanel/ResultsPanel";
import SiteHeader from "../SiteHeader/SiteHeader";
import styles from "./PracticeApp.module.css";

function sampleQuestions(questions, count) {
  const shuffled = [...questions];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, count);
}

const sessionQuestionCounts = {
  quick10: 10,
  quick30: 30,
  study: 90,
  exam: 90,
};

export default function PracticeApp({ exams, questionBanks }) {
  const [screen, setScreen] = useState("setup");
  const [selectedExamId, setSelectedExamId] = useState(exams[0]?.id ?? "");
  const [mode, setMode] = useState("quick10");
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  const selectedExam = exams.find((exam) => exam.id === selectedExamId);
  const questionBank = questionBanks[selectedExamId] ?? [];

  function startExam(nextMode) {
    const questions = sampleQuestions(
      questionBank,
      sessionQuestionCounts[nextMode] ?? questionBank.length,
    );

    setMode(nextMode);
    setSessionQuestions(questions);
    setAnswers({});
    setScreen("questions");
  }

  return (
    <div className={styles.appShell}>
      <SiteHeader />
      <main className={styles.main}>
        {screen === "setup" && (
          <ExamSetup
            exams={exams}
            selectedExamId={selectedExamId}
            onSelectExam={setSelectedExamId}
            onStart={startExam}
          />
        )}
        {screen === "questions" && selectedExam && (
          <QuestionRunner
            key={`${selectedExamId}-${mode}`}
            questions={sessionQuestions}
            mode={mode}
            onExit={() => setScreen("setup")}
            onComplete={(finalAnswers) => {
              setAnswers(finalAnswers);
              setScreen("results");
            }}
          />
        )}
        {screen === "results" && selectedExam && (
          <ResultsPanel
            questions={sessionQuestions}
            answers={answers}
            onRetake={() => setScreen("setup")}
          />
        )}
      </main>
    </div>
  );
}
