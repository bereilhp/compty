"use client";

import { useState } from "react";
import ExamSetup from "../ExamSetup/ExamSetup";
import QuestionRunner from "../QuestionRunner/QuestionRunner";
import ResultsPanel from "../ResultsPanel/ResultsPanel";
import SiteHeader from "../SiteHeader/SiteHeader";
import styles from "./PracticeApp.module.css";

export default function PracticeApp({ exams, questionBanks }) {
  const [screen, setScreen] = useState("setup");
  const [selectedExamId, setSelectedExamId] = useState(exams[0]?.id ?? "");
  const [mode, setMode] = useState("study");
  const [answers, setAnswers] = useState({});

  const selectedExam = exams.find((exam) => exam.id === selectedExamId);
  const selectedQuestions = questionBanks[selectedExamId] ?? [];

  function startExam(nextMode) {
    setMode(nextMode);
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
            questions={selectedQuestions}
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
            questions={selectedQuestions}
            answers={answers}
            onRetake={() => setScreen("setup")}
          />
        )}
      </main>
      <footer className={styles.footer}>
        <span>Independent practice · Not affiliated with CompTIA</span>
        <span>
          Questions are original and based on the published exam objectives.
        </span>
      </footer>
    </div>
  );
}
